import React, { useState } from 'react';
import { Bell, Flame, Moon, Sparkles, Sun, Volume2 } from 'lucide-react';
import { LANGUAGES } from '../../data/languages';
import { useLexora } from '../../context/LexoraContext';
import type {
  DailyGoalMinutes,
  LanguageCode,
  ProficiencyLevel,
} from '../../types/lexora';
import { Button } from '../common/Button';
import { Card } from '../common/Card';

export const ProfileSettingsSection: React.FC = () => {
  const {
    state,
    updateProfile,
    updateSettings,
    toggleTheme,
    resetAllProgress,
  } = useLexora();

  const [confirmReset, setConfirmReset] = useState(false);
  const isDark = state.settings.theme === 'dark';

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-main">
          Profile & Settings
        </h1>
        <p className="text-sm text-muted mt-0.5">
          Update your language pair, learning goals, and app preferences without losing progress.
        </p>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-3">
        <Card padding="sm">
          <div className="text-[11px] font-bold uppercase text-muted">Total XP</div>
          <div className="text-xl font-display font-extrabold text-[#46A302] dark:text-[#58CC02] mt-1 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            {state.xp}
          </div>
        </Card>
        <Card padding="sm">
          <div className="text-[11px] font-bold uppercase text-muted">Streak</div>
          <div className="text-xl font-display font-extrabold text-main mt-1 flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-amber-500" />
            {state.currentStreak}d
          </div>
        </Card>
        <Card padding="sm">
          <div className="text-[11px] font-bold uppercase text-muted">Words</div>
          <div className="text-xl font-display font-extrabold text-main mt-1">
            {state.learnedWordIds.length}
          </div>
        </Card>
      </div>

      {/* Profile Preferences */}
      <Card className="space-y-4">
        <h2 className="text-base font-display font-extrabold text-main">
          Learner Profile
        </h2>

        <div>
          <label htmlFor="profile-name" className="block text-xs font-bold uppercase text-muted mb-1.5">
            Display Name
          </label>
          <input
            id="profile-name"
            type="text"
            value={state.profile.displayName}
            onChange={(e) => updateProfile({ displayName: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl bg-app border border-theme text-sm text-main focus:outline-none focus:ring-2 focus:ring-[#58CC02]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="profile-native" className="block text-xs font-bold uppercase text-muted mb-1.5">
              Native Language
            </label>
            <select
              id="profile-native"
              value={state.profile.nativeLanguage}
              onChange={(e) =>
                updateProfile({ nativeLanguage: e.target.value as LanguageCode })
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-app border border-theme text-sm text-main focus:outline-none focus:ring-2 focus:ring-[#58CC02]"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.name} ({l.nativeName})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="profile-target" className="block text-xs font-bold uppercase text-muted mb-1.5">
              Target Language
            </label>
            <select
              id="profile-target"
              value={state.profile.targetLanguage}
              onChange={(e) =>
                updateProfile({ targetLanguage: e.target.value as LanguageCode })
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-app border border-theme text-sm text-main focus:outline-none focus:ring-2 focus:ring-[#58CC02]"
            >
              {LANGUAGES.filter((l) => l.code !== state.profile.nativeLanguage).map((l) => (
                <option key={l.code} value={l.code}>
                  {l.name} ({l.nativeName})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="profile-level" className="block text-xs font-bold uppercase text-muted mb-1.5">
              Proficiency Level
            </label>
            <select
              id="profile-level"
              value={state.profile.proficiencyLevel}
              onChange={(e) =>
                updateProfile({ proficiencyLevel: e.target.value as ProficiencyLevel })
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-app border border-theme text-sm text-main focus:outline-none focus:ring-2 focus:ring-[#58CC02]"
            >
              {(['Beginner', 'Intermediate', 'Advanced'] as ProficiencyLevel[]).map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="profile-goal" className="block text-xs font-bold uppercase text-muted mb-1.5">
              Daily Learning Goal
            </label>
            <select
              id="profile-goal"
              value={state.profile.dailyGoalMinutes}
              onChange={(e) =>
                updateProfile({
                  dailyGoalMinutes: Number(e.target.value) as DailyGoalMinutes,
                })
              }
              className="w-full px-3.5 py-2.5 rounded-xl bg-app border border-theme text-sm text-main focus:outline-none focus:ring-2 focus:ring-[#58CC02]"
            >
              {([5, 10, 15, 20] as DailyGoalMinutes[]).map((m) => (
                <option key={m} value={m}>
                  {m} minutes / day
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* App Settings */}
      <Card className="space-y-4">
        <h2 className="text-base font-display font-extrabold text-main">
          App & Learning Settings
        </h2>

        <div className="flex items-center justify-between gap-3 py-2 border-b border-theme">
          <div>
            <div className="text-sm font-bold text-main">Theme Appearance</div>
            <div className="text-xs text-muted">
              Currently using {isDark ? 'Dark' : 'Light'} theme (persisted in LocalStorage)
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={toggleTheme}>
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            Switch to {isDark ? 'Light' : 'Dark'}
          </Button>
        </div>

        {[
          {
            key: 'showPhonetics' as const,
            label: 'Show Phonetic Guides',
            desc: 'Display pronunciation guides under vocabulary and flashcards.',
            icon: Sparkles,
          },
          {
            key: 'autoPlayAudio' as const,
            label: 'Auto-Play Audio',
            desc: 'Automatically play pronunciation when opening supported items.',
            icon: Volume2,
          },
          {
            key: 'dailyReminderEnabled' as const,
            label: 'Daily Study Reminder',
            desc: 'Track daily goal reminder preference.',
            icon: Bell,
          },
          {
            key: 'notificationsEnabled' as const,
            label: 'In-App XP & Achievement Alerts',
            desc: 'Show floating XP toasts and achievement unlock modals.',
            icon: Bell,
          },
        ].map((setting) => {
          const Icon = setting.icon;
          const enabled = state.settings[setting.key];
          return (
            <div
              key={setting.key}
              className="flex items-center justify-between gap-3 py-2 border-b border-theme last:border-b-0"
            >
              <div className="flex items-start gap-2.5">
                <Icon className="w-4 h-4 text-[#58CC02] mt-0.5 shrink-0" />
                <div>
                  <div className="text-sm font-bold text-main">{setting.label}</div>
                  <div className="text-xs text-muted">{setting.desc}</div>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={enabled}
                onClick={() => updateSettings({ [setting.key]: !enabled })}
                className={`w-11 h-6 rounded-full transition-colors p-0.5 cursor-pointer shrink-0 ${
                  enabled ? 'bg-[#58CC02]' : 'bg-elevated border border-theme'
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                    enabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          );
        })}
      </Card>

      {/* Reset Progress */}
      <Card className="border-red-500/30 space-y-3">
        <div className="text-sm font-bold text-main">Reset Progress & Restart Onboarding</div>
        <p className="text-xs text-muted">
          Permanently clear all saved preferences, XP, vocabulary lists, quiz history, and achievements from LocalStorage.
        </p>
        {!confirmReset ? (
          <Button variant="danger" size="sm" onClick={() => setConfirmReset(true)}>
            Reset All Data
          </Button>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="danger"
              size="sm"
              onClick={() => {
                setConfirmReset(false);
                resetAllProgress();
              }}
            >
              Confirm Reset
            </Button>
            <Button variant="outline" size="sm" onClick={() => setConfirmReset(false)}>
              Cancel
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
};
