import type {
  AchievementDefinition,
  DailyLessonDefinition,
  GrammarCategoryId,
  LanguageCode,
  LanguageInfo,
  VocabCategoryId,
} from '../types/lexora';

export const LANGUAGES: LanguageInfo[] = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    speechLang: 'en-US',
    shortCode: 'EN',
    greeting: 'Hello',
    description: 'Global communication, business, and technology.',
  },
  {
    code: 'fr',
    name: 'French',
    nativeName: 'Français',
    speechLang: 'fr-FR',
    shortCode: 'FR',
    greeting: 'Bonjour',
    description: 'Culture, diplomacy, cuisine, and literature.',
  },
  {
    code: 'es',
    name: 'Spanish',
    nativeName: 'Español',
    speechLang: 'es-ES',
    shortCode: 'ES',
    greeting: '¡Hola!',
    description: 'Spoken across Europe and the Americas.',
  },
  {
    code: 'de',
    name: 'German',
    nativeName: 'Deutsch',
    speechLang: 'de-DE',
    shortCode: 'DE',
    greeting: 'Hallo',
    description: 'Engineering, science, and Central European culture.',
  },
  {
    code: 'ja',
    name: 'Japanese',
    nativeName: '日本語',
    speechLang: 'ja-JP',
    shortCode: 'JA',
    greeting: 'こんにちは',
    description: 'Design, innovation, traditions, and modern media.',
  },
  {
    code: 'ko',
    name: 'Korean',
    nativeName: '한국어',
    speechLang: 'ko-KR',
    shortCode: 'KO',
    greeting: '안녕하세요',
    description: 'Dynamic culture, Hangul script, and global cinema.',
  },
  {
    code: 'it',
    name: 'Italian',
    nativeName: 'Italiano',
    speechLang: 'it-IT',
    shortCode: 'IT',
    greeting: 'Ciao',
    description: 'Art, music, architecture, and culinary heritage.',
  },
];

export const LANGUAGE_MAP: Record<LanguageCode, LanguageInfo> = LANGUAGES.reduce(
  (acc, lang) => {
    acc[lang.code] = lang;
    return acc;
  },
  {} as Record<LanguageCode, LanguageInfo>
);

export const VOCAB_CATEGORIES: {
  id: VocabCategoryId;
  label: string;
  description: string;
}[] = [
  {
    id: 'greetings',
    label: 'Greetings & Introductions',
    description: 'Essential hellos, polite expressions, and introductions.',
  },
  {
    id: 'conversations',
    label: 'Everyday Conversations',
    description: 'Common phrases for natural daily dialogue.',
  },
  {
    id: 'food',
    label: 'Food & Drinks',
    description: 'Ordering meals, ingredients, and café essentials.',
  },
  {
    id: 'travel',
    label: 'Travel & Transportation',
    description: 'Tickets, directions, hotels, and getting around.',
  },
  {
    id: 'education',
    label: 'Education',
    description: 'Study terms, classroom words, and learning tools.',
  },
  {
    id: 'workplace',
    label: 'Workplace',
    description: 'Office vocabulary, meetings, and teamwork.',
  },
  {
    id: 'emotions',
    label: 'Emotions & Feelings',
    description: 'Expressing moods, empathy, and reactions.',
  },
  {
    id: 'shopping',
    label: 'Shopping',
    description: 'Prices, payments, sizes, and store interactions.',
  },
];

export const GRAMMAR_CATEGORIES: {
  id: GrammarCategoryId;
  label: string;
  description: string;
}[] = [
  {
    id: 'parts-of-speech',
    label: 'Parts of Speech',
    description: 'Nouns, pronouns, verbs, and adjectives in action.',
  },
  {
    id: 'tenses',
    label: 'Tenses',
    description: 'Present, past, and future time expressions.',
  },
  {
    id: 'sentence-formation',
    label: 'Sentence Formation',
    description: 'Word order and building clear statements.',
  },
  {
    id: 'question-formation',
    label: 'Question Formation',
    description: 'How to ask who, what, where, and yes/no questions.',
  },
  {
    id: 'articles-prepositions',
    label: 'Articles and Prepositions',
    description: 'Definite/indefinite markers and location connectors.',
  },
  {
    id: 'common-mistakes',
    label: 'Common Grammar Mistakes',
    description: 'Pitfalls learners often face and how to avoid them.',
  },
];

export const DAILY_LESSONS: DailyLessonDefinition[] = [
  {
    id: 'lesson-1',
    dayNumber: 1,
    title: 'First Encounters',
    subtitle: 'Greet people warmly and build simple sentences',
    vocabCategory: 'greetings',
    grammarCategory: 'parts-of-speech',
    xpReward: 20,
    estimatedMinutes: 5,
  },
  {
    id: 'lesson-2',
    dayNumber: 2,
    title: 'Daily Exchanges',
    subtitle: 'Handle everyday chats with confidence',
    vocabCategory: 'conversations',
    grammarCategory: 'sentence-formation',
    xpReward: 20,
    estimatedMinutes: 7,
  },
  {
    id: 'lesson-3',
    dayNumber: 3,
    title: 'Café & Dining',
    subtitle: 'Order food, drinks, and ask questions politely',
    vocabCategory: 'food',
    grammarCategory: 'question-formation',
    xpReward: 20,
    estimatedMinutes: 8,
  },
  {
    id: 'lesson-4',
    dayNumber: 4,
    title: 'On the Move',
    subtitle: 'Navigate transit, stations, and directions',
    vocabCategory: 'travel',
    grammarCategory: 'articles-prepositions',
    xpReward: 20,
    estimatedMinutes: 8,
  },
  {
    id: 'lesson-5',
    dayNumber: 5,
    title: 'Study & Discovery',
    subtitle: 'Talk about classes, books, and past/future plans',
    vocabCategory: 'education',
    grammarCategory: 'tenses',
    xpReward: 20,
    estimatedMinutes: 10,
  },
  {
    id: 'lesson-6',
    dayNumber: 6,
    title: 'At the Office',
    subtitle: 'Collaborate professionally and avoid common slips',
    vocabCategory: 'workplace',
    grammarCategory: 'common-mistakes',
    xpReward: 20,
    estimatedMinutes: 10,
  },
  {
    id: 'lesson-7',
    dayNumber: 7,
    title: 'Feelings & Connections',
    subtitle: 'Share emotions and respond empathetically',
    vocabCategory: 'emotions',
    grammarCategory: 'parts-of-speech',
    xpReward: 20,
    estimatedMinutes: 8,
  },
  {
    id: 'lesson-8',
    dayNumber: 8,
    title: 'Smart Shopping',
    subtitle: 'Ask prices, compare items, and pay with ease',
    vocabCategory: 'shopping',
    grammarCategory: 'question-formation',
    xpReward: 20,
    estimatedMinutes: 8,
  },
];

export const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: 'first-lesson',
    title: 'First Lesson Completed',
    description: 'Complete your very first daily lesson on the path.',
    xpReward: 25,
    targetCount: 1,
    iconName: 'BookOpenCheck',
  },
  {
    id: 'first-quiz',
    title: 'First Quiz Completed',
    description: 'Finish a practice quiz from start to summary.',
    xpReward: 25,
    targetCount: 1,
    iconName: 'CheckCircle2',
  },
  {
    id: 'words-50',
    title: '50 Words Learned',
    description: 'Mark 50 vocabulary words as learned.',
    xpReward: 50,
    targetCount: 50,
    iconName: 'Sparkles',
  },
  {
    id: 'words-100',
    title: '100 Words Learned',
    description: 'Master 100 vocabulary words across your studies.',
    xpReward: 100,
    targetCount: 100,
    iconName: 'Crown',
  },
  {
    id: 'streak-7',
    title: '7-Day Streak',
    description: 'Maintain an active learning streak for 7 consecutive days.',
    xpReward: 75,
    targetCount: 7,
    iconName: 'Flame',
  },
  {
    id: 'grammar-master',
    title: 'Grammar Master',
    description: 'Complete all 6 grammar categories for your language.',
    xpReward: 60,
    targetCount: 6,
    iconName: 'GraduationCap',
  },
  {
    id: 'perfect-quiz',
    title: 'Perfect Quiz Score',
    description: 'Score 100% accuracy on any practice quiz.',
    xpReward: 50,
    targetCount: 1,
    iconName: 'Trophy',
  },
  {
    id: 'vocab-explorer',
    title: 'Vocabulary Explorer',
    description: 'Learn at least 1 word in all 8 vocabulary categories.',
    xpReward: 40,
    targetCount: 8,
    iconName: 'Compass',
  },
];
