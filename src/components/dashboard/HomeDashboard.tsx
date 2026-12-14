import React, { useMemo } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Flame,
  Heart,
  Sparkles,
  Target,
  Volume2,
} from 'lucide-react';
import { DAILY_LESSONS, VOCAB_CATEGORIES } from '../../data/languages';
import {
  useLexora,
  useNativeLanguageInfo,
  useTargetLanguageInfo,
} from '../../context/LexoraContext';
import { getLastNDaysKeys, getTodayKey } from '../../services/storage';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { LearningPath } from './LearningPath';

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export const HomeDashboard: React.FC = () => {
  const {
    state,
    targetVocab,
    todayActivity,
    learnedCountForTarget,
    isWordLearned,
    isWordFavorite,
    toggleLearnedWord,
    toggleFavoriteWord,
    getLessonProgress,
    openLearnSection,
    openPracticeSection,
    openQuizSection,
    speak,
  } = useLexora();

  const targetLang = useTargetLanguageInfo();
  const nativeLang = useNativeLanguageInfo();
  const isDark = state.settings.theme === 'dark';

  // Completed lessons across current target language
  const completedLessonsCount = useMemo(
    () =>
      DAILY_LESSONS.filter((lesson) => getLessonProgress(lesson.id)?.completed).length,
    [getLessonProgress]
  );

  // Determine today's active/next lesson
  const todaysLesson = useMemo(() => {
    const inProgress = DAILY_LESSONS.find((l) => {
      const p = getLessonProgress(l.id);
      return p && !p.completed && (p.currentStep > 0 || p.completedSteps.length > 0);
    });
    if (inProgress) return inProgress;
    const nextAvailable = DAILY_LESSONS.find((l) => !getLessonProgress(l.id)?.completed);
    return nextAvailable ?? DAILY_LESSONS[0];
  }, [getLessonProgress]);

  const todaysLessonProgress = getLessonProgress(todaysLesson.id);

  // Deterministic Daily Word based on current date + target language
  const dailyWord = useMemo(() => {
    if (targetVocab.length === 0) return null;
    const seed = `${getTodayKey()}-${targetLang.code}`;
    const idx = hashString(seed) % targetVocab.length;
    return targetVocab[idx];
  }, [targetVocab, targetLang.code]);

  // Weekly activity chart data derived strictly from stored dailyActivity
  const weeklyData = useMemo(() => {
    const keys = getLastNDaysKeys(7);
    return keys.map((key) => {
      const dateObj = new Date(`${key}T00:00:00`);
      const label = dateObj.toLocaleDateString(undefined, { weekday: 'short' });
      const rec = state.dailyActivity[key];
      return {
        date: key,
        day: label,
        xp: rec?.xpEarned ?? 0,
        minutes: rec?.minutesSpent ?? 0,
      };
    });
  }, [state.dailyActivity]);

  const dailyGoalPct = Math.min(
    100,
    Math.round((todayActivity.minutesSpent / state.profile.dailyGoalMinutes) * 100)
  );

  const dailyWordLearned = dailyWord ? isWordLearned(dailyWord.id) : false;
  const dailyWordFav = dailyWord ? isWordFavorite(dailyWord.id) : false;

  const axisColor = isDark ? '#A4B0A6' : '#849184';
  const gridColor = isDark ? '#344137' : '#E6EDE1';
  const tooltipBg = isDark ? '#202923' : '#FFFFFF';

  return (
    <div className="space-y-6">
      {/* Greeting & Profile Hero Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-card border border-theme rounded-3xl p-5 sm:p-6 shadow-card">
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#58CC02] text-white flex items-center justify-center font-display font-extrabold text-xl shrink-0 shadow-sm">
            {(state.profile.displayName || 'L').charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-soft-green text-[#2B6600] dark:text-[#D7F5B5] text-xs font-bold">
                {targetLang.name} ({targetLang.nativeName})
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-elevated border border-theme text-xs font-semibold text-muted">
                {state.profile.proficiencyLevel}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-main">
              {targetLang.greeting}, {state.profile.displayName || 'Learner'}!
            </h1>
            <p className="text-xs sm:text-sm text-muted mt-0.5">
              Learning {targetLang.name} from {nativeLang.name} • Daily goal:{' '}
              {state.profile.dailyGoalMinutes} min
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Button
            size="lg"
            onClick={() => openLearnSection('daily-lessons', todaysLesson.id)}
          >
            Continue Learning
            <ArrowRight className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            onClick={() => openPracticeSection('flashcards', { source: 'all' })}
          >
            Flashcards
          </Button>
        </div>
      </div>

      {/* 4 Real Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center justify-between text-xs font-bold uppercase text-muted">
            <span>Current Streak</span>
            <Flame className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-display font-extrabold text-main mt-2">
            {state.currentStreak} <span className="text-sm font-semibold text-muted">days</span>
          </div>
          <div className="text-xs text-muted mt-1">
            Best: {state.longestStreak} days
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between text-xs font-bold uppercase text-muted">
            <span>Total XP</span>
            <Sparkles className="w-4 h-4 text-[#58CC02]" />
          </div>
          <div className="text-2xl sm:text-3xl font-display font-extrabold text-[#46A302] dark:text-[#58CC02] mt-2">
            {state.xp}
          </div>
          <div className="text-xs text-muted mt-1">
            +{todayActivity.xpEarned} XP earned today
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between text-xs font-bold uppercase text-muted">
            <span>Words Learned</span>
            <BookOpen className="w-4 h-4 text-[#58CC02]" />
          </div>
          <div className="text-2xl sm:text-3xl font-display font-extrabold text-main mt-2">
            {learnedCountForTarget}
            <span className="text-sm font-semibold text-muted"> / {targetVocab.length}</span>
          </div>
          <div className="text-xs text-muted mt-1">
            Total across languages: {state.learnedWordIds.length}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between text-xs font-bold uppercase text-muted">
            <span>Lessons Done</span>
            <Award className="w-4 h-4 text-[#58CC02]" />
          </div>
          <div className="text-2xl sm:text-3xl font-display font-extrabold text-main mt-2">
            {completedLessonsCount}
            <span className="text-sm font-semibold text-muted"> / {DAILY_LESSONS.length}</span>
          </div>
          <div className="text-xs text-muted mt-1">
            Quizzes taken: {state.quizHistory.length}
          </div>
        </Card>
      </div>

      {/* Daily Progress + Today's Lesson + Daily Word */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Daily Goal & Today's Lesson */}
        <Card className="lg:col-span-2 flex flex-col justify-between space-y-5">
          {/* Daily Goal Progress Bar */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-[#58CC02]" />
                <h2 className="text-base font-display font-extrabold text-main">
                  Daily Progress
                </h2>
              </div>
              <span className="text-xs font-bold text-[#46A302] dark:text-[#58CC02]">
                {todayActivity.minutesSpent} / {state.profile.dailyGoalMinutes} min ({dailyGoalPct}%)
              </span>
            </div>
            <div className="h-3 w-full rounded-full bg-elevated border border-theme overflow-hidden">
              <div
                className="h-full bg-[#58CC02] rounded-full transition-all duration-300"
                style={{ width: `${dailyGoalPct}%` }}
              />
            </div>
            <p className="text-xs text-muted mt-2">
              {dailyGoalPct >= 100
                ? 'Daily goal reached! Keep practicing to build momentum.'
                : `${Math.max(0, state.profile.dailyGoalMinutes - todayActivity.minutesSpent)} minutes remaining to hit today’s goal.`}
            </p>
          </div>

          {/* Today's Lesson Highlight */}
          <div className="p-4 sm:p-5 rounded-2xl bg-elevated border border-theme flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#58CC02] text-white text-[11px] font-bold">
                  Today’s Lesson • Day {todaysLesson.dayNumber}
                </span>
                <span className="text-xs font-semibold text-muted">
                  ~{todaysLesson.estimatedMinutes} min
                </span>
              </div>
              <h3 className="text-lg font-display font-extrabold text-main mt-2">
                {todaysLesson.title}
              </h3>
              <p className="text-xs sm:text-sm text-muted mt-0.5">
                {todaysLesson.subtitle}
              </p>
            </div>

            <Button
              size="md"
              className="shrink-0"
              onClick={() => openLearnSection('daily-lessons', todaysLesson.id)}
            >
              <Sparkles className="w-4 h-4" />
              {todaysLessonProgress?.completed
                ? 'Review Lesson'
                : todaysLessonProgress && todaysLessonProgress.currentStep > 0
                  ? `Resume +${todaysLesson.xpReward} XP`
                  : `START +${todaysLesson.xpReward} XP`}
            </Button>
          </div>
        </Card>

        {/* Daily Word Card */}
        {dailyWord && (
          <Card className="flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-full bg-soft-green text-[#2B6600] dark:text-[#D7F5B5] text-xs font-bold">
                Daily Word
              </span>
              <span className="text-xs font-semibold text-muted">
                {VOCAB_CATEGORIES.find((c) => c.id === dailyWord.category)?.label}
              </span>
            </div>

            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-2xl font-display font-extrabold text-main">
                    {dailyWord.word}
                  </h2>
                  {state.settings.showPhonetics && dailyWord.phonetic && (
                    <div className="text-xs text-muted font-mono mt-0.5">
                      {dailyWord.phonetic}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => speak(dailyWord.word)}
                  className="p-2.5 rounded-xl bg-elevated border border-theme text-[#46A302] dark:text-[#58CC02] hover:bg-soft-green/50 transition-colors cursor-pointer"
                  aria-label={`Listen to ${dailyWord.word}`}
                  title="Listen"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              <div className="text-base font-bold text-[#46A302] dark:text-[#58CC02] mt-2">
                {dailyWord.meaning}
              </div>

              <div className="mt-3 p-3 rounded-xl bg-app border border-theme space-y-1">
                <p className="text-xs font-medium text-main">{dailyWord.sentence}</p>
                <p className="text-xs text-muted">{dailyWord.sentenceTranslation}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <Button
                variant={dailyWordLearned ? 'secondary' : 'outline'}
                size="sm"
                className="flex-1"
                onClick={() => toggleLearnedWord(dailyWord.id)}
              >
                <Check className="w-3.5 h-3.5" />
                {dailyWordLearned ? 'Learned' : 'Mark Learned'}
              </Button>
              <button
                type="button"
                onClick={() => toggleFavoriteWord(dailyWord.id)}
                aria-label={dailyWordFav ? 'Remove from favorites' : 'Add to favorites'}
                className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                  dailyWordFav
                    ? 'bg-rose-500/10 border-rose-500/40 text-rose-500'
                    : 'bg-app border-theme text-muted hover:text-main'
                }`}
              >
                <Heart className={`w-4 h-4 ${dailyWordFav ? 'fill-current' : ''}`} />
              </button>
            </div>
          </Card>
        )}
      </div>

      {/* Weekly Activity Chart & Quick Practice Shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-display font-extrabold text-main">
                Weekly Activity
              </h2>
              <p className="text-xs text-muted">
                XP earned over the last 7 days from your recorded sessions
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => openLearnSection('vocabulary')}
            >
              Browse Vocab
            </Button>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis
                  dataKey="day"
                  tick={{ fill: axisColor, fontSize: 12 }}
                  axisLine={{ stroke: gridColor }}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: axisColor, fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: isDark ? 'rgba(88, 204, 2, 0.08)' : 'rgba(88, 204, 2, 0.1)' }}
                  contentStyle={{
                    backgroundColor: tooltipBg,
                    borderColor: gridColor,
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: isDark ? '#F3F7F1' : '#263238',
                  }}
                />
                <Bar
                  dataKey="xp"
                  name="XP Earned"
                  fill="#58CC02"
                  radius={[8, 8, 0, 0]}
                  maxBarSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="flex flex-col justify-between space-y-4">
          <div>
            <h2 className="text-lg font-display font-extrabold text-main">
              Quick Actions
            </h2>
            <p className="text-xs text-muted mt-0.5">
              Jump directly to any study mode.
            </p>
          </div>
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => openLearnSection('vocabulary')}
              className="w-full flex items-center justify-between p-3.5 rounded-xl bg-elevated border border-theme hover:border-[#58CC02]/60 text-left transition-colors cursor-pointer"
            >
              <div>
                <div className="text-sm font-bold text-main">Vocabulary Explorer</div>
                <div className="text-xs text-muted">{targetVocab.length} words & personal lists</div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#58CC02]" />
            </button>
            <button
              type="button"
              onClick={() => openPracticeSection('flashcards', { source: 'all' })}
              className="w-full flex items-center justify-between p-3.5 rounded-xl bg-elevated border border-theme hover:border-[#58CC02]/60 text-left transition-colors cursor-pointer"
            >
              <div>
                <div className="text-sm font-bold text-main">Flashcard Practice</div>
                <div className="text-xs text-muted">Review & mark words as known</div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#58CC02]" />
            </button>
            <button
              type="button"
              onClick={() => openQuizSection({ mode: 'mixed' })}
              className="w-full flex items-center justify-between p-3.5 rounded-xl bg-elevated border border-theme hover:border-[#58CC02]/60 text-left transition-colors cursor-pointer"
            >
              <div>
                <div className="text-sm font-bold text-main">Practice Quiz</div>
                <div className="text-xs text-muted">Test vocabulary & grammar</div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#58CC02]" />
            </button>
          </div>
        </Card>
      </div>

      {/* Interactive Learning Path */}
      <LearningPath />
    </div>
  );
};
