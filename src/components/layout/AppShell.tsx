import React, { useState } from 'react';
import {
  BarChart3,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Flame,
  Home,
  Layers,
  Mic,
  Moon,
  RotateCcw,
  Sparkles,
  Sun,
  Target,
  User,
} from 'lucide-react';
import { useLexora, useTargetLanguageInfo } from '../../context/LexoraContext';
import type { LearnSubTab, NavTab, PracticeSubTab } from '../../types/lexora';
import { LexoraLogo } from '../common/LexoraLogo';

interface NavItemConfig {
  id: NavTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItemConfig[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'learn', label: 'Learn', icon: BookOpen },
  { id: 'practice', label: 'Practice', icon: Layers },
  { id: 'quiz', label: 'Quiz', icon: Target },
  { id: 'progress', label: 'Progress', icon: BarChart3 },
  { id: 'profile', label: 'Profile', icon: User },
];

const LEARN_SUBTABS: { id: LearnSubTab; label: string }[] = [
  { id: 'daily-lessons', label: 'Daily Lessons' },
  { id: 'vocabulary', label: 'Vocabulary' },
  { id: 'grammar', label: 'Grammar' },
];

const PRACTICE_SUBTABS: {
  id: PracticeSubTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'flashcards', label: 'Flashcards', icon: Layers },
  { id: 'pronunciation', label: 'Pronunciation', icon: Mic },
  { id: 'revision', label: 'Revision', icon: RotateCcw },
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    state,
    activeTab,
    setActiveTab,
    learnSubTab,
    setLearnSubTab,
    practiceSubTab,
    setPracticeSubTab,
    toggleTheme,
  } = useLexora();
  const targetLang = useTargetLanguageInfo();
  const [tabletCollapsed, setTabletCollapsed] = useState(true);
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);

  const isDark = state.settings.theme === 'dark';

  // Effective sidebar collapse: on md (<lg) controlled by tabletCollapsed, on lg+ controlled by desktopCollapsed
  const sidebarWidthClass = `${
    tabletCollapsed ? 'md:w-20' : 'md:w-64'
  } ${desktopCollapsed ? 'lg:w-20' : 'lg:w-64'}`;

  const labelVisibilityClass = `${tabletCollapsed ? 'md:hidden' : 'md:block'} ${
    desktopCollapsed ? 'lg:hidden' : 'lg:block'
  }`;

  return (
    <div className="min-h-screen bg-app text-main flex flex-col md:flex-row">
      {/* Desktop & Tablet Sidebar */}
      <aside
        className={`hidden md:flex flex-col shrink-0 bg-card border-r border-theme sticky top-0 h-screen transition-all duration-200 z-30 ${sidebarWidthClass}`}
        aria-label="Primary Navigation"
      >
        {/* Brand Header */}
        <div className="p-4 flex items-center justify-between border-b border-theme min-h-[72px]">
          <div className="overflow-hidden">
            <div className={`${tabletCollapsed ? 'md:hidden' : 'md:block'} ${desktopCollapsed ? 'lg:hidden' : 'lg:block'}`}>
              <LexoraLogo size="sm" showTagline />
            </div>
            <div className={`${tabletCollapsed ? 'md:block' : 'md:hidden'} ${desktopCollapsed ? 'lg:block' : 'lg:hidden'}`}>
              <LexoraLogo size="sm" collapsed />
            </div>
          </div>

          {/* Tablet collapse button */}
          <button
            type="button"
            onClick={() => setTabletCollapsed((c) => !c)}
            className="md:inline-flex lg:hidden p-1.5 rounded-lg text-muted hover:text-main hover:bg-elevated transition-colors cursor-pointer"
            aria-label={tabletCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={tabletCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {tabletCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>

          {/* Desktop collapse button */}
          <button
            type="button"
            onClick={() => setDesktopCollapsed((c) => !c)}
            className="hidden lg:inline-flex p-1.5 rounded-lg text-muted hover:text-main hover:bg-elevated transition-colors cursor-pointer"
            aria-label={desktopCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={desktopCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {desktopCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Active Language & Stats Summary */}
        <div className={`px-3 pt-4 pb-2 ${labelVisibilityClass}`}>
          <div className="p-3 rounded-2xl bg-elevated border border-theme space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
                Learning
              </span>
              <span className="px-2 py-0.5 rounded-md bg-soft-green text-[#2B6600] dark:text-[#D7F5B5] text-[11px] font-extrabold">
                {targetLang.shortCode}
              </span>
            </div>
            <div className="text-sm font-bold text-main truncate">
              {targetLang.name} <span className="text-muted font-normal">({targetLang.nativeName})</span>
            </div>
            <div className="flex items-center justify-between pt-1 border-t border-theme text-xs font-bold">
              <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                <Flame className="w-3.5 h-3.5" />
                {state.currentStreak}d streak
              </span>
              <span className="inline-flex items-center gap-1 text-[#46A302] dark:text-[#58CC02]">
                <Sparkles className="w-3.5 h-3.5" />
                {state.xp} XP
              </span>
            </div>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-3 py-3 space-y-1.5 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                title={item.label}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold text-sm transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#58CC02] text-white shadow-sm'
                    : 'text-muted hover:text-main hover:bg-elevated'
                } ${tabletCollapsed ? 'md:justify-center' : 'md:justify-start'} ${
                  desktopCollapsed ? 'lg:justify-center' : 'lg:justify-start'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span className={`truncate ${labelVisibilityClass}`}>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Theme & Profile Bar */}
        <div className="p-3 border-t border-theme space-y-2">
          <button
            type="button"
            onClick={toggleTheme}
            title={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-muted hover:text-main hover:bg-elevated transition-colors cursor-pointer ${
              tabletCollapsed ? 'md:justify-center' : 'md:justify-start'
            } ${desktopCollapsed ? 'lg:justify-center' : 'lg:justify-start'}`}
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-[#58CC02] shrink-0" />
            ) : (
              <Moon className="w-4 h-4 text-[#46A302] shrink-0" />
            )}
            <span className={labelVisibilityClass}>
              {isDark ? 'Light Mode' : 'Dark Mode'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center gap-2.5 p-2 rounded-xl hover:bg-elevated transition-colors text-left cursor-pointer ${
              tabletCollapsed ? 'md:justify-center' : 'md:justify-start'
            } ${desktopCollapsed ? 'lg:justify-center' : 'lg:justify-start'}`}
          >
            <div className="w-8 h-8 rounded-full bg-soft-green text-[#2B6600] dark:text-[#D7F5B5] flex items-center justify-center font-extrabold text-xs shrink-0">
              {(state.profile.displayName || 'L').charAt(0).toUpperCase()}
            </div>
            <div className={`min-w-0 ${labelVisibilityClass}`}>
              <div className="text-xs font-bold text-main truncate">
                {state.profile.displayName || 'Learner'}
              </div>
              <div className="text-[11px] text-muted truncate">
                {state.profile.proficiencyLevel} • {state.profile.dailyGoalMinutes}m/day
              </div>
            </div>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Top Header */}
        <header className="md:hidden sticky top-0 z-30 bg-card/95 backdrop-blur-sm border-b border-theme px-4 py-3 flex items-center justify-between gap-2">
          <LexoraLogo size="sm" />
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-elevated border border-theme text-xs font-bold text-main">
              {targetLang.shortCode}
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-elevated border border-theme text-xs font-bold text-amber-600 dark:text-amber-400">
              <Flame className="w-3.5 h-3.5" />
              {state.currentStreak}
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-soft-green text-xs font-bold text-[#2B6600] dark:text-[#D7F5B5]">
              <Sparkles className="w-3.5 h-3.5" />
              {state.xp}
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-elevated border border-theme text-main cursor-pointer"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-4 h-4 text-[#58CC02]" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Sub-navigation bar for LEARN and PRACTICE */}
        {(activeTab === 'learn' || activeTab === 'practice') && (
          <div className="bg-card/80 backdrop-blur-xs border-b border-theme sticky top-[57px] md:top-0 z-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-2 overflow-x-auto">
              {activeTab === 'learn' &&
                LEARN_SUBTABS.map((sub) => {
                  const active = learnSubTab === sub.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setLearnSubTab(sub.id)}
                      className={`px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                        active
                          ? 'bg-[#58CC02] text-white shadow-xs'
                          : 'bg-elevated text-muted hover:text-main'
                      }`}
                    >
                      {sub.label}
                    </button>
                  );
                })}

              {activeTab === 'practice' &&
                PRACTICE_SUBTABS.map((sub) => {
                  const active = practiceSubTab === sub.id;
                  const SubIcon = sub.icon;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setPracticeSubTab(sub.id)}
                      className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                        active
                          ? 'bg-[#58CC02] text-white shadow-xs'
                          : 'bg-elevated text-muted hover:text-main'
                      }`}
                    >
                      <SubIcon className="w-3.5 h-3.5" />
                      {sub.label}
                    </button>
                  );
                })}
            </div>
          </div>
        )}

        {/* Active Screen Content */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-7 pb-24 md:pb-10">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-card/95 backdrop-blur-md border-t border-theme grid grid-cols-6 px-1 py-1.5"
        aria-label="Mobile Navigation"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition-colors cursor-pointer ${
                isActive ? 'text-[#58CC02]' : 'text-muted hover:text-main'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-bold mt-0.5 truncate max-w-full px-0.5">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
