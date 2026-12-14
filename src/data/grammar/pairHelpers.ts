import { GRAMMAR_CATEGORIES } from '../languages';
import type { GrammarCategoryId, LanguageCode } from '../../types/lexora';

export interface LocalizedCategoryMeta {
  id: GrammarCategoryId;
  label: string;
  description: string;
}

const CATEGORY_LABELS: Record<
  LanguageCode,
  Record<GrammarCategoryId, { label: string; description: string }>
> = {
  en: {
    'parts-of-speech': {
      label: 'Parts of Speech',
      description: 'Nouns, pronouns, verbs, and adjectives in action.',
    },
    tenses: {
      label: 'Tenses',
      description: 'Present, past, and future time expressions.',
    },
    'sentence-formation': {
      label: 'Sentence Formation',
      description: 'Word order and building clear statements.',
    },
    'question-formation': {
      label: 'Question Formation',
      description: 'How to ask who, what, where, and yes/no questions.',
    },
    'articles-prepositions': {
      label: 'Articles and Prepositions',
      description: 'Definite/indefinite markers and location connectors.',
    },
    'common-mistakes': {
      label: 'Common Grammar Mistakes',
      description: 'Pitfalls learners often face and how to avoid them.',
    },
  },
  fr: {
    'parts-of-speech': {
      label: 'Classes grammaticales',
      description: 'Noms, pronoms, verbes et adjectifs en contexte.',
    },
    tenses: {
      label: 'Temps verbaux',
      description: 'Exprimer le présent, le passé et le futur.',
    },
    'sentence-formation': {
      label: 'Construction de phrases',
      description: 'Ordre des mots, négation et phrases claires.',
    },
    'question-formation': {
      label: 'Formes interrogatives',
      description: 'Poser des questions ouvertes et fermées.',
    },
    'articles-prepositions': {
      label: 'Articles et prépositions',
      description: 'Déterminants, particules et repères de lieu ou de temps.',
    },
    'common-mistakes': {
      label: 'Erreurs fréquentes',
      description: 'Pièges courants et réflexes pour les éviter.',
    },
  },
  es: {
    'parts-of-speech': {
      label: 'Categorías gramaticales',
      description: 'Sustantivos, pronombres, verbos y adjetivos en uso.',
    },
    tenses: {
      label: 'Tiempos verbales',
      description: 'Expresar acciones en presente, pasado y futuro.',
    },
    'sentence-formation': {
      label: 'Formación de oraciones',
      description: 'Orden de las palabras y negación básica.',
    },
    'question-formation': {
      label: 'Formación de preguntas',
      description: 'Cómo hacer preguntas directas y con interrogativos.',
    },
    'articles-prepositions': {
      label: 'Artículos y preposiciones',
      description: 'Marcadores definidos, partículas y conectores.',
    },
    'common-mistakes': {
      label: 'Errores comunes',
      description: 'Falsos amigos y confusiones frecuentes al aprender.',
    },
  },
  de: {
    'parts-of-speech': {
      label: 'Wortarten',
      description: 'Nomen, Pronomen, Verben und Adjektive im Einsatz.',
    },
    tenses: {
      label: 'Zeitformen',
      description: 'Gegenwart, Vergangenheit und Zukunft ausdrücken.',
    },
    'sentence-formation': {
      label: 'Satzbau',
      description: 'Wortstellung, Verneinung und klare Aussagen.',
    },
    'question-formation': {
      label: 'Fragebildung',
      description: 'W-Fragen und Ja/Nein-Fragen richtig stellen.',
    },
    'articles-prepositions': {
      label: 'Artikel und Präpositionen',
      description: 'Begleiter, Partikeln sowie Orts- und Zeitangaben.',
    },
    'common-mistakes': {
      label: 'Typische Fehler',
      description: 'Häufige Stolperfallen erkennen und vermeiden.',
    },
  },
  ja: {
    'parts-of-speech': {
      label: '品詞',
      description: '名詞・代名詞・動詞・形容詞の基本的な働き。',
    },
    tenses: {
      label: '時制',
      description: '現在・過去・未来の表現を身につけましょう。',
    },
    'sentence-formation': {
      label: '文の作り方',
      description: '語順・否定文・基本文型の組み立て方。',
    },
    'question-formation': {
      label: '疑問文の作り方',
      description: 'はい／いいえの質問や疑問詞を使った質問。',
    },
    'articles-prepositions': {
      label: '冠詞・助詞・前置詞',
      description: '名詞をつなぐ標識や場所・時間の表現。',
    },
    'common-mistakes': {
      label: 'よくある間違い',
      description: '学習者がつまずきやすいポイントと対策。',
    },
  },
  ko: {
    'parts-of-speech': {
      label: '품사',
      description: '명사, 대명사, 동사, 형용사의 쓰임과 변화.',
    },
    tenses: {
      label: '시제',
      description: '현재, 과거, 미래의 시간 표현 익히기.',
    },
    'sentence-formation': {
      label: '문장 구조',
      description: '어순, 부정문, 자연스러운 문장 만들기.',
    },
    'question-formation': {
      label: '의문문 만들기',
      description: '예/아니오 질문과 의문사 질문 구성하기.',
    },
    'articles-prepositions': {
      label: '관사와 전치사·조사',
      description: '명사 앞표지, 조사, 위치와 시간 연결어.',
    },
    'common-mistakes': {
      label: '자주 하는 실수',
      description: '초보자가 헷갈리기 쉬운 표현과 해결법.',
    },
  },
  it: {
    'parts-of-speech': {
      label: 'Parti del discorso',
      description: 'Nomi, pronomi, verbi e aggettivi nella pratica.',
    },
    tenses: {
      label: 'Tempi verbali',
      description: 'Esprimere presente, passato e futuro.',
    },
    'sentence-formation': {
      label: 'Struttura della frase',
      description: 'Ordine delle parole e frasi negative.',
    },
    'question-formation': {
      label: 'Formazione delle domande',
      description: 'Domande chiuse e parole interrogative.',
    },
    'articles-prepositions': {
      label: 'Articoli e preposizioni',
      description: 'Determinanti, particelle e connettori di luogo e tempo.',
    },
    'common-mistakes': {
      label: 'Errori comuni',
      description: 'Insidie frequenti e come evitarle con sicurezza.',
    },
  },
};

export function getLocalizedGrammarCategories(
  nativeLanguage: LanguageCode
): LocalizedCategoryMeta[] {
  const dict = CATEGORY_LABELS[nativeLanguage] ?? CATEGORY_LABELS.en;
  return GRAMMAR_CATEGORIES.map((cat) => ({
    id: cat.id,
    label: dict[cat.id]?.label ?? cat.label,
    description: dict[cat.id]?.description ?? cat.description,
  }));
}

type LangFamily = 'romance' | 'germanic' | 'sov-asian';

function getFamily(lang: LanguageCode): LangFamily {
  if (lang === 'fr' || lang === 'es' || lang === 'it') return 'romance';
  if (lang === 'ja' || lang === 'ko') return 'sov-asian';
  return 'germanic';
}

const PAIR_TIPS: Record<
  LanguageCode,
  Record<'same-family' | 'romance-to-germanic' | 'to-sov' | 'from-sov', string>
> = {
  en: {
    'same-family': 'Comparison note: Both languages belong to the Germanic branch—watch how word order and articles shift.',
    'romance-to-germanic': 'Comparison note: Notice how English/Germanic rules differ from Romance gender and verb-ending patterns.',
    'to-sov': 'Comparison note: Unlike SVO languages, Japanese and Korean place the verb at the very end and use particles instead of articles.',
    'from-sov': 'Comparison note: Unlike SOV languages with particles, this language places the verb near the front and uses articles/word order.',
  },
  fr: {
    'same-family': 'Repère comparatif : Le français et cette langue romane partagent la logique des genres et des accords—observez les nuances propres à chacune.',
    'romance-to-germanic': 'Repère comparatif : Contrairement au français, les langues germaniques placent souvent l’adjectif avant le nom et utilisent des structures verbales distinctes.',
    'to-sov': 'Repère comparatif : Contrairement au français (Sujet-Verbe-Objet), le japonais et le coréen placent toujours le verbe à la fin et remplacent les articles par des particules.',
    'from-sov': 'Repère comparatif : Contrairement aux langues à verbe final, cette langue suit un ordre Sujet-Verbe et s’appuie sur les articles ou prépositions.',
  },
  es: {
    'same-family': 'Nota comparativa: El español y esta lengua romance comparten raíces latinas y concordancia de género; fíjate en las excepciones.',
    'romance-to-germanic': 'Nota comparativa: A diferencia del español, en las lenguas germánicas el sujeto es obligatorio y los adjetivos suelen ir antes del sustantivo.',
    'to-sov': 'Nota comparativa: A diferencia del español (Sujeto-Verbo-Objeto), el japonés y el coreano colocan el verbo al final y usan partículas en lugar de artículos.',
    'from-sov': 'Nota comparativa: Esta lengua coloca el verbo antes que el objeto y emplea artículos o preposiciones en lugar de posposiciones.',
  },
  de: {
    'same-family': 'Sprachvergleich: Als verwandte germanische Sprache gibt es viele Parallelen—achten Sie besonders auf Satzklammer und Kasus.',
    'romance-to-germanic': 'Sprachvergleich: Romanische Sprachen nutzen zwei Geschlechter und stellen Adjektive meist nach dem Nomen.',
    'to-sov': 'Sprachvergleich: Im Unterschied zur deutschen V2-Regel steht das Verb im Japanischen und Koreanischen immer ganz am Satzende.',
    'from-sov': 'Sprachvergleich: Diese Sprache arbeitet mit Artikeln/Präpositionen vor dem Nomen statt nachgestellter Partikeln.',
  },
  ja: {
    'same-family': '比較ポイント：日本語と韓国語はどちらも「主語＋目的語＋動詞（SOV）」の語順で、助詞の使い方や敬語体系に多くの共通点があります。',
    'romance-to-germanic': '比較ポイント：冠詞・名詞の性・人称による動詞活用など、日本語にはない仕組みに注目して学びましょう。',
    'to-sov': '比較ポイント：日本語と同じように、文末の表現が丁寧さや時制を決めます。',
    'from-sov': '比較ポイント：日本語（SOV）と異なり、英語やヨーロッパ言語では「主語＋動詞＋目的語」の語順になり、前置詞や冠詞が名詞の前に付きます。',
  },
  ko: {
    'same-family': '비교 포인트: 한국어와 일본어는 어순(주어+목적어+동사)과 조사(은/는↔は, 에/에서↔に/で) 구조가 매우 비슷해 익히기 쉽습니다.',
    'romance-to-germanic': '비교 포인트: 한국어와 달리 문법적 성(남성/여성), 관사, 주어에 따른 동사 어미 변화가 중요합니다.',
    'to-sov': '비교 포인트: 동사와 형용사가 문장 맨 뒤에 오며 어미로 시제와 높임말을 표현합니다.',
    'from-sov': '비교 포인트: 한국어(SOV)와 달리 동사가 목적어 앞에 오며, 조사 대신 전치사와 관사가 명사 앞에 위치합니다.',
  },
  it: {
    'same-family': 'Confronto linguistico: L’italiano e questa lingua romanza condividono genere, accordi e coniugazioni simili: fai attenzione alle differenze d’uso.',
    'romance-to-germanic': 'Confronto linguistico: A differenza dell’italiano, le lingue germaniche richiedono quasi sempre il pronome soggetto e mettono l’aggettivo prima del nome.',
    'to-sov': 'Confronto linguistico: A differenza dell’italiano (SVO), giapponese e coreano mettono il verbo alla fine e usano particelle al posto degli articoli.',
    'from-sov': 'Confronto linguistico: Questa lingua usa articoli e preposizioni prima del nome anziché particelle posposte.',
  },
};

export function getGrammarPairTip(
  targetLanguage: LanguageCode,
  nativeLanguage: LanguageCode,
  _category: GrammarCategoryId
): string {
  const tips = PAIR_TIPS[nativeLanguage] ?? PAIR_TIPS.en;
  const nativeFam = getFamily(nativeLanguage);
  const targetFam = getFamily(targetLanguage);

  if (nativeFam === targetFam) return tips['same-family'];
  if (targetFam === 'sov-asian') return tips['to-sov'];
  if (nativeFam === 'sov-asian') return tips['from-sov'];
  return tips['romance-to-germanic'];
}
