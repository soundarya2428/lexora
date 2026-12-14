import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Lock,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { DAILY_LESSONS, VOCAB_CATEGORIES } from '../../data/languages';
import { getLocalizedGrammarCategories } from '../../data/grammar/pairHelpers';
import { useLexora, useNativeLanguageInfo, useTargetLanguageInfo } from '../../context/LexoraContext';
import type { DailyLessonDefinition, ResolvedVocabItem } from '../../types/lexora';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { FlashcardDeck } from '../practice/FlashcardDeck';

const LESSON_STEPS = [
  { id: 0, label: 'Vocabulary' },
  { id: 1, label: 'Grammar' },
  { id: 2, label: 'Example Sentences' },
  { id: 3, label: 'Flashcards' },
  { id: 4, label: 'Final Quiz' },
];

interface LessonQuizItem {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

function buildLessonQuiz(
  lessonVocab: ResolvedVocabItem[],
  allVocab: ResolvedVocabItem[],
  grammarQuiz: { id: string; prompt: string; options: string[]; correctIndex: number; explanation: string }[]
): LessonQuizItem[] {
  const items: LessonQuizItem[] = [];

  // 2 vocabulary questions from lessonVocab
  const vocabSample = lessonVocab.slice(0, 2);
  vocabSample.forEach((wordItem, idx) => {
    const distractors = allVocab
      .filter((v) => v.id !== wordItem.id && v.meaning !== wordItem.meaning)
      .slice(idx * 3, idx * 3 + 2)
      .map((v) => v.meaning);
    const options = [wordItem.meaning, ...distractors];
    // Deterministic rotation so correct answer isn't always index 0
    const shift = (idx + 1) % options.length;
    const rotated = [...options.slice(shift), ...options.slice(0, shift)];
    items.push({
      id: `lesson-vq-${wordItem.id}`,
      prompt: `What does "${wordItem.word}" mean?`,
      options: rotated,
      correctIndex: rotated.indexOf(wordItem.meaning),
      explanation: `"${wordItem.word}" (${wordItem.phonetic}) means "${wordItem.meaning}".`,
    });
  });

  // 2 grammar questions from the paired grammar lesson
  grammarQuiz.slice(0, 2).forEach((gq) => {
    items.push({
      id: `lesson-gq-${gq.id}`,
      prompt: gq.prompt,
      options: gq.options,
      correctIndex: gq.correctIndex,
      explanation: gq.explanation,
    });
  });

  return items;
}

export const DailyLessonsSection: React.FC = () => {
  const {
    activeLessonId,
    setActiveLessonId,
    targetVocab,
    targetGrammarLessons,
    getLessonProgress,
    updateLessonStep,
    completeDailyLesson,
    isWordLearned,
    toggleLearnedWord,
    setActiveTab,
    speak,
  } = useLexora();

  const targetLang = useTargetLanguageInfo();
  const nativeLang = useNativeLanguageInfo();
  const localizedGrammarCats = getLocalizedGrammarCategories(nativeLang.code);

  const selectedLesson: DailyLessonDefinition | undefined = DAILY_LESSONS.find(
    (l) => l.id === activeLessonId
  );

  // Saved progress for active lesson
  const activeProgress = selectedLesson
    ? getLessonProgress(selectedLesson.id)
    : undefined;

  const [step, setStep] = useState<number>(0);
  const [grammarExAnswers, setGrammarExAnswers] = useState<Record<string, number>>({});
  const [grammarExChecked, setGrammarExChecked] = useState<Record<string, boolean>>({});
  const [heardSentences, setHeardSentences] = useState<string[]>([]);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [justCompletedLesson, setJustCompletedLesson] = useState<{
    xpAwarded: boolean;
    score: number;
    total: number;
  } | null>(null);

  // Sync step from saved LocalStorage progress whenever opening a lesson
  useEffect(() => {
    if (!selectedLesson) return;
    const saved = getLessonProgress(selectedLesson.id);
    setStep(saved?.completed ? 0 : (saved?.currentStep ?? 0));
    setGrammarExAnswers({});
    setGrammarExChecked({});
    setHeardSentences([]);
    setQuizAnswers({});
    setQuizSubmitted(false);
    setJustCompletedLesson(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLesson?.id, targetLang.code]);

  const lessonVocab = useMemo(() => {
    if (!selectedLesson) return [];
    return targetVocab
      .filter((v) => v.category === selectedLesson.vocabCategory)
      .slice(0, 6);
  }, [selectedLesson, targetVocab]);

  const lessonGrammar = useMemo(() => {
    if (!selectedLesson) return undefined;
    return targetGrammarLessons.find(
      (g) => g.category === selectedLesson.grammarCategory
    );
  }, [selectedLesson, targetGrammarLessons]);

  const lessonQuiz = useMemo(() => {
    if (!selectedLesson) return [];
    return buildLessonQuiz(lessonVocab, targetVocab, lessonGrammar?.quiz ?? []);
  }, [selectedLesson, lessonVocab, targetVocab, lessonGrammar]);

  // First incomplete lesson determines lock boundary
  const firstIncompleteIndex = DAILY_LESSONS.findIndex(
    (l) => !getLessonProgress(l.id)?.completed
  );

  const completedHistory = DAILY_LESSONS.filter(
    (l) => getLessonProgress(l.id)?.completed
  );

  // ================= OVERVIEW LIST VIEW =================
  if (!selectedLesson) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-main">
              {targetLang.name} Daily Lessons
            </h1>
            <p className="text-sm text-muted mt-0.5">
              Complete 5 guided steps per lesson (Vocabulary → Grammar → Sentences → Flashcards → Final Quiz) to earn +20 XP.
            </p>
          </div>
          <div className="px-3.5 py-2 rounded-2xl bg-card border border-theme text-xs font-bold text-main self-start">
            {completedHistory.length} / {DAILY_LESSONS.length} Completed
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DAILY_LESSONS.map((lesson, idx) => {
            const prog = getLessonProgress(lesson.id);
            const isCompleted = Boolean(prog?.completed);
            const isInProgress =
              !isCompleted &&
              Boolean(prog && (prog.currentStep > 0 || prog.completedSteps.length > 0));
            const isAvailable =
              !isCompleted && (firstIncompleteIndex === -1 || idx <= firstIncompleteIndex);
            const isLocked = !isCompleted && !isAvailable;
            const catLabel =
              VOCAB_CATEGORIES.find((c) => c.id === lesson.vocabCategory)?.label ??
              lesson.vocabCategory;

            return (
              <Card
                key={lesson.id}
                className={`flex flex-col justify-between space-y-4 ${
                  isCompleted
                    ? 'border-[#58CC02]/45'
                    : isAvailable || isInProgress
                      ? 'border-[#58CC02]/60 bg-elevated/40'
                      : 'opacity-75'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-muted">
                      Day {lesson.dayNumber} • {catLabel}
                    </span>
                    {isCompleted ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-soft-green text-[#2B6600] dark:text-[#D7F5B5] text-[11px] font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Completed
                      </span>
                    ) : isInProgress ? (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#58CC02]/15 text-[#46A302] dark:text-[#58CC02] text-[11px] font-bold">
                        Step {(prog?.currentStep ?? 0) + 1} / 5
                      </span>
                    ) : isLocked ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted">
                        <Lock className="w-3.5 h-3.5" />
                        Locked
                      </span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#58CC02] text-white text-[11px] font-bold">
                        +{lesson.xpReward} XP
                      </span>
                    )}
                  </div>

                  <h2 className="text-lg font-display font-extrabold text-main">
                    {lesson.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-muted">{lesson.subtitle}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-theme">
                  <span className="inline-flex items-center gap-1 text-xs text-muted font-medium">
                    <Clock className="w-3.5 h-3.5" />~{lesson.estimatedMinutes} min
                  </span>

                  {isLocked ? (
                    <span className="text-xs font-semibold text-muted">
                      Finish Day {lesson.dayNumber - 1} first
                    </span>
                  ) : (
                    <Button
                      size="sm"
                      variant={isCompleted ? 'outline' : 'primary'}
                      onClick={() => setActiveLessonId(lesson.id)}
                    >
                      {isCompleted ? (
                        <>
                          <RotateCcw className="w-3.5 h-3.5" />
                          Review Lesson
                        </>
                      ) : isInProgress ? (
                        <>
                          <Play className="w-3.5 h-3.5 fill-current" />
                          Resume Lesson
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-3.5 h-3.5" />
                          START +{lesson.xpReward} XP
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Completed Lesson History */}
        {completedHistory.length > 0 && (
          <Card className="space-y-3">
            <h2 className="text-base font-display font-extrabold text-main">
              Completed Lesson History ({targetLang.name})
            </h2>
            <div className="divide-y divide-theme">
              {completedHistory.map((lesson) => {
                const prog = getLessonProgress(lesson.id);
                return (
                  <div
                    key={lesson.id}
                    className="py-2.5 flex items-center justify-between gap-3 text-xs sm:text-sm"
                  >
                    <div className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#58CC02] shrink-0" />
                      <span className="font-bold text-main">
                        Day {lesson.dayNumber}: {lesson.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted">
                      {prog?.completedAt && (
                        <span>{new Date(prog.completedAt).toLocaleDateString()}</span>
                      )}
                      <span className="font-bold text-[#46A302] dark:text-[#58CC02]">
                        +{lesson.xpReward} XP
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        )}
      </div>
    );
  }

  // ================= ACTIVE 5-STEP LESSON RUNNER =================
  const goToStep = (nextStep: number, markCurrentDone = true) => {
    if (markCurrentDone) {
      updateLessonStep(selectedLesson.id, nextStep, true);
    } else {
      updateLessonStep(selectedLesson.id, nextStep, false);
    }
    setStep(nextStep);
  };

  const handleSubmitFinalQuiz = () => {
    const allAnswered = lessonQuiz.every((q) => quizAnswers[q.id] !== undefined);
    if (!allAnswered) return;

    const score = lessonQuiz.reduce(
      (sum, q) => sum + (quizAnswers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    setQuizSubmitted(true);

    const passThreshold = Math.ceil(lessonQuiz.length * 0.6);
    if (score >= passThreshold) {
      const awarded = completeDailyLesson(
        selectedLesson.id,
        selectedLesson.xpReward,
        selectedLesson.estimatedMinutes
      );
      setJustCompletedLesson({
        xpAwarded: awarded,
        score,
        total: lessonQuiz.length,
      });
    }
  };

  const handleRetryFinalQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
    setJustCompletedLesson(null);
  };

  const reachedMaxStep = Math.max(
    step,
    activeProgress?.currentStep ?? 0,
    ...(activeProgress?.completedSteps ?? [0])
  );

  const stepProgressPct = Math.round(((step + 1) / LESSON_STEPS.length) * 100);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button variant="outline" size="sm" onClick={() => setActiveLessonId(null)}>
          <ArrowLeft className="w-4 h-4" />
          All Daily Lessons
        </Button>

        <div className="text-xs font-bold text-muted">
          Day {selectedLesson.dayNumber}: <span className="text-main">{selectedLesson.title}</span>
        </div>
      </div>

      {/* 5-Step Progress Indicator */}
      <Card padding="sm" className="space-y-3">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-main">
            Step {step + 1} of {LESSON_STEPS.length}: {LESSON_STEPS[step].label}
          </span>
          <span className="text-[#46A302] dark:text-[#58CC02]">{stepProgressPct}%</span>
        </div>
        <div className="h-2 w-full rounded-full bg-elevated overflow-hidden">
          <div
            className="h-full bg-[#58CC02] rounded-full transition-all duration-300"
            style={{ width: `${stepProgressPct}%` }}
          />
        </div>
        <div className="grid grid-cols-5 gap-1.5 pt-1">
          {LESSON_STEPS.map((s) => {
            const isCurrent = s.id === step;
            const isDone =
              activeProgress?.completed ||
              activeProgress?.completedSteps.includes(s.id) ||
              s.id < step;
            const canClick = activeProgress?.completed || s.id <= reachedMaxStep;
            return (
              <button
                key={s.id}
                type="button"
                disabled={!canClick}
                onClick={() => goToStep(s.id, false)}
                className={`py-1.5 px-2 rounded-xl text-[11px] font-bold truncate transition-colors ${
                  isCurrent
                    ? 'bg-[#58CC02] text-white cursor-pointer'
                    : isDone
                      ? 'bg-soft-green text-[#2B6600] dark:text-[#D7F5B5] cursor-pointer'
                      : canClick
                        ? 'bg-elevated text-main cursor-pointer'
                        : 'bg-app text-muted opacity-60 cursor-not-allowed'
                }`}
              >
                {s.id + 1}. {s.label}
              </button>
            );
          })}
        </div>
      </Card>

      {/* STEP 1: VOCABULARY */}
      {step === 0 && (
        <Card padding="lg" className="space-y-5">
          <div>
            <span className="text-xs font-bold uppercase text-[#46A302] dark:text-[#58CC02]">
              Step 1 • Vocabulary
            </span>
            <h2 className="text-xl font-display font-extrabold text-main mt-1">
              Core Words for {selectedLesson.title}
            </h2>
            <p className="text-sm text-muted mt-0.5">
              Listen to each word, review its meaning, and mark words as learned as you go.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {lessonVocab.map((item) => {
              const learned = isWordLearned(item.id);
              return (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-app border border-theme flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-lg font-display font-extrabold text-main">
                        {item.word}
                      </div>
                      <div className="text-xs text-muted font-mono">{item.phonetic}</div>
                      <div className="text-sm font-bold text-[#46A302] dark:text-[#58CC02] mt-1">
                        {item.meaning}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => speak(item.word)}
                      aria-label={`Play ${item.word}`}
                      className="p-2 rounded-xl bg-card border border-theme text-[#46A302] dark:text-[#58CC02] cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <Button
                    size="sm"
                    variant={learned ? 'secondary' : 'outline'}
                    onClick={() => toggleLearnedWord(item.id)}
                  >
                    <Check className="w-3.5 h-3.5" />
                    {learned ? 'Learned' : 'Mark Learned (+5 XP)'}
                  </Button>
                </div>
              );
            })}
          </div>

          <div className="flex justify-end pt-2">
            <Button onClick={() => goToStep(1, true)}>
              Continue to Grammar
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      )}

      {/* STEP 2: GRAMMAR */}
      {step === 1 && lessonGrammar && (
        <Card padding="lg" className="space-y-5">
          <div>
            <span className="text-xs font-bold uppercase text-[#46A302] dark:text-[#58CC02]">
              Step 2 • Grammar Focus •{' '}
              {localizedGrammarCats.find((c) => c.id === lessonGrammar.category)?.label}
            </span>
            <h2 className="text-xl font-display font-extrabold text-main mt-1">
              {lessonGrammar.title}
            </h2>
            <p className="text-sm text-muted mt-1">{lessonGrammar.explanation}</p>
          </div>

          <div className="p-4 rounded-2xl bg-elevated border border-theme space-y-2">
            <div className="text-xs font-bold uppercase text-main">Rules to Remember</div>
            <ul className="space-y-1.5 text-sm text-main">
              {lessonGrammar.rules.map((r, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#58CC02] font-bold">•</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-bold uppercase text-main">Quick Practice</div>
            {lessonGrammar.exercises.map((ex) => {
              const picked = grammarExAnswers[ex.id];
              const checked = Boolean(grammarExChecked[ex.id]);
              const correct = picked === ex.correctIndex;
              return (
                <div
                  key={ex.id}
                  className="p-4 rounded-2xl bg-app border border-theme space-y-2.5"
                >
                  <div className="text-sm font-bold text-main">{ex.prompt}</div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {ex.options.map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        disabled={checked}
                        onClick={() =>
                          setGrammarExAnswers((p) => ({ ...p, [ex.id]: idx }))
                        }
                        className={`p-2.5 rounded-xl border text-xs sm:text-sm font-semibold text-left ${
                          checked && idx === ex.correctIndex
                            ? 'border-[#58CC02] bg-soft-green/50 text-[#2B6600] dark:text-[#D7F5B5]'
                            : checked && picked === idx
                              ? 'border-red-500 bg-red-500/10 text-red-500'
                              : picked === idx
                                ? 'border-[#58CC02] bg-elevated text-main'
                                : 'border-theme bg-card text-main hover:bg-elevated cursor-pointer'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {!checked ? (
                    <Button
                      size="sm"
                      variant="secondary"
                      disabled={picked === undefined}
                      onClick={() =>
                        setGrammarExChecked((p) => ({ ...p, [ex.id]: true }))
                      }
                    >
                      Check
                    </Button>
                  ) : (
                    <p
                      className={`text-xs font-medium ${
                        correct ? 'text-[#46A302] dark:text-[#58CC02]' : 'text-red-500'
                      }`}
                    >
                      {correct ? 'Correct! ' : 'Note: '}
                      {ex.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2">
            <Button variant="outline" onClick={() => goToStep(0, false)}>
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <Button onClick={() => goToStep(2, true)}>
              Continue to Example Sentences
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      )}

      {/* STEP 3: EXAMPLE SENTENCES */}
      {step === 2 && (
        <Card padding="lg" className="space-y-5">
          <div>
            <span className="text-xs font-bold uppercase text-[#46A302] dark:text-[#58CC02]">
              Step 3 • Example Sentences
            </span>
            <h2 className="text-xl font-display font-extrabold text-main mt-1">
              See Words in Natural Context
            </h2>
            <p className="text-sm text-muted mt-0.5">
              Listen to each sentence and read its translation carefully before flashcards.
            </p>
          </div>

          <div className="space-y-3">
            {lessonVocab.map((item) => {
              const heard = heardSentences.includes(item.id);
              return (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl border transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    heard ? 'bg-soft-green/25 border-[#58CC02]/40' : 'bg-app border-theme'
                  }`}
                >
                  <div className="space-y-1 min-w-0">
                    <div className="text-xs font-bold text-[#46A302] dark:text-[#58CC02]">
                      {item.word} — {item.meaning}
                    </div>
                    <p className="text-sm sm:text-base font-semibold text-main">
                      {item.sentence}
                    </p>
                    <p className="text-xs text-muted">{item.sentenceTranslation}</p>
                  </div>

                  <Button
                    size="sm"
                    variant={heard ? 'secondary' : 'outline'}
                    className="shrink-0"
                    onClick={() => {
                      speak(item.sentence);
                      if (!heard) {
                        setHeardSentences((prev) => [...prev, item.id]);
                      }
                    }}
                  >
                    <Volume2 className="w-4 h-4" />
                    {heard ? 'Played' : 'Listen'}
                  </Button>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2">
            <Button variant="outline" onClick={() => goToStep(1, false)}>
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <Button onClick={() => goToStep(3, true)}>
              Continue to Flashcards
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      )}

      {/* STEP 4: FLASHCARD PRACTICE */}
      {step === 3 && (
        <div className="space-y-5">
          <Card padding="md">
            <span className="text-xs font-bold uppercase text-[#46A302] dark:text-[#58CC02]">
              Step 4 • Flashcard Practice
            </span>
            <h2 className="text-xl font-display font-extrabold text-main mt-1">
              Test Your Recall
            </h2>
            <p className="text-xs sm:text-sm text-muted mt-0.5">
              Flip through this lesson’s vocabulary cards, then move on to the Final Quiz.
            </p>
          </Card>

          <FlashcardDeck
            cards={lessonVocab}
            deckTitle={selectedLesson.title}
            compact
          />

          <div className="flex items-center justify-between">
            <Button variant="outline" onClick={() => goToStep(2, false)}>
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <Button onClick={() => goToStep(4, true)}>
              Continue to Final Quiz
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* STEP 5: FINAL QUIZ */}
      {step === 4 && (
        <Card padding="lg" className="space-y-5">
          {justCompletedLesson ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-[#58CC02] text-white flex items-center justify-center mx-auto shadow-md">
                <Award className="w-9 h-9" />
              </div>
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-soft-green text-[#2B6600] dark:text-[#D7F5B5] text-xs font-bold uppercase mb-2">
                  Lesson Completed
                </span>
                <h2 className="text-2xl font-display font-extrabold text-main">
                  Day {selectedLesson.dayNumber}: {selectedLesson.title}
                </h2>
                <p className="text-sm text-muted mt-1">
                  You scored {justCompletedLesson.score} / {justCompletedLesson.total} on the Final Quiz!
                </p>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-elevated border border-theme text-sm font-bold text-[#46A302] dark:text-[#58CC02]">
                <Sparkles className="w-4 h-4" />
                {justCompletedLesson.xpAwarded
                  ? `+${selectedLesson.xpReward} XP Earned!`
                  : 'Lesson Already Completed (No Duplicate XP)'}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
                <Button variant="outline" onClick={() => setActiveLessonId(null)}>
                  <BookOpen className="w-4 h-4" />
                  All Daily Lessons
                </Button>
                <Button onClick={() => setActiveTab('home')}>
                  Return to Dashboard
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div>
                <span className="text-xs font-bold uppercase text-[#46A302] dark:text-[#58CC02]">
                  Step 5 • Final Quiz
                </span>
                <h2 className="text-xl font-display font-extrabold text-main mt-1">
                  Complete the Lesson Quiz
                </h2>
                <p className="text-sm text-muted mt-0.5">
                  Score at least {Math.ceil(lessonQuiz.length * 0.6)}/{lessonQuiz.length} to complete this lesson and earn +{selectedLesson.xpReward} XP.
                </p>
              </div>

              <div className="space-y-4">
                {lessonQuiz.map((q, idx) => {
                  const chosen = quizAnswers[q.id];
                  const isCorrect = chosen === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className="p-4 rounded-2xl bg-app border border-theme space-y-3"
                    >
                      <div className="text-sm font-bold text-main">
                        {idx + 1}. {q.prompt}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {q.options.map((opt, optIdx) => {
                          const picked = chosen === optIdx;
                          const showRight = quizSubmitted && optIdx === q.correctIndex;
                          const showWrong =
                            quizSubmitted && picked && optIdx !== q.correctIndex;
                          return (
                            <button
                              key={optIdx}
                              type="button"
                              disabled={quizSubmitted}
                              onClick={() =>
                                setQuizAnswers((p) => ({ ...p, [q.id]: optIdx }))
                              }
                              className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-semibold transition-all ${
                                showRight
                                  ? 'border-[#58CC02] bg-soft-green/55 text-[#2B6600] dark:text-[#D7F5B5]'
                                  : showWrong
                                    ? 'border-red-500 bg-red-500/10 text-red-600 dark:text-red-400'
                                    : picked
                                      ? 'border-[#58CC02] bg-elevated text-main'
                                      : 'border-theme bg-card text-main hover:bg-elevated cursor-pointer'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {quizSubmitted && (
                        <div
                          className={`text-xs flex items-start gap-1.5 ${
                            isCorrect
                              ? 'text-[#46A302] dark:text-[#58CC02]'
                              : 'text-red-500'
                          }`}
                        >
                          {isCorrect ? (
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                          ) : (
                            <XCircle className="w-4 h-4 shrink-0" />
                          )}
                          <span>{q.explanation}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {quizSubmitted && !justCompletedLesson && (
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs sm:text-sm text-amber-700 dark:text-amber-300 font-medium">
                  You need at least {Math.ceil(lessonQuiz.length * 0.6)} correct answers to complete this lesson. Review the explanations above and retry!
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <Button variant="outline" onClick={() => goToStep(3, false)}>
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </Button>

                {!quizSubmitted ? (
                  <Button
                    disabled={lessonQuiz.some((q) => quizAnswers[q.id] === undefined)}
                    onClick={handleSubmitFinalQuiz}
                  >
                    Submit & Finish Lesson
                  </Button>
                ) : (
                  <Button onClick={handleRetryFinalQuiz}>
                    <RotateCcw className="w-4 h-4" />
                    Retry Quiz
                  </Button>
                )}
              </div>
            </>
          )}
        </Card>
      )}
    </div>
  );
};
