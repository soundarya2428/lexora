import type {
  CustomVocabWord,
  LanguageCode,
  ResolvedVocabItem,
  VocabConcept,
} from '../../types/lexora';
import { GREETINGS_VOCAB } from './greetings';
import { CONVERSATIONS_VOCAB } from './conversations';
import { FOOD_VOCAB } from './food';
import { TRAVEL_VOCAB } from './travel';
import { EDUCATION_VOCAB } from './education';
import { WORKPLACE_VOCAB } from './workplace';
import { EMOTIONS_VOCAB } from './emotions';
import { SHOPPING_VOCAB } from './shopping';

export const ALL_VOCAB_CONCEPTS: VocabConcept[] = [
  ...GREETINGS_VOCAB,
  ...CONVERSATIONS_VOCAB,
  ...FOOD_VOCAB,
  ...TRAVEL_VOCAB,
  ...EDUCATION_VOCAB,
  ...WORKPLACE_VOCAB,
  ...EMOTIONS_VOCAB,
  ...SHOPPING_VOCAB,
];

export function resolveBuiltinVocab(
  targetLanguage: LanguageCode,
  nativeLanguage: LanguageCode
): ResolvedVocabItem[] {
  return ALL_VOCAB_CONCEPTS.map((concept) => {
    const target = concept.translations[targetLanguage];
    const native = concept.translations[nativeLanguage];
    return {
      id: concept.id,
      category: concept.category,
      level: concept.level,
      word: target.word,
      meaning: native.word,
      phonetic: target.phonetic,
      sentence: target.sentence,
      sentenceTranslation: native.sentence,
      isCustom: false,
    };
  });
}

export function resolveAllVocab(
  targetLanguage: LanguageCode,
  nativeLanguage: LanguageCode,
  customWords: CustomVocabWord[]
): ResolvedVocabItem[] {
  const builtin = resolveBuiltinVocab(targetLanguage, nativeLanguage);
  const matchingCustom: ResolvedVocabItem[] = customWords
    .filter((cw) => cw.targetLanguage === targetLanguage)
    .map((cw) => ({
      id: cw.id,
      category: cw.category,
      level: 'Beginner',
      word: cw.word,
      meaning: cw.meaning,
      phonetic: cw.phonetic,
      sentence: cw.sentence,
      sentenceTranslation: cw.sentenceTranslation,
      isCustom: true,
      listIds: cw.listIds,
    }));

  return [...matchingCustom, ...builtin];
}
