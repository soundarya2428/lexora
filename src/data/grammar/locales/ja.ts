import type { GrammarLessonLocale } from '../../../types/lexora';

export const JA_GRAMMAR_LOCALE: Record<string, GrammarLessonLocale> = {
  'en-parts-of-speech': {
    title: '名詞・動詞・形容詞',
    explanation: '英語の文は、名詞（人・場所・物）、動詞（動作・状態）、形容詞（名詞を説明する語）が基本となります。',
    rules: [
      '形容詞はほとんどの場合、説明する名詞の前に置きます（a green book）。',
      '規則的な単数名詞は -s または -es を付けて複数形にします（book → books, bus → buses）。',
      '現在形では、主語が he / she / it のとき動詞に -s を付けます（she reads）。',
    ],
    exampleTranslations: [
      '名詞（teacher）、形容詞（friendly）、動詞（writes）。',
      '形容詞が前に置かれた複数名詞。',
      '三人称単数の動詞には -s が付きます。',
    ],
    exercises: [
      { prompt: '「a quiet library」の中で形容詞はどれですか？', explanation: '「quiet」は名詞「library」を説明しているので形容詞です。' },
      { prompt: '正しい動詞を選びましょう：「Daniel ___ coffee every morning.」', explanation: '三人称単数（Daniel）の現在形なので -s を付けて「drinks」になります。' },
    ],
    quiz: [
      { prompt: '自然な語順を選びましょう：', explanation: '英語では形容詞が名詞の前に来ます。' },
      { prompt: '「They study together」の中で動詞はどれですか？', explanation: '「study」が動作を表す動詞です。' },
      { prompt: '空欄を埋めましょう：「My colleague ___ helpful notes.」', explanation: '単数主語「My colleague」には「shares」が合います。' },
    ],
  },
  'en-tenses': {
    title: '現在形と過去形',
    explanation: '習慣や事実には現在形を使い、過去の特定の時点で完了した動作には過去形を使います。',
    rules: [
      '規則動詞の過去形は語尾に -ed を付けます（work → worked）。',
      'よく使う不規則動詞は形が変わります（go → went, see → saw, buy → bought）。',
      '過去の疑問文は「did」、否定文は「didn’t + 動詞の原形」を使います。',
    ],
    exampleTranslations: [
      '毎日の習慣を表す現在形。',
      '完了した過去の出来事を表す -ed の過去形。',
      '「go」の不規則な過去形。',
    ],
    exercises: [
      { prompt: '過去形を選びましょう：「Yesterday she ___ a new notebook.」', explanation: '「buy」は不規則動詞で、過去形は「bought」です。' },
      { prompt: '正しい否定文を選びましょう：', explanation: '「didn’t」の後ろは必ず動詞の原形（go）を使います。' },
    ],
    quiz: [
      { prompt: '空欄を埋めましょう：「Every morning he ___ a cup of tea.」', explanation: '「Every morning」は現在の習慣を示します。' },
      { prompt: '空欄を埋めましょう：「Last week we ___ our project early.」', explanation: '「Last week」は過去の完了した出来事を示します。' },
      { prompt: '過去形が不規則な動詞はどれですか？', explanation: '「saw」は「see」の不規則過去形です。' },
    ],
  },
  'en-sentence-formation': {
    title: '主語＋動詞＋目的語（SVO）の語順',
    explanation: '英語の平叙文は「主語 + 動詞 + 目的語（SVO）」の語順をとり、時を表す語は文末または文頭に置きます。',
    rules: [
      '主語を必ず置きます（天気でも「It is sunny」のように it が必要です）。',
      '主語のすぐ後ろに動詞、その後に目的語を置きます。',
      '「today」「tomorrow」などの時の表現は文末に置くのが自然です。',
    ],
    exampleTranslations: [
      '主語（Maya）+ 動詞（reads）+ 目的語（Spanish books）。',
      '形式主語「It」が必要です。',
      '文末に置かれた時の表現。',
    ],
    exercises: [
      { prompt: '自然な語順に並べましょう：(tea / drinks / he / green)', explanation: '主語（He）+ 動詞（drinks）+ 目的語（green tea）。' },
      { prompt: '文法的に完全な文はどれですか？', explanation: '英語の文には主語（「It」）が必要です。' },
    ],
    quiz: [
      { prompt: '正しい SVO の語順を選びましょう：', explanation: '主語（She）+ 動詞（bought）+ 目的語（a ticket）。' },
      { prompt: '「yesterday」のような時の副詞は通常どこに置きますか？', options: ['動詞と目的語の間', '文末または文頭', '形容詞と名詞の間'], explanation: '時の表現は文末または文頭に置きます。' },
      { prompt: '空欄を埋めましょう：「___ is very quiet in the library.」', explanation: '単数の形式主語「It」が「is」と組み合わさります。' },
    ],
  },
  'en-question-formation': {
    title: 'Do/Does と Wh- 疑問文',
    explanation: '英語の「はい／いいえ」で答える疑問文は、主語の前に助動詞（do, does, is, can）を置いて作ります。',
    rules: [
      'I/you/we/they には「Do」、he/she/it には「Does」＋動詞の原形を使います。',
      'be 動詞（is/are）や can がある文は、動詞と主語を入れ替えるだけです。',
      '疑問詞（Where, What, When, Why, How）は文の一番前に置きます。',
    ],
    exampleTranslations: [
      '「Do」を使った Yes/No 疑問文。',
      'Wh- 語 + does + 主語 + 動詞の原形。',
      'be 動詞の倒置。',
    ],
    exercises: [
      { prompt: '正しい疑問文を選びましょう：', explanation: '主語が「you」なので「do」を使います：「Where do you live?」。' },
      { prompt: '空欄を埋めましょう：「___ she work in this office?」', explanation: '三人称単数「she」と一般動詞「work」なので「Does」を使います。' },
    ],
    quiz: [
      { prompt: '正しい疑問文の形を選びましょう：', explanation: '「Does」の後ろでは動詞は -s の付かない原形「like」になります。' },
      { prompt: '場所を尋ねる疑問詞はどれですか？', explanation: '「Where」は場所を尋ねます。' },
      { prompt: '空欄を埋めましょう：「___ this seat free?」', explanation: '一般動詞がないので「Is」を前に出します。' },
    ],
  },
  'en-articles-prepositions': {
    title: '冠詞 A / An / The と前置詞 In / On / At',
    explanation: '冠詞は名詞が一般的か特定かを示し、前置詞（in, on, at）は時間や場所を明確にします。',
    rules: [
      '子音で始まる音の前は「a」、母音で始まる音の前は「an」を使います（an hour）。',
      '話し手と聞き手の双方が特定できるものには「the」を使います。',
      '時間：AT（時刻 at 9:00）、ON（曜日・日付 on Monday）、IN（月・年・時間帯 in July）。',
    ],
    exampleTranslations: [
      '母音の音の前は「an」、子音の音の前は「a」。',
      '時刻には「at」、曜日には「on」。',
      '囲まれた空間には「in」。',
    ],
    exercises: [
      { prompt: '適切な冠詞を選びましょう：「She waited for ___ hour.」', explanation: '「hour」は母音（/aʊər/）で始まるため「an」を使います。' },
      { prompt: '空欄を埋めましょう：「Our flight leaves ___ Friday.」', explanation: '曜日には前置詞「on」を使います。' },
    ],
    quiz: [
      { prompt: '正しい組み合わせ：「___ airport is busy ___ morning.」', explanation: '特定の空港（The）と時間帯（in the morning）。' },
      { prompt: '「at」を使うのはどれですか？', options: ['Monday', '7:30 PM', 'August'], explanation: '具体的な時刻には必ず「at」を使います。' },
      { prompt: '適切な冠詞：「He ordered ___ espresso.」', explanation: '「espresso」は母音で始まるので「an espresso」です。' },
    ],
  },
  'en-common-mistakes': {
    title: '数えられない名詞と二重否定',
    explanation: '英語でよくあるミスは、不可算名詞（information, advice）を複数形にすることと、1つの文に否定語を2つ入れることです。',
    rules: [
      '「information」「advice」「luggage」「homework」には -s を付けません。',
      '不可算名詞には「many」ではなく「much」や「some」を使います。',
      '1つの節に否定語は1つだけ（「I don’t have any time」）。',
    ],
    exampleTranslations: [
      '「advices」とは言いません。',
      '「luggage」は不可算名詞です。',
      '「didn’t」には「no one」ではなく「anyone」を合わせます。',
    ],
    exercises: [
      { prompt: '正しい文はどれですか？', explanation: '「homework」は不可算名詞なので複数形や「a」は付けられません。' },
      { prompt: '二重否定を直しましょう：「We don’t need ___ receipts.」', explanation: '否定動詞（don’t need）の後ろは「any」を使います。' },
    ],
    quiz: [
      { prompt: '自然な文を選びましょう：', explanation: '「information」は英語では不可算名詞です。' },
      { prompt: '正しい文を選びましょう：', explanation: '二重否定を避け、主語「he」には「doesn’t」を使います。' },
      { prompt: '数えられる名詞はどれですか？', explanation: '「ticket」は 1枚、2枚と数えられます。' },
    ],
  },

  'es-parts-of-speech': {
    title: '名詞の性と形容詞の一致',
    explanation: 'スペイン語ではすべての名詞が男性名詞または女性名詞に分かれ、形容詞も名詞の性と数に一致させます。',
    rules: [
      '-o で終わる名詞は多くが男性（el libro）、-a で終わる名詞は多くが女性（la mesa）です。',
      '形容詞は通常、名詞の後ろに置きます（un café caliente）。',
      '母音で終わる語には -s、子音で終わる語には -es を付けて複数形にします。',
    ],
    exampleTranslations: ['その面白い本（男性単数）。', '赤いりんご（女性複数）。', 'モダンなオフィス（女性単数）。'],
    exercises: [
      { prompt: '形容詞を一致させましょう：「la chaqueta ___」（赤 / rojo）', explanation: '「chaqueta」は女性単数なので「roja」になります。' },
      { prompt: '複数形にしましょう：「el boleto barato」', explanation: '冠詞・名詞・形容詞すべてに複数語尾を付けます。' },
    ],
    quiz: [
      { prompt: '空欄を埋めましょう：「Unas naranjas ___」（新鮮な）', explanation: '「naranjas」は女性複数なので「frescas」です。' },
      { prompt: 'スペイン語で形容詞は通常どこに置きますか？', options: ['名詞の後ろ', '冠詞の前', '段落の最後'], explanation: '説明的な形容詞は通常名詞の後ろに置きます。' },
      { prompt: '男性単数の組み合わせを選びましょう：', explanation: '「hotel」は男性名詞なので「el」と「tranquilo」を合わせます。' },
    ],
  },
  'es-tenses': {
    title: '規則動詞の現在形（-ar, -er, -ir）',
    explanation: 'スペイン語の動詞は語尾によって3グループ（-ar, -er, -ir）に分かれ、語尾を取って主語に合う語尾を付けます。',
    rules: [
      '「yo（私）」の現在形は3グループとも -o で終わります（hablo, como, vivo）。',
      '「tú（君）」は -ar 動詞が -as、-er/-ir 動詞が -es を取ります。',
      '動詞の語尾で主語が分かるため、yo や tú などの代名詞はよく省略されます。',
    ],
    exampleTranslations: ['私は毎日スペイン語を話します。', '朝コーヒーを飲みますか？', '私たちは駅の近くに住んでいます。'],
    exercises: [
      { prompt: '「estudiar（勉強する）」を「yo」に活用させましょう：', explanation: '-ar を取って -o を付けます：estudio。' },
      { prompt: '「comer（食べる）」を「tú」に活用させましょう：', explanation: '-er 動詞の tú は -es を付けます：comes。' },
    ],
    quiz: [
      { prompt: '空欄：「Nosotros ___ en la biblioteca.」（leer）', explanation: 'nosotros の -er 動詞は -emos：leemos。' },
      { prompt: '空欄：「Ella ___ una carta.」（escribir）', explanation: '三人称単数（-ir）は -e：escribe。' },
      { prompt: '「Yo hablo」で「yo」を省略できる理由は？', options: ['語尾 -o で主語が「yo」と分かるから', '代名詞が存在しないから', '動詞が変化しないから'], explanation: '動詞の語尾が主語を明確に示します。' },
    ],
  },
  'es-sentence-formation': {
    title: '否定文と Ser / Estar',
    explanation: 'スペイン語の「〜である／いる」には SER（本質・職業・出身）と ESTAR（感情・場所・一時的状態）の2つがあります。',
    rules: [
      '活用した動詞のすぐ前に「no」を置くと否定文になります。',
      '職業・国籍・本来の性質には SER（Soy estudiante）。',
      '場所や感情には ESTAR（Estoy feliz, El hotel está aquí）。',
    ],
    exampleTranslations: ['私は切符を持っていません。', '彼女は先生です（職業 → ser）。', '私たちはとてもワクワクしています（感情 → estar）。'],
    exercises: [
      { prompt: '空欄：「La estación ___ cerca del parque.」', explanation: '場所は常に「estar」を使います：está。' },
      { prompt: '否定文にしましょう：「Comprendo la pregunta.」', explanation: '「no」は必ず動詞の直前に置きます。' },
    ],
    quiz: [
      { prompt: '正しい動詞：「Yo ___ de México.」', explanation: '出身には SER（yo soy）を使います。' },
      { prompt: '正しい動詞：「Hoy ___ un poco cansado.」', explanation: '疲れなど一時的な状態には ESTAR を使います。' },
      { prompt: '否定の「no」はどこに置きますか？', options: ['文の一番最後', '動詞の直前', '目的語の後'], explanation: '動詞のすぐ前に置きます。' },
    ],
  },
  'es-question-formation': {
    title: '逆さ疑問符 ¿ と疑問詞',
    explanation: 'スペイン語の疑問文は ¿ で始まり ? で終わります。疑問詞には必ずアクセント記号が付きます。',
    rules: [
      '疑問文は必ず ¿...? で囲みます。',
      'Yes/No 疑問文は語順を変えず、文末を上げて発音します。',
      '主な疑問詞：¿Qué?（何）、¿Dónde?（どこ）、¿Cómo?（どう）、¿Cuánto?（いくら）。',
    ],
    exampleTranslations: ['スペイン語を話しますか？', 'お手洗いはどこですか？', 'この本はいくらですか？'],
    exercises: [
      { prompt: '「出身はどこですか？」を表す文は？', explanation: '¿De dónde? で「どこから」という意味になります。' },
      { prompt: 'アクセント記号が正しい疑問詞を選びましょう：', explanation: '疑問詞「cómo」は最初の o にアクセントが付きます。' },
    ],
    quiz: [
      { prompt: 'スペイン語の疑問文の最初に置く記号は？', explanation: '逆向きの ¿ から始めます。' },
      { prompt: '空欄：「¿___ es el precio?」（いくら・何）', explanation: '「¿Cuál es el precio?」で値段を尋ねます。' },
      { prompt: '英語の「do」のような助動詞は必要ですか？', options: ['はい、常に必要', 'いいえ、イントネーションや倒置で十分', '過去形のみ必要'], explanation: 'スペイン語に「do」のような疑問助動詞はありません。' },
    ],
  },
  'es-articles-prepositions': {
    title: '定冠詞と縮約形（al, del）',
    explanation: '定冠詞には el, la, los, las の4形があり、前置詞 a / de が el と出会うと縮約が起きます。',
    rules: [
      'a + el は必ず「al」になります（Voy al aeropuerto）。',
      'de + el は必ず「del」になります（cerca del parque）。',
      '交換・理由・期間には「por」、目的地・相手には「para」を使います。',
    ],
    exampleTranslations: ['レストランへ行きます（a + el → al）。', '美術館の地図（de + el → del）。', 'この贈り物はあなたのためです（相手 → para）。'],
    exercises: [
      { prompt: '空欄：「Llegamos ___ hotel a las tres.」（a + el）', explanation: 'a + el は「al」に縮約されます。' },
      { prompt: '空欄：「Gracias ___ tu ayuda.」', explanation: '感謝の対象には「Gracias por」を使います。' },
    ],
    quiz: [
      { prompt: '「de + el」は何になりますか？', explanation: 'de + el は「del」になります。' },
      { prompt: '女性複数の定冠詞を選びましょう：', explanation: '「las」が女性複数です。' },
      { prompt: '空欄：「El tren sale ___ Madrid.」（目的地）', explanation: '目的地には「para」を使います。' },
    ],
  },
  'es-common-mistakes': {
    title: 'Gustar と空似言葉（False Friends）',
    explanation: '「gustar（好き）」は対象が主語になる点に注意し、英語と似ていて意味が異なる単語に気をつけましょう。',
    rules: [
      '「Yo gusto café」ではなく「Me gusta el café（コーヒーが私に好ましい）」と言います。',
      '好きなものが複数のときは「gustan」を使います（Me gustan los libros）。',
      '「librería」は書店、「biblioteca」が図書館です！',
    ],
    exampleTranslations: ['私は音楽が好きです（単数 → gusta）。', '私はりんごが好きです（複数 → gustan）。', '図書館で勉強します（librería ではありません）。'],
    exercises: [
      { prompt: '空欄：「Me ___ los viajes.」', explanation: '「los viajes」は複数なので「gustan」を使います。' },
      { prompt: '無料で本を借りられる場所は？', explanation: '「biblioteca」が図書館、「librería」は本屋です。' },
    ],
    quiz: [
      { prompt: '「私はお茶が好きです」はどれ？', explanation: '単数「el té」なので「Me gusta el té」です。' },
      { prompt: '「embarazada」の本当の意味は？', options: ['恥ずかしい', '妊娠している', 'ワクワクした'], explanation: '「embarazada」は「妊娠している」という意味の有名な注意語です。' },
      { prompt: '空欄：「¿Te ___ las clases?」', explanation: '複数主語「las clases」には「gustan」を使います。' },
    ],
  },

  'fr-parts-of-speech': {
    title: '名詞の性と形容詞の位置',
    explanation: 'フランス語の名詞には男性（le/un）と女性（la/une）があり、形容詞は名詞の性と数に一致します。',
    rules: [
      '多くの形容詞は -e を付けて女性形にします（grand → grande）。',
      '形容詞は名詞の後ろに置くのが基本ですが、petit, grand, bon, beau など短いよく使う語は前に置きます。',
      '複数形は原則として語尾に -s を付けます（発音はしないことが多い）。',
    ],
    exampleTranslations: ['女性名詞「tasse」の前に置かれた「petite」。', '名詞の後ろに置かれた形容詞。', '複数名詞と一致した形容詞。'],
    exercises: [
      { prompt: '女性形を選びましょう：「une chemise ___」（vert）', explanation: '「chemise」は女性名詞なので -e を付けて verte です。' },
      { prompt: '名詞の前に置かれる形容詞はどれですか？', explanation: '「bon（良い）」など短く頻出の形容詞は前に置きます。' },
    ],
    quiz: [
      { prompt: '空欄：「Un ___ hôtel」（grand）', explanation: '「hôtel」は男性単数なので「grand」です。' },
      { prompt: '空欄：「Des pommes ___」（frais → 女性複数）', explanation: '「frais」の女性複数は「fraîches」です。' },
      { prompt: '女性の不定冠詞はどれですか？', explanation: '女性単数には「une」を使います。' },
    ],
  },
  'fr-tenses': {
    title: '-ER 動詞の現在形と複合過去（Passé Composé）',
    explanation: 'フランス語の動詞の多くは -er で終わります。過去の出来事には複合過去（avoir/être + 過去分詞）を使います。',
    rules: [
      '現在形 -er 語尾：je -e, tu -es, il/elle -e, nous -ons, vous -ez, ils/elles -ent。',
      'avoir を使う複合過去：J’ai parlé（話した）。',
      'aller や arriver などの移動動詞は être を使います：Je suis arrivé(e)。',
    ],
    exampleTranslations: ['parler の現在形。', 'avoir を使った複合過去。', 'être を使った複合過去。'],
    exercises: [
      { prompt: '「parler」を「vous」に活用させましょう：', explanation: '「vous」の現在形は常に -ez：parlez。' },
      { prompt: '過去形を完成させましょう：「J’___ mangé une pomme.」', explanation: '「manger」の助動詞は「avoir」なので「J’ai mangé」です。' },
    ],
    quiz: [
      { prompt: '空欄：「Ils ___ à la bibliothèque.」（étudier）', explanation: '三人称複数 -er は -ent：étudient。' },
      { prompt: '複合過去で「être」を使う動詞は？', explanation: '移動を表す「arriver」は「être」を使います。' },
      { prompt: '「parler」の過去分詞は？', explanation: '-er 動詞の過去分詞は -é で終わります。' },
    ],
  },
  'fr-sentence-formation': {
    title: 'Ne ... Pas による否定文',
    explanation: 'フランス語の否定は活用動詞をサンドイッチのように「ne」と「pas」で挟みます。',
    rules: [
      '母音や無音の h の前では「ne」が「n’」に短縮します（Je n’ai pas）。',
      '否定文の目的語では不定冠詞 un/une/des が「de / d’」に変わります。',
      '複合過去では ne...pas が助動詞（avoir/être）を挟みます。',
    ],
    exampleTranslations: ['知りません。', '「aime」の前で「ne」が「n’」になります。', '否定の後で部分冠詞が「de」に変わります。'],
    exercises: [
      { prompt: '否定文にしましょう：「Je comprends.」', explanation: '動詞の前に「ne」、後ろに「pas」を置きます。' },
      { prompt: '正しい短縮形：「Il ___ a pas de carte.」', explanation: '母音「a」の前では「ne」が「n’」になります。' },
    ],
    quiz: [
      { prompt: '正しい否定文を選びましょう：', explanation: '「ai」の前に n’、「pas」の後ろ（母音前）に「d’」を使います。' },
      { prompt: '「Tu ne parles pas」で「pas」の位置はどこですか？', options: ['「tu」の前', '活用動詞の後ろ', '「ne」の前'], explanation: '「pas」は活用動詞の直後に置きます。' },
      { prompt: '「J’ai compris」を否定文にすると？', explanation: 'ne...pas で助動詞「ai」を挟みます。' },
    ],
  },
  'fr-question-formation': {
    title: 'Est-ce que と倒置疑問文',
    explanation: 'フランス語の疑問文には、語尾上げ（会話）、文頭の「Est-ce que」（標準）、動詞と主語の倒置（丁寧）の3通りがあります。',
    rules: [
      '平叙文の頭に「Est-ce que」を付けるだけで疑問文になります。',
      'il/elle/on の前では「est-ce qu’」に短縮します。',
      '主な疑問詞：Où（どこ）、Quand（いつ）、Pourquoi（なぜ）、Combien（いくら）。',
    ],
    exampleTranslations: ['Est-ce que を使った標準的な丁寧な質問。', '駅はどこですか？', 'この切符はいくらですか？'],
    exercises: [
      { prompt: '標準的な疑問文にしましょう：「Tu habites ici.」', explanation: '文頭に「Est-ce que」を置きます。' },
      { prompt: '「どこ」を意味する語はどれですか？', explanation: '「Où」（アクサン・グラーヴ付き）が「どこ」です。' },
    ],
    quiz: [
      { prompt: '「いくらですか？」を尋ねる文は？', explanation: '「Combien」で価格や数量を尋ねます。' },
      { prompt: '空欄：「Est-ce ___ elle travaille ici ?」', explanation: '「elle」の前では「qu’」に短縮します。' },
      { prompt: '「Parlez-vous français ?」（倒置）はどの文体ですか？', options: ['丁寧・フォーマル', 'スラング', '誤り'], explanation: '倒置は丁寧・フォーマルな表現です。' },
    ],
  },
  'fr-articles-prepositions': {
    title: '部分冠詞（du, de la, de l’）',
    explanation: 'パンや水など、数や量が決まっていない食べ物・飲み物には部分冠詞を使います。',
    rules: [
      'du = de + le（男性単数）：du pain, du café。',
      'de la（女性単数）：de la soupe。',
      'de l’（母音または無音の h で始まる語）：de l’eau。',
    ],
    exampleTranslations: ['コーヒーをいただけますか。', '彼女は冷たい水を飲みます。', '私たちはサラダを買います。'],
    exercises: [
      { prompt: '空欄：「Tu veux ___ thé ?」（le thé）', explanation: '「thé」は男性名詞なので「du thé」です。' },
      { prompt: '空欄：「Il boit ___ eau.」（l’eau）', explanation: '「eau」は母音で始まるので「de l’eau」です。' },
    ],
    quiz: [
      { prompt: '「pain（男性）」に合う部分冠詞は？', explanation: '男性単数は「du」を使います。' },
      { prompt: '否定文「Je ne veux pas ___ café」では「du」はどうなりますか？', options: ['「du」のまま', '「de」に変わる', '「des」に変わる'], explanation: '否定文では部分冠詞が「de」に変わります。' },
      { prompt: '正しい冠詞：「à ___ aéroport」（男性・母音始まり）', explanation: '母音の前では「à l’」を使います。' },
    ],
  },
  'fr-common-mistakes': {
    title: 'Tu と Vous の使い分け・空似言葉',
    explanation: '親しい人への「tu」と丁寧な「vous」の使い分け、そして英語と紛らわしい単語（faux amis）に注意しましょう。',
    rules: [
      '友人や家族には「tu」、初対面・目上・ビジネスでは「vous」を使います。',
      '「attendre」は「待つ」であり、「出席する（assister à）」ではありません。',
      '「actuellement」は「現在」であり、「実際に（en fait）」ではありません。',
    ],
    exampleTranslations: ['「vous」を使った丁寧な依頼。', '駅で電車を待っています（attendre）。', '現在パリで働いています。'],
    exercises: [
      { prompt: 'ホテルの受付で丁寧に挨拶するには？', explanation: '接客やビジネスでは「vous」を使います。' },
      { prompt: '「J’attends un ami」の意味は？', options: ['友人に付き添う', '友人を待っている', '友人の声を聞く'], explanation: '「attendre」は「待つ」という意味です。' },
    ],
    quiz: [
      { prompt: '「actuellement」の意味は？', options: ['実際に', '現在・今のところ', '正確に'], explanation: '「actuellement」は「現在」を意味します。' },
      { prompt: '複数の友人に対する「あなたたち」はどれですか？', explanation: '「vous」は丁寧な単数にも複数の「あなたたち」にも使います。' },
      { prompt: '「会議に出席する」を表す動詞は？', explanation: '「assister à une réunion」で会議に出席するになります。' },
    ],
  },

  'de-parts-of-speech': {
    title: '大文字で書く名詞と3つの性',
    explanation: 'ドイツ語ではすべての名詞を大文字で書き始めます。また名詞には男性（der）・女性（die）・中性（das）の3つの性があります。',
    rules: [
      '名詞は文中でも必ず大文字で始めます（das Buch, der Kaffee）。',
      '複数形の名詞は単数の性に関係なくすべて「die」を使います（die Bücher）。',
      '新しい名詞は定冠詞（der/die/das）とセットで覚えましょう。',
    ],
    exampleTranslations: ['コーヒーは熱いです（男性）。', '図書館は静かです（女性）。', 'パンは新鮮です（中性）。'],
    exercises: [
      { prompt: 'ドイツ語の名詞の大文字ルールに合っている文は？', explanation: '「Buch」などの名詞は常に大文字で始めます。' },
      { prompt: 'すべての複数名詞に使う定冠詞は？', explanation: '1格（主格）複数ではすべて「die」になります。' },
    ],
    quiz: [
      { prompt: 'ドイツ語の名詞の性はいくつありますか？', options: ['2つ', '3つ', '4つ'], explanation: '男性（der）・女性（die）・中性（das）の3つです。' },
      { prompt: '名詞を見つけましょう：「Wir kaufen heute frisches Brot.」', explanation: '「Brot」は名詞なので大文字で書かれています。' },
      { prompt: '複数形の空欄：「___ Tickets sind hier.」', explanation: '複数形「Tickets」には「Die」を使います。' },
    ],
  },
  'de-tenses': {
    title: '現在形と話し言葉の過去（Perfekt）',
    explanation: 'ドイツ語は現在と近い未来を現在形で表し、日常会話の過去には完了形（haben/sein + ge- 過去分詞）を使います。',
    rules: [
      '現在形の語尾：ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t。',
      'Perfekt では haben/sein が2番目、過去分詞が文末に来ます。',
      '多くの過去分詞は ge- で始まります（gemacht, gelernt）。',
    ],
    exampleTranslations: ['今日ドイツ語を勉強します。', '昨日、本を買いました（過去分詞が文末）。', '移動動詞「gehen」は「sein」を使います。'],
    exercises: [
      { prompt: '「trinken」を「du」に活用させましょう：', explanation: '「du」の語尾は -st：du trinkst。' },
      { prompt: 'Perfekt で過去分詞はどこに置きますか？', options: ['主語のすぐ後ろ', '文末', 'haben の前'], explanation: '過去分詞は文末に置かれます。' },
    ],
    quiz: [
      { prompt: '空欄：「Er ___ in Berlin.」（wohnen）', explanation: '「er」の語尾は -t：wohnt。' },
      { prompt: '空欄：「Ich ___ Kaffee getrunken.」', explanation: '「trinken」は「haben」を使います → Ich habe。' },
      { prompt: '「lernen」の過去分詞は？', explanation: '規則動詞は ge- + 語幹 + -t：gelernt。' },
    ],
  },
  'de-sentence-formation': {
    title: 'V2 ルール（動詞は常に2番目）',
    explanation: 'ドイツ語の平叙文では、文頭に何が来ても活用動詞は必ず文法上の2番目の位置に置かれます。',
    rules: [
      '基本語順：主語(1) + 動詞(2) + その他。',
      '時や場所が文頭(1)に来ると、動詞は(2)に留まり主語が(3)に移ります。',
      '活用動詞の前に2つ以上の要素を置かないでください。',
    ],
    exampleTranslations: ['主語(1) + 動詞(2)。', '時(1) + 動詞(2) + 主語(3)。', '「haben」が2番目に保たれます。'],
    exercises: [
      { prompt: '「Morgen（明日）」から文を始めましょう：', explanation: '動詞「gehe」を2番目に保つ必要があります。' },
      { prompt: '「Jetzt verstehe ich das」で2番目の要素は？', explanation: '活用動詞「verstehe」が2番目です。' },
    ],
    quiz: [
      { prompt: '正しいドイツ語の文を選びましょう：', explanation: 'V2 ルールにより「Heute」の直後に「trinke」が来ます。' },
      { prompt: '文全体を否定する「nicht」は通常どこに置きますか？', options: ['1番目', '文末付近（不定詞・過去分詞の前）', '主語の前'], explanation: '「nicht」は目的語の後、文末近くに置きます。' },
      { prompt: '並べ替え：(im Park / wir / gehen / spazieren)', explanation: '主語 + 活用動詞 + 場所 + 不定詞。' },
    ],
  },
  'de-question-formation': {
    title: 'W-Fragen と Ja/Nein-Fragen',
    explanation: 'ドイツ語の疑問文は、W疑問詞で始まる文（動詞が2番目）か、動詞が1番目に来る Yes/No 疑問文の2種類です。',
    rules: [
      'Yes/No 疑問文：動詞(1) + 主語(2) + その他？（Sprechen Sie Deutsch?）',
      'W疑問文：W疑問詞(1) + 動詞(2) + 主語(3)？（Woher kommst du?）',
      '主な W 語：Wer（誰）、Was（何）、Wo（どこ）、Wann（いつ）、Wie（どう）。',
    ],
    exampleTranslations: ['動詞から始まる Yes/No 疑問文。', '駅はどこですか？', 'このジャケットはいくらですか？'],
    exercises: [
      { prompt: '「時間はありますか？」を尋ねる文は？', explanation: 'Yes/No 疑問文は動詞を先頭に置きます：「Hast du Zeit?」。' },
      { prompt: '「いつ」を意味する W 語は？', explanation: '「Wann」が時を尋ねます。' },
    ],
    quiz: [
      { prompt: '空欄：「___ heißt du?」（お名前は？）', explanation: 'ドイツ語では「Wie heißt du?」と尋ねます。' },
      { prompt: '「Wo arbeitet Anna?」で「arbeitet」は何番目？', options: ['1番目', '2番目', '最後'], explanation: 'W 語が1番目、動詞が2番目です。' },
      { prompt: '丁寧な質問：「___ Sie mir helfen?」', explanation: '敬称「Sie」には複数形の「Können」を使います。' },
    ],
  },
  'de-articles-prepositions': {
    title: '1格（主格）と4格（対格）(der → den)',
    explanation: '男性名詞が直接目的語（4格）になると、定冠詞・不定冠詞が「der/ein」から「den/einen」に変化します。',
    rules: [
      '1格＝動作を行う主語（Der Mann trinkt）。',
      '4格＝動作を受ける直接目的語（Ich sehe den Mann）。',
      '女性（die）・中性（das）・複数（die）は1格と4格で形が同じです。',
    ],
    exampleTranslations: ['「Der Kaffee」が目的語なので「einen Kaffee」。', '男性目的語には「den」を使います。', '中性「das」は「das」のままです。'],
    exercises: [
      { prompt: '空欄：「Ich kaufe ___ Stadtplan.」（der Stadtplan）', explanation: '男性直接目的語なので「einen」を取ります。' },
      { prompt: '空欄：「Sie hat ___ Fahrkarte.」（die Fahrkarte）', explanation: '女性名詞「die/eine」は4格でも変わりません。' },
    ],
    quiz: [
      { prompt: '4格で形が変わる冠詞はどれですか？', options: ['男性（der → den）', '女性（die）', '中性（das）'], explanation: '1格と4格で変わるのは男性単数だけです。' },
      { prompt: '空欄：「Ich brauche ___ Reisepass.」（der Reisepass）', explanation: '「brauche」の直接目的語なので「den」になります。' },
      { prompt: '前置詞「für」は常に4格支配：「Das ist für ___ Lehrer.」', explanation: '「für」の後ろは4格 →「den Lehrer」。' },
    ],
  },
  'de-common-mistakes': {
    title: 'Sie と du の違い・「Ich bin heiß」に注意',
    explanation: '体感温度の表現を直訳しないことと、敬称の「Sie」（大文字）と「sie」（小文字）の区別が大切です。',
    rules: [
      '「私は暑い／寒い」は「Mir ist heiß/kalt」と言い、「Ich bin heiß」とは言いません。',
      '敬称の「Sie」は文中でも必ず大文字で書きます。',
      '「wo（どこに）」「woher（どこから）」「wohin（どこへ）」を使い分けましょう。',
    ],
    exampleTranslations: ['今日は寒いです（直訳：私にとって寒い）。', '敬称の「Sie」は大文字にします。', 'どちらのご出身ですか？'],
    exercises: [
      { prompt: '「寒いと感じる」をドイツ語で言うと？', explanation: '3格代名詞を使って「Mir ist kalt」と言います。' },
      { prompt: '「どこへ行きますか？」を尋ねる文は？', explanation: '行き先・方向には「Wohin」を使います。' },
    ],
    quiz: [
      { prompt: '大文字で始まる「Sie」の意味は？', options: ['彼女', 'あなた（敬称）', 'それ'], explanation: '大文字の「Sie」は常に敬称の「あなた／あなたがた」です。' },
      { prompt: '「私は暖かい／暑い」を表す正しい表現は？', explanation: '体感温度には「Mir ist ...」を使います。' },
      { prompt: '「Woher」は何を尋ねる語ですか？', options: ['出身・起点（どこから）', '現在地', '時刻'], explanation: '「Woher」は「どこから」という意味です。' },
    ],
  },

  'it-parts-of-speech': {
    title: '名詞の語尾と複数形（-o/-i, -a/-e）',
    explanation: 'イタリア語は名詞の語尾を見るだけで性と数が分かりやすく、複数形も規則的です。',
    rules: [
      '-o で終わる男性名詞は複数形で -i になります（il libro → i libri）。',
      '-a で終わる女性名詞は複数形で -e になります（la mela → le mele）。',
      '-e で終わる名詞（男性・女性とも）は複数形で常に -i になります。',
    ],
    exampleTranslations: ['男性名詞と一致する形容詞。', '女性複数 -a → -e。', '男性複数 -o → -i。'],
    exercises: [
      { prompt: '複数形にしましょう：「la domanda」（質問）', explanation: '女性の -a は -e に変わります：le domande。' },
      { prompt: '複数形にしましょう：「il quaderno」（ノート）', explanation: '男性の -o は -i に変わります：i quaderni。' },
    ],
    quiz: [
      { prompt: '「la stazione」の複数形は？', explanation: '-e で終わる女性名詞の複数は -i です（le stazioni）。' },
      { prompt: '空欄：「Una giacca ___」（赤い）', explanation: '「giacca」は女性単数なので「rossa」です。' },
      { prompt: '通常、男性単数を表す語尾はどれですか？', explanation: '-o が男性単数の基本語尾です。' },
    ],
  },
  'it-tenses': {
    title: '現在形の動詞（-are, -ere, -ire）',
    explanation: 'イタリア語の動詞は3グループ（-are, -ere, -ire）に分かれ、活用語尾で主語が分かるため主語代名詞を省略できます。',
    rules: [
      '「io（私）」は語尾を取って -o を付けます（parlo, leggo, parto）。',
      '「tu（君）」は3グループとも -i を付けます（parli, leggi, parti）。',
      '「noi（私たち）」はすべて -iamo になります（parliamo, leggiamo, partiamo）。',
    ],
    exampleTranslations: ['私は毎日イタリア語を話します。', '私たちは面白い本を読んでいます。', '電車は9時に出発します。'],
    exercises: [
      { prompt: '「studiare」を「noi」に活用させましょう：', explanation: '「noi」は常に -iamo：studiamo。' },
      { prompt: '「scrivere」を「tu」に活用させましょう：', explanation: '「tu」は -i を取ります：scrivi。' },
    ],
    quiz: [
      { prompt: '空欄：「Io ___ al ristorante.」（mangiare）', explanation: '一人称単数は -o：mangio。' },
      { prompt: '空欄：「Voi ___ molto bene.」（parlare）', explanation: '「voi」の -are 動詞は -ate：parlate。' },
      { prompt: 'すべての動詞グループで「noi」に共通する語尾は？', explanation: '-iamo が全グループ共通です。' },
    ],
  },
  'it-sentence-formation': {
    title: '「Non」による否定と C’è / Ci sono',
    explanation: 'イタリア語の否定は動詞の直前に「non」を置くだけです。「〜がある」は単数なら「c’è」、複数なら「ci sono」を使います。',
    rules: [
      '活用動詞のすぐ前に「non」を置きます（Non capisco）。',
      '単数には「c’è」、複数には「ci sono」を使います。',
      '「non... niente（何もない）」のような二重否定が文法上必要です。',
    ],
    exampleTranslations: ['ここにパスポートを持っていません。', '広場の近くに薬局があります。', '図書館にたくさんの学生がいます。'],
    exercises: [
      { prompt: '空欄：「___ un buon ristorante qui vicino?」', explanation: '単数「un buon ristorante」には「C’è」を使います。' },
      { prompt: '否定文にしましょう：「Parlo tedesco.」', explanation: '動詞の直前に「Non」を置きます。' },
    ],
    quiz: [
      { prompt: '空欄：「___ due biglietti sul tavolo.」', explanation: '複数「due biglietti」には「Ci sono」が必要です。' },
      { prompt: '「分かりません／知りません」はどれ？', explanation: '動詞の否定には「no」ではなく「non」を使います。' },
      { prompt: 'イタリア語として正しい文は？', explanation: '「何もない」は「non」＋「niente」で表します。' },
    ],
  },
  'it-question-formation': {
    title: 'イントネーションと疑問詞',
    explanation: 'イタリア語の Yes/No 疑問文は平叙文と語順が同じで、文末のイントネーションを上げるだけです。',
    rules: [
      '助動詞は不要です：「Parli inglese?」（英語を話しますか？）',
      '主な疑問詞：Che / Cosa（何）、Dove（どこ）、Quando（いつ）、Perché（なぜ）、Quanto（いくら）。',
      '「è」の前では「dove」と「come」の末尾の -e が落ちます：Dov’è? Com’è?',
    ],
    exampleTranslations: ['駅はどこですか？（dove + è → dov’è）', 'この切符はいくらですか？', 'どう思いますか？'],
    exercises: [
      { prompt: '「dove + è」を縮約すると？', explanation: '「Dove」+「è」は「Dov’è」になります。' },
      { prompt: '「なぜ」と「なぜなら」の両方を表す語は？', explanation: '「Perché」が両方の意味で使われます。' },
    ],
    quiz: [
      { prompt: '「今何時ですか？」を尋ねる文は？', explanation: '「Che ora è?」で時刻を尋ねます。' },
      { prompt: '「お会計はいくらですか？」は？', explanation: '「Quanto」で金額や数量を尋ねます。' },
      { prompt: 'イタリア語の Yes/No 疑問文の特徴は？', options: ['平叙文と同じ語順で語尾を上げる', '「do」が必要', '動詞を文末に移動する'], explanation: '語尾上げのイントネーションで疑問文になります。' },
    ],
  },
  'it-articles-prepositions': {
    title: 'Lo / Gli / L’ と前置詞の結合形',
    explanation: '男性定冠詞は続く語の最初の音で選び、前置詞（a, da, di, in, su）は定冠詞と結合します。',
    rules: [
      'z, gn, ps, s+子音で始まる男性名詞には「lo」（複数「gli」）を使います。',
      '母音で始まる単数名詞には「l’」を使います（l’aeroporto, l’acqua）。',
      '結合形：in + il = nel, a + la = alla, di + il = del。',
    ],
    exampleTranslations: ['sc- の前は「lo」、in + la = nella。', 'a + l’ = all’。', '「lo studente」の複数形は「gli studenti」。'],
    exercises: [
      { prompt: '「studente（s + 子音）」に合う冠詞は？', explanation: 's + 子音で始まる男性単数には「lo」を使います。' },
      { prompt: '「in + la」を結合させると？', explanation: 'in + la は「nella」になります。' },
    ],
    quiz: [
      { prompt: '「lo zio（叔父）」の複数形は？', explanation: '「lo」の複数形は「gli」です。' },
      { prompt: '「di + il」の結合形は？', explanation: 'di + il = del。' },
      { prompt: '「orologio（男性・母音始まり）」に合う冠詞は？', explanation: '母音で始まる単数名詞には「l’」を使います。' },
    ],
  },
  'it-common-mistakes': {
    title: '年齢・感覚の Avere と敬称 Lei',
    explanation: 'イタリア語では年齢・空腹・喉の渇き・暑さ寒さを「essere（〜である）」ではなく「avere（持つ）」で表します。',
    rules: [
      '「Sono venti anni」ではなく「Ho venti anni（20歳です）」と言います。',
      '「Ho fame（お腹が空いた）／Ho sete（喉が渇いた）／Ho freddo（寒い）」。',
      '丁寧な敬称「Lei」には三人称単数の動詞を使います。',
    ],
    exampleTranslations: ['走った後でとても喉が渇いています。', '何歳ですか？', '丁寧な依頼（Lei 形）。'],
    exercises: [
      { prompt: '「お腹が空いています」はイタリア語で？', explanation: '「avere」を使って「Ho fame」と言います。' },
      { prompt: '敬称「Lei」と組み合わせる動詞の形は？', options: ['1人称（io）', '2人称（tu）', '3人称単数（lui/lei）'], explanation: '敬称の「Lei」は三人称単数と同じ活用をします。' },
    ],
    quiz: [
      { prompt: '「彼女は25歳です」の訳は？', explanation: '年齢には必ず「avere（ha）」を使います。' },
      { prompt: '丁寧な挨拶：「Come ___ oggi, Signora?」', explanation: '敬称 Lei には三人称単数「sta」を使います。' },
      { prompt: '「私は寒いです」を表す正しい表現は？', explanation: '「Ho freddo」が「寒い」です。' },
    ],
  },

  'ko-parts-of-speech': {
    title: '形容詞（記述動詞）と名詞',
    explanation: '韓国語の形容詞は動詞のように活用するため、後ろに「이다（〜だ）」を付けなくてもそのまま述語になります。',
    rules: [
      '辞書形では語尾が -다 で終わります（좋다 良い、비싸다 高い）。',
      '丁寧体ではそのまま活用します：비싸요（高いです）、맛있어요（美味しいです）。',
      '名詞の前に置くときは語幹に -ㄴ / -은 を付けます（좋은 책 — 良い本）。',
    ],
    exampleTranslations: ['このコーヒーは本当に美味しいです。', 'おはようございます！（좋다 → 좋은）', '新しいかばんが少し高いです。'],
    exercises: [
      { prompt: 'それだけで完全な丁寧文になっているのはどれですか？', explanation: '「맛있어요」だけで「美味しいです」という文になります。' },
      { prompt: '名詞「사람（人）」を 좋다（良い）で修飾すると？', explanation: 'パッチムのある語幹には -은 を付けて「좋은 사람」になります。' },
    ],
    quiz: [
      { prompt: '韓国語の形容詞の後ろに「이에요」は必要ですか？', options: ['いいえ、動詞のように活用します', 'はい、常に必要です', '疑問文のときだけ必要です'], explanation: '韓国語の形容詞はそのまま活用して述語になります。' },
      { prompt: '「이 책은 싸요」の意味は？', options: ['この本は安いです。', 'この本は重いです。', '本を読みます。'], explanation: '싸다 → 싸요 は「安いです」という意味です。' },
      { prompt: '韓国語の動詞・形容詞の辞書形の語尾は？', explanation: '辞書形はすべて -다 で終わります。' },
    ],
  },
  'ko-tenses': {
    title: '丁寧体 -아요/어요 と過去形 -았/었어요',
    explanation: '韓国語の丁寧体（ヘヨ体）は母音調和により現在形 -아요/어요、過去形 -았어요/었어요 を使い分けます。',
    rules: [
      '語幹の最後の母音が ㅏ か ㅗ なら -아요（가다 → 가요, 보다 → 봐요）。',
      'それ以外の母音なら -어요（먹다 → 먹어요, 읽다 → 읽어요）。',
      '하다 動詞は常に 해요（過去は 했어요）になります。',
    ],
    exampleTranslations: ['毎日韓国語を勉強しています。', '昨日空港へ行きました（가 + 았어요 → 갔어요）。', '朝パンを食べました。'],
    exercises: [
      { prompt: '「일하다（働く）」の現在丁寧形は？', explanation: '하다 動詞は常に 해요 → 일해요 になります。' },
      { prompt: '「읽다（読む・母音 ㅣ）」の現在丁寧形は？', explanation: '母音 ㅣ は ㅏ/ㅗ 以外なので -어요 → 읽어요 です。' },
    ],
    quiz: [
      { prompt: '「먹다（食べる）」の過去丁寧形は？', explanation: '母音 ㅓ には -었어요 → 먹었어요。' },
      { prompt: '「공부하다（勉強する）」の過去丁寧形は？', explanation: '하다 の過去は常に 했어요 です。' },
      { prompt: '「오다（来る・母音 ㅗ）」の現在丁寧形は？', explanation: 'ㅗ + 아요 が縮約して 와요 になります。' },
    ],
  },
  'ko-sentence-formation': {
    title: 'SOV 語順と「안」による否定',
    explanation: '韓国語は動詞・形容詞が常に文末に来ます。否定文は動詞の直前に「안」を置くだけで作れます。',
    rules: [
      '語順は 主語 + 目的語 + 動詞（저는 물을 마셔요）。',
      '単純な動詞の前に「안」を置きます（안 가요 — 行きません）。',
      '名詞+하다 動詞は名詞と 하다 の間に「안」を入れます（공부 안 해요）。',
    ],
    exampleTranslations: ['私はお茶を飲みます。', '今日はコーヒーを飲みません。', '明日は仕事をしません。'],
    exercises: [
      { prompt: '「가요（行く）」を否定形にすると？', explanation: '動詞の直前に「안」を置いて「안 가요」にします。' },
      { prompt: '「요리해요（料理する）」を否定形にすると？', explanation: '名詞+하다 動詞は分けて「요리 안 해요」にします。' },
    ],
    quiz: [
      { prompt: '韓国語で動詞はどこに置かれますか？', options: ['文頭', '文の中央', '文末'], explanation: '韓国語は日本語と同じく動詞が文末に来る SOV 言語です。' },
      { prompt: '「りんごを食べません」はどれですか？', explanation: '「안」を 먹어요 の直前に置きます。' },
      { prompt: 'パッチムで終わる名詞（학생）に付く「〜です」は？', explanation: '子音で終わる名詞には 이에요（학생이에요）を付けます。' },
    ],
  },
  'ko-question-formation': {
    title: '語尾上げと -습니까?',
    explanation: '日常の丁寧体（-요）では平叙文と疑問文は同じ形で、文末を上げて発音します。フォーマルな文体では -ㅂ니다 が -ㅂ니까? になります。',
    rules: [
      'ヘヨ体：가요.（行きます。）→ 가요?（行きますか？）',
      'ハムニダ体：갑니다.（平叙）→ 갑니까?（疑問）',
      '疑問詞：뭐（何）、어디（どこ）、언제（いつ）、얼마（いくら）。',
    ],
    exampleTranslations: ['図書館はどこにありますか？', 'これはいくらですか？', '週末は何をしますか？'],
    exercises: [
      { prompt: '「먹어요」を丁寧な疑問文にするには？', explanation: 'ヘヨ体ではイントネーションを上げて「?」を付けるだけです。' },
      { prompt: '「いくら」を意味する語は？', explanation: '「얼마」が価格や量を尋ねます。' },
    ],
    quiz: [
      { prompt: '「地下鉄の駅はどこですか？」は？', explanation: '「어디」が「どこ」です。' },
      { prompt: '-습니다 に対応するフォーマルな疑問語尾は？', explanation: '-습니다 は疑問文で -습니까? に変わります。' },
      { prompt: '「뭐 (mwo)」の意味は？', options: ['何', 'どこ', '誰'], explanation: '「뭐」は「何」という意味です。' },
    ],
  },
  'ko-articles-prepositions': {
    title: '助詞：은/는, 이/가, 을/를, 에/에서',
    explanation: '韓国語の助詞は名詞の後ろにスペースなしで付き、直前の文字のパッチム（子音終わり）の有無で形が変わります。',
    rules: [
      '主題：-은（パッチムあり）/ -는（なし）→ 책은, 저는。',
      '目的語：-을（パッチムあり）/ -를（なし）→ 책을, 커피를。',
      '場所：存在・行き先は -에（집에 있어요）、動作の場所は -에서（도서관에서 공부해요）。',
    ],
    exampleTranslations: ['私は韓国語を学んでいます。', '友達が学校に行きます（行き先 → 에）。', '食堂で昼ご飯を食べます（動作場所 → 에서）。'],
    exercises: [
      { prompt: '「물（パッチム ㄹ）」に目的格助詞を付けると？', explanation: 'パッチムがあるので -을 を付けて「물을」になります。' },
      { prompt: '動作の場所：「사무실___ 일해요.」（オフィスで働く）', explanation: '動作が行われる場所には -에서 を使います。' },
    ],
    quiz: [
      { prompt: '「사과（パッチムなし）」に主題助詞を付けると？', explanation: '母音終わりなので -는：사과는。' },
      { prompt: '「집___ 있어요.」（家にいます）の助詞は？', explanation: '存在（있다）の場所には -에 を使います。' },
      { prompt: '「선생님（パッチム ㅁ）」に主格助詞を付けると？', explanation: 'パッチムがあるので -이：선생님이。' },
    ],
  },
  'ko-common-mistakes': {
    title: '敬語レベルと「우리（私たちの）」',
    explanation: '初対面や目上の人には必ず語尾の -요 を付けます。また韓国語では「私の〜」をよく「우리（私たちの）」と表現します。',
    rules: [
      '初対面では必ず -요 を付けましょう（-요 を省くとタメ口 반말 になります）。',
      '自分の会社や家でも「우리 회사」「우리 집」と言うのが自然です。',
      '状態・居住の「에（한국에 살아요）」と動作場所の「에서（카페에서 만나요）」を区別しましょう。',
    ],
    exampleTranslations: ['私の先生はとても親切です（우리）。', '公共の場での丁寧な表現。', '動作動詞「会う」には -에서 を使います。'],
    exercises: [
      { prompt: '韓国語で自然に「私の家族」と言うには？', explanation: '「우리 가족（私たちの家族）」が自然な表現です。' },
      { prompt: '初対面で安全で丁寧な語尾は？', explanation: '丁寧な -아요/-어요 が礼儀正しく親しみやすい表現です。' },
    ],
    quiz: [
      { prompt: '初対面の相手に -요 を省くとどうなりますか？', options: ['タメ口（パンマル）になり失礼に聞こえる', 'より丁寧になる', '過去形になる'], explanation: '-요 を省くと親しい間柄向けの 반말 になります。' },
      { prompt: '空欄：「호텔___ 자요.」（ホテルで寝る — 動作）', explanation: '寝るという動作の場所なので「에서」を使います。' },
      { prompt: '「우리」の文字通りの意味は？', options: ['私たち／私たちの', '彼ら', 'あなた'], explanation: '「우리」は「私たち／私たちの」という意味です。' },
    ],
  },
};
