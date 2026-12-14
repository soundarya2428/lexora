export type LanguageCode = 'en' | 'fr' | 'es' | 'de' | 'ja' | 'ko' | 'it';

export type ProficiencyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type DailyGoalMinutes = 5 | 10 | 15 | 20;

export type ThemeMode = 'light' | 'dark';

export type VocabCategoryId =
  | 'greetings'
  | 'conversations'
  | 'food'
  | 'travel'
  | 'education'
  | 'workplace'
  | 'emotions'
  | 'shopping';

export type GrammarCategoryId =
  | 'parts-of-speech'
  | 'tenses'
  | 'sentence-formation'
  | 'question-formation'
  | 'articles-prepositions'
  | 'common-mistakes';

export type NavTab = 'home' | 'learn' | 'practice' | 'quiz' | 'progress' | 'profile';
export type LearnSubTab = 'vocabulary' | 'grammar' | 'daily-lessons';
export type PracticeSubTab = 'flashcards' | 'pronunciation' | 'revision';

export interface LanguageInfo {
  code: LanguageCode;
  name: string;
  nativeName: string;
  speechLang: string;
  shortCode: string;
  greeting: string;
  description: string;
}

export interface VocabTranslation {
  word: string;
  phonetic: string;
  sentence: string;
}

export interface VocabConcept {
  id: string;
  category: VocabCategoryId;
  level: ProficiencyLevel;
  translations: Record<LanguageCode, VocabTranslation>;
}

export interface ResolvedVocabItem {
  id: string;
  category: VocabCategoryId;
  level: ProficiencyLevel;
  word: string;
  meaning: string;
  phonetic: string;
  sentence: string;
  sentenceTranslation: string;
  isCustom: boolean;
  listIds?: string[];
}

export interface CustomVocabWord {
  id: string;
  targetLanguage: LanguageCode;
  nativeLanguage: LanguageCode;
  category: VocabCategoryId;
  word: string;
  meaning: string;
  phonetic: string;
  sentence: string;
  sentenceTranslation: string;
  listIds: string[];
  createdAt: string;
}

export interface CustomVocabList {
  id: string;
  name: string;
  description: string;
  createdAt: string;
}

export interface GrammarExample {
  target: string;
  phonetic: string;
  translation: string;
  highlight?: string;
}

export interface GrammarExercise {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GrammarLesson {
  id: string;
  language: LanguageCode;
  category: GrammarCategoryId;
  title: string;
  level: ProficiencyLevel;
  explanation: string;
  rules: string[];
  examples: GrammarExample[];
  exercises: GrammarExercise[];
  quiz: GrammarExercise[];
  pairTip?: string;
}

export interface GrammarExerciseLocale {
  prompt: string;
  options?: string[];
  explanation: string;
}

export interface GrammarLessonLocale {
  title: string;
  explanation: string;
  rules: string[];
  exampleTranslations: string[];
  exercises: GrammarExerciseLocale[];
  quiz: GrammarExerciseLocale[];
}

export type QuizQuestionType =
  | 'multiple-choice'
  | 'fill-blank'
  | 'match-pairs'
  | 'sentence-translation'
  | 'vocab'
  | 'grammar';

export interface QuizMatchPair {
  id: string;
  word: string;
  meaning: string;
}

export interface QuizQuestion {
  id: string;
  type: QuizQuestionType;
  categoryLabel: string;
  prompt: string;
  subPrompt?: string;
  options?: string[];
  correctAnswer: string;
  acceptedAnswers?: string[];
  matchPairs?: QuizMatchPair[];
  explanation: string;
  vocabId?: string;
}

export interface QuizAttempt {
  id: string;
  date: string;
  targetLanguage: LanguageCode;
  mode: string;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  accuracy: number;
  xpEarned: number;
  durationSeconds: number;
}

export interface IncorrectQuizItem {
  id: string;
  questionId: string;
  prompt: string;
  userAnswer: string;
  correctAnswer: string;
  explanation: string;
  categoryLabel: string;
  targetLanguage: LanguageCode;
  timestamp: string;
  vocabId?: string;
}

export interface DailyLessonDefinition {
  id: string;
  dayNumber: number;
  title: string;
  subtitle: string;
  vocabCategory: VocabCategoryId;
  grammarCategory: GrammarCategoryId;
  xpReward: number;
  estimatedMinutes: number;
}

export interface DailyLessonProgress {
  lessonId: string;
  currentStep: number; // 0..4
  completedSteps: number[];
  completed: boolean;
  completedAt?: string;
  lastUpdated: string;
}

export interface DailyActivityRecord {
  date: string; // YYYY-MM-DD
  xpEarned: number;
  minutesSpent: number;
  wordsLearned: number;
  lessonsCompleted: number;
  quizzesCompleted: number;
}

export type AchievementId =
  | 'first-lesson'
  | 'first-quiz'
  | 'words-50'
  | 'words-100'
  | 'streak-7'
  | 'grammar-master'
  | 'perfect-quiz'
  | 'vocab-explorer';

export interface AchievementDefinition {
  id: AchievementId;
  title: string;
  description: string;
  xpReward: number;
  targetCount: number;
  iconName: string;
}

export interface UserProfile {
  displayName: string;
  nativeLanguage: LanguageCode;
  targetLanguage: LanguageCode;
  proficiencyLevel: ProficiencyLevel;
  dailyGoalMinutes: DailyGoalMinutes;
  onboardingComplete: boolean;
  createdAt: string;
}

export interface UserSettings {
  theme: ThemeMode;
  notificationsEnabled: boolean;
  dailyReminderEnabled: boolean;
  autoPlayAudio: boolean;
  showPhonetics: boolean;
}

export interface LexoraState {
  version: number;
  profile: UserProfile;
  settings: UserSettings;
  xp: number;
  awardedEventIds: string[];
  learnedWordIds: string[];
  favoriteWordIds: string[];
  needPracticeWordIds: string[];
  customWords: CustomVocabWord[];
  customLists: CustomVocabList[];
  completedGrammarIds: string[];
  lessonProgress: Record<string, DailyLessonProgress>;
  quizHistory: QuizAttempt[];
  incorrectAnswers: IncorrectQuizItem[];
  unlockedAchievements: Record<AchievementId, string>; // id -> ISO date
  dailyActivity: Record<string, DailyActivityRecord>;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  pronunciationAttempts: number;
}
