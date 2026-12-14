import type {
  AchievementId,
  DailyActivityRecord,
  DailyGoalMinutes,
  LanguageCode,
  LexoraState,
  ProficiencyLevel,
  ThemeMode,
} from '../types/lexora';

const STORAGE_KEY = 'lexora_app_state_v1';
const CURRENT_VERSION = 1;

export interface StorageAdapter {
  load(): LexoraState;
  save(state: LexoraState): void;
  clear(): LexoraState;
}

export function getTodayKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getLastNDaysKeys(days: number): string[] {
  const keys: string[] = [];
  const today = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    keys.push(getTodayKey(d));
  }
  return keys;
}

export function getDayDifference(fromDateKey: string, toDateKey: string): number {
  const from = new Date(`${fromDateKey}T00:00:00`);
  const to = new Date(`${toDateKey}T00:00:00`);
  const diffMs = to.getTime() - from.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export function createInitialState(): LexoraState {
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-color-scheme: dark)').matches;

  return {
    version: CURRENT_VERSION,
    profile: {
      displayName: '',
      nativeLanguage: 'en',
      targetLanguage: 'es',
      proficiencyLevel: 'Beginner',
      dailyGoalMinutes: 10,
      onboardingComplete: false,
      createdAt: new Date().toISOString(),
    },
    settings: {
      theme: prefersDark ? 'dark' : 'light',
      notificationsEnabled: true,
      dailyReminderEnabled: true,
      autoPlayAudio: false,
      showPhonetics: true,
    },
    xp: 0,
    awardedEventIds: [],
    learnedWordIds: [],
    favoriteWordIds: [],
    needPracticeWordIds: [],
    customWords: [],
    customLists: [],
    completedGrammarIds: [],
    lessonProgress: {},
    quizHistory: [],
    incorrectAnswers: [],
    unlockedAchievements: {} as Record<AchievementId, string>,
    dailyActivity: {},
    currentStreak: 0,
    longestStreak: 0,
    lastActiveDate: null,
    pronunciationAttempts: 0,
  };
}

const VALID_LANGUAGES: LanguageCode[] = ['en', 'fr', 'es', 'de', 'ja', 'ko', 'it'];
const VALID_LEVELS: ProficiencyLevel[] = ['Beginner', 'Intermediate', 'Advanced'];
const VALID_GOALS: DailyGoalMinutes[] = [5, 10, 15, 20];
const VALID_THEMES: ThemeMode[] = ['light', 'dark'];

function uniqueStrings(input: unknown): string[] {
  if (!Array.isArray(input)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of input) {
    if (typeof item === 'string' && item.trim() && !seen.has(item)) {
      seen.add(item);
      result.push(item);
    }
  }
  return result;
}

export function sanitizeState(raw: unknown): LexoraState {
  const fallback = createInitialState();
  if (!raw || typeof raw !== 'object') {
    return fallback;
  }

  const obj = raw as Record<string, unknown>;
  const rawProfile =
    obj.profile && typeof obj.profile === 'object'
      ? (obj.profile as Record<string, unknown>)
      : {};
  const rawSettings =
    obj.settings && typeof obj.settings === 'object'
      ? (obj.settings as Record<string, unknown>)
      : {};

  const nativeLang = VALID_LANGUAGES.includes(rawProfile.nativeLanguage as LanguageCode)
    ? (rawProfile.nativeLanguage as LanguageCode)
    : fallback.profile.nativeLanguage;
  let targetLang = VALID_LANGUAGES.includes(rawProfile.targetLanguage as LanguageCode)
    ? (rawProfile.targetLanguage as LanguageCode)
    : fallback.profile.targetLanguage;
  if (targetLang === nativeLang) {
    targetLang = nativeLang === 'en' ? 'es' : 'en';
  }

  const level = VALID_LEVELS.includes(rawProfile.proficiencyLevel as ProficiencyLevel)
    ? (rawProfile.proficiencyLevel as ProficiencyLevel)
    : fallback.profile.proficiencyLevel;

  const dailyGoal = VALID_GOALS.includes(rawProfile.dailyGoalMinutes as DailyGoalMinutes)
    ? (rawProfile.dailyGoalMinutes as DailyGoalMinutes)
    : fallback.profile.dailyGoalMinutes;

  const theme = VALID_THEMES.includes(rawSettings.theme as ThemeMode)
    ? (rawSettings.theme as ThemeMode)
    : fallback.settings.theme;

  const dailyActivity: Record<string, DailyActivityRecord> = {};
  if (obj.dailyActivity && typeof obj.dailyActivity === 'object') {
    for (const [key, val] of Object.entries(obj.dailyActivity as Record<string, unknown>)) {
      if (val && typeof val === 'object') {
        const rec = val as Record<string, unknown>;
        dailyActivity[key] = {
          date: key,
          xpEarned: typeof rec.xpEarned === 'number' && rec.xpEarned >= 0 ? rec.xpEarned : 0,
          minutesSpent:
            typeof rec.minutesSpent === 'number' && rec.minutesSpent >= 0
              ? rec.minutesSpent
              : 0,
          wordsLearned:
            typeof rec.wordsLearned === 'number' && rec.wordsLearned >= 0
              ? rec.wordsLearned
              : 0,
          lessonsCompleted:
            typeof rec.lessonsCompleted === 'number' && rec.lessonsCompleted >= 0
              ? rec.lessonsCompleted
              : 0,
          quizzesCompleted:
            typeof rec.quizzesCompleted === 'number' && rec.quizzesCompleted >= 0
              ? rec.quizzesCompleted
              : 0,
        };
      }
    }
  }

  const unlockedAchievements: Record<string, string> = {};
  if (obj.unlockedAchievements && typeof obj.unlockedAchievements === 'object') {
    for (const [k, v] of Object.entries(obj.unlockedAchievements as Record<string, unknown>)) {
      if (typeof v === 'string') {
        unlockedAchievements[k] = v;
      }
    }
  }

  const lastActiveDate = typeof obj.lastActiveDate === 'string' ? obj.lastActiveDate : null;
  let currentStreak =
    typeof obj.currentStreak === 'number' && obj.currentStreak >= 0
      ? obj.currentStreak
      : 0;
  if (lastActiveDate) {
    const diff = getDayDifference(lastActiveDate, getTodayKey());
    if (diff > 1) {
      currentStreak = 0;
    }
  }

  return {
    version: CURRENT_VERSION,
    profile: {
      displayName:
        typeof rawProfile.displayName === 'string' ? rawProfile.displayName : '',
      nativeLanguage: nativeLang,
      targetLanguage: targetLang,
      proficiencyLevel: level,
      dailyGoalMinutes: dailyGoal,
      onboardingComplete: Boolean(rawProfile.onboardingComplete),
      createdAt:
        typeof rawProfile.createdAt === 'string'
          ? rawProfile.createdAt
          : fallback.profile.createdAt,
    },
    settings: {
      theme,
      notificationsEnabled:
        typeof rawSettings.notificationsEnabled === 'boolean'
          ? rawSettings.notificationsEnabled
          : true,
      dailyReminderEnabled:
        typeof rawSettings.dailyReminderEnabled === 'boolean'
          ? rawSettings.dailyReminderEnabled
          : true,
      autoPlayAudio:
        typeof rawSettings.autoPlayAudio === 'boolean'
          ? rawSettings.autoPlayAudio
          : false,
      showPhonetics:
        typeof rawSettings.showPhonetics === 'boolean'
          ? rawSettings.showPhonetics
          : true,
    },
    xp: typeof obj.xp === 'number' && obj.xp >= 0 ? obj.xp : 0,
    awardedEventIds: uniqueStrings(obj.awardedEventIds),
    learnedWordIds: uniqueStrings(obj.learnedWordIds),
    favoriteWordIds: uniqueStrings(obj.favoriteWordIds),
    needPracticeWordIds: uniqueStrings(obj.needPracticeWordIds),
    customWords: Array.isArray(obj.customWords) ? obj.customWords : [],
    customLists: Array.isArray(obj.customLists) ? obj.customLists : [],
    completedGrammarIds: uniqueStrings(obj.completedGrammarIds),
    lessonProgress:
      obj.lessonProgress && typeof obj.lessonProgress === 'object'
        ? (obj.lessonProgress as LexoraState['lessonProgress'])
        : {},
    quizHistory: Array.isArray(obj.quizHistory) ? obj.quizHistory : [],
    incorrectAnswers: Array.isArray(obj.incorrectAnswers) ? obj.incorrectAnswers : [],
    unlockedAchievements: unlockedAchievements as Record<AchievementId, string>,
    dailyActivity,
    currentStreak,
    longestStreak:
      typeof obj.longestStreak === 'number' && obj.longestStreak >= currentStreak
        ? obj.longestStreak
        : currentStreak,
    lastActiveDate,
    pronunciationAttempts:
      typeof obj.pronunciationAttempts === 'number' && obj.pronunciationAttempts >= 0
        ? obj.pronunciationAttempts
        : 0,
  };
}

class LocalStorageService implements StorageAdapter {
  load(): LexoraState {
    if (typeof window === 'undefined') {
      return createInitialState();
    }
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return createInitialState();
      }
      const parsed: unknown = JSON.parse(raw);
      return sanitizeState(parsed);
    } catch {
      return createInitialState();
    }
  }

  save(state: LexoraState): void {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors gracefully
    }
  }

  clear(): LexoraState {
    const fresh = createInitialState();
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage access errors
      }
    }
    return fresh;
  }
}

export const storageService: StorageAdapter = new LocalStorageService();

export function recordActivity(
  state: LexoraState,
  delta: Partial<Omit<DailyActivityRecord, 'date'>>
): LexoraState {
  const today = getTodayKey();
  const existing = state.dailyActivity[today] ?? {
    date: today,
    xpEarned: 0,
    minutesSpent: 0,
    wordsLearned: 0,
    lessonsCompleted: 0,
    quizzesCompleted: 0,
  };

  const updatedRecord: DailyActivityRecord = {
    date: today,
    xpEarned: existing.xpEarned + (delta.xpEarned ?? 0),
    minutesSpent: existing.minutesSpent + (delta.minutesSpent ?? 0),
    wordsLearned: existing.wordsLearned + (delta.wordsLearned ?? 0),
    lessonsCompleted: existing.lessonsCompleted + (delta.lessonsCompleted ?? 0),
    quizzesCompleted: existing.quizzesCompleted + (delta.quizzesCompleted ?? 0),
  };

  let nextStreak = state.currentStreak;
  if (state.lastActiveDate !== today) {
    if (!state.lastActiveDate) {
      nextStreak = 1;
    } else {
      const diff = getDayDifference(state.lastActiveDate, today);
      nextStreak = diff === 1 ? state.currentStreak + 1 : 1;
    }
  } else if (nextStreak === 0) {
    nextStreak = 1;
  }

  return {
    ...state,
    dailyActivity: {
      ...state.dailyActivity,
      [today]: updatedRecord,
    },
    currentStreak: nextStreak,
    longestStreak: Math.max(state.longestStreak, nextStreak),
    lastActiveDate: today,
  };
}

export function awardXpOnce(
  state: LexoraState,
  eventId: string,
  xpAmount: number,
  minutesSpent = 0
): { state: LexoraState; awarded: boolean } {
  if (state.awardedEventIds.includes(eventId) || xpAmount <= 0) {
    if (minutesSpent > 0) {
      return {
        state: recordActivity(state, { minutesSpent }),
        awarded: false,
      };
    }
    return { state, awarded: false };
  }

  const withEvent: LexoraState = {
    ...state,
    xp: state.xp + xpAmount,
    awardedEventIds: [...state.awardedEventIds, eventId],
  };

  return {
    state: recordActivity(withEvent, { xpEarned: xpAmount, minutesSpent }),
    awarded: true,
  };
}
