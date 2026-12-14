import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpenCheck,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { getLocalizedGrammarCategories } from '../../data/grammar/pairHelpers';
import { useLexora, useNativeLanguageInfo, useTargetLanguageInfo } from '../../context/LexoraContext';
import type { GrammarLesson } from '../../types/lexora';
import { Button } from '../common/Button';
import { Card } from '../common/Card';

export const GrammarSection: React.FC = () => {
  const {
    state,
    targetGrammarLessons,
    completeGrammarLesson,
    speak,
  } = useLexora();
  const targetLang = useTargetLanguageInfo();
  const nativeLang = useNativeLanguageInfo();
  const localizedCategories = getLocalizedGrammarCategories(nativeLang.code);

  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [exerciseAnswers, setExerciseAnswers] = useState<Record<string, number>>({});
  const [exerciseChecked, setExerciseChecked] = useState<Record<string, boolean>>({});

  // Short quiz state inside selected grammar lesson
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const selectedLesson: GrammarLesson | undefined = targetGrammarLessons.find(
    (l) => l.id === selectedLessonId
  );

  useEffect(() => {
    setExerciseAnswers({});
    setExerciseChecked({});
    setQuizAnswers({});
    setQuizSubmitted(false);
  }, [selectedLessonId, targetLang.code]);

  const completedCount = targetGrammarLessons.filter((l) =>
    state.completedGrammarIds.includes(l.id)
  ).length;
  const grammarPct =
    targetGrammarLessons.length > 0
      ? Math.round((completedCount / targetGrammarLessons.length) * 100)
      : 0;

  if (selectedLesson) {
    const isCompleted = state.completedGrammarIds.includes(selectedLesson.id);
    const categoryMeta = localizedCategories.find(
      (c) => c.id === selectedLesson.category
    );

    const allQuizAnswered = selectedLesson.quiz.every(
      (q) => quizAnswers[q.id] !== undefined
    );
    const quizScore = selectedLesson.quiz.reduce(
      (sum, q) => sum + (quizAnswers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    const passedQuiz =
      quizSubmitted &&
      quizScore >= Math.ceil(selectedLesson.quiz.length * 0.6);

    const handleSubmitQuiz = () => {
      if (!allQuizAnswered) return;
      setQuizSubmitted(true);
      const passed = quizScore >= Math.ceil(selectedLesson.quiz.length * 0.6);
      if (passed) {
        completeGrammarLesson(selectedLesson.id);
      }
    };

    const handleRetryQuiz = () => {
      setQuizAnswers({});
      setQuizSubmitted(false);
    };

    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button variant="outline" size="sm" onClick={() => setSelectedLessonId(null)}>
            <ArrowLeft className="w-4 h-4" />
            All Grammar Topics
          </Button>
          {isCompleted ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-soft-green text-[#2B6600] dark:text-[#D7F5B5] text-xs font-bold">
              <CheckCircle2 className="w-4 h-4" />
              Completed
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-elevated border border-theme text-xs font-bold text-[#46A302] dark:text-[#58CC02]">
              <Sparkles className="w-3.5 h-3.5" />
              +15 XP on Quiz Pass
            </span>
          )}
        </div>

        {/* Explanation & Rules */}
        <Card padding="lg" className="space-y-5">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#46A302] dark:text-[#58CC02]">
              {targetLang.name} • {categoryMeta?.label} • {selectedLesson.level}
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-main mt-1">
              {selectedLesson.title}
            </h1>
            <p className="text-sm sm:text-base text-muted mt-2 leading-relaxed">
              {selectedLesson.explanation}
            </p>
            {selectedLesson.pairTip && (
              <div className="mt-3 px-3.5 py-2.5 rounded-xl bg-soft-green/35 border border-[#58CC02]/30 text-xs sm:text-sm font-medium text-[#2B6600] dark:text-[#D7F5B5]">
                {selectedLesson.pairTip}
              </div>
            )}
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-elevated border border-theme space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-main">
              Key Rules
            </h2>
            <ul className="space-y-2">
              {selectedLesson.rules.map((rule, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-main">
                  <span className="w-5 h-5 rounded-full bg-[#58CC02] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Examples */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-main">
              Examples & Usage
            </h2>
            <div className="grid grid-cols-1 gap-3">
              {selectedLesson.examples.map((ex, i) => (
                <div
                  key={i}
                  className="p-4 rounded-2xl bg-app border border-theme flex items-start justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="text-base font-bold text-main">{ex.target}</div>
                    {state.settings.showPhonetics && ex.phonetic && (
                      <div className="text-xs text-muted font-mono">{ex.phonetic}</div>
                    )}
                    <div className="text-xs sm:text-sm text-[#46A302] dark:text-[#58CC02] font-medium">
                      {ex.translation}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speak(ex.target)}
                    aria-label={`Hear example: ${ex.target}`}
                    className="p-2.5 rounded-xl bg-card border border-theme text-[#46A302] dark:text-[#58CC02] hover:bg-soft-green/40 shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Interactive Practice Exercises */}
        <Card padding="lg" className="space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#58CC02]" />
            <h2 className="text-lg font-display font-extrabold text-main">
              Practice Exercises
            </h2>
          </div>

          <div className="space-y-4">
            {selectedLesson.exercises.map((ex, idx) => {
              const selectedOpt = exerciseAnswers[ex.id];
              const checked = Boolean(exerciseChecked[ex.id]);
              const isCorrect = selectedOpt === ex.correctIndex;

              return (
                <div
                  key={ex.id}
                  className="p-4 rounded-2xl bg-app border border-theme space-y-3"
                >
                  <div className="text-sm font-bold text-main">
                    {idx + 1}. {ex.prompt}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {ex.options.map((opt, optIdx) => {
                      const isPicked = selectedOpt === optIdx;
                      const showRight = checked && optIdx === ex.correctIndex;
                      const showWrong = checked && isPicked && optIdx !== ex.correctIndex;

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={checked}
                          onClick={() =>
                            setExerciseAnswers((prev) => ({ ...prev, [ex.id]: optIdx }))
                          }
                          className={`p-3 rounded-xl border text-left text-xs sm:text-sm font-semibold transition-all ${
                            showRight
                              ? 'border-[#58CC02] bg-soft-green/55 text-[#2B6600] dark:text-[#D7F5B5]'
                              : showWrong
                                ? 'border-red-500 bg-red-500/10 text-red-600 dark:text-red-400'
                                : isPicked
                                  ? 'border-[#58CC02] bg-elevated text-main'
                                  : 'border-theme bg-card text-main hover:bg-elevated cursor-pointer'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {!checked ? (
                    <Button
                      size="sm"
                      variant="secondary"
                      disabled={selectedOpt === undefined}
                      onClick={() =>
                        setExerciseChecked((prev) => ({ ...prev, [ex.id]: true }))
                      }
                    >
                      Check Answer
                    </Button>
                  ) : (
                    <div
                      className={`p-3 rounded-xl text-xs flex items-start gap-2 ${
                        isCorrect
                          ? 'bg-soft-green/45 text-[#2B6600] dark:text-[#D7F5B5]'
                          : 'bg-red-500/10 text-red-600 dark:text-red-400'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <span className="font-bold">
                          {isCorrect ? 'Correct! ' : 'Not quite. '}
                        </span>
                        {ex.explanation}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Card>

        {/* Short Grammar Quiz */}
        <Card padding="lg" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-display font-extrabold text-main">
                Topic Mastery Quiz
              </h2>
              <p className="text-xs text-muted">
                Score at least {Math.ceil(selectedLesson.quiz.length * 0.6)}/
                {selectedLesson.quiz.length} to mark this grammar topic completed (+15 XP).
              </p>
            </div>
            {quizSubmitted && (
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  passedQuiz
                    ? 'bg-soft-green text-[#2B6600] dark:text-[#D7F5B5]'
                    : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                }`}
              >
                Score: {quizScore} / {selectedLesson.quiz.length}
              </span>
            )}
          </div>

          <div className="space-y-4">
            {selectedLesson.quiz.map((q, idx) => {
              const chosen = quizAnswers[q.id];
              const isCorrect = chosen === q.correctIndex;

              return (
                <div
                  key={q.id}
                  className="p-4 rounded-2xl bg-app border border-theme space-y-3"
                >
                  <div className="text-sm font-bold text-main">
                    Q{idx + 1}. {q.prompt}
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
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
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
                    <p
                      className={`text-xs font-medium ${
                        isCorrect
                          ? 'text-[#46A302] dark:text-[#58CC02]'
                          : 'text-red-500'
                      }`}
                    >
                      {isCorrect ? 'Correct: ' : 'Explanation: '}
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {!quizSubmitted ? (
              <Button disabled={!allQuizAnswered} onClick={handleSubmitQuiz}>
                Submit Grammar Quiz
              </Button>
            ) : (
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="outline" onClick={handleRetryQuiz}>
                  <RotateCcw className="w-4 h-4" />
                  Retry Quiz
                </Button>
                <Button variant="secondary" onClick={() => setSelectedLessonId(null)}>
                  Back to Grammar Topics
                </Button>
              </div>
            )}
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-main">
            {targetLang.name} Grammar
          </h1>
          <p className="text-sm text-muted mt-0.5">
            Clear explanations, rules, examples, exercises, and mastery quizzes across 6 core topics.
          </p>
        </div>

        <Card padding="sm" className="min-w-[220px]">
          <div className="flex items-center justify-between text-xs font-bold mb-1.5">
            <span className="text-muted">Grammar Progress</span>
            <span className="text-[#46A302] dark:text-[#58CC02]">
              {completedCount} / {targetGrammarLessons.length} ({grammarPct}%)
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-elevated overflow-hidden">
            <div
              className="h-full bg-[#58CC02] rounded-full transition-all duration-300"
              style={{ width: `${grammarPct}%` }}
            />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {localizedCategories.map((cat) => {
          const lesson = targetGrammarLessons.find((l) => l.category === cat.id);
          const isCompleted = lesson
            ? state.completedGrammarIds.includes(lesson.id)
            : false;

          return (
            <Card
              key={cat.id}
              className={`flex flex-col justify-between space-y-4 ${
                isCompleted ? 'border-[#58CC02]/45' : ''
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-elevated border border-theme text-[11px] font-bold text-muted">
                    {cat.label}
                  </span>
                  {isCompleted ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-soft-green text-[#2B6600] dark:text-[#D7F5B5] text-[11px] font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Completed
                    </span>
                  ) : (
                    <span className="text-[11px] font-bold text-[#46A302] dark:text-[#58CC02]">
                      {lesson?.level ?? 'Beginner'} • +15 XP
                    </span>
                  )}
                </div>

                <h2 className="text-lg font-display font-extrabold text-main">
                  {lesson?.title ?? cat.label}
                </h2>
                <p className="text-xs sm:text-sm text-muted leading-relaxed">
                  {lesson?.explanation ?? cat.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-theme text-xs text-muted">
                <span>
                  {lesson?.rules.length ?? 0} rules • {lesson?.examples.length ?? 0} examples •{' '}
                  {lesson?.quiz.length ?? 0} quiz Qs
                </span>
                {lesson && (
                  <Button
                    size="sm"
                    variant={isCompleted ? 'outline' : 'primary'}
                    onClick={() => setSelectedLessonId(lesson.id)}
                  >
                    <BookOpenCheck className="w-3.5 h-3.5" />
                    {isCompleted ? 'Review' : 'Study Topic'}
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
