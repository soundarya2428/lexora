import type { GrammarLessonLocale } from '../../../types/lexora';

export const KO_GRAMMAR_LOCALE: Record<string, GrammarLessonLocale> = {
  'en-parts-of-speech': {
    title: '명사, 동사, 형용사',
    explanation: '영어 문장은 명사(사람·장소·사물), 동사(동작·상태), 형용사(명사를 꾸미는 말)를 바탕으로 만들어집니다.',
    rules: [
      '형용사는 거의 항상 꾸미는 명사 앞에 옵니다(a green book).',
      '규칙 단수 명사는 복수형을 만들 때 -s 또는 -es를 붙입니다(book → books, bus → buses).',
      '현재시제에서 주어가 he, she, it이면 동사 뒤에 보통 -s를 붙입니다(she reads).',
    ],
    exampleTranslations: ['명사(teacher), 형용사(friendly), 동사(writes).', '형용사가 앞에 온 복수 명사.', '3인칭 단수 동사에 -s가 붙습니다.'],
    exercises: [
      { prompt: '"a quiet library"에서 형용사는 무엇인가요?', explanation: '"quiet"가 명사 "library"를 꾸며 주므로 형용사입니다.' },
      { prompt: '알맞은 동사를 고르세요: "Daniel ___ coffee every morning."', explanation: '3인칭 단수 주어(Daniel)의 현재시제이므로 "drinks"를 씁니다.' },
    ],
    quiz: [
      { prompt: '자연스러운 영어 어순을 고르세요:', explanation: '영어에서는 형용사가 명사 앞에 옵니다.' },
      { prompt: '"They study together"에서 동사는 무엇인가요?', explanation: '"study"가 동작을 나타내는 동사입니다.' },
      { prompt: '빈칸 채우기: "My colleague ___ helpful notes."', explanation: '단수 주어 "My colleague"에는 "shares"가 맞습니다.' },
    ],
  },
  'en-tenses': {
    title: '현재시제 vs. 과거시제',
    explanation: '습관과 사실에는 현재시제를, 과거의 특정 시점에 끝난 동작에는 과거시제를 사용합니다.',
    rules: [
      '규칙 동사의 과거형은 -ed로 끝납니다(work → worked).',
      '자주 쓰이는 불규칙 동사는 형태가 바뀝니다(go → went, see → saw, buy → bought).',
      '과거 의문문은 "did", 부정문은 "didn’t + 동사원형"을 씁니다.',
    ],
    exampleTranslations: ['매일의 습관을 나타내는 현재시제.', '끝난 과거 사건을 나타내는 -ed 과거형.', '"go"의 불규칙 과거형.'],
    exercises: [
      { prompt: '과거형을 고르세요: "Yesterday she ___ a new notebook."', explanation: '"buy"는 불규칙 동사이며 과거형은 "bought"입니다.' },
      { prompt: '올바른 부정문을 고르세요:', explanation: '"didn’t" 뒤에는 항상 동사원형("go")을 씁니다.' },
    ],
    quiz: [
      { prompt: '빈칸 채우기: "Every morning he ___ a cup of tea."', explanation: '"Every morning"은 현재의 습관을 나타냅니다.' },
      { prompt: '빈칸 채우기: "Last week we ___ our project early."', explanation: '"Last week"은 이미 끝난 과거 사건입니다.' },
      { prompt: '과거형이 불규칙인 동사는?', explanation: '"saw"는 "see"의 불규칙 과거형입니다.' },
    ],
  },
  'en-sentence-formation': {
    title: '주어–동사–목적어(SVO) 어순',
    explanation: '영어 평서문은 주어 + 동사 + 목적어(SVO) 순서를 따르며, 시간 표현은 보통 문장 끝이나 맨 앞에 옵니다.',
    rules: [
      '항상 주어를 명시합니다(날씨 표현에도 "It is sunny"처럼 It이 필요합니다).',
      '주어 바로 뒤에 동사, 동사 뒤에 목적어를 둡니다.',
      '"today", "tomorrow" 같은 시간 부사는 문장 끝에 자연스럽게 놓습니다.',
    ],
    exampleTranslations: ['주어(Maya) + 동사(reads) + 목적어(Spanish books).', '가주어 "It"이 반드시 필요합니다.', '문장 끝에 놓인 시간 표현.'],
    exercises: [
      { prompt: '자연스럽게 배열하세요: (tea / drinks / he / green)', explanation: '주어(He) + 동사(drinks) + 목적어(green tea).' },
      { prompt: '문법적으로 완전한 문장은?', explanation: '영어 문장에는 주어("It")가 필요합니다.' },
    ],
    quiz: [
      { prompt: '올바른 SVO 어순을 고르세요:', explanation: '주어(She) + 동사(bought) + 목적어(a ticket).' },
      { prompt: '"yesterday" 같은 시간 부사는 보통 어디에 오나요?', options: ['동사와 목적어 사이', '문장 끝이나 맨 앞', '형용사와 명사 사이'], explanation: '시간 표현은 절의 끝이나 시작 부분에 놓습니다.' },
      { prompt: '빈칸 채우기: "___ is very quiet in the library."', explanation: '단수 가주어 "It"이 "is"와 짝을 이룹니다.' },
    ],
  },
  'en-question-formation': {
    title: 'Do/Does 의문문과 Wh- 의문문',
    explanation: '영어의 예/아니오 의문문은 보통 주어 앞에 조동사(do, does, is, can)를 놓아 만듭니다.',
    rules: [
      'I/you/we/they에는 "Do", he/she/it에는 "Does"(+ 동사원형)를 씁니다.',
      'be동사(is/are)나 can이 있으면 동사와 주어의 자리만 바꿉니다.',
      '의문사(Where, What, When, Why, How)는 문장 맨 앞에 옵니다.',
    ],
    exampleTranslations: ['"Do"를 사용한 예/아니오 의문문.', 'Wh- 의문사 + does + 주어 + 동사원형.', 'be동사 도치.'],
    exercises: [
      { prompt: '올바른 의문문을 고르세요:', explanation: '"you"에는 조동사 "do"를 씁니다: "Where do you live?".' },
      { prompt: '빈칸 채우기: "___ she work in this office?"', explanation: '3인칭 단수 "she"와 일반동사 "work"이므로 "Does"를 씁니다.' },
    ],
    quiz: [
      { prompt: '올바른 의문문 형태를 고르세요:', explanation: '"Does" 뒤에서는 -s 없이 동사원형 "like"를 씁니다.' },
      { prompt: '장소를 묻는 의문사는?', explanation: '"Where"는 장소를 묻습니다.' },
      { prompt: '빈칸 채우기: "___ this seat free?"', explanation: '일반동사가 없으므로 "Is"를 주어 앞으로 보냅니다.' },
    ],
  },
  'en-articles-prepositions': {
    title: '관사 A / An / The와 전치사 In / On / At',
    explanation: '관사는 명사가 일반적인지 특정한지 나타내고, 전치사(in, on, at)는 시간과 장소를 나타냅니다.',
    rules: [
      '자음 소리 앞에는 "a", 모음 소리 앞에는 "an"을 씁니다(an hour).',
      '화자와 청자가 모두 무엇을 말하는지 알 때는 "the"를 씁니다.',
      '시간: AT(정확한 시각 at 9:00), ON(요일/날짜 on Monday), IN(월/연도/시간대 in July).',
    ],
    exampleTranslations: ['모음 소리 앞 "an", 자음 소리 앞 "a".', '시각에는 "at", 요일에는 "on".', '둘러싸인 공간에는 "in".'],
    exercises: [
      { prompt: '알맞은 관사를 고르세요: "She waited for ___ hour."', explanation: '"hour"는 모음 소리(/aʊər/)로 시작하므로 "an"을 씁니다.' },
      { prompt: '빈칸 채우기: "Our flight leaves ___ Friday."', explanation: '요일 앞에는 전치사 "on"을 씁니다.' },
    ],
    quiz: [
      { prompt: '알맞은 조합: "___ airport is busy ___ morning."', explanation: '특정 공항("The")과 시간대("in the morning").' },
      { prompt: '"at"을 쓰는 것은?', options: ['Monday', '7:30 PM', 'August'], explanation: '구체적인 시각에는 항상 "at"을 씁니다.' },
      { prompt: '알맞은 관사: "He ordered ___ espresso."', explanation: '"espresso"는 모음으로 시작하므로 "an espresso"입니다.' },
    ],
  },
  'en-common-mistakes': {
    title: '셀 수 없는 명사와 이중 부정',
    explanation: '영어에서 자주 하는 실수는 셀 수 없는 명사(information, advice)에 복수형 -s를 붙이거나 한 문장에 부정어를 두 번 쓰는 것입니다.',
    rules: [
      '"information", "advice", "luggage", "homework"에는 -s를 붙이지 않습니다.',
      '셀 수 없는 명사에는 "many" 대신 "much"나 "some"을 씁니다.',
      '한 절에는 부정어를 하나만 씁니다("I don’t have any time").',
    ],
    exampleTranslations: ['"advices"라고 말하지 마세요.', '"luggage"는 불가산 명사입니다.', '"didn’t"에는 "no one"이 아니라 "anyone"을 씁니다.'],
    exercises: [
      { prompt: '어느 문장이 맞나요?', explanation: '"homework"는 불가산 명사이므로 복수형이나 "a"를 쓸 수 없습니다.' },
      { prompt: '이중 부정을 고치세요: "We don’t need ___ receipts."', explanation: '부정 동사("don’t need") 뒤에는 "any"를 씁니다.' },
    ],
    quiz: [
      { prompt: '자연스러운 문장을 고르세요:', explanation: '"information"은 영어에서 셀 수 없는 명사입니다.' },
      { prompt: '올바른 문장을 고르세요:', explanation: '이중 부정을 피하고 "he"에는 "doesn’t"를 씁니다.' },
      { prompt: '셀 수 있는 명사는 무엇인가요?', explanation: '"ticket"은 한 장, 두 장 셀 수 있습니다.' },
    ],
  },

  'es-parts-of-speech': {
    title: '명사의 성과 형용사 일치',
    explanation: '스페인어의 모든 명사는 남성 또는 여성으로 나뉘며, 형용사도 명사의 성과 수에 맞추어 형태가 바뀝니다.',
    rules: [
      '-o로 끝나는 명사는 보통 남성(el libro), -a로 끝나는 명사는 보통 여성(la mesa)입니다.',
      '형용사는 보통 명사 뒤에 옵니다(un café caliente).',
      '모음 뒤에는 -s, 자음 뒤에는 -es를 붙여 명사와 형용사를 복수로 만듭니다.',
    ],
    exampleTranslations: ['그 흥미로운 책(남성 단수).', '빨간 사과들(여성 복수).', '현대적인 사무실(여성 단수).'],
    exercises: [
      { prompt: '형용사를 맞추세요: "la chaqueta ___" (빨간 / rojo)', explanation: '"chaqueta"가 여성 단수이므로 "roja"가 됩니다.' },
      { prompt: '복수형으로 바꾸세요: "el boleto barato"', explanation: '관사, 명사, 형용사 모두 복수형 -s를 붙입니다.' },
    ],
    quiz: [
      { prompt: '빈칸: "Unas naranjas ___" (신선한)', explanation: '"naranjas"가 여성 복수이므로 "frescas"입니다.' },
      { prompt: '스페인어에서 형용사는 보통 어디에 오나요?', options: ['명사 뒤', '관사 앞', '문단 끝'], explanation: '서술적 형용사는 보통 명사 뒤에 옵니다.' },
      { prompt: '남성 단수 구를 고르세요:', explanation: '"hotel"은 남성 명사이므로 "el"과 "tranquilo"를 씁니다.' },
    ],
  },
  'es-tenses': {
    title: '현재시제 규칙 동사 (-ar, -er, -ir)',
    explanation: '스페인어 동사는 원형 어미(-ar, -er, -ir)에 따라 세 그룹으로 나뉘며, 어미를 떼고 주어에 맞는 어미를 붙입니다.',
    rules: [
      '"yo(나)"는 세 그룹 모두 -o로 끝납니다(hablo, como, vivo).',
      '"tú(너)"는 -ar 동사가 -as, -er/-ir 동사가 -es를 취합니다.',
      '동사 어미만으로도 주어를 알 수 있어 "yo", "tú" 등은 자주 생략합니다.',
    ],
    exampleTranslations: ['저는 매일 스페인어를 말해요.', '아침에 커피를 마시나요?', '우리는 기차역 근처에 살아요.'],
    exercises: [
      { prompt: '"estudiar(공부하다)"의 "yo" 형태는?', explanation: '-ar을 빼고 -o를 붙입니다: estudio.' },
      { prompt: '"comer(먹다)"의 "tú" 형태는?', explanation: '-er 동사의 tú는 -es를 붙입니다: comes.' },
    ],
    quiz: [
      { prompt: '빈칸: "Nosotros ___ en la biblioteca." (leer)', explanation: 'nosotros의 -er 동사는 -emos: leemos.' },
      { prompt: '빈칸: "Ella ___ una carta." (escribir)', explanation: '3인칭 단수(-ir)는 -e: escribe.' },
      { prompt: '"Yo hablo"에서 "yo"를 생략할 수 있는 이유는?', options: ['-o 어미가 이미 "yo"를 나타내기 때문', '대명사가 없어서', '동사가 변하지 않아서'], explanation: '동사 어미가 주어를 분명하게 드러냅니다.' },
    ],
  },
  'es-sentence-formation': {
    title: '부정문과 Ser vs. Estar',
    explanation: '스페인어에서 "~이다/있다"는 SER(정체성·출신·고유 성질)과 ESTAR(감정·위치·일시적 상태) 두 동사로 표현합니다.',
    rules: [
      '변화한 동사 바로 앞에 "no"를 놓으면 부정문이 됩니다.',
      '직업, 국적, 본질적 특징에는 SER(Soy estudiante).',
      '위치와 감정에는 ESTAR(Estoy feliz, El hotel está aquí).',
    ],
    exampleTranslations: ['저는 표가 없어요.', '그녀는 선생님이에요(정체성 → ser).', '우리는 매우 신났어요(감정 → estar).'],
    exercises: [
      { prompt: '빈칸: "La estación ___ cerca del parque."', explanation: '위치는 항상 "estar"를 씁니다: está.' },
      { prompt: '부정문으로 바꾸세요: "Comprendo la pregunta."', explanation: '"no"는 항상 동사 바로 앞에 옵니다.' },
    ],
    quiz: [
      { prompt: '알맞은 동사: "Yo ___ de México."', explanation: '출신은 SER(yo soy)을 씁니다.' },
      { prompt: '알맞은 동사: "Hoy ___ un poco cansado."', explanation: '피곤함 같은 일시적 감정은 ESTAR를 씁니다.' },
      { prompt: '부정문에서 "no"는 어디에 오나요?', options: ['맨 끝', '동사 바로 앞', '목적어 뒤'], explanation: '동사 바로 앞에 위치합니다.' },
    ],
  },
  'es-question-formation': {
    title: '거꾸로 된 물음표 ¿와 의문사',
    explanation: '스페인어 의문문은 ¿로 시작해 ?로 끝나며, 의문사에는 항상 강세 부호(qué, dónde, cómo, cuál)가 붙습니다.',
    rules: [
      '항상 ¿...?로 문장을 감쌉니다.',
      '예/아니오 질문은 어순을 바꾸지 않고 끝을 올려 말합니다.',
      '핵심 의문사: ¿Qué?(무엇), ¿Dónde?(어디), ¿Cómo?(어떻게), ¿Cuánto?(얼마).',
    ],
    exampleTranslations: ['스페인어를 하시나요?', '화장실이 어디에 있나요?', '이 책은 얼마인가요?'],
    exercises: [
      { prompt: '"어디에서 왔나요?"를 뜻하는 질문은?', explanation: '¿De dónde?가 "어디에서"라는 뜻입니다.' },
      { prompt: '강세 부호가 바르게 쓰인 의문사는?', explanation: '의문사 "cómo"는 첫 번째 o에 강세 부호가 붙습니다.' },
    ],
    quiz: [
      { prompt: '스페인어 의문문을 시작할 때 쓰는 문장 부호는?', explanation: '거꾸로 된 ¿로 시작합니다.' },
      { prompt: '빈칸: "¿___ es el precio?" (무엇/얼마)', explanation: '"¿Cuál es el precio?"로 가격을 묻습니다.' },
      { prompt: '스페인어 의문문에 영어의 "do" 같은 조동사가 필요한가요?', options: ['네, 항상', '아니요, 억양이나 동사-주어 어순으로 충분함', '과거형에서만'], explanation: '스페인어에는 "do" 같은 의문 조동사가 없습니다.' },
    ],
  },
  'es-articles-prepositions': {
    title: '정관사와 축약형 (al, del)',
    explanation: '스페인어 정관사는 el, la, los, las 4가지이며, 전치사 "a"나 "de"가 "el"과 만나면 축약됩니다.',
    rules: [
      'a + el은 항상 "al"로 축약됩니다(Voy al aeropuerto).',
      'de + el은 항상 "del"로 축약됩니다(cerca del parque).',
      '교환·기간·이유에는 "por", 목적지·대상에는 "para"를 씁니다.',
    ],
    exampleTranslations: ['우리는 식당에 갑니다(a + el → al).', '박물관 지도(de + el → del).', '이 선물은 너를 위한 거야(대상 → para).'],
    exercises: [
      { prompt: '빈칸: "Llegamos ___ hotel a las tres." (a + el)', explanation: 'a + el은 반드시 "al"로 축약됩니다.' },
      { prompt: '빈칸: "Gracias ___ tu ayuda."', explanation: '감사의 대상에는 "Gracias por"를 씁니다.' },
    ],
    quiz: [
      { prompt: '"de + el"은 무엇이 되나요?', explanation: 'de + el은 "del"이 됩니다.' },
      { prompt: '여성 복수 정관사를 고르세요:', explanation: '"las"가 여성 복수입니다.' },
      { prompt: '빈칸: "El tren sale ___ Madrid." (목적지)', explanation: '목적지에는 "para"를 씁니다.' },
    ],
  },
  'es-common-mistakes': {
    title: 'Gustar와 헷갈리는 단어(False Friends)',
    explanation: '"gustar(좋아하다)"는 좋아하는 대상이 주어가 되는 점이 영어와 다르며, 겉모습은 비슷하지만 뜻이 다른 단어들도 주의해야 합니다.',
    rules: [
      '"Yo gusto café"가 아니라 "Me gusta el café(커피가 나에게 좋다)"라고 합니다.',
      '좋아하는 대상이 복수면 "gustan"을 씁니다(Me gustan los libros).',
      '"librería"는 서점이고, "biblioteca"가 도서관입니다!',
    ],
    exampleTranslations: ['저는 음악을 좋아해요(단수 → gusta).', '저는 사과를 좋아해요(복수 → gustan).', '도서관에서 공부해요(librería가 아님).'],
    exercises: [
      { prompt: '빈칸: "Me ___ los viajes."', explanation: '"los viajes"가 복수이므로 "gustan"을 씁니다.' },
      { prompt: '무료로 책을 빌리는 곳은 어디인가요?', explanation: '"biblioteca" = 도서관, "librería" = 서점입니다.' },
    ],
    quiz: [
      { prompt: '"저는 차를 좋아해요"를 스페인어로 하면?', explanation: '단수 "el té"이므로 "Me gusta el té"가 맞습니다.' },
      { prompt: '"embarazada"의 실제 뜻은?', options: ['당황한', '임신한', '신난'], explanation: '"embarazada"는 "임신한"이라는 뜻의 대표적인 혼동 어휘입니다.' },
      { prompt: '빈칸: "¿Te ___ las clases?"', explanation: '복수 주어 "las clases"에는 "gustan"을 씁니다.' },
    ],
  },

  'fr-parts-of-speech': {
    title: '명사의 성과 형용사의 위치',
    explanation: '프랑스어 명사는 남성(le/un) 또는 여성(la/une)이며, 형용사는 명사의 성과 수에 일치합니다.',
    rules: [
      '대부분의 형용사는 -e를 붙여 여성형을 만듭니다(grand → grande).',
      '대부분 명사 뒤에 오지만 petit, grand, bon, beau 같은 짧고 자주 쓰는 형용사는 명사 앞에 옵니다.',
      '복수형은 보통 -s를 붙입니다(발음은 대개 묵음).',
    ],
    exampleTranslations: ['여성 명사 "tasse" 앞에 온 "petite".', '명사 뒤에 온 서술 형용사.', '복수 명사와 일치한 형용사.'],
    exercises: [
      { prompt: '여성형을 고르세요: "une chemise ___" (vert)', explanation: '"chemise"가 여성이므로 -e를 붙여 verte가 됩니다.' },
      { prompt: '명사 앞에 오는 형용사는?', explanation: '"bon(좋은)"처럼 짧고 자주 쓰이는 형용사는 명사 앞에 옵니다.' },
    ],
    quiz: [
      { prompt: '빈칸: "Un ___ hôtel" (grand)', explanation: '"hôtel"이 남성 단수이므로 "grand"입니다.' },
      { prompt: '빈칸: "Des pommes ___" (frais → 여성 복수)', explanation: '"frais"의 여성 복수는 "fraîches"입니다.' },
      { prompt: '여성 부정관사는 무엇인가요?', explanation: '여성 단수 명사에는 "une"을 씁니다.' },
    ],
  },
  'fr-tenses': {
    title: '-ER 동사 현재형과 복합과거 (Passé Composé)',
    explanation: '대부분의 프랑스어 동사는 -er로 끝납니다. 과거 사건은 복합과거(avoir/être + 과거분사)로 표현합니다.',
    rules: [
      '현재형 -er 어미: je -e, tu -es, il/elle -e, nous -ons, vous -ez, ils/elles -ent.',
      'avoir를 쓰는 복합과거: J’ai parlé(말했다).',
      'aller, arriver 같은 이동 동사는 être를 씁니다: Je suis arrivé(e).',
    ],
    exampleTranslations: ['parler의 현재시제.', 'avoir를 쓴 복합과거.', 'être를 쓴 복합과거.'],
    exercises: [
      { prompt: '"parler"의 "vous" 현재형을 고르세요:', explanation: '"vous"는 현재시제에서 항상 -ez를 취합니다: parlez.' },
      { prompt: '과거형 빈칸 채우기: "J’___ mangé une pomme."', explanation: '"manger"는 조동사 "avoir"를 씁니다: J’ai mangé.' },
    ],
    quiz: [
      { prompt: '빈칸: "Ils ___ à la bibliothèque." (étudier)', explanation: '3인칭 복수 -er은 -ent: étudient.' },
      { prompt: '복합과거에서 "être"를 쓰는 동사는?', explanation: '이동 동사 "arriver"는 "être"를 씁니다.' },
      { prompt: '"parler"의 과거분사는?', explanation: '-er 동사의 과거분사는 -é로 끝납니다.' },
    ],
  },
  'fr-sentence-formation': {
    title: 'Ne ... Pas 부정문',
    explanation: '프랑스어 부정문은 변화한 동사 앞뒤를 "ne"와 "pas"로 감싸서 만듭니다.',
    rules: [
      '모음이나 무음 h 앞에서는 "ne"가 "n’"으로 줄어듭니다(Je n’ai pas).',
      '부정 동사 뒤에서는 un/une/des가 "de" 또는 "d’"로 바뀝니다.',
      '복합과거에서는 ne...pas가 조동사를 감쌉니다.',
    ],
    exampleTranslations: ['모르겠어요.', '"aime" 앞에서 "ne"가 "n’"이 됩니다.', '부정 뒤에서 부분관사가 "de"로 바뀝니다.'],
    exercises: [
      { prompt: '부정문으로 바꾸세요: "Je comprends."', explanation: '동사 앞에 "ne", 뒤에 "pas"를 놓습니다.' },
      { prompt: '알맞은 축약형: "Il ___ a pas de carte."', explanation: '모음 "a" 앞에서 "ne"가 "n’"으로 줄어듭니다.' },
    ],
    quiz: [
      { prompt: '올바른 부정문을 고르세요:', explanation: '"ai" 앞에 n’, 모음 앞 "pas" 뒤에 "d’"를 씁니다.' },
      { prompt: '"Tu ne parles pas"에서 "pas"의 위치는?', options: ['"tu" 앞', '변화한 동사 뒤', '"ne" 앞'], explanation: '"pas"는 변화한 동사 뒤에 옵니다.' },
      { prompt: '"J’ai compris"를 부정하면?', explanation: 'ne...pas가 조동사 "ai"를 감쌉니다.' },
    ],
  },
  'fr-question-formation': {
    title: 'Est-ce que와 도치 의문문',
    explanation: '프랑스어 의문문은 끝올림(일상), 문장 앞 "Est-ce que"(표준), 동사-주어 도치(격식) 3가지 방법이 있습니다.',
    rules: [
      '평서문 맨 앞에 "Est-ce que"를 붙이면 의문문이 됩니다.',
      'il/elle/on 앞에서는 "est-ce qu’"로 줄어듭니다.',
      '주요 의문사: Où(어디), Quand(언제), Pourquoi(왜), Combien(얼마).',
    ],
    exampleTranslations: ['Est-ce que를 쓴 표준 정중 의문문.', '기차역이 어디에 있나요?', '이 표는 얼마인가요?'],
    exercises: [
      { prompt: '표준 의문문으로 바꾸세요: "Tu habites ici."', explanation: '문장 맨 앞에 "Est-ce que"를 놓습니다.' },
      { prompt: '"어디"를 뜻하는 단어는?', explanation: '"Où"(악상 그라브 포함)가 "어디"입니다.' },
    ],
    quiz: [
      { prompt: '"얼마인가요?"를 묻는 말은?', explanation: '"Combien"으로 가격이나 수량을 묻습니다.' },
      { prompt: '빈칸: "Est-ce ___ elle travaille ici ?"', explanation: '"elle" 앞에서 "que"가 "qu’"로 줄어듭니다.' },
      { prompt: '"Parlez-vous français ?" (도치)는 어떤 말투인가요?', options: ['정중함 / 격식체', '속어', '틀린 표현'], explanation: '도치는 정중하고 격식 있는 프랑스어 표현입니다.' },
    ],
  },
  'fr-articles-prepositions': {
    title: '부분관사 (du, de la, de l’)',
    explanation: '음식이나 음료처럼 셀 수 있거나 정해진 수량이 아닌 대상("약간의 빵/물")에는 부분관사를 씁니다.',
    rules: [
      'du = de + le (남성): du pain, du café.',
      'de la (여성): de la soupe.',
      'de l’ (모음 또는 무음 h 앞): de l’eau.',
    ],
    exampleTranslations: ['커피 좀 주시겠어요?', '그녀는 시원한 물을 마셔요.', '우리는 샐러드를 사요.'],
    exercises: [
      { prompt: '빈칸: "Tu veux ___ thé ?" (le thé)', explanation: '"thé"가 남성이므로 "du thé"입니다.' },
      { prompt: '빈칸: "Il boit ___ eau." (l’eau)', explanation: '"eau"가 모음으로 시작하므로 "de l’eau"입니다.' },
    ],
    quiz: [
      { prompt: '"pain(남성)"에 알맞은 부분관사는?', explanation: '남성 단수에는 "du"를 씁니다.' },
      { prompt: '"Je ne veux pas ___ café"에서 "du"는 어떻게 되나요?', options: ['"du" 유지', '"de"로 바뀜', '"des"로 바뀜'], explanation: '부정문에서는 부분관사가 "de"로 바뀝니다.' },
      { prompt: '알맞은 관사: "à ___ aéroport" (남성, 모음 시작)', explanation: '모음 앞에서는 "à l’"을 씁니다.' },
    ],
  },
  'fr-common-mistakes': {
    title: 'Tu vs. Vous와 혼동하기 쉬운 단어',
    explanation: '친근한 "tu"와 정중한 "vous"의 구분, 그리고 영어와 비슷해 보이지만 뜻이 다른 단어들을 익혀 봅시다.',
    rules: [
      '친구·가족에게는 "tu", 낯선 사람·어른·직장에서는 "vous"를 씁니다.',
      '"attendre"는 "기다리다"이며, "참석하다(assister à)"가 아닙니다.',
      '"actuellement"은 "현재"이며, "실제로(en fait)"가 아닙니다.',
    ],
    exampleTranslations: ['"vous"를 쓴 정중한 부탁.', '역에서 기차를 기다리고 있어요(attendre).', '현재 파리에서 일하고 있어요.'],
    exercises: [
      { prompt: '호텔 프런트 직원에게 정중하게 인사하려면?', explanation: '서비스 및 직장 상황에서는 "vous"를 씁니다.' },
      { prompt: '"J’attends un ami"의 뜻은?', options: ['친구와 동행한다.', '친구를 기다리고 있다.', '친구 소리를 듣는다.'], explanation: '"attendre"는 "기다리다"라는 뜻입니다.' },
    ],
    quiz: [
      { prompt: '"actuellement"의 뜻은?', options: ['실제로', '현재 / 지금', '정확히'], explanation: '"actuellement"은 "현재"라는 뜻입니다.' },
      { prompt: '여러 명의 친구("너희들")에게 쓰는 대명사는?', explanation: '"vous"는 정중한 단수와 모든 복수 "여러분/너희들"에 씁니다.' },
      { prompt: '"회의에 참석하다"를 뜻하는 동사는?', explanation: '"assister à une réunion"이 회의에 참석하다입니다.' },
    ],
  },

  'de-parts-of-speech': {
    title: '대문자로 쓰는 명사와 3가지 성',
    explanation: '독일어에서는 모든 명사를 대문자로 시작합니다! 또한 명사에는 남성(der), 여성(die), 중성(das) 3가지 성이 있습니다.',
    rules: [
      '모든 명사는 항상 대문자로 시작합니다(das Buch, der Kaffee).',
      '복수 명사는 단수 성에 관계없이 항상 "die"를 씁니다(die Bücher).',
      '새 명사는 관사(der/die/das)와 함께 외우세요.',
    ],
    exampleTranslations: ['커피가 뜨거워요(남성).', '도서관이 조용해요(여성).', '빵이 신선해요(중성).'],
    exercises: [
      { prompt: '독일어 명사 대문자 규칙에 맞는 문장은?', explanation: '"Buch" 같은 명사는 항상 대문자로 씁니다.' },
      { prompt: '모든 복수 명사에 쓰이는 정관사는?', explanation: '주격 복수에서는 모든 명사가 "die"를 씁니다.' },
    ],
    quiz: [
      { prompt: '독일어 명사의 성은 몇 가지인가요?', options: ['2가지', '3가지', '4가지'], explanation: '남성(der), 여성(die), 중성(das) 3가지입니다.' },
      { prompt: '명사를 찾으세요: "Wir kaufen heute frisches Brot."', explanation: '"Brot"는 명사이므로 대문자로 시작합니다.' },
      { prompt: '복수형 빈칸: "___ Tickets sind hier."', explanation: '복수 "Tickets"에는 "Die"를 씁니다.' },
    ],
  },
  'de-tenses': {
    title: '현재시제와 구어체 과거 (Perfekt)',
    explanation: '독일어는 현재와 가까운 미래를 현재시제로 표현하고, 일상 회화의 과거는 현재완료(haben/sein + ge- 과거분사)를 씁니다.',
    rules: [
      '현재 어미: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t.',
      'Perfekt에서는 haben/sein이 2번째 자리에, 과거분사가 문장 맨 끝에 옵니다.',
      '많은 과거분사가 ge-로 시작합니다(gemacht, gelernt).',
    ],
    exampleTranslations: ['오늘 독일어를 배워요.', '어제 책을 샀어요(과거분사가 문장 끝).', '이동 동사 "gehen"은 "sein"을 씁니다.'],
    exercises: [
      { prompt: '"trinken"의 "du" 현재형은?', explanation: '"du"는 -st를 붙입니다: du trinkst.' },
      { prompt: 'Perfekt에서 과거분사는 어디에 오나요?', options: ['주어 바로 뒤', '절의 맨 끝', 'haben 앞'], explanation: '과거분사는 문장 마지막 위치로 갑니다.' },
    ],
    quiz: [
      { prompt: '빈칸: "Er ___ in Berlin." (wohnen)', explanation: '"er"는 -t를 붙입니다: wohnt.' },
      { prompt: '빈칸: "Ich ___ Kaffee getrunken."', explanation: '"trinken"은 "haben"과 씁니다 → Ich habe.' },
      { prompt: '"lernen"의 과거분사는?', explanation: '규칙 동사는 ge- + 어간 + -t: gelernt.' },
    ],
  },
  'de-sentence-formation': {
    title: 'V2 규칙 (동사는 항상 2번째 자리)',
    explanation: '독일어 평서문에서는 문장 맨 앞에 무엇이 오든 변화한 동사가 반드시 2번째 문법 자리에 와야 합니다.',
    rules: [
      '기본 어순: 주어(1) + 동사(2) + 나머지.',
      '시간이나 장소가 맨 앞(1)에 오면 동사는 (2)에 남고 주어가 (3)으로 이동합니다.',
      '평서문에서 동사 앞에 두 개 이상의 요소를 놓지 마세요.',
    ],
    exampleTranslations: ['주어(1) + 동사(2).', '시간(1) + 동사(2) + 주어(3).', '"haben"이 2번째 자리에 유지됩니다.'],
    exercises: [
      { prompt: '"Morgen(내일)"으로 문장을 시작하세요:', explanation: '동사 "gehe"가 2번째 자리에 와야 합니다.' },
      { prompt: '"Jetzt verstehe ich das"에서 2번째 요소는?', explanation: '변화한 동사 "verstehe"가 2번째 자리입니다.' },
    ],
    quiz: [
      { prompt: '올바른 독일어 문장을 고르세요:', explanation: 'V2 규칙에 따라 "Heute" 바로 뒤에 "trinke"가 옵니다.' },
      { prompt: '문장 전체를 부정하는 "nicht"는 보통 어디에 오나요?', options: ['1번째 자리', '문장 끝부분(부정사/분사 앞)', '주어 앞'], explanation: '문장 부정 "nicht"는 목적어/대명사 뒤쪽 끝에 옵니다.' },
      { prompt: '배열하세요: (im Park / wir / gehen / spazieren)', explanation: '주어 + 동사(gehen) + 장소 + 부정사.' },
    ],
  },
  'de-question-formation': {
    title: 'W-의문문과 Ja/Nein 의문문',
    explanation: '독일어 의문문은 W-의문사로 시작하거나(동사 2번째), 예/아니오 질문일 때 동사가 맨 앞(1번째)에 옵니다.',
    rules: [
      '예/아니오 질문: 동사(1) + 주어(2) + 나머지? (Sprechen Sie Deutsch?)',
      'W-질문: W-의문사(1) + 동사(2) + 주어(3)? (Woher kommst du?)',
      '주요 W-단어: Wer(누구), Was(무엇), Wo(어디), Wann(언제), Wie(어떻게).',
    ],
    exampleTranslations: ['동사로 시작하는 예/아니오 질문.', '기차역이 어디인가요?', '이 재킷은 얼마인가요?'],
    exercises: [
      { prompt: '"시간 있니?"를 물으려면:', explanation: '예/아니오 질문은 동사로 시작합니다: "Hast du Zeit?".' },
      { prompt: '"언제"를 뜻하는 W-단어는?', explanation: '"Wann"이 시간을 묻습니다.' },
    ],
    quiz: [
      { prompt: '빈칸: "___ heißt du?" (이름이 뭐니?)', explanation: '독일어에서는 "Wie heißt du?"라고 묻습니다.' },
      { prompt: '"Wo arbeitet Anna?"에서 "arbeitet"의 위치는?', options: ['첫 번째', '두 번째', '마지막'], explanation: 'W-단어가 1번째, 동사가 2번째입니다.' },
      { prompt: '정중한 예/아니오 질문: "___ Sie mir helfen?"', explanation: '격식체 "Sie"는 복수형 동사 "Können"을 씁니다.' },
    ],
  },
  'de-articles-prepositions': {
    title: '주격 vs. 목적격 (der → den)',
    explanation: '남성 명사가 문장의 직접 목적어가 되면 관사가 "der/ein"에서 "den/einen"으로 바뀝니다.',
    rules: [
      '주격(Nominativ) = 동작을 하는 주어 (Der Mann trinkt).',
      '목적격(Accusativ) = 동작을 받는 직접 목적어 (Ich sehe den Mann).',
      '여성(die), 중성(das), 복수(die)는 주격과 목적격 형태가 같습니다.',
    ],
    exampleTranslations: ['"Der Kaffee"가 목적어이므로 "einen Kaffee".', '남성 목적어는 "den"을 씁니다.', '중성 "das"는 그대로 "das"입니다.'],
    exercises: [
      { prompt: '빈칸: "Ich kaufe ___ Stadtplan." (der Stadtplan)', explanation: '남성 직접 목적어이므로 "einen"을 씁니다.' },
      { prompt: '빈칸: "Sie hat ___ Fahrkarte." (die Fahrkarte)', explanation: '여성 "die/eine"는 목적격에서도 변하지 않습니다.' },
    ],
    quiz: [
      { prompt: '목적격에서 형태가 바뀌는 관사는?', options: ['남성 (der → den)', '여성 (die)', '중성 (das)'], explanation: '남성 단수만 주격과 목적격에서 바뀝니다.' },
      { prompt: '빈칸: "Ich brauche ___ Reisepass." (der Reisepass)', explanation: '"brauche" 뒤 직접 목적어이므로 "den"을 씁니다.' },
      { prompt: '전치사 "für"는 항상 목적격 지배: "Das ist für ___ Lehrer."', explanation: '"für"는 목적격을 취하므로 "den Lehrer"입니다.' },
    ],
  },
  'de-common-mistakes': {
    title: 'Sie vs. du와 "Ich bin heiß" 주의',
    explanation: '온도 감각 표현을 직역하지 말고, 대문자 격식체 "Sie"와 소문자 "sie"를 정확히 구분하세요.',
    rules: [
      '"Ich bin heiß"가 아니라 "Mir ist heiß/kalt(나에게 덥다/춥다)"라고 말합니다.',
      '격식체 "Sie"는 항상 대문자로, 그녀/그들 "sie"는 소문자로 씁니다.',
      '"wo(어디에)", "woher(어디에서)", "wohin(어디로)"을 구분하세요.',
    ],
    exampleTranslations: ['오늘 추워요(직역: 나에게 춥다).', '격식체 "Sie"는 대문자로 씁니다.', '어디에서 오셨나요?'],
    exercises: [
      { prompt: '"추워요"를 독일어로 어떻게 말하나요?', explanation: '여격 대명사를 써서 "Mir ist kalt"라고 합니다.' },
      { prompt: '"어디로 가니?"를 물으려면:', explanation: '목적지/방향은 "Wohin"을 씁니다.' },
    ],
    quiz: [
      { prompt: '대문자 "Sie"의 뜻은?', options: ['그녀', '당신(격식)', '그것'], explanation: '대문자 "Sie"는 항상 정중한 "당신"입니다.' },
      { prompt: '"따뜻해요/더워요"의 올바른 표현은?', explanation: '온도 감각은 "Mir ist ..."를 씁니다.' },
      { prompt: '"Woher"는 무엇을 묻나요?', options: ['출신(어디에서)', '현재 위치', '시간'], explanation: '"Woher"는 "어디에서"라는 뜻입니다.' },
    ],
  },

  'it-parts-of-speech': {
    title: '명사 어미와 복수형 (-o/-i, -a/-e)',
    explanation: '이탈리아어 명사는 끝 글자만 보아도 성별과 단·복수를 쉽게 알 수 있습니다.',
    rules: [
      '-o로 끝나는 남성 명사는 복수에서 -i가 됩니다(il libro → i libri).',
      '-a로 끝나는 여성 명사는 복수에서 -e가 됩니다(la mela → le mele).',
      '-e로 끝나는 명사는 남·여 모두 복수에서 -i가 됩니다.',
    ],
    exampleTranslations: ['남성 명사와 일치한 형용사.', '여성 복수 -a → -e.', '남성 복수 -o → -i.'],
    exercises: [
      { prompt: '복수로 바꾸세요: "la domanda" (질문)', explanation: '여성 -a는 -e로 바뀝니다: le domande.' },
      { prompt: '복수로 바꾸세요: "il quaderno" (공책)', explanation: '남성 -o는 -i로 바뀝니다: i quaderni.' },
    ],
    quiz: [
      { prompt: '"la stazione"의 복수형:', explanation: '-e로 끝나는 여성 명사의 복수는 -i입니다(le stazioni).' },
      { prompt: '빈칸: "Una giacca ___" (빨간)', explanation: '"giacca"가 여성 단수이므로 "rossa"입니다.' },
      { prompt: '보통 남성 단수를 나타내는 어미는?', explanation: '-o가 기본 남성 단수 어미입니다.' },
    ],
  },
  'it-tenses': {
    title: '현재시제 동사 (-are, -ere, -ire)',
    explanation: '이탈리아어 동사는 -are, -ere, -ire 세 그룹으로 나뉘며 어미가 주어를 나타내므로 주어 대명사는 생략할 수 있습니다.',
    rules: [
      '"io(나)"는 어미를 빼고 -o를 붙입니다(parlo, leggo, parto).',
      '"tu(너)"는 세 그룹 모두 -i를 붙입니다(parli, leggi, parti).',
      '"noi(우리)"는 모든 그룹에서 -iamo를 씁니다(parliamo, leggiamo, partiamo).',
    ],
    exampleTranslations: ['저는 매일 이탈리아어를 말해요.', '우리는 재미있는 책을 읽고 있어요.', '기차는 9시에 출발해요.'],
    exercises: [
      { prompt: '"studiare"의 "noi" 형태는?', explanation: '"noi"는 항상 -iamo입니다: studiamo.' },
      { prompt: '"scrivere"의 "tu" 형태는?', explanation: '"tu"는 -i를 붙입니다: scrivi.' },
    ],
    quiz: [
      { prompt: '빈칸: "Io ___ al ristorante." (mangiare)', explanation: '1인칭 단수는 -o: mangio.' },
      { prompt: '빈칸: "Voi ___ molto bene." (parlare)', explanation: '"voi"의 -are 동사는 -ate: parlate.' },
      { prompt: '모든 동사 그룹에서 "noi"가 공유하는 어미는?', explanation: '-iamo가 모든 그룹에서 공통입니다.' },
    ],
  },
  'it-sentence-formation': {
    title: '"Non" 부정문과 C’è / Ci sono',
    explanation: '부정문은 동사 바로 앞에 "non"을 붙이면 됩니다. "~이 있다"는 단수 "c’è", 복수 "ci sono"를 씁니다.',
    rules: [
      '항상 변화한 동사 바로 앞에 "non"을 둡니다(Non capisco).',
      '단수에는 "c’è", 복수에는 "ci sono"를 씁니다.',
      '"non... niente(아무것도 ~않다)" 같은 이중 부정이 문법적으로 필수입니다!',
    ],
    exampleTranslations: ['여기에 여권이 없어요.', '광장 근처에 약국이 있어요.', '도서관에 학생이 많아요.'],
    exercises: [
      { prompt: '빈칸: "___ un buon ristorante qui vicino?"', explanation: '단수 "un buon ristorante"에는 "C’è"를 씁니다.' },
      { prompt: '부정문으로 바꾸세요: "Parlo tedesco."', explanation: '동사 바로 앞에 "Non"을 씁니다.' },
    ],
    quiz: [
      { prompt: '빈칸: "___ due biglietti sul tavolo."', explanation: '복수 "due biglietti"에는 "Ci sono"가 필요합니다.' },
      { prompt: '"모르겠어요"를 이탈리아어로 하면?', explanation: '동사 부정에는 "no"가 아니라 "non"을 씁니다.' },
      { prompt: '이탈리아어로 올바른 문장은?', explanation: '"아무것도"는 "non" + "niente"로 씁니다.' },
    ],
  },
  'it-question-formation': {
    title: '억양과 의문사',
    explanation: '이탈리아어 예/아니오 질문은 평서문과 어순이 같으며, 문장 끝 억양만 올리면 됩니다.',
    rules: [
      '조동사가 필요 없습니다: "Parli inglese?" (영어 하세요?)',
      '핵심 의문사: Che / Cosa(무엇), Dove(어디), Quando(언제), Perché(왜), Quanto(얼마).',
      '"è" 앞에서는 "dove"와 "come"의 끝 -e가 탈락합니다: Dov’è? Com’è?',
    ],
    exampleTranslations: ['역이 어디인가요? (dove + è → dov’è)', '이 표는 얼마인가요?', '어떻게 생각하세요?'],
    exercises: [
      { prompt: '"dove + è"를 축약하면?', explanation: '"Dove" + "è"는 "Dov’è"가 됩니다.' },
      { prompt: '"왜"와 "왜냐하면" 두 가지 뜻을 가진 단어는?', explanation: '"Perché"가 두 의미로 모두 쓰입니다.' },
    ],
    quiz: [
      { prompt: '"몇 시인가요?"를 묻는 말은?', explanation: '"Che ora è?"가 시간을 묻는 표현입니다.' },
      { prompt: '"계산서가 얼마인가요?"는?', explanation: '"Quanto"로 가격이나 양을 묻습니다.' },
      { prompt: '이탈리아어 예/아니오 질문은:', options: ['평서문 어순에 끝을 올리는 억양', '"do"가 필요함', '항상 동사를 맨 뒤로 보냄'], explanation: '끝을 올리는 억양으로 의문문을 만듭니다.' },
    ],
  },
  'it-articles-prepositions': {
    title: 'Lo / Gli / L’과 전치사 결합',
    explanation: '남성 관사는 뒤따르는 단어의 첫 소리에 따라 고르며, 전치사(a, da, di, in, su)는 관사와 하나로 합쳐집니다.',
    rules: [
      'z, gn, ps, s+자음으로 시작하는 남성 단어 앞에는 "lo"(복수 "gli")를 씁니다.',
      '모음으로 시작하는 모든 단수 명사 앞에는 "l’"을 씁니다.',
      '전치사 결합: in + il = nel, a + la = alla, di + il = del.',
    ],
    exampleTranslations: ['sc- 앞에는 "lo", 그리고 in + la = nella.', 'a + l’ = all’.', '"lo studente"의 복수는 "gli studenti".'],
    exercises: [
      { prompt: '"studente"(s + 자음)에 알맞은 관사는?', explanation: 's + 자음 앞 남성 단수는 "lo"를 씁니다.' },
      { prompt: '"in + la"를 합치면?', explanation: 'in + la는 "nella"로 축약됩니다.' },
    ],
    quiz: [
      { prompt: '"lo zio"(삼촌)의 복수형:', explanation: '"lo"는 복수에서 "gli"가 됩니다.' },
      { prompt: '"di + il"의 결합형:', explanation: 'di + il = del.' },
      { prompt: '"orologio"(남성, 모음 시작)의 관사는?', explanation: '모음으로 시작하는 단수 명사는 "l’"을 씁니다.' },
    ],
  },
  'it-common-mistakes': {
    title: '나이/감각의 Avere와 Lei vs. Tu',
    explanation: '이탈리아어는 나이, 배고픔, 목마름, 더위/추위를 "essere(이다)"가 아니라 "avere(가지다)"로 표현합니다.',
    rules: [
      '"Sono venti anni"가 아니라 "Ho venti anni(20살이다)"라고 합니다.',
      '"Ho fame / Ho sete / Ho freddo / Ho caldo".',
      '정중한 존칭 "Lei"에는 3인칭 단수 동사를 씁니다.',
    ],
    exampleTranslations: ['달리기 후에 목이 아주 말라요.', '몇 살이에요?', '정중한 요청(Lei 형태).'],
    exercises: [
      { prompt: '"배고파요"를 이탈리아어로 하면?', explanation: '"avere"를 써서 "Ho fame"이라고 합니다.' },
      { prompt: '정중한 "Lei"와 함께 쓰는 동사 형태는?', options: ['1인칭(io)', '2인칭(tu)', '3인칭 단수(lui/lei)'], explanation: '존칭 "Lei"는 "lei(그녀)"와 동일하게 변화합니다.' },
    ],
    quiz: [
      { prompt: '"그녀는 25살이에요"를 번역하면:', explanation: '나이는 항상 "avere(ha)"를 씁니다.' },
      { prompt: '정중한 인사: "Come ___ oggi, Signora?"', explanation: '존칭 Lei는 3인칭 단수 "sta"를 씁니다.' },
      { prompt: '"추워요"에 맞는 표현은?', explanation: '"Ho freddo"가 춥다는 뜻입니다.' },
    ],
  },

  'ja-parts-of-speech': {
    title: 'い형용사, な형용사, 명사',
    explanation: '일본어 형용사는 い형용사(い로 끝남)와 な형용사(명사 앞에서 な가 필요함) 두 그룹으로 나뉩니다.',
    rules: [
      'い형용사는 명사 앞에 바로 붙습니다(新しい本 — 새 책).',
      'な형용사는 명사 앞에 な를 붙입니다(静かな図書館 — 조용한 도서관).',
      '명사는 성이나 복수에 따라 변하지 않으며 문맥으로 수량을 알 수 있습니다.',
    ],
    exampleTranslations: ['맛있는 커피입니다(い형용사).', '조용한 곳을 좋아해요(な형용사 + な).', '새 공책을 샀어요.'],
    exercises: [
      { prompt: '"shizuka"(조용한, な형용사)와 "heya"(방)을 연결하세요:', explanation: 'な형용사는 명사 바로 앞에 な(na)가 필요합니다.' },
      { prompt: '어느 것이 い형용사인가요?', explanation: '"oishii"는 -i로 끝나며 명사를 직접 꾸밉니다.' },
    ],
    quiz: [
      { prompt: '일본어 명사는 복수를 어떻게 나타내나요?', options: ['항상 -s 붙임', '보통 변하지 않고 문맥으로 나타냄', '관사를 바꿈'], explanation: '일본어 명사에는 필수 복수 어미가 없습니다.' },
      { prompt: '빈칸: "便利___アプリ" (편리한 앱, な형용사)', explanation: 'な형용사는 명사 앞에서 な를 씁니다.' },
      { prompt: '일본어에서 무엇이 먼저 오나요?', options: ['명사 다음 형용사', '형용사 다음 명사', '동사 다음 형용사'], explanation: '수식어는 항상 명사 앞에 옵니다.' },
    ],
  },
  'ja-tenses': {
    title: '정중형 -masu(현재)와 -mashita(과거)',
    explanation: '일본어 동사는 비과거(현재·미래)와 과거 2가지 시제가 있으며, 정중한 말투에서는 -ます(-masu)로 끝납니다.',
    rules: [
      '비과거 긍정: -ます (食べます — 먹어요 / 먹을 거예요).',
      '비과거 부정: -ません (食べません — 안 먹어요).',
      '과거 긍정: -ました (食べました — 먹었어요); 과거 부정: -ませんでした.',
    ],
    exampleTranslations: ['매일 아침 커피를 마셔요.', '어제 역에 갔어요.', '오늘은 고기를 안 먹어요.'],
    exercises: [
      { prompt: '"nomimasu"(마시다)를 과거형("마셨다")으로 바꾸세요:', explanation: '-masu를 -mashita로 바꾸면 정중 과거형이 됩니다.' },
      { prompt: '"가지 않았다"를 정중하게 말하면?', explanation: '정중 과거 부정은 -masen deshita로 끝납니다.' },
    ],
    quiz: [
      { prompt: '"shimasu"는 무엇을 나타내나요?', options: ['현재 습관과 미래 동작', '과거 동작만', '명령만'], explanation: '-masu는 비과거(현재와 미래)입니다.' },
      { prompt: '빈칸: "昨日、友達に会い___。" (만났다)', explanation: '"Kinō"(어제)에는 과거 어미 -ました를 씁니다.' },
      { prompt: '정중 현재 부정 어미는?', explanation: '-ません(-masen)이 정중한 부정입니다.' },
    ],
  },
  'ja-sentence-formation': {
    title: 'SOV 어순과 です (desu)',
    explanation: '일본어는 주어–목적어–동사(SOV) 어순을 따르므로 동사나 "desu"가 항상 문장 맨 끝에 옵니다.',
    rules: [
      'A는 B입니다: [A] は [B] です (は는 화제, です는 정중한 마무리).',
      '동작 문장: [주어] は [목적어] を [동사].',
      'です의 부정은 じゃありません / ではありません입니다.',
    ],
    exampleTranslations: ['저는 학생입니다.', '마야 씨는 책을 읽어요(동사가 문장 끝).', '이것은 제 사전이 아닙니다.'],
    exercises: [
      { prompt: '일본어에서 주동사는 항상 어디에 오나요?', options: ['맨 앞', '가운데', '맨 끝'], explanation: '일본어는 동사가 맨 끝에 오는 SOV 언어입니다.' },
      { prompt: '직접 목적어를 나타내는 조사는?', explanation: 'を("o"로 발음)가 직접 목적어를 나타냅니다.' },
    ],
    quiz: [
      { prompt: '배열하세요: (飲みます / 水 / を / 私 / は)', explanation: '화제 + は + 목적어 + を + 동사.' },
      { prompt: '"です (desu)"의 역할은?', options: ['명사 서술어를 정중하게 만듦', '의문문 표시', '목적어 대체'], explanation: 'です는 명사/형용사 문장을 정중하게 끝맺습니다.' },
      { prompt: '"desu"의 정중 부정형:', explanation: 'じゃありません(또는 ではありません)이 です를 부정합니다.' },
    ],
  },
  'ja-question-formation': {
    title: '의문 조사 か (ka)',
    explanation: '일본어에서 정중한 질문은 어순을 바꿀 필요 없이 문장 끝에 か(ka)만 붙이면 됩니다!',
    rules: [
      '평서문 + か = 의문문 (学生です → 学生ですか。).',
      '의문사(何 nani, どこ doko, いつ itsu, いくら ikura)는 대답이 들어갈 자리에 그대로 둡니다.',
      '정중한 질문은 か 자체가 물음표 역할을 하므로 。로 끝맺기도 합니다.',
    ],
    exampleTranslations: ['역이 어디입니까?', '이것은 얼마입니까?', '일본어를 아십니까?'],
    exercises: [
      { prompt: '"Oishii desu"를 의문문으로 바꾸세요:', explanation: 'です 바로 뒤에 か를 붙입니다.' },
      { prompt: '"얼마인가요?"를 묻는 단어는?', explanation: 'いくら(ikura)가 가격을 묻습니다.' },
    ],
    quiz: [
      { prompt: '정중한 평서문을 의문문으로 바꾸는 조사는?', explanation: '문장 끝의 か가 말로 하는 물음표 역할을 합니다.' },
      { prompt: '"どこ (doko)"의 뜻은?', options: ['어디', '누구', '언제'], explanation: 'どこ는 "어디"라는 뜻입니다.' },
      { prompt: '빈칸: "お名前は___ですか。" (성함이 어떻게 되세요?)', explanation: '何(desu 앞에서는 nan)이 "무엇"을 묻습니다.' },
    ],
  },
  'ja-articles-prepositions': {
    title: '핵심 조사: は, に, で, の',
    explanation: '일본어는 관사가 없는 대신 명사 뒤에 조사를 붙여 문장 속 역할을 나타냅니다.',
    rules: [
      'の(no)는 "~의"처럼 명사와 명사를 연결합니다(私の本 — 내 책).',
      'に(ni)는 목적지나 구체적인 시각을 나타냅니다(東京に行きます / 七時に).',
      'で(de)는 동작이 일어나는 장소나 교통수단을 나타냅니다(図書館で勉強します / 地下鉄で行きます).',
    ],
    exampleTranslations: ['도서관에서 책을 읽어요(동작 장소 → で).', '9시에 사무실에 도착해요(시간과 도착지 → に).', '일본 음식(소유/연결 → の).'],
    exercises: [
      { prompt: '동작 장소 조사 고르기: "レストラン___食べます。"', explanation: '식사라는 동작이 일어나는 장소에는 で를 씁니다.' },
      { prompt: '목적지 조사 고르기: "空港___行きます。"', explanation: '行く(가다)의 목적지에는 に를 씁니다.' },
    ],
    quiz: [
      { prompt: '"내 사전" 번역: "私___辞書"', explanation: 'の가 소유자와 명사를 연결합니다.' },
      { prompt: '"8시에"처럼 시각을 나타내는 조사는?', explanation: '구체적인 시점에는 に를 씁니다.' },
      { prompt: '교통수단: "電車___行きます" (기차로 가다)', explanation: 'で는 수단이나 도구를 나타냅니다.' },
    ],
  },
  'ja-common-mistakes': {
    title: '"Watashi" 남용과 "-san" 규칙',
    explanation: '초보자들은 매 문장마다 "Watashi wa"를 반복하거나 자기 이름에 "-san"을 붙이는 실수를 자주 합니다.',
    rules: [
      '문맥상 본인 이야기임이 분명하면 "Watashi wa"를 생략하세요.',
      '"-san"(さん)은 다른 사람에게만 쓰며, 자기 이름에는 절대 붙이지 마세요!',
      '존재 장소는 に(駅にいます), 동작 장소는 で(駅で買います)를 구분하세요.',
    ],
    exampleTranslations: ['자기 이름에는 "-san"을 붙이지 않습니다.', '다른 사람 이름에 붙이는 정중한 "-san".', '"Watashi wa"를 자연스럽게 생략했습니다.'],
    exercises: [
      { prompt: '다니엘이 자기소개를 할 때 올바른 표현은?', explanation: '자기 이름에는 절대 -san을 붙이지 않습니다.' },
      { prompt: '"어디 가세요?"라는 질문에 가장 자연스러운 대답은?', explanation: '주어가 분명할 때는 반복되는 "Watashi wa"를 생략합니다.' },
    ],
    quiz: [
      { prompt: '스스로를 "Yamada-san"이라고 부를 수 있나요?', options: ['네, 항상', '아니요, -san은 남에게만 씁니다', '저녁에만'], explanation: '경칭 -san은 타인에게만 사용합니다.' },
      { prompt: '알맞은 조사: "カフェ___コーヒーを飲みます。"', explanation: '카페에서 커피를 마시는 동작이므로 で를 씁니다.' },
      { prompt: '"Watashi wa"를 자주 생략하는 이유는?', options: ['일본어는 문맥에 의존하기 때문', '말하는 게 무례해서', '동사에 성별이 있어서'], explanation: '문맥상 이미 알려진 화제는 생략하는 것이 자연스럽습니다.' },
    ],
  },
};
