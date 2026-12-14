import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  ACHIEVEMENTS,
  DAILY_LESSONS,
  GRAMMAR_CATEGORIES,
  LANGUAGE_MAP,
  VOCAB_CATEGORIES,
} from '../data/languages';
import { getGrammarLessonsForLanguage, getGrammarLessonsForPair } from '../data/grammar';
import { ALL_VOCAB_CONCEPTS, resolveAllVocab } from '../data/vocab';
import { speakText } from '../services/speech';
import {
  awardXpOnce,
  getTodayKey,
  recordActivity,
  storageService,
} from '../services/storage';
import type {
  AchievementDefinition,
  AchievementId,
  CustomVocabList,
  CustomVocabWord,
  DailyActivityRecord,
  DailyGoalMinutes,
  DailyLessonProgress,
  GrammarLesson,
  IncorrectQuizItem,
  LanguageCode,
  LearnSubTab,
  LexoraState,
  NavTab,
  PracticeSubTab,
  ProficiencyLevel,
  QuizAttempt,
  ResolvedVocabItem,
  ThemeMode,
  UserProfile,
  UserSettings,
  VocabCategoryId,
} from '../types/lexora';

export interface XpNotification {
  id: string;
  amount: number;
  label: string;
}

export interface FlashcardPreset {
  source: 'all' | 'category' | 'favorites' | 'need-practice' | 'custom-list';
  category?: VocabCategoryId;
  listId?: string;
}

export interface QuizPreset {
  mode: 'mixed' | 'vocabulary' | 'grammar' | 'mistakes' | 'category';
  category?: VocabCategoryId;
}

interface OnboardingPayload {
  displayName: string;
  nativeLanguage: LanguageCode;
  targetLanguage: LanguageCode;
  proficiencyLevel: ProficiencyLevel;
  dailyGoalMinutes: DailyGoalMinutes;
}

interface CustomWordPayload {
  word: string;
  meaning: string;
  phonetic: string;
  sentence: string;
  sentenceTranslation: string;
  category: VocabCategoryId;
  listIds?: string[];
}

interface LexoraContextValue {
  state: LexoraState;
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  learnSubTab: LearnSubTab;
  setLearnSubTab: (sub: LearnSubTab) => void;
  practiceSubTab: PracticeSubTab;
  setPracticeSubTab: (sub: PracticeSubTab) => void;
  activeLessonId: string | null;
  setActiveLessonId: (lessonId: string | null) => void;
  flashcardPreset: FlashcardPreset;
  setFlashcardPreset: (preset: FlashcardPreset) => void;
  quizPreset: QuizPreset;
  setQuizPreset: (preset: QuizPreset) => void;
  openLearnSection: (sub: LearnSubTab, lessonId?: string) => void;
  openPracticeSection: (sub: PracticeSubTab, preset?: FlashcardPreset) => void;
  openQuizSection: (preset?: QuizPreset) => void;

  // Derived data for active language
  targetVocab: ResolvedVocabItem[];
  targetGrammarLessons: GrammarLesson[];
  todayActivity: DailyActivityRecord;
  learnedCountForTarget: number;
  isWordLearned: (wordId: string) => boolean;
  isWordFavorite: (wordId: string) => boolean;
  isWordNeedPractice: (wordId: string) => boolean;
  getLessonProgress: (lessonId: string) => DailyLessonProgress | undefined;

  // Notifications
  xpToast: XpNotification | null;
  dismissXpToast: () => void;
  unlockedBanner: AchievementDefinition | null;
  dismissUnlockedBanner: () => void;

  // Actions
  completeOnboarding: (payload: OnboardingPayload) => void;
  updateProfile: (partial: Partial<UserProfile>) => void;
  updateSettings: (partial: Partial<UserSettings>) => void;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  resetAllProgress: () => void;

  toggleLearnedWord: (wordId: string) => void;
  toggleFavoriteWord: (wordId: string) => void;
  markWordKnown: (wordId: string) => void;
  markWordNeedPractice: (wordId: string) => void;
  clearWordNeedPractice: (wordId: string) => void;

  addCustomWord: (payload: CustomWordPayload) => CustomVocabWord;
  updateCustomWord: (wordId: string, partial: Partial<CustomWordPayload>) => void;
  deleteCustomWord: (wordId: string) => void;
  createCustomList: (name: string, description: string) => CustomVocabList;
  deleteCustomList: (listId: string) => void;
  toggleWordInList: (wordId: string, listId: string) => void;

  completeGrammarLesson: (lessonId: string) => boolean;
  updateLessonStep: (lessonId: string, stepIndex: number, markCompleted?: boolean) => void;
  completeDailyLesson: (lessonId: string, xpReward: number, minutesSpent: number) => boolean;

  recordQuizAttempt: (
    attempt: Omit<QuizAttempt, 'id' | 'date'>,
    mistakes: Omit<IncorrectQuizItem, 'id' | 'timestamp'>[]
  ) => void;
  resolveIncorrectAnswer: (mistakeId: string) => void;
  incrementPronunciationAttempt: (minutesSpent?: number) => void;
  speak: (text: string, lang?: LanguageCode, rate?: number) => Promise<void>;
}

const LexoraContext = createContext<LexoraContextValue | null>(null);

export function scopeWordId(language: LanguageCode, wordId: string): string {
  if (wordId.includes(':')) return wordId;
  return `${language}:${wordId}`;
}

export function stripWordScope(scopedId: string): { lang: string | null; rawId: string } {
  const idx = scopedId.indexOf(':');
  if (idx === -1) return { lang: null, rawId: scopedId };
  return { lang: scopedId.slice(0, idx), rawId: scopedId.slice(idx + 1) };
}

function evaluateAchievements(inputState: LexoraState): {
  nextState: LexoraState;
  newlyUnlocked: AchievementDefinition[];
} {
  let current = inputState;
  const newlyUnlocked: AchievementDefinition[] = [];
  const nowIso = new Date().toISOString();

  const completedLessonsCount = Object.values(current.lessonProgress).filter(
    (p) => p.completed
  ).length;
  const completedQuizzesCount = current.quizHistory.length;
  const totalLearnedWords = current.learnedWordIds.length;
  const hasPerfectQuiz = current.quizHistory.some((q) => q.accuracy === 100);

  // Count distinct categories where at least 1 word has been learned
  const learnedCategories = new Set<VocabCategoryId>();
  const conceptCategoryMap = new Map<string, VocabCategoryId>();
  for (const c of ALL_VOCAB_CONCEPTS) {
    conceptCategoryMap.set(c.id, c.category);
  }
  for (const cw of current.customWords) {
    conceptCategoryMap.set(cw.id, cw.category);
  }
  for (const scoped of current.learnedWordIds) {
    const { rawId } = stripWordScope(scoped);
    const cat = conceptCategoryMap.get(rawId);
    if (cat) learnedCategories.add(cat);
  }

  // Grammar master: all 6 categories completed in the current target language
  const targetGrammar = getGrammarLessonsForLanguage(current.profile.targetLanguage);
  const completedTargetGrammarCats = new Set(
    targetGrammar
      .filter((g) => current.completedGrammarIds.includes(g.id))
      .map((g) => g.category)
  );

  const checks: Record<AchievementId, boolean> = {
    'first-lesson': completedLessonsCount >= 1,
    'first-quiz': completedQuizzesCount >= 1,
    'words-50': totalLearnedWords >= 50,
    'words-100': totalLearnedWords >= 100,
    'streak-7': current.longestStreak >= 7,
    'grammar-master': completedTargetGrammarCats.size >= GRAMMAR_CATEGORIES.length,
    'perfect-quiz': hasPerfectQuiz,
    'vocab-explorer': learnedCategories.size >= VOCAB_CATEGORIES.length,
  };

  for (const ach of ACHIEVEMENTS) {
    if (!current.unlockedAchievements[ach.id] && checks[ach.id]) {
      const unlockedMap = {
        ...current.unlockedAchievements,
        [ach.id]: nowIso,
      };
      current = {
        ...current,
        unlockedAchievements: unlockedMap,
      };
      const awarded = awardXpOnce(current, `achievement:${ach.id}`, ach.xpReward);
      current = awarded.state;
      newlyUnlocked.push(ach);
    }
  }

  return { nextState: current, newlyUnlocked };
}

export const LexoraProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<LexoraState>(() => storageService.load());
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [learnSubTab, setLearnSubTab] = useState<LearnSubTab>('daily-lessons');
  const [practiceSubTab, setPracticeSubTab] = useState<PracticeSubTab>('flashcards');
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [flashcardPreset, setFlashcardPreset] = useState<FlashcardPreset>({ source: 'all' });
  const [quizPreset, setQuizPreset] = useState<QuizPreset>({ mode: 'mixed' });

  const [xpToast, setXpToast] = useState<XpNotification | null>(null);
  const [unlockedQueue, setUnlockedQueue] = useState<AchievementDefinition[]>([]);
  const prevUnlockedKeysRef = React.useRef<Set<string>>(
    new Set(Object.keys(state.unlockedAchievements))
  );

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (state.settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.settings.theme]);

  // Queue newly unlocked achievements outside React state updater
  useEffect(() => {
    const currentKeys = Object.keys(state.unlockedAchievements);
    if (currentKeys.length === 0) {
      prevUnlockedKeysRef.current = new Set();
      return;
    }
    const newlyAdded = currentKeys.filter((k) => !prevUnlockedKeysRef.current.has(k));
    if (newlyAdded.length > 0) {
      const defs = ACHIEVEMENTS.filter((a) => newlyAdded.includes(a.id));
      if (defs.length > 0) {
        setUnlockedQueue((q) => [...q, ...defs]);
      }
      prevUnlockedKeysRef.current = new Set(currentKeys);
    }
  }, [state.unlockedAchievements]);

  // Persist to LocalStorage on every state update
  useEffect(() => {
    storageService.save(state);
  }, [state]);

  // Auto-dismiss XP toast
  useEffect(() => {
    if (!xpToast) return;
    const timer = window.setTimeout(() => setXpToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [xpToast]);

  const showXpNotification = useCallback((amount: number, label: string) => {
    if (amount <= 0) return;
    setXpToast({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      amount,
      label,
    });
  }, []);

  const updateWithAchievementCheck = useCallback(
    (updater: (prev: LexoraState) => LexoraState, xpToastInfo?: { amount: number; label: string }) => {
      setState((prev) => {
        const updated = updater(prev);
        const { nextState } = evaluateAchievements(updated);
        return nextState;
      });
      if (xpToastInfo && xpToastInfo.amount > 0) {
        showXpNotification(xpToastInfo.amount, xpToastInfo.label);
      }
    },
    [showXpNotification]
  );

  const openLearnSection = useCallback((sub: LearnSubTab, lessonId?: string) => {
    setActiveTab('learn');
    setLearnSubTab(sub);
    if (lessonId) {
      setActiveLessonId(lessonId);
    }
  }, []);

  const openPracticeSection = useCallback((sub: PracticeSubTab, preset?: FlashcardPreset) => {
    setActiveTab('practice');
    setPracticeSubTab(sub);
    if (preset) {
      setFlashcardPreset(preset);
    }
  }, []);

  const openQuizSection = useCallback((preset?: QuizPreset) => {
    setActiveTab('quiz');
    if (preset) {
      setQuizPreset(preset);
    }
  }, []);

  const completeOnboarding = useCallback((payload: OnboardingPayload) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        displayName: payload.displayName.trim(),
        nativeLanguage: payload.nativeLanguage,
        targetLanguage: payload.targetLanguage,
        proficiencyLevel: payload.proficiencyLevel,
        dailyGoalMinutes: payload.dailyGoalMinutes,
        onboardingComplete: true,
      },
    }));
    setActiveTab('home');
  }, []);

  const updateProfile = useCallback((partial: Partial<UserProfile>) => {
    setState((prev) => {
      const nextNative = partial.nativeLanguage ?? prev.profile.nativeLanguage;
      let nextTarget = partial.targetLanguage ?? prev.profile.targetLanguage;
      if (nextNative === nextTarget) {
        nextTarget = nextNative === 'en' ? 'es' : 'en';
      }
      return {
        ...prev,
        profile: {
          ...prev.profile,
          ...partial,
          nativeLanguage: nextNative,
          targetLanguage: nextTarget,
        },
      };
    });
  }, []);

  const updateSettings = useCallback((partial: Partial<UserSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...partial,
      },
    }));
  }, []);

  const setTheme = useCallback(
    (theme: ThemeMode) => updateSettings({ theme }),
    [updateSettings]
  );

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        theme: prev.settings.theme === 'dark' ? 'light' : 'dark',
      },
    }));
  }, []);

  const resetAllProgress = useCallback(() => {
    const fresh = storageService.clear();
    prevUnlockedKeysRef.current = new Set();
    setState(fresh);
    setActiveTab('home');
    setActiveLessonId(null);
    setXpToast(null);
    setUnlockedQueue([]);
  }, []);

  const targetLang = state.profile.targetLanguage;
  const nativeLang = state.profile.nativeLanguage;

  const targetVocab = useMemo(
    () => resolveAllVocab(targetLang, nativeLang, state.customWords),
    [targetLang, nativeLang, state.customWords]
  );

  const targetGrammarLessons = useMemo(
    () => getGrammarLessonsForPair(targetLang, nativeLang),
    [targetLang, nativeLang]
  );

  const todayKey = getTodayKey();
  const todayActivity: DailyActivityRecord = state.dailyActivity[todayKey] ?? {
    date: todayKey,
    xpEarned: 0,
    minutesSpent: 0,
    wordsLearned: 0,
    lessonsCompleted: 0,
    quizzesCompleted: 0,
  };

  const isWordLearned = useCallback(
    (wordId: string) =>
      state.learnedWordIds.includes(scopeWordId(targetLang, wordId)) ||
      state.learnedWordIds.includes(wordId),
    [state.learnedWordIds, targetLang]
  );

  const isWordFavorite = useCallback(
    (wordId: string) =>
      state.favoriteWordIds.includes(scopeWordId(targetLang, wordId)) ||
      state.favoriteWordIds.includes(wordId),
    [state.favoriteWordIds, targetLang]
  );

  const isWordNeedPractice = useCallback(
    (wordId: string) =>
      state.needPracticeWordIds.includes(scopeWordId(targetLang, wordId)) ||
      state.needPracticeWordIds.includes(wordId),
    [state.needPracticeWordIds, targetLang]
  );

  const learnedCountForTarget = useMemo(
    () => targetVocab.filter((item) => isWordLearned(item.id)).length,
    [targetVocab, isWordLearned]
  );

  const getLessonProgress = useCallback(
    (lessonId: string): DailyLessonProgress | undefined => {
      const scopedKey = `${targetLang}:${lessonId}`;
      return state.lessonProgress[scopedKey] ?? state.lessonProgress[lessonId];
    },
    [state.lessonProgress, targetLang]
  );

  const toggleLearnedWord = useCallback(
    (wordId: string) => {
      const scoped = scopeWordId(targetLang, wordId);
      let gainedXp = 0;

      updateWithAchievementCheck((prev) => {
        const already =
          prev.learnedWordIds.includes(scoped) || prev.learnedWordIds.includes(wordId);
        if (already) {
          return {
            ...prev,
            learnedWordIds: prev.learnedWordIds.filter((id) => id !== scoped && id !== wordId),
          };
        }

        let next: LexoraState = {
          ...prev,
          learnedWordIds: [...prev.learnedWordIds, scoped],
          needPracticeWordIds: prev.needPracticeWordIds.filter(
            (id) => id !== scoped && id !== wordId
          ),
        };
        next = recordActivity(next, { wordsLearned: 1, minutesSpent: 1 });
        const awarded = awardXpOnce(next, `word:${scoped}`, 5);
        if (awarded.awarded) gainedXp = 5;
        return awarded.state;
      });

      if (gainedXp > 0) {
        showXpNotification(gainedXp, 'Word learned');
      }
    },
    [targetLang, updateWithAchievementCheck, showXpNotification]
  );

  const toggleFavoriteWord = useCallback(
    (wordId: string) => {
      const scoped = scopeWordId(targetLang, wordId);
      setState((prev) => {
        const exists =
          prev.favoriteWordIds.includes(scoped) || prev.favoriteWordIds.includes(wordId);
        return {
          ...prev,
          favoriteWordIds: exists
            ? prev.favoriteWordIds.filter((id) => id !== scoped && id !== wordId)
            : [...prev.favoriteWordIds, scoped],
        };
      });
    },
    [targetLang]
  );

  const markWordKnown = useCallback(
    (wordId: string) => {
      const scoped = scopeWordId(targetLang, wordId);
      let gainedXp = 0;

      updateWithAchievementCheck((prev) => {
        const alreadyLearned =
          prev.learnedWordIds.includes(scoped) || prev.learnedWordIds.includes(wordId);
        let next: LexoraState = {
          ...prev,
          learnedWordIds: alreadyLearned ? prev.learnedWordIds : [...prev.learnedWordIds, scoped],
          needPracticeWordIds: prev.needPracticeWordIds.filter(
            (id) => id !== scoped && id !== wordId
          ),
        };
        if (!alreadyLearned) {
          next = recordActivity(next, { wordsLearned: 1, minutesSpent: 1 });
        }
        const awarded = awardXpOnce(next, `word:${scoped}`, 5);
        if (awarded.awarded) gainedXp = 5;
        return awarded.state;
      });

      if (gainedXp > 0) {
        showXpNotification(gainedXp, 'Mastered via flashcard');
      }
    },
    [targetLang, updateWithAchievementCheck, showXpNotification]
  );

  const markWordNeedPractice = useCallback(
    (wordId: string) => {
      const scoped = scopeWordId(targetLang, wordId);
      setState((prev) => {
        const exists =
          prev.needPracticeWordIds.includes(scoped) ||
          prev.needPracticeWordIds.includes(wordId);
        if (exists) return prev;
        return recordActivity(
          {
            ...prev,
            needPracticeWordIds: [...prev.needPracticeWordIds, scoped],
          },
          { minutesSpent: 1 }
        );
      });
    },
    [targetLang]
  );

  const clearWordNeedPractice = useCallback(
    (wordId: string) => {
      const scoped = scopeWordId(targetLang, wordId);
      setState((prev) => ({
        ...prev,
        needPracticeWordIds: prev.needPracticeWordIds.filter(
          (id) => id !== scoped && id !== wordId
        ),
      }));
    },
    [targetLang]
  );

  const addCustomWord = useCallback(
    (payload: CustomWordPayload): CustomVocabWord => {
      const created: CustomVocabWord = {
        id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        targetLanguage: targetLang,
        nativeLanguage: nativeLang,
        category: payload.category,
        word: payload.word.trim(),
        meaning: payload.meaning.trim(),
        phonetic: payload.phonetic.trim(),
        sentence: payload.sentence.trim(),
        sentenceTranslation: payload.sentenceTranslation.trim(),
        listIds: payload.listIds ?? [],
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        customWords: [created, ...prev.customWords],
      }));
      return created;
    },
    [targetLang, nativeLang]
  );

  const updateCustomWord = useCallback(
    (wordId: string, partial: Partial<CustomWordPayload>) => {
      setState((prev) => ({
        ...prev,
        customWords: prev.customWords.map((cw) =>
          cw.id === wordId
            ? {
                ...cw,
                ...partial,
                word: partial.word !== undefined ? partial.word.trim() : cw.word,
                meaning: partial.meaning !== undefined ? partial.meaning.trim() : cw.meaning,
                phonetic: partial.phonetic !== undefined ? partial.phonetic.trim() : cw.phonetic,
                sentence: partial.sentence !== undefined ? partial.sentence.trim() : cw.sentence,
                sentenceTranslation:
                  partial.sentenceTranslation !== undefined
                    ? partial.sentenceTranslation.trim()
                    : cw.sentenceTranslation,
              }
            : cw
        ),
      }));
    },
    []
  );

  const deleteCustomWord = useCallback(
    (wordId: string) => {
      const scoped = scopeWordId(targetLang, wordId);
      setState((prev) => ({
        ...prev,
        customWords: prev.customWords.filter((cw) => cw.id !== wordId),
        learnedWordIds: prev.learnedWordIds.filter((id) => id !== wordId && id !== scoped),
        favoriteWordIds: prev.favoriteWordIds.filter((id) => id !== wordId && id !== scoped),
        needPracticeWordIds: prev.needPracticeWordIds.filter(
          (id) => id !== wordId && id !== scoped
        ),
      }));
    },
    [targetLang]
  );

  const createCustomList = useCallback((name: string, description: string): CustomVocabList => {
    const newList: CustomVocabList = {
      id: `list-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: name.trim(),
      description: description.trim(),
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      customLists: [newList, ...prev.customLists],
    }));
    return newList;
  }, []);

  const deleteCustomList = useCallback((listId: string) => {
    setState((prev) => ({
      ...prev,
      customLists: prev.customLists.filter((l) => l.id !== listId),
      customWords: prev.customWords.map((cw) => ({
        ...cw,
        listIds: cw.listIds.filter((id) => id !== listId),
      })),
    }));
  }, []);

  const toggleWordInList = useCallback((wordId: string, listId: string) => {
    setState((prev) => ({
      ...prev,
      customWords: prev.customWords.map((cw) => {
        if (cw.id !== wordId) return cw;
        const exists = cw.listIds.includes(listId);
        return {
          ...cw,
          listIds: exists
            ? cw.listIds.filter((id) => id !== listId)
            : [...cw.listIds, listId],
        };
      }),
    }));
  }, []);

  const completeGrammarLesson = useCallback(
    (lessonId: string): boolean => {
      let wasAwarded = false;
      updateWithAchievementCheck((prev) => {
        const already = prev.completedGrammarIds.includes(lessonId);
        let next: LexoraState = {
          ...prev,
          completedGrammarIds: already
            ? prev.completedGrammarIds
            : [...prev.completedGrammarIds, lessonId],
        };
        const res = awardXpOnce(next, `grammar:${lessonId}`, 15, 3);
        wasAwarded = res.awarded;
        return res.state;
      });
      if (wasAwarded) {
        showXpNotification(15, 'Grammar lesson mastered');
      }
      return wasAwarded;
    },
    [updateWithAchievementCheck, showXpNotification]
  );

  const updateLessonStep = useCallback(
    (lessonId: string, stepIndex: number, markCompleted = false) => {
      const scopedKey = `${targetLang}:${lessonId}`;
      setState((prev) => {
        const existing = prev.lessonProgress[scopedKey] ?? {
          lessonId: scopedKey,
          currentStep: 0,
          completedSteps: [],
          completed: false,
          lastUpdated: new Date().toISOString(),
        };
        const completedSteps =
          markCompleted && !existing.completedSteps.includes(stepIndex)
            ? [...existing.completedSteps, stepIndex]
            : existing.completedSteps;

        return {
          ...prev,
          lessonProgress: {
            ...prev.lessonProgress,
            [scopedKey]: {
              ...existing,
              currentStep: stepIndex,
              completedSteps,
              lastUpdated: new Date().toISOString(),
            },
          },
        };
      });
    },
    [targetLang]
  );

  const completeDailyLesson = useCallback(
    (lessonId: string, xpReward: number, minutesSpent: number): boolean => {
      const scopedKey = `${targetLang}:${lessonId}`;
      let wasAwarded = false;
      const lessonMeta = DAILY_LESSONS.find((l) => l.id === lessonId);

      updateWithAchievementCheck((prev) => {
        const existing = prev.lessonProgress[scopedKey];
        const alreadyCompleted = Boolean(existing?.completed);

        let next: LexoraState = {
          ...prev,
          lessonProgress: {
            ...prev.lessonProgress,
            [scopedKey]: {
              lessonId: scopedKey,
              currentStep: 4,
              completedSteps: [0, 1, 2, 3, 4],
              completed: true,
              completedAt: existing?.completedAt ?? new Date().toISOString(),
              lastUpdated: new Date().toISOString(),
            },
          },
        };

        if (!alreadyCompleted) {
          next = recordActivity(next, { lessonsCompleted: 1 });
        }

        const res = awardXpOnce(next, `lesson:${scopedKey}`, xpReward, minutesSpent);
        wasAwarded = res.awarded;
        return res.state;
      });

      if (wasAwarded) {
        showXpNotification(
          xpReward,
          lessonMeta ? `Completed: ${lessonMeta.title}` : 'Daily lesson completed'
        );
      }
      return wasAwarded;
    },
    [targetLang, updateWithAchievementCheck, showXpNotification]
  );

  const recordQuizAttempt = useCallback(
    (
      attempt: Omit<QuizAttempt, 'id' | 'date'>,
      mistakes: Omit<IncorrectQuizItem, 'id' | 'timestamp'>[]
    ) => {
      const nowIso = new Date().toISOString();
      const attemptId = `quiz-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const fullAttempt: QuizAttempt = {
        ...attempt,
        id: attemptId,
        date: nowIso,
      };
      const newMistakes: IncorrectQuizItem[] = mistakes.map((m, i) => ({
        ...m,
        id: `mistake-${Date.now()}-${i}`,
        timestamp: nowIso,
      }));

      updateWithAchievementCheck((prev) => {
        let next: LexoraState = {
          ...prev,
          quizHistory: [fullAttempt, ...prev.quizHistory].slice(0, 100),
          incorrectAnswers: [...newMistakes, ...prev.incorrectAnswers].slice(0, 150),
        };
        const minutes = Math.max(1, Math.round(attempt.durationSeconds / 60));
        next = recordActivity(next, { quizzesCompleted: 1, minutesSpent: minutes });
        const awarded = awardXpOnce(next, `quiz:${attemptId}`, attempt.xpEarned, 0);
        return awarded.state;
      });

      if (attempt.xpEarned > 0) {
        showXpNotification(attempt.xpEarned, 'Quiz completed');
      }
    },
    [updateWithAchievementCheck, showXpNotification]
  );

  const resolveIncorrectAnswer = useCallback((mistakeId: string) => {
    setState((prev) => ({
      ...prev,
      incorrectAnswers: prev.incorrectAnswers.filter((m) => m.id !== mistakeId),
    }));
  }, []);

  const incrementPronunciationAttempt = useCallback((minutesSpent = 1) => {
    setState((prev) => {
      const next = recordActivity(
        {
          ...prev,
          pronunciationAttempts: prev.pronunciationAttempts + 1,
        },
        { minutesSpent }
      );
      return next;
    });
  }, []);

  const speak = useCallback(
    (text: string, lang?: LanguageCode, rate = 0.95) =>
      speakText(text, lang ?? targetLang, rate),
    [targetLang]
  );

  const value: LexoraContextValue = {
    state,
    activeTab,
    setActiveTab,
    learnSubTab,
    setLearnSubTab,
    practiceSubTab,
    setPracticeSubTab,
    activeLessonId,
    setActiveLessonId,
    flashcardPreset,
    setFlashcardPreset,
    quizPreset,
    setQuizPreset,
    openLearnSection,
    openPracticeSection,
    openQuizSection,
    targetVocab,
    targetGrammarLessons,
    todayActivity,
    learnedCountForTarget,
    isWordLearned,
    isWordFavorite,
    isWordNeedPractice,
    getLessonProgress,
    xpToast,
    dismissXpToast: () => setXpToast(null),
    unlockedBanner: unlockedQueue[0] ?? null,
    dismissUnlockedBanner: () => setUnlockedQueue((q) => q.slice(1)),
    completeOnboarding,
    updateProfile,
    updateSettings,
    setTheme,
    toggleTheme,
    resetAllProgress,
    toggleLearnedWord,
    toggleFavoriteWord,
    markWordKnown,
    markWordNeedPractice,
    clearWordNeedPractice,
    addCustomWord,
    updateCustomWord,
    deleteCustomWord,
    createCustomList,
    deleteCustomList,
    toggleWordInList,
    completeGrammarLesson,
    updateLessonStep,
    completeDailyLesson,
    recordQuizAttempt,
    resolveIncorrectAnswer,
    incrementPronunciationAttempt,
    speak,
  };

  return <LexoraContext.Provider value={value}>{children}</LexoraContext.Provider>;
};

export function useLexora(): LexoraContextValue {
  const ctx = useContext(LexoraContext);
  if (!ctx) {
    throw new Error('useLexora must be used within a LexoraProvider');
  }
  return ctx;
}

export function useTargetLanguageInfo() {
  const { state } = useLexora();
  return LANGUAGE_MAP[state.profile.targetLanguage];
}

export function useNativeLanguageInfo() {
  const { state } = useLexora();
  return LANGUAGE_MAP[state.profile.nativeLanguage];
}
