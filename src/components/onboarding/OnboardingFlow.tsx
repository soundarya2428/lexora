import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Globe2,
  GraduationCap,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import { LANGUAGES } from '../../data/languages';
import { useLexora } from '../../context/LexoraContext';
import type {
  DailyGoalMinutes,
  LanguageCode,
  ProficiencyLevel,
} from '../../types/lexora';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { LexoraLogo } from '../common/LexoraLogo';

const TOTAL_STEPS = 4;

const LEVELS: {
  id: ProficiencyLevel;
  title: string;
  subtitle: string;
}[] = [
  {
    id: 'Beginner',
    title: 'Beginner',
    subtitle: 'Starting fresh with core words, greetings, and simple sentences.',
  },
  {
    id: 'Intermediate',
    title: 'Intermediate',
    subtitle: 'Comfortable with basics and ready for real conversations and grammar.',
  },
  {
    id: 'Advanced',
    title: 'Advanced',
    subtitle: 'Refining fluency, nuanced vocabulary, and natural expression.',
  },
];

const DAILY_GOALS: { minutes: DailyGoalMinutes; label: string; tag: string }[] = [
  { minutes: 5, label: '5 minutes / day', tag: 'Casual' },
  { minutes: 10, label: '10 minutes / day', tag: 'Steady' },
  { minutes: 15, label: '15 minutes / day', tag: 'Committed' },
  { minutes: 20, label: '20 minutes / day', tag: 'Intense' },
];

export const OnboardingFlow: React.FC = () => {
  const { state, completeOnboarding, toggleTheme } = useLexora();

  const [step, setStep] = useState(0);
  const [displayName, setDisplayName] = useState(state.profile.displayName || '');
  const [nameError, setNameError] = useState('');
  const [nativeLanguage, setNativeLanguage] = useState<LanguageCode>(
    state.profile.nativeLanguage
  );
  const [targetLanguage, setTargetLanguage] = useState<LanguageCode>(
    state.profile.targetLanguage === state.profile.nativeLanguage
      ? 'es'
      : state.profile.targetLanguage
  );
  const [proficiencyLevel, setProficiencyLevel] = useState<ProficiencyLevel>(
    state.profile.proficiencyLevel
  );
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState<DailyGoalMinutes>(
    state.profile.dailyGoalMinutes
  );

  const handleSelectNative = (code: LanguageCode) => {
    setNativeLanguage(code);
    if (code === targetLanguage) {
      const nextFallback = LANGUAGES.find((l) => l.code !== code)?.code ?? 'es';
      setTargetLanguage(nextFallback);
    }
  };

  const handleNext = () => {
    if (step === 0) {
      const trimmed = displayName.trim();
      if (trimmed.length < 2) {
        setNameError('Please enter your name (at least 2 characters) to personalize your journey.');
        return;
      }
      setNameError('');
    }
    if (step < TOTAL_STEPS - 1) {
      setStep((s) => s + 1);
    } else {
      completeOnboarding({
        displayName: displayName.trim(),
        nativeLanguage,
        targetLanguage,
        proficiencyLevel,
        dailyGoalMinutes,
      });
    }
  };

  const handleBack = () => {
    if (step > 0) setStep((s) => s - 1);
  };

  const progressPct = ((step + 1) / TOTAL_STEPS) * 100;
  const isDark = state.settings.theme === 'dark';

  return (
    <div className="min-h-screen bg-app flex flex-col justify-between px-4 py-6 sm:px-6 lg:px-8">
      {/* Top Bar */}
      <header className="max-w-3xl w-full mx-auto flex items-center justify-between gap-4">
        <LexoraLogo size="md" showTagline />
        <button
          type="button"
          onClick={toggleTheme}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-card border border-theme text-xs font-semibold text-main hover:bg-elevated transition-colors cursor-pointer"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun className="w-4 h-4 text-[#58CC02]" /> : <Moon className="w-4 h-4 text-[#46A302]" />}
          <span className="hidden sm:inline">{isDark ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
      </header>

      {/* Main Onboarding Card */}
      <main className="max-w-3xl w-full mx-auto my-6">
        {/* Progress Header */}
        <div className="mb-5">
          <div className="flex items-center justify-between text-xs font-semibold text-muted mb-2">
            <span>
              Step {step + 1} of {TOTAL_STEPS}
            </span>
            <span>{Math.round(progressPct)}% Complete</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-card border border-theme overflow-hidden">
            <motion.div
              className="h-full bg-[#58CC02] rounded-full"
              initial={false}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.25 }}
            />
          </div>
        </div>

        <Card padding="lg" className="overflow-hidden">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="step-0"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-soft-green text-[#2B6600] dark:text-[#D7F5B5] text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  Welcome to LEXORA
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-main">
                    Discover Words. Unlock Worlds.
                  </h1>
                  <p className="text-sm sm:text-base text-muted mt-2 leading-relaxed">
                    Build lasting language habits through structured daily lessons, flashcards,
                    grammar guides, pronunciation practice, and interactive quizzes.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { title: 'Guided Path', desc: 'Daily lessons & clear milestones' },
                    { title: 'Active Practice', desc: 'Flashcards, audio & quizzes' },
                    { title: 'Real Progress', desc: 'XP, streaks & mistake review' },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="p-3.5 rounded-xl bg-elevated border border-theme"
                    >
                      <div className="text-sm font-bold text-main">{item.title}</div>
                      <div className="text-xs text-muted mt-1">{item.desc}</div>
                    </div>
                  ))}
                </div>

                <div>
                  <label
                    htmlFor="onboarding-name"
                    className="block text-sm font-semibold text-main mb-2"
                  >
                    What should we call you?
                  </label>
                  <input
                    id="onboarding-name"
                    type="text"
                    value={displayName}
                    onChange={(e) => {
                      setDisplayName(e.target.value);
                      if (nameError) setNameError('');
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleNext();
                    }}
                    placeholder="Enter your name (e.g., Maya)"
                    maxLength={40}
                    className="w-full px-4 py-3 rounded-xl bg-app border border-theme text-main placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-[#58CC02]"
                  />
                  {nameError && (
                    <p className="text-xs font-medium text-red-500 mt-2" role="alert">
                      {nameError}
                    </p>
                  )}
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-soft-green text-[#46A302] dark:text-[#D7F5B5] flex items-center justify-center">
                    <Globe2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-display font-extrabold text-main">
                      Choose your native language
                    </h2>
                    <p className="text-sm text-muted">
                      Translations and explanations will appear in this language.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {LANGUAGES.map((lang) => {
                    const selected = nativeLanguage === lang.code;
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => handleSelectNative(lang.code)}
                        className={`flex items-center justify-between p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                          selected
                            ? 'border-[#58CC02] bg-soft-green/45 ring-2 ring-[#58CC02]/30'
                            : 'border-theme bg-app hover:bg-elevated'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-10 h-10 rounded-xl bg-card border border-theme flex items-center justify-center text-xs font-extrabold text-main shrink-0">
                            {lang.shortCode}
                          </span>
                          <div className="min-w-0">
                            <div className="text-sm font-bold text-main">{lang.name}</div>
                            <div className="text-xs text-muted truncate">{lang.nativeName}</div>
                          </div>
                        </div>
                        {selected && (
                          <span className="w-6 h-6 rounded-full bg-[#58CC02] text-white flex items-center justify-center shrink-0">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-soft-green text-[#46A302] dark:text-[#D7F5B5] flex items-center justify-center">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-display font-extrabold text-main">
                      What do you want to learn?
                    </h2>
                    <p className="text-sm text-muted">
                      You can switch or explore additional languages anytime in Profile.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {LANGUAGES.map((lang) => {
                    const isNative = lang.code === nativeLanguage;
                    const selected = targetLanguage === lang.code;
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        disabled={isNative}
                        onClick={() => setTargetLanguage(lang.code)}
                        className={`flex items-start justify-between p-4 rounded-2xl border text-left transition-all ${
                          isNative
                            ? 'opacity-45 cursor-not-allowed border-theme bg-app'
                            : selected
                              ? 'border-[#58CC02] bg-soft-green/45 ring-2 ring-[#58CC02]/30 cursor-pointer'
                              : 'border-theme bg-app hover:bg-elevated cursor-pointer'
                        }`}
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <span className="w-10 h-10 rounded-xl bg-card border border-theme flex items-center justify-center text-xs font-extrabold text-main shrink-0">
                            {lang.shortCode}
                          </span>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold text-main">{lang.name}</span>
                              <span className="text-xs font-medium text-[#46A302] dark:text-[#58CC02]">
                                {lang.greeting}
                              </span>
                            </div>
                            <p className="text-xs text-muted mt-0.5 line-clamp-2">
                              {isNative ? 'Selected as your native language' : lang.description}
                            </p>
                          </div>
                        </div>
                        {selected && !isNative && (
                          <span className="w-6 h-6 rounded-full bg-[#58CC02] text-white flex items-center justify-center shrink-0 ml-2">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <GraduationCap className="w-5 h-5 text-[#58CC02]" />
                    <h2 className="text-lg sm:text-xl font-display font-extrabold text-main">
                      Your current proficiency level
                    </h2>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {LEVELS.map((lvl) => {
                      const selected = proficiencyLevel === lvl.id;
                      return (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => setProficiencyLevel(lvl.id)}
                          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                            selected
                              ? 'border-[#58CC02] bg-soft-green/45 ring-2 ring-[#58CC02]/30'
                              : 'border-theme bg-app hover:bg-elevated'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-main">{lvl.title}</span>
                            {selected && (
                              <span className="w-5 h-5 rounded-full bg-[#58CC02] text-white flex items-center justify-center">
                                <Check className="w-3 h-3" />
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-muted mt-1.5 leading-relaxed">{lvl.subtitle}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Clock className="w-5 h-5 text-[#58CC02]" />
                    <h2 className="text-lg sm:text-xl font-display font-extrabold text-main">
                      Daily learning goal
                    </h2>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {DAILY_GOALS.map((goal) => {
                      const selected = dailyGoalMinutes === goal.minutes;
                      return (
                        <button
                          key={goal.minutes}
                          type="button"
                          onClick={() => setDailyGoalMinutes(goal.minutes)}
                          className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                            selected
                              ? 'border-[#58CC02] bg-soft-green/45 ring-2 ring-[#58CC02]/30'
                              : 'border-theme bg-app hover:bg-elevated'
                          }`}
                        >
                          <div className="text-base font-extrabold text-main">
                            {goal.minutes} min
                          </div>
                          <div className="text-xs text-muted mt-0.5">{goal.tag}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer Navigation */}
          <div className="mt-8 pt-5 border-t border-theme flex items-center justify-between gap-3">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={step === 0}
              className={step === 0 ? 'invisible' : ''}
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>

            <Button onClick={handleNext} size="lg">
              {step === TOTAL_STEPS - 1 ? 'Start Learning' : 'Continue'}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </Card>
      </main>

      <footer className="max-w-3xl w-full mx-auto text-center text-xs text-muted">
        All progress is saved locally in your browser.
      </footer>
    </div>
  );
};
