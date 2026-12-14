import type { GrammarLesson, GrammarLessonLocale, LanguageCode } from '../../types/lexora';
import { EUROPEAN_GRAMMAR_LESSONS } from './european';
import { ASIAN_GRAMMAR_LESSONS } from './asian';
import { FR_GRAMMAR_LOCALE } from './locales/fr';
import { ES_GRAMMAR_LOCALE } from './locales/es';
import { DE_GRAMMAR_LOCALE } from './locales/de';
import { JA_GRAMMAR_LOCALE } from './locales/ja';
import { KO_GRAMMAR_LOCALE } from './locales/ko';
import { IT_GRAMMAR_LOCALE } from './locales/it';
import { getGrammarPairTip } from './pairHelpers';

export const ALL_GRAMMAR_LESSONS: GrammarLesson[] = [
  ...EUROPEAN_GRAMMAR_LESSONS,
  ...ASIAN_GRAMMAR_LESSONS,
];

const LOCALE_MAPS: Partial<Record<LanguageCode, Record<string, GrammarLessonLocale>>> = {
  fr: FR_GRAMMAR_LOCALE,
  es: ES_GRAMMAR_LOCALE,
  de: DE_GRAMMAR_LOCALE,
  ja: JA_GRAMMAR_LOCALE,
  ko: KO_GRAMMAR_LOCALE,
  it: IT_GRAMMAR_LOCALE,
};

export function getGrammarLessonsForLanguage(language: LanguageCode): GrammarLesson[] {
  return ALL_GRAMMAR_LESSONS.filter((lesson) => lesson.language === language);
}

export function getGrammarLessonsForPair(
  targetLanguage: LanguageCode,
  nativeLanguage: LanguageCode
): GrammarLesson[] {
  const baseLessons = getGrammarLessonsForLanguage(targetLanguage);
  const localeMap = nativeLanguage === 'en' ? undefined : LOCALE_MAPS[nativeLanguage];

  return baseLessons.map((lesson) => {
    const pairTip = getGrammarPairTip(targetLanguage, nativeLanguage, lesson.category);
    const overlay = localeMap?.[lesson.id];

    if (!overlay) {
      return {
        ...lesson,
        pairTip,
      };
    }

    return {
      ...lesson,
      title: overlay.title,
      explanation: overlay.explanation,
      rules: overlay.rules,
      examples: lesson.examples.map((ex, idx) => ({
        ...ex,
        translation: overlay.exampleTranslations[idx] ?? ex.translation,
      })),
      exercises: lesson.exercises.map((ex, idx) => {
        const loc = overlay.exercises[idx];
        if (!loc) return ex;
        return {
          ...ex,
          prompt: loc.prompt,
          options: loc.options ?? ex.options,
          explanation: loc.explanation,
        };
      }),
      quiz: lesson.quiz.map((q, idx) => {
        const loc = overlay.quiz[idx];
        if (!loc) return q;
        return {
          ...q,
          prompt: loc.prompt,
          options: loc.options ?? q.options,
          explanation: loc.explanation,
        };
      }),
      pairTip,
    };
  });
}
