import React, { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Award,
  BookOpenCheck,
  CheckCircle2,
  Clock,
  Compass,
  Crown,
  Flame,
  GraduationCap,
  Lock,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  DAILY_LESSONS,
  GRAMMAR_CATEGORIES,
  VOCAB_CATEGORIES,
} from '../../data/languages';
import { ALL_VOCAB_CONCEPTS } from '../../data/vocab';
import {
  stripWordScope,
  useLexora,
  useTargetLanguageInfo,
} from '../../context/LexoraContext';
import { getLastNDaysKeys } from '../../services/storage';
import type { AchievementId, VocabCategoryId } from '../../types/lexora';
import { Card } from '../common/Card';

const ACHIEVEMENT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpenCheck,
  CheckCircle2,
  Sparkles,
  Crown,
  Flame,
  GraduationCap,
  Trophy,
  Compass,
};

export const ProgressSection: React.FC = () => {
  const {
    state,
    targetVocab,
    targetGrammarLessons,
    learnedCountForTarget,
    isWordLearned,
    getLessonProgress,
  } = useLexora();

  const targetLang = useTargetLanguageInfo();
  const isDark = state.settings.theme === 'dark';
  const [subView, setSubView] = useState<'analytics' | 'achievements'>('analytics');

  const completedLessonsCount = useMemo(
    () => DAILY_LESSONS.filter((l) => getLessonProgress(l.id)?.completed).length,
    [getLessonProgress]
  );

  const completedGrammarCount = useMemo(
    () =>
      targetGrammarLessons.filter((g) => state.completedGrammarIds.includes(g.id))
        .length,
    [targetGrammarLessons, state.completedGrammarIds]
  );

  const avgQuizScore = useMemo(() => {
    if (state.quizHistory.length === 0) return null;
    const sum = state.quizHistory.reduce((acc, q) => acc + q.accuracy, 0);
    return Math.round(sum / state.quizHistory.length);
  }, [state.quizHistory]);

  const totalMinutesTracked = useMemo(
    () =>
      Object.values(state.dailyActivity).reduce(
        (acc, rec) => acc + rec.minutesSpent,
        0
      ),
    [state.dailyActivity]
  );

  const weeklyChartData = useMemo(() => {
    const keys = getLastNDaysKeys(7);
    let cumulative = 0;
    return keys.map((key) => {
      const rec = state.dailyActivity[key];
      const xp = rec?.xpEarned ?? 0;
      cumulative += xp;
      const dayLabel = new Date(`${key}T00:00:00`).toLocaleDateString(undefined, {
        weekday: 'short',
      });
      return {
        day: dayLabel,
        xp,
        minutes: rec?.minutesSpent ?? 0,
        cumulativeXp: cumulative,
      };
    });
  }, [state.dailyActivity]);

  const categoryChartData = useMemo(() => {
    return VOCAB_CATEGORIES.map((cat) => {
      const items = targetVocab.filter((v) => v.category === cat.id);
      const learned = items.filter((v) => isWordLearned(v.id)).length;
      const pct = items.length > 0 ? Math.round((learned / items.length) * 100) : 0;
      return {
        name: cat.label.split(' ')[0],
        fullName: cat.label,
        learned,
        total: items.length,
        pct,
      };
    });
  }, [targetVocab, isWordLearned]);

  // Achievement progress calculation
  const achievementProgressMap = useMemo(() => {
    const learnedCategories = new Set<VocabCategoryId>();
    const conceptMap = new Map<string, VocabCategoryId>();
    ALL_VOCAB_CONCEPTS.forEach((c) => conceptMap.set(c.id, c.category));
    state.customWords.forEach((cw) => conceptMap.set(cw.id, cw.category));
    state.learnedWordIds.forEach((scoped) => {
      const { rawId } = stripWordScope(scoped);
      const cat = conceptMap.get(rawId);
      if (cat) learnedCategories.add(cat);
    });

    const map: Record<AchievementId, number> = {
      'first-lesson': Object.values(state.lessonProgress).filter((p) => p.completed).length,
      'first-quiz': state.quizHistory.length,
      'words-50': state.learnedWordIds.length,
      'words-100': state.learnedWordIds.length,
      'streak-7': state.longestStreak,
      'grammar-master': completedGrammarCount,
      'perfect-quiz': state.quizHistory.some((q) => q.accuracy === 100) ? 1 : 0,
      'vocab-explorer': learnedCategories.size,
    };
    return map;
  }, [state, completedGrammarCount]);

  const unlockedCount = Object.keys(state.unlockedAchievements).length;
  const axisColor = isDark ? '#A4B0A6' : '#849184';
  const gridColor = isDark ? '#344137' : '#E6EDE1';
  const tooltipBg = isDark ? '#202923' : '#FFFFFF';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-main">
            Progress & Achievements
          </h1>
          <p className="text-sm text-muted mt-0.5">
            Real-time analytics for {targetLang.name} calculated from your recorded learning activity.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-2xl bg-card border border-theme self-start">
          <button
            type="button"
            onClick={() => setSubView('analytics')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer ${
              subView === 'analytics' ? 'bg-[#58CC02] text-white' : 'text-muted hover:text-main'
            }`}
          >
            Analytics
          </button>
          <button
            type="button"
            onClick={() => setSubView('achievements')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold cursor-pointer ${
              subView === 'achievements' ? 'bg-[#58CC02] text-white' : 'text-muted hover:text-main'
            }`}
          >
            <Award className="w-4 h-4" />
            Achievements ({unlockedCount}/{ACHIEVEMENTS.length})
          </button>
        </div>
      </div>

      {subView === 'analytics' ? (
        <>
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <div className="text-xs font-bold uppercase text-muted">Total XP</div>
              <div className="text-2xl font-display font-extrabold text-[#46A302] dark:text-[#58CC02] mt-1">
                {state.xp}
              </div>
              <div className="text-xs text-muted mt-1">
                Words learned: {learnedCountForTarget}/{targetVocab.length}
              </div>
            </Card>

            <Card>
              <div className="text-xs font-bold uppercase text-muted">Consistency</div>
              <div className="text-2xl font-display font-extrabold text-main mt-1 flex items-center gap-1.5">
                <Flame className="w-5 h-5 text-amber-500" />
                {state.currentStreak}d
              </div>
              <div className="text-xs text-muted mt-1">Longest: {state.longestStreak} days</div>
            </Card>

            <Card>
              <div className="text-xs font-bold uppercase text-muted">Lessons & Grammar</div>
              <div className="text-2xl font-display font-extrabold text-main mt-1">
                {completedLessonsCount}/{DAILY_LESSONS.length}
              </div>
              <div className="text-xs text-muted mt-1">
                Grammar: {completedGrammarCount}/{GRAMMAR_CATEGORIES.length} topics
              </div>
            </Card>

            <Card>
              <div className="text-xs font-bold uppercase text-muted">Quiz Performance</div>
              <div className="text-2xl font-display font-extrabold text-main mt-1">
                {avgQuizScore !== null ? `${avgQuizScore}%` : '—'}
              </div>
              <div className="text-xs text-muted mt-1 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {totalMinutesTracked} min tracked • {state.quizHistory.length} quizzes
              </div>
            </Card>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <Card>
              <h2 className="text-base font-display font-extrabold text-main mb-1">
                Weekly Activity (XP & Minutes)
              </h2>
              <p className="text-xs text-muted mb-4">Last 7 days from recorded sessions</p>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyChartData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                    <XAxis dataKey="day" tick={{ fill: axisColor, fontSize: 12 }} tickLine={false} />
                    <YAxis allowDecimals={false} tick={{ fill: axisColor, fontSize: 12 }} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: tooltipBg,
                        borderColor: gridColor,
                        borderRadius: '12px',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="xp" name="XP Earned" fill="#58CC02" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card>
              <h2 className="text-base font-display font-extrabold text-main mb-1">
                7-Day Cumulative XP Trend
              </h2>
              <p className="text-xs text-muted mb-4">Total XP momentum across the week</p>
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weeklyChartData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                    <XAxis dataKey="day" tick={{ fill: axisColor, fontSize: 12 }} tickLine={false} />
                    <YAxis allowDecimals={false} tick={{ fill: axisColor, fontSize: 12 }} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: tooltipBg,
                        borderColor: gridColor,
                        borderRadius: '12px',
                        fontSize: '12px',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="cumulativeXp"
                      name="Cumulative XP"
                      stroke="#58CC02"
                      fill="#58CC02"
                      fillOpacity={0.2}
                      strokeWidth={2.5}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>

          {/* Category-wise Vocabulary Progress */}
          <Card>
            <h2 className="text-base font-display font-extrabold text-main mb-1">
              Category-Wise Vocabulary Mastery
            </h2>
            <p className="text-xs text-muted mb-4">
              Percentage of words learned per category in {targetLang.name}
            </p>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryChartData} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: axisColor, fontSize: 11 }} tickLine={false} />
                  <YAxis domain={[0, 100]} tick={{ fill: axisColor, fontSize: 12 }} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: tooltipBg,
                      borderColor: gridColor,
                      borderRadius: '12px',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="pct" name="Mastery %" fill="#46A302" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ACHIEVEMENTS.map((ach) => {
            const unlockedAt = state.unlockedAchievements[ach.id];
            const isUnlocked = Boolean(unlockedAt);
            const currentVal = Math.min(
              ach.targetCount,
              achievementProgressMap[ach.id] ?? 0
            );
            const pct = Math.round((currentVal / ach.targetCount) * 100);
            const Icon = ACHIEVEMENT_ICONS[ach.iconName] ?? Award;

            return (
              <Card
                key={ach.id}
                className={`flex items-start gap-4 ${
                  isUnlocked ? 'border-[#58CC02]/50 bg-elevated/40' : 'opacity-85'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                    isUnlocked
                      ? 'bg-[#58CC02] text-white shadow-sm'
                      : 'bg-elevated border border-theme text-muted'
                  }`}
                >
                  {isUnlocked ? <Icon className="w-6 h-6" /> : <Lock className="w-5 h-5" />}
                </div>

                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-display font-extrabold text-main">
                      {ach.title}
                    </h3>
                    <span className="text-xs font-bold text-[#46A302] dark:text-[#58CC02] shrink-0">
                      +{ach.xpReward} XP
                    </span>
                  </div>
                  <p className="text-xs text-muted">{ach.description}</p>

                  {isUnlocked ? (
                    <div className="text-[11px] font-bold text-[#46A302] dark:text-[#58CC02]">
                      Unlocked on {new Date(unlockedAt).toLocaleDateString()}
                    </div>
                  ) : (
                    <div className="space-y-1 pt-1">
                      <div className="flex justify-between text-[11px] font-semibold text-muted">
                        <span>Progress</span>
                        <span>
                          {currentVal} / {ach.targetCount}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-elevated overflow-hidden">
                        <div
                          className="h-full bg-[#58CC02] rounded-full"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};
