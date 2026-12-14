import React from 'react';
import { motion } from 'framer-motion';
import { Check, Lock, Play, RotateCcw, Sparkles } from 'lucide-react';
import { DAILY_LESSONS, VOCAB_CATEGORIES } from '../../data/languages';
import { useLexora } from '../../context/LexoraContext';
import { Button } from '../common/Button';
import { Card } from '../common/Card';

type NodeStatus = 'completed' | 'in-progress' | 'available' | 'locked';

export const LearningPath: React.FC = () => {
  const { getLessonProgress, openLearnSection } = useLexora();

  // First lesson not yet completed becomes Available (or In Progress if started); subsequent ones are Locked.
  const firstIncompleteIndex = DAILY_LESSONS.findIndex(
    (lesson) => !getLessonProgress(lesson.id)?.completed
  );

  const getNodeStatus = (idx: number, lessonId: string): NodeStatus => {
    const progress = getLessonProgress(lessonId);
    if (progress?.completed) return 'completed';
    if (progress && (progress.currentStep > 0 || progress.completedSteps.length > 0)) {
      return 'in-progress';
    }
    if (firstIncompleteIndex === -1 || idx === firstIncompleteIndex) {
      return 'available';
    }
    return 'locked';
  };

  return (
    <Card padding="lg" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-xl font-display font-extrabold text-main">
            Your Learning Path
          </h2>
          <p className="text-xs sm:text-sm text-muted mt-0.5">
            Complete each lesson step-by-step to unlock the next milestone and earn XP.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#58CC02]" />
            Active / Done
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-border border border-theme" />
            Locked
          </span>
        </div>
      </div>

      <div className="relative pl-4 sm:pl-6 space-y-5">
        {/* Vertical connector line */}
        <div
          className="absolute left-[31px] sm:left-[39px] top-6 bottom-6 w-0.5 bg-border border-l border-theme"
          aria-hidden="true"
        />

        {DAILY_LESSONS.map((lesson, idx) => {
          const status = getNodeStatus(idx, lesson.id);
          const progress = getLessonProgress(lesson.id);
          const categoryLabel =
            VOCAB_CATEGORIES.find((c) => c.id === lesson.vocabCategory)?.label ??
            lesson.vocabCategory;
          const isLocked = status === 'locked';
          const isCompleted = status === 'completed';
          const isInProgress = status === 'in-progress';
          const isAvailable = status === 'available';

          return (
            <motion.div
              key={lesson.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
              className="relative flex items-start gap-4 sm:gap-5"
            >
              {/* Circular Node */}
              <button
                type="button"
                disabled={isLocked}
                onClick={() => openLearnSection('daily-lessons', lesson.id)}
                aria-label={`Lesson ${lesson.dayNumber}: ${lesson.title} (${status})`}
                className={`relative z-10 w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shrink-0 font-display font-extrabold text-sm transition-all ${
                  isCompleted
                    ? 'bg-[#58CC02] text-white shadow-md cursor-pointer hover:bg-[#46A302]'
                    : isAvailable || isInProgress
                      ? 'bg-[#58CC02] text-white ring-4 ring-[#D7F5B5] dark:ring-[#243D18] shadow-md cursor-pointer hover:bg-[#46A302]'
                      : 'bg-elevated text-muted border-2 border-theme cursor-not-allowed'
                }`}
              >
                {isCompleted ? (
                  <Check className="w-6 h-6 stroke-[2.75]" />
                ) : isLocked ? (
                  <Lock className="w-5 h-5" />
                ) : (
                  <span>{lesson.dayNumber}</span>
                )}
              </button>

              {/* Node Content Card */}
              <div
                className={`flex-1 rounded-2xl border p-4 transition-all ${
                  isAvailable || isInProgress
                    ? 'bg-elevated border-[#58CC02]/60 shadow-xs'
                    : isCompleted
                      ? 'bg-app border-[#58CC02]/30'
                      : 'bg-app/60 border-theme opacity-75'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
                        Lesson {lesson.dayNumber} • {categoryLabel}
                      </span>
                      {isCompleted && (
                        <span className="px-2 py-0.5 rounded-full bg-soft-green text-[#2B6600] dark:text-[#D7F5B5] text-[11px] font-bold">
                          Completed
                        </span>
                      )}
                      {isInProgress && (
                        <span className="px-2 py-0.5 rounded-full bg-[#58CC02]/15 text-[#46A302] dark:text-[#58CC02] text-[11px] font-bold">
                          In Progress • Step {(progress?.currentStep ?? 0) + 1}/5
                        </span>
                      )}
                      {isAvailable && (
                        <span className="px-2 py-0.5 rounded-full bg-[#58CC02] text-white text-[11px] font-bold">
                          Up Next
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-display font-extrabold text-main mt-1">
                      {lesson.title}
                    </h3>
                    <p className="text-xs text-muted mt-0.5">{lesson.subtitle}</p>
                  </div>

                  <div className="shrink-0">
                    {isLocked ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-card border border-theme text-xs font-semibold text-muted">
                        <Lock className="w-3.5 h-3.5" />
                        Complete Lesson {lesson.dayNumber - 1}
                      </span>
                    ) : isCompleted ? (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openLearnSection('daily-lessons', lesson.id)}
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Review
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        onClick={() => openLearnSection('daily-lessons', lesson.id)}
                      >
                        {isInProgress ? (
                          <>
                            <Play className="w-3.5 h-3.5 fill-current" />
                            RESUME +{lesson.xpReward} XP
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
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Card>
  );
};
