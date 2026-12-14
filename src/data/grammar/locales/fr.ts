import type { GrammarLessonLocale } from '../../../types/lexora';

export const FR_GRAMMAR_LOCALE: Record<string, GrammarLessonLocale> = {
  // ===== TARGET: ENGLISH =====
  'en-parts-of-speech': {
    title: 'Noms, verbes et adjectifs',
    explanation: 'Chaque phrase anglaise repose sur des noms (personnes, lieux, objets), des verbes (actions ou états) et des adjectifs (mots qui décrivent les noms).',
    rules: [
      'L’adjectif se place presque toujours avant le nom (a green book, et non a book green).',
      'Les noms réguliers prennent -s ou -es au pluriel (book → books, bus → buses).',
      'Au présent simple, avec he, she ou it, le verbe prend généralement -s (she reads).',
    ],
    exampleTranslations: [
      'Nom (teacher), adjectif (friendly), verbe (writes).',
      'Nom au pluriel précédé de son adjectif.',
      'Le verbe à la 3e personne du singulier prend -s.',
    ],
    exercises: [
      { prompt: 'Quel mot est l’adjectif dans « a quiet library » ?', explanation: '« Quiet » décrit le nom « library » : c’est donc un adjectif.' },
      { prompt: 'Choisissez le verbe correct : « Daniel ___ coffee every morning. »', explanation: 'Au présent simple avec un sujet singulier à la 3e personne (Daniel), on ajoute -s : « drinks ».' },
    ],
    quiz: [
      { prompt: 'Choisissez l’ordre naturel des mots :', explanation: 'En anglais, l’adjectif précède le nom.' },
      { prompt: 'Quel mot est un verbe dans « They study together » ?', explanation: '« Study » exprime l’action de la phrase.' },
      { prompt: 'Complétez : « My colleague ___ helpful notes. »', explanation: 'Le sujet singulier « My colleague » demande « shares ».' },
    ],
  },
  'en-tenses': {
    title: 'Présent simple et prétérit simple',
    explanation: 'Utilisez le présent simple pour les habitudes et vérités générales, et le prétérit (past simple) pour les actions terminées dans le passé.',
    rules: [
      'Les verbes réguliers au prétérit se terminent par -ed (work → worked, arrive → arrived).',
      'Les verbes irréguliers courants changent de forme (go → went, see → saw, buy → bought).',
      'Utilisez « did » pour les questions au passé et « didn’t » + base verbale pour la négation.',
    ],
    exampleTranslations: [
      'Présent simple pour une habitude quotidienne.',
      'Prétérit en -ed pour un événement terminé.',
      'Forme passée irrégulière de « go ».',
    ],
    exercises: [
      { prompt: 'Choisissez le prétérit : « Yesterday she ___ a new notebook. »', explanation: '« Buy » est irrégulier : son prétérit est « bought ».' },
      { prompt: 'Choisissez la phrase négative correcte :', explanation: 'Après « didn’t », on emploie toujours la base verbale (« go »).' },
    ],
    quiz: [
      { prompt: 'Complétez : « Every morning he ___ a cup of tea. »', explanation: '« Every morning » indique une habitude au présent.' },
      { prompt: 'Complétez : « Last week we ___ our project early. »', explanation: '« Last week » renvoie à un événement passé terminé.' },
      { prompt: 'Quel verbe est irrégulier au prétérit ?', explanation: '« Saw » est le prétérit irrégulier de « see ».' },
    ],
  },
  'en-sentence-formation': {
    title: 'Ordre Sujet–Verbe–Objet',
    explanation: 'Les phrases anglaises suivent un ordre strict Sujet + Verbe + Objet (SVO), les expressions de temps se plaçant en général à la fin ou au début.',
    rules: [
      'Incluez toujours un sujet explicite (même « it » pour la météo : « It is sunny »).',
      'Placez le verbe juste après le sujet et l’objet après le verbe.',
      'Les adverbes de temps comme « today » ou « tomorrow » se placent naturellement en fin de phrase.',
    ],
    exampleTranslations: [
      'Sujet (Maya) + Verbe (reads) + Objet (Spanish books).',
      'Le sujet neutre « It » est obligatoire.',
      'Indication temporelle placée en fin de phrase.',
    ],
    exercises: [
      { prompt: 'Ordonnez naturellement : (tea / drinks / he / green)', explanation: 'Sujet (He) + Verbe (drinks) + Objet (green tea).' },
      { prompt: 'Quelle phrase est grammaticalement complète ?', explanation: 'L’anglais exige un sujet explicite (« It »).' },
    ],
    quiz: [
      { prompt: 'Choisissez l’ordre SVO correct :', explanation: 'Sujet (She) + Verbe (bought) + Objet (a ticket).' },
      { prompt: 'Où se placent généralement les adverbes de temps comme « yesterday » ?', options: ['Entre le verbe et l’objet', 'À la fin ou au début', 'Entre l’adjectif et le nom'], explanation: 'Les compléments de temps se mettent en fin ou en début de proposition.' },
      { prompt: 'Complétez : « ___ is very quiet in the library. »', explanation: 'Le sujet neutre singulier « It » s’accorde avec « is ».' },
    ],
  },
  'en-question-formation': {
    title: 'Questions avec Do/Does et mots en Wh-',
    explanation: 'L’anglais forme la plupart des questions fermées en plaçant un auxiliaire (do, does, is, can) avant le sujet.',
    rules: [
      'Utilisez « Do » avec I/you/we/they et « Does » avec he/she/it (+ base verbale).',
      'Avec « be » (is/are) ou « can », inversez simplement le verbe et le sujet.',
      'Les mots interrogatifs (Where, What, When, Why, How) se placent en début de phrase.',
    ],
    exampleTranslations: [
      'Question oui/non avec « Do ».',
      'Mot en Wh- + does + sujet + base verbale.',
      'Inversion avec « be ».',
    ],
    exercises: [
      { prompt: 'Choisissez la question correcte :', explanation: 'On utilise l’auxiliaire « do » avec « you » : « Where do you live? ».' },
      { prompt: 'Complétez : « ___ she work in this office? »', explanation: 'La 3e personne du singulier « she » avec « work » prend « Does ».' },
    ],
    quiz: [
      { prompt: 'Sélectionnez la forme interrogative correcte :', explanation: 'Après « Does », le verbe reste à la base verbale « like » sans -s.' },
      { prompt: 'Quel mot sert à demander un lieu ?', explanation: '« Where » signifie « où ».' },
      { prompt: 'Complétez : « ___ this seat free? »', explanation: 'Sans verbe d’action, on inverse « Is » devant « this seat ».' },
    ],
  },
  'en-articles-prepositions': {
    title: 'A / An / The et In / On / At',
    explanation: 'Les articles précisent si le nom est général ou défini, tandis que les prépositions (in, on, at) situent dans le temps et l’espace.',
    rules: [
      'Utilisez « a » devant un son consonne et « an » devant un son voyelle (a book, an apple, an hour).',
      'Utilisez « the » lorsque le locuteur et l’interlocuteur identifient précisément l’élément.',
      'Temps : AT pour l’heure exacte (at 9:00), ON pour les jours/dates (on Monday), IN pour les mois/années/moments de la journée (in July).',
    ],
    exampleTranslations: [
      '« An » devant un son voyelle, « a » devant un son consonne.',
      '« At » pour l’heure, « on » pour le jour de la semaine.',
      '« In » pour les lieux fermés.',
    ],
    exercises: [
      { prompt: 'Choisissez l’article : « She waited for ___ hour. »', explanation: '« Hour » commence par un son voyelle (/aʊər/), d’où « an ».' },
      { prompt: 'Complétez : « Our flight leaves ___ Friday. »', explanation: 'Les jours de la semaine prennent « on ».' },
    ],
    quiz: [
      { prompt: 'Choisissez : « ___ airport is busy ___ morning. »', explanation: 'Aéroport précis (« The ») et moment de la journée (« in the morning »).' },
      { prompt: 'Quel élément s’emploie avec « at » ?', options: ['Monday', '7:30 PM', 'August'], explanation: 'Les heures exactes utilisent toujours « at ».' },
      { prompt: 'Choisissez l’article : « He ordered ___ espresso. »', explanation: '« Espresso » commence par une voyelle : « an espresso ».' },
    ],
  },
  'en-common-mistakes': {
    title: 'Noms indénombrables et doubles négations',
    explanation: 'Deux erreurs courantes consistent à mettre au pluriel les noms indénombrables (information, advice) et à accumuler deux négations.',
    rules: [
      'Des noms comme « information », « advice », « luggage » et « homework » ne prennent jamais -s.',
      'Employez « much » ou « some » avec les indénombrables, jamais « many ».',
      'N’utilisez qu’un seul mot négatif par proposition (« I don’t have any time »).',
    ],
    exampleTranslations: [
      'Ne dites jamais « advices ».',
      '« Luggage » est indénombrable.',
      'Associez « didn’t » à « anyone », pas à « no one ».',
    ],
    exercises: [
      { prompt: 'Quelle phrase est correcte ?', explanation: '« Homework » est indénombrable et ne prend ni pluriel ni « a ».' },
      { prompt: 'Corrigez : « We don’t need ___ receipts. »', explanation: 'Après une négation (« don’t need »), utilisez « any ».' },
    ],
    quiz: [
      { prompt: 'Choisissez la phrase naturelle :', explanation: '« Information » est indénombrable en anglais.' },
      { prompt: 'Choisissez la phrase correcte :', explanation: 'Évitez la double négation et utilisez « doesn’t » avec « he ».' },
      { prompt: 'Quel nom est dénombrable ?', explanation: 'On peut compter les billets (one ticket, two tickets).' },
    ],
  },

  // ===== TARGET: SPANISH =====
  'es-parts-of-speech': {
    title: 'Genre et accord des adjectifs',
    explanation: 'En espagnol, tout nom est masculin ou féminin, et les adjectifs s’accordent en genre et en nombre avec le nom.',
    rules: [
      'Les noms en -o sont généralement masculins (el libro) et ceux en -a généralement féminins (la mesa).',
      'L’adjectif suit habituellement le nom (un café caliente, una casa blanca).',
      'Ajoutez -s après voyelle ou -es après consonne pour former le pluriel.',
    ],
    exampleTranslations: [
      'Le livre intéressant (masculin singulier).',
      'Les pommes rouges (féminin pluriel).',
      'Un bureau moderne (féminin singulier).',
    ],
    exercises: [
      { prompt: 'Accordez l’adjectif : « la chaqueta ___ » (rouge / rojo)', explanation: '« Chaqueta » est féminin singulier → « roja ».' },
      { prompt: 'Mettez au pluriel : « el boleto barato »', explanation: 'L’article, le nom et l’adjectif prennent la marque du pluriel.' },
    ],
    quiz: [
      { prompt: 'Complétez : « Unas naranjas ___ » (fraîches)', explanation: '« Naranjas » est féminin pluriel → « frescas ».' },
      { prompt: 'Où se place généralement l’adjectif en espagnol ?', options: ['Après le nom', 'Avant l’article', 'En fin de paragraphe'], explanation: 'L’adjectif qualificatif suit normalement le nom.' },
      { prompt: 'Choisissez le groupe masculin singulier :', explanation: '« Hotel » est masculin et s’accorde avec « el » et « tranquilo ».' },
    ],
  },
  'es-tenses': {
    title: 'Présent des verbes réguliers (-ar, -er, -ir)',
    explanation: 'Les verbes espagnols se répartissent en trois groupes (-ar, -er, -ir). Retirez la terminaison de l’infinitif et ajoutez celle de la personne.',
    rules: [
      'Pour « yo » (je), les trois groupes se terminent par -o (hablo, como, vivo).',
      'Pour « tú » (tu), les verbes en -ar prennent -as (hablas), et ceux en -er/-ir prennent -es (comes, vives).',
      'Comme la terminaison indique déjà la personne, le pronom sujet (yo, tú) est souvent omis.',
    ],
    exampleTranslations: [
      'Je parle espagnol tous les jours. (hablar → hablo)',
      'Bois-tu du café le matin ? (beber → bebes)',
      'Nous habitons près de la gare. (vivir → vivimos)',
    ],
    exercises: [
      { prompt: 'Conjuguez « estudiar » (étudier) pour « yo » :', explanation: 'Retirez -ar et ajoutez -o pour « yo » : estudio.' },
      { prompt: 'Conjuguez « comer » (manger) pour « tú » :', explanation: 'Les verbes en -er à la 2e personne prennent -es : comes.' },
    ],
    quiz: [
      { prompt: 'Complétez : « Nosotros ___ en la biblioteca. » (leer)', explanation: 'Nosotros prend -emos pour les verbes en -er : leemos.' },
      { prompt: 'Complétez : « Ella ___ una carta. » (escribir)', explanation: 'La 3e personne du singulier (-ir) prend -e : escribe.' },
      { prompt: 'Pourquoi « yo » est-il facultatif dans « Yo hablo » ?', options: ['La terminaison -o identifie déjà « yo »', 'L’espagnol n’a pas de pronoms', 'Les verbes sont invariables'], explanation: 'La terminaison verbale indique clairement le sujet.' },
    ],
  },
  'es-sentence-formation': {
    title: 'Négation et Ser vs. Estar',
    explanation: 'L’espagnol exprime « être » avec deux verbes : SER (identité, origine, traits permanents) et ESTAR (états passagers, émotions, lieu).',
    rules: [
      'Placez « no » juste avant le verbe conjugué pour nier une phrase.',
      'Utilisez SER pour les professions, nationalités et caractéristiques durables (Soy estudiante).',
      'Utilisez ESTAR pour la localisation et les émotions (Estoy feliz, El hotel está aquí).',
    ],
    exampleTranslations: [
      'Je n’ai pas le billet.',
      'Elle est professeure (identité → ser).',
      'Nous sommes très enthousiastes (émotion → estar).',
    ],
    exercises: [
      { prompt: 'Complétez : « La estación ___ cerca del parque. »', explanation: 'La localisation utilise toujours « estar » : está.' },
      { prompt: 'Mettez à la forme négative : « Comprendo la pregunta. »', explanation: '« No » se place immédiatement avant le verbe.' },
    ],
    quiz: [
      { prompt: 'Choisissez le bon verbe : « Yo ___ de México. »', explanation: 'L’origine emploie SER (yo soy).' },
      { prompt: 'Choisissez le bon verbe : « Hoy ___ un poco cansado. »', explanation: 'Un état passager comme la fatigue utilise ESTAR.' },
      { prompt: 'Où se place « no » dans une phrase négative ?', options: ['Tout à la fin', 'Directement avant le verbe', 'Après le complément'], explanation: 'L’espagnol place « no » juste devant le verbe.' },
    ],
  },
  'es-question-formation': {
    title: 'Point d’interrogation inversé et mots interrogatifs',
    explanation: 'Les questions espagnoles commencent par ¿ et se terminent par ?, et les mots interrogatifs portent toujours un accent écrit (qué, dónde, cómo, cuál).',
    rules: [
      'Encadrez toujours la question avec ¿...?.',
      'Les questions oui/non conservent l’ordre affirmatif grâce à l’intonation montante.',
      'Mots clés : ¿Qué? (quoi), ¿Dónde? (où), ¿Cómo? (comment), ¿Cuánto? (combien).',
    ],
    exampleTranslations: [
      'Parles-tu espagnol ?',
      'Où sont les toilettes ?',
      'Combien coûte ce livre ?',
    ],
    exercises: [
      { prompt: 'Quelle question signifie « D’où es-tu ? » ?', explanation: '¿De dónde? signifie « D’où ? ».' },
      { prompt: 'Choisissez le mot interrogatif correctement accentué :', explanation: '« Cómo » interrogatif porte un accent sur le premier o.' },
    ],
    quiz: [
      { prompt: 'Quelle ponctuation ouvre une question en espagnol ?', explanation: 'L’espagnol ouvre les questions par un ¿ inversé.' },
      { prompt: 'Complétez : « ¿___ es el precio? » (Quel)', explanation: '« ¿Cuál es el precio? » demande le prix.' },
      { prompt: 'L’espagnol nécessite-t-il un auxiliaire comme « do » pour poser une question ?', options: ['Oui, toujours', 'Non, l’intonation ou l’inversion suffit', 'Seulement au passé'], explanation: 'L’espagnol n’utilise pas d’auxiliaire interrogatif.' },
    ],
  },
  'es-articles-prepositions': {
    title: 'Articles définis et contractions (al, del)',
    explanation: 'Les articles définis ont quatre formes : el, la, los, las. Deux contractions obligatoires se produisent quand « a » ou « de » rencontre « el ».',
    rules: [
      'a + el se contracte toujours en « al » (Voy al aeropuerto).',
      'de + el se contracte toujours en « del » (cerca del parque).',
      'Utilisez « por » pour la cause/durée/échange et « para » pour la destination ou le destinataire.',
    ],
    exampleTranslations: [
      'Nous allons au restaurant (a + el → al).',
      'Le plan du musée (de + el → del).',
      'Ce cadeau est pour toi (destinataire → para).',
    ],
    exercises: [
      { prompt: 'Complétez : « Llegamos ___ hotel a las tres. » (a + el)', explanation: 'a + el se contracte obligatoirement en « al ».' },
      { prompt: 'Complétez : « Gracias ___ tu ayuda. »', explanation: '« Gracias por » exprime la gratitude pour quelque chose.' },
    ],
    quiz: [
      { prompt: 'Que donne « de + el » ?', explanation: 'de + el devient « del ».' },
      { prompt: 'Choisissez l’article féminin pluriel :', explanation: '« Las » est le féminin pluriel.' },
      { prompt: 'Complétez : « El tren sale ___ Madrid. » (destination)', explanation: 'La destination utilise « para ».' },
    ],
  },
  'es-common-mistakes': {
    title: 'Gustar et faux amis',
    explanation: 'Le verbe « gustar » fonctionne à l’inverse de « aimer » (ce qui plaît est le sujet), et plusieurs mots ressemblent au français ou à l’anglais avec un autre sens.',
    rules: [
      'Dites « Me gusta el café » (le café me plaît), et NON « Yo gusto café ».',
      'Utilisez « gustan » lorsque la chose appréciée est au pluriel (Me gustan los libros).',
      '« Librería » signifie librairie (vente), tandis que « biblioteca » signifie bibliothèque !',
    ],
    exampleTranslations: [
      'J’aime la musique (singulier → gusta).',
      'J’aime les pommes (pluriel → gustan).',
      'J’étudie à la bibliothèque (et non librería).',
    ],
    exercises: [
      { prompt: 'Complétez : « Me ___ los viajes. »', explanation: '« Los viajes » est pluriel → « gustan ».' },
      { prompt: 'Où emprunte-t-on des livres gratuitement ?', explanation: '« Biblioteca » = bibliothèque ; « librería » = librairie.' },
    ],
    quiz: [
      { prompt: 'Comment dit-on « J’aime le thé » ?', explanation: 'Avec le singulier « el té », on dit « Me gusta el té ».' },
      { prompt: 'Que signifie réellement « embarazada » ?', options: ['gênée', 'enceinte', 'enthousiaste'], explanation: '« Embarazada » est un faux ami qui signifie « enceinte ».' },
      { prompt: 'Complétez : « ¿Te ___ las clases? »', explanation: 'Le sujet pluriel « las clases » demande « gustan ».' },
    ],
  },

  // ===== TARGET: GERMAN =====
  'de-parts-of-speech': {
    title: 'Noms avec majuscule et trois genres',
    explanation: 'En allemand, tout nom prend une majuscule ! Les noms possèdent trois genres : masculin (der), féminin (die) et neutre (das).',
    rules: [
      'Mettez toujours une majuscule à tous les noms (das Buch, die Frage, der Kaffee).',
      'Au pluriel, tous les noms prennent l’article « die » quel que soit leur genre (die Bücher).',
      'Apprenez chaque nouveau nom avec son article (der/die/das).',
    ],
    exampleTranslations: [
      'Le café est chaud (masculin).',
      'La bibliothèque est calme (féminin).',
      'Le pain est frais (neutre).',
    ],
    exercises: [
      { prompt: 'Quelle phrase respecte la majuscule des noms en allemand ?', explanation: 'Les noms comme « Buch » prennent toujours une majuscule.' },
      { prompt: 'Quel est l’article défini de TOUS les noms au pluriel ?', explanation: 'Au nominatif pluriel, tous les noms prennent « die ».' },
    ],
    quiz: [
      { prompt: 'Combien de genres grammaticaux l’allemand possède-t-il ?', options: ['Deux', 'Trois', 'Quatre'], explanation: 'Masculin (der), féminin (die) et neutre (das).' },
      { prompt: 'Repérez le nom : « Wir kaufen heute frisches Brot. »', explanation: '« Brot » porte une majuscule car c’est un nom.' },
      { prompt: 'Complétez au pluriel : « ___ Tickets sind hier. »', explanation: 'Le pluriel « Tickets » prend « Die ».' },
    ],
  },
  'de-tenses': {
    title: 'Présent et passé parlé (Perfekt)',
    explanation: 'L’allemand utilise le présent pour l’actuel et le futur proche. À l’oral, le passé s’exprime avec le Perfekt (haben/sein + participe en ge-).',
    rules: [
      'Terminaisons au présent : ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t.',
      'Au Perfekt, haben/sein occupe la 2e position et le participe passé va tout à la fin.',
      'Beaucoup de participes passés commencent par ge- (gemacht, gekauft, gelernt).',
    ],
    exampleTranslations: [
      'J’apprends l’allemand aujourd’hui.',
      'Hier, j’ai acheté un livre (participe en fin de phrase).',
      'Le verbe de mouvement « gehen » utilise « sein ».',
    ],
    exercises: [
      { prompt: 'Conjuguez « trinken » pour « du » :', explanation: '« Du » prend -st : du trinkst.' },
      { prompt: 'Où se place le participe passé au Perfekt ?', options: ['Juste après le sujet', 'À la fin de la proposition', 'Avant haben'], explanation: 'Le participe passé se place en fin de proposition.' },
    ],
    quiz: [
      { prompt: 'Complétez : « Er ___ in Berlin. » (wohnen)', explanation: '« Er » prend -t : wohnt.' },
      { prompt: 'Complétez : « Ich ___ Kaffee getrunken. »', explanation: '« Trinken » se conjugue avec « haben » → Ich habe.' },
      { prompt: 'Participe passé de « lernen » :', explanation: 'Les verbes réguliers forment ge- + radical + -t : gelernt.' },
    ],
  },
  'de-sentence-formation': {
    title: 'La règle V2 (verbe en deuxième position)',
    explanation: 'Dans une phrase déclarative allemande, le verbe conjugué occupe TOUJOURS la deuxième place grammaticale, quel que soit le premier élément.',
    rules: [
      'Ordre standard : Sujet (1) + Verbe (2) + Reste.',
      'Si un complément de temps ou de lieu ouvre la phrase (1), le Verbe reste en (2) et le Sujet passe en (3).',
      'Ne placez jamais deux groupes avant le verbe conjugué.',
    ],
    exampleTranslations: [
      'Sujet (1) + Verbe (2).',
      'Temps (1) + Verbe (2) + Sujet (3).',
      '« haben » reste en position 2.',
    ],
    exercises: [
      { prompt: 'Commencez par « Morgen » (demain) :', explanation: 'Le verbe « gehe » doit rester en deuxième position.' },
      { prompt: 'Quel élément est en position 2 dans « Jetzt verstehe ich das » ?', explanation: 'Le verbe conjugué « verstehe » occupe la 2e place.' },
    ],
    quiz: [
      { prompt: 'Choisissez la phrase allemande correcte :', explanation: 'La règle V2 place « trinke » juste après « Heute ».' },
      { prompt: 'Où se place souvent « nicht » pour nier toute la phrase ?', options: ['Position 1', 'Vers la fin (avant infinitifs/participes)', 'Avant le sujet'], explanation: '« Nicht » se place après les compléments, vers la fin.' },
      { prompt: 'Ordonnez : (im Park / wir / gehen / spazieren)', explanation: 'Sujet + verbe conjugué « gehen » + complément + infinitif.' },
    ],
  },
  'de-question-formation': {
    title: 'W-Fragen et Ja/Nein-Fragen',
    explanation: 'Les questions allemandes commencent soit par un mot en W- (verbe en 2e place), soit directement par le verbe (1re place) pour les questions oui/non.',
    rules: [
      'Questions oui/non : Verbe (1) + Sujet (2) + Reste ? (Sprechen Sie Deutsch?)',
      'Questions en W- : Mot en W- (1) + Verbe (2) + Sujet (3) ? (Woher kommst du?)',
      'Mots clés : Wer (qui), Was (quoi), Wo (où), Wann (quand), Wie (comment).',
    ],
    exampleTranslations: [
      'La question oui/non commence par le verbe.',
      'Où est la gare ?',
      'Combien coûte cette veste ?',
    ],
    exercises: [
      { prompt: 'Demandez « As-tu le temps ? » :', explanation: 'La question oui/non commence par le verbe : « Hast du Zeit? ».' },
      { prompt: 'Quel mot en W- signifie « Quand » ?', explanation: '« Wann » interroge sur le moment.' },
    ],
    quiz: [
      { prompt: 'Complétez : « ___ heißt du? » (Comment t’appelles-tu ?)', explanation: 'En allemand on demande littéralement « Comment t’appelles-tu ? » : « Wie heißt du? ».' },
      { prompt: 'Dans « Wo arbeitet Anna? », quelle position occupe « arbeitet » ?', options: ['Première', 'Deuxième', 'Dernière'], explanation: 'Le mot en W- est 1er, le verbe est 2e.' },
      { prompt: 'Question polie : « ___ Sie mir helfen? »', explanation: 'La forme polie « Sie » prend le verbe au pluriel : « Können ».' },
    ],
  },
  'de-articles-prepositions': {
    title: 'Nominatif vs. Accusatif (der → den)',
    explanation: 'Lorsqu’un nom masculin est complément d’objet direct (accusatif), son article change de « der/ein » à « den/einen ».',
    rules: [
      'Nominatif = le sujet qui fait l’action (Der Mann trinkt).',
      'Accusatif = l’objet direct qui subit l’action (Ich sehe den Mann).',
      'Le féminin (die), le neutre (das) et le pluriel (die) ne changent pas entre nominatif et accusatif.',
    ],
    exampleTranslations: [
      '« Der Kaffee » est COD → « einen Kaffee ».',
      'L’objet masculin prend « den ».',
      'Le neutre « das » reste « das ».',
    ],
    exercises: [
      { prompt: 'Complétez : « Ich kaufe ___ Stadtplan. » (der Stadtplan)', explanation: 'Le COD masculin prend « einen ».' },
      { prompt: 'Complétez : « Sie hat ___ Fahrkarte. » (die Fahrkarte)', explanation: 'Le féminin « die/eine » reste identique à l’accusatif.' },
    ],
    quiz: [
      { prompt: 'Quel article change à l’accusatif ?', options: ['Masculin (der → den)', 'Féminin (die)', 'Neutre (das)'], explanation: 'Seul le masculin singulier change à l’accusatif.' },
      { prompt: 'Complétez : « Ich brauche ___ Reisepass. » (der Reisepass)', explanation: 'Le COD masculin après « brauche » prend « den ».' },
      { prompt: 'La préposition « für » régit toujours l’accusatif : « Das ist für ___ Lehrer. »', explanation: '« Für » entraîne l’accusatif → « den Lehrer ».' },
    ],
  },
  'de-common-mistakes': {
    title: 'Sie vs. du et « Ich bin heiß »',
    explanation: 'Évitez de traduire mot à mot les sensations physiques et distinguez bien le « Sie » majuscule (vouvoiement) du « sie » minuscule.',
    rules: [
      'Dites « Mir ist heiß/kalt » (Il m’est chaud/froid), et NON « Ich bin heiß ».',
      'Utilisez « Sie » (toujours avec majuscule !) pour le vouvoiement, et « sie » pour elle/ils.',
      'Distinguez « wo » (où), « woher » (d’où) et « wohin » (vers où).',
    ],
    exampleTranslations: [
      'J’ai froid aujourd’hui (littéralement « À moi est froid »).',
      'Le « Sie » poli porte une majuscule.',
      'D’où venez-vous ?',
    ],
    exercises: [
      { prompt: 'Comment dit-on « J’ai froid » ?', explanation: 'On utilise le datif : « Mir ist kalt ».' },
      { prompt: 'Demandez « Où vas-tu ? » (direction) :', explanation: '« Wohin » indique la destination.' },
    ],
    quiz: [
      { prompt: 'Que signifie « Sie » avec une majuscule ?', options: ['elle', 'vous (formel)', 'il (neutre)'], explanation: '« Sie » majuscule est toujours la forme de politesse.' },
      { prompt: 'Choisissez la bonne phrase pour « J’ai chaud » :', explanation: 'Les sensations de température utilisent « Mir ist ... ».' },
      { prompt: '« Woher » sert à demander :', options: ['L’origine (d’où)', 'Le lieu actuel', 'L’heure'], explanation: '« Woher » signifie « d’où ».' },
    ],
  },

  // ===== TARGET: ITALIAN =====
  'it-parts-of-speech': {
    title: 'Terminaisons des noms et pluriels (-o/-i, -a/-e)',
    explanation: 'Les terminaisons italiennes révèlent clairement le genre et le nombre des noms.',
    rules: [
      'Les noms masculins en -o deviennent -i au pluriel (il libro → i libri).',
      'Les noms féminins en -a deviennent -e au pluriel (la mela → le mele).',
      'Les noms en -e (masculins ou féminins) deviennent toujours -i au pluriel (il ristorante → i ristoranti).',
    ],
    exampleTranslations: [
      'Nom masculin et adjectifs accordés.',
      'Féminin pluriel -a → -e.',
      'Masculin pluriel -o → -i.',
    ],
    exercises: [
      { prompt: 'Mettez au pluriel : « la domanda » (la question)', explanation: 'Le -a féminin devient -e : le domande.' },
      { prompt: 'Mettez au pluriel : « il quaderno » (le cahier)', explanation: 'Le -o masculin devient -i : i quaderni.' },
    ],
    quiz: [
      { prompt: 'Pluriel de « la stazione » :', explanation: 'Les noms féminins en -e font leur pluriel en -i (le stazioni).' },
      { prompt: 'Complétez : « Una giacca ___ » (rouge)', explanation: '« Giacca » est féminin singulier → « rossa ».' },
      { prompt: 'Quelle terminaison est habituellement masculine singulière ?', explanation: '-o est la terminaison masculine singulière standard.' },
    ],
  },
  'it-tenses': {
    title: 'Verbes au présent (-are, -ere, -ire)',
    explanation: 'Les verbes italiens se divisent en trois groupes (-are, -ere, -ire). Comme en espagnol, la terminaison indique la personne.',
    rules: [
      'Pour « io » (je), remplacez la terminaison par -o (parlo, leggo, parto).',
      'Pour « tu » (tu), ajoutez -i dans les trois groupes (parli, leggi, parti).',
      'Pour « noi » (nous), ajoutez -iamo dans tous les groupes (parliamo, leggiamo, partiamo).',
    ],
    exampleTranslations: [
      'Je parle italien tous les jours.',
      'Nous lisons un livre intéressant.',
      'Le train part à neuf heures.',
    ],
    exercises: [
      { prompt: 'Conjuguez « studiare » pour « noi » :', explanation: '« Noi » prend toujours -iamo : studiamo.' },
      { prompt: 'Conjuguez « scrivere » pour « tu » :', explanation: '« Tu » prend -i : scrivi.' },
    ],
    quiz: [
      { prompt: 'Complétez : « Io ___ al ristorante. » (mangiare)', explanation: 'La 1re personne du singulier prend -o : mangio.' },
      { prompt: 'Complétez : « Voi ___ molto bene. » (parlare)', explanation: '« Voi » avec -are prend -ate : parlate.' },
      { prompt: 'Quelle terminaison est commune à « noi » dans TOUS les groupes ?', explanation: '-iamo est universel pour « noi ».' },
    ],
  },
  'it-sentence-formation': {
    title: 'Négation avec « Non » et C’è / Ci sono',
    explanation: 'La négation s’obtient en plaçant « non » juste devant le verbe. Pour dire « il y a », utilisez « c’è » (singulier) et « ci sono » (pluriel).',
    rules: [
      'Placez toujours « non » juste avant le verbe conjugué (Non capisco).',
      'Utilisez « c’è » au singulier et « ci sono » au pluriel.',
      'La double négation comme « non... niente » (rien) est obligatoire en italien !',
    ],
    exampleTranslations: [
      'Je n’ai pas mon passeport ici.',
      'Il y a une pharmacie près de la place.',
      'Il y a beaucoup d’étudiants à la bibliothèque.',
    ],
    exercises: [
      { prompt: 'Complétez : « ___ un buon ristorante qui vicino? »', explanation: 'Le singulier « un buon ristorante » prend « C’è ».' },
      { prompt: 'Mettez à la forme négative : « Parlo tedesco. »', explanation: 'Placez « Non » directement devant le verbe.' },
    ],
    quiz: [
      { prompt: 'Complétez : « ___ due biglietti sul tavolo. »', explanation: 'Le pluriel « due biglietti » exige « Ci sono ».' },
      { prompt: 'Comment dit-on « Je ne sais pas » ?', explanation: 'La négation verbale utilise « non » (et non « no »).' },
      { prompt: 'Quelle phrase est correcte en italien ?', explanation: 'L’italien associe « non » + « niente » pour « rien ».' },
    ],
  },
  'it-question-formation': {
    title: 'Intonation et mots interrogatifs',
    explanation: 'Les questions fermées en italien gardent le même ordre que les phrases affirmatives : seule l’intonation montante change.',
    rules: [
      'Aucun auxiliaire n’est nécessaire : « Parli inglese? » (Parles-tu anglais ?)',
      'Mots clés : Che / Cosa (quoi), Dove (où), Quando (quand), Perché (pourquoi), Quanto (combien).',
      'Devant « è », « dove » et « come » perdent leur -e final : Dov’è? Com’è?',
    ],
    exampleTranslations: [
      'Où est la gare ? (dove + è → dov’è)',
      'Combien coûte ce billet ?',
      'Qu’en penses-tu ?',
    ],
    exercises: [
      { prompt: 'Contractez « dove + è » :', explanation: '« Dove » + « è » devient « Dov’è ».' },
      { prompt: 'Quel mot signifie à la fois « pourquoi » et « parce que » ?', explanation: '« Perché » sert aux deux sens.' },
    ],
    quiz: [
      { prompt: 'Demandez « Quelle heure est-il ? » :', explanation: '« Che ora è? » demande l’heure.' },
      { prompt: 'Demandez « Combien fait l’addition ? » :', explanation: '« Quanto » interroge sur le prix ou le montant.' },
      { prompt: 'En italien, les questions oui/non :', options: ['Gardent l’ordre normal avec une intonation montante', 'Exigent « do »', 'Placent toujours le verbe à la fin'], explanation: 'L’intonation montante transforme l’énoncé en question.' },
    ],
  },
  'it-articles-prepositions': {
    title: 'Lo / Gli / L’ et prépositions articulées',
    explanation: 'L’article masculin dépend du son initial du mot suivant, et les prépositions (a, da, di, in, su) fusionnent avec les articles.',
    rules: [
      'Utilisez « lo » (pluriel « gli ») devant z, gn, ps ou s+consonne (lo scontrino, gli studenti).',
      'Utilisez « l’ » devant tout nom singulier commençant par une voyelle (l’aeroporto, l’acqua).',
      'Fusions courantes : in + il = nel, a + la = alla, di + il = del.',
    ],
    exampleTranslations: [
      '« Lo » devant sc-, et in + la = nella.',
      'a + l’ = all’.',
      'Pluriel de « lo studente » = « gli studenti ».',
    ],
    exercises: [
      { prompt: 'Choisissez l’article pour « studente » (s + consonne) :', explanation: 's + consonne prend « lo » au masculin singulier.' },
      { prompt: 'Combinez « in + la » (dans la) :', explanation: 'in + la se contracte en « nella ».' },
    ],
    quiz: [
      { prompt: 'Pluriel de « lo zio » (l’oncle) :', explanation: '« Lo » devient « gli » au pluriel.' },
      { prompt: 'Combinez « di + il » (du) :', explanation: 'di + il = del.' },
      { prompt: 'Article pour « orologio » (m., commence par voyelle) :', explanation: 'Les noms singuliers commençant par une voyelle prennent « l’ ».' },
    ],
  },
  'it-common-mistakes': {
    title: 'Avere pour l’âge/les sensations et Lei vs. Tu',
    explanation: 'L’italien emploie le verbe « avere » (avoir) pour l’âge, la faim, la soif, le chaud et le froid—tout comme le français !',
    rules: [
      'Dites « Ho venti anni » (J’ai 20 ans), et NON « Sono venti anni ».',
      'Dites « Ho fame / Ho sete / Ho freddo / Ho caldo ».',
      'Utilisez « Lei » (avec la 3e personne du singulier) pour le vouvoiement poli.',
    ],
    exampleTranslations: [
      'J’ai très soif après la course.',
      'Quel âge as-tu ?',
      'Demande polie (forme Lei).',
    ],
    exercises: [
      { prompt: 'Comment dit-on « J’ai faim » ?', explanation: 'On utilise « avere » : Ho fame.' },
      { prompt: 'Quelle forme verbale accompagne le « Lei » de politesse ?', options: ['1re personne (io)', '2e personne (tu)', '3e personne du singulier (lui/lei)'], explanation: 'Le « Lei » formel se conjugue comme la 3e personne du singulier.' },
    ],
    quiz: [
      { prompt: 'Traduisez « Elle a 25 ans » :', explanation: 'L’âge utilise toujours « avere » (ha).' },
      { prompt: 'Complétez la formule polie : « Come ___ oggi, Signora? »', explanation: 'Le Lei formel utilise la 3e personne : « Come sta? ».' },
      { prompt: 'Choisissez la bonne phrase pour « J’ai froid » :', explanation: '« Ho freddo » signifie j’ai froid.' },
    ],
  },

  // ===== TARGET: JAPANESE =====
  'ja-parts-of-speech': {
    title: 'Adjectifs en -i, en -na et noms',
    explanation: 'Les adjectifs japonais forment deux groupes nets : les adjectifs en -i (terminés par い) et les adjectifs en -na (qui prennent な devant un nom).',
    rules: [
      'Les adjectifs en -i se placent directement devant le nom (新しい本 — un livre neuf).',
      'Les adjectifs en -na ajoutent な devant le nom (静かな図書館 — une bibliothèque calme).',
      'Les noms ne changent pas au pluriel ni selon le genre ; le contexte indique la quantité.',
    ],
    exampleTranslations: [
      'C’est un café délicieux (adjectif en -i).',
      'J’aime les endroits calmes (adjectif en -na + な).',
      'J’ai acheté un nouveau cahier.',
    ],
    exercises: [
      { prompt: 'Reliez « shizuka » (calme, adj. en -na) à « heya » (chambre) :', explanation: 'Les adjectifs en -na exigent な (na) devant un nom.' },
      { prompt: 'Quel mot est un adjectif en -i ?', explanation: '« Oishii » se termine en -i et modifie directement les noms.' },
    ],
    quiz: [
      { prompt: 'Comment les noms japonais marquent-ils le pluriel ?', options: ['Toujours avec -s', 'Invariables en général ; le contexte l’indique', 'En changeant l’article'], explanation: 'Les noms japonais n’ont pas de marque obligatoire de pluriel.' },
      { prompt: 'Complétez : « 便利___アプリ » (application pratique, adj. en -na)', explanation: 'Les adjectifs en -na prennent な devant les noms.' },
      { prompt: 'Qu’est-ce qui vient en premier en japonais ?', options: ['Nom puis adjectif', 'Adjectif puis nom', 'Verbe puis adjectif'], explanation: 'Les modificateurs précèdent toujours le nom en japonais.' },
    ],
  },
  'ja-tenses': {
    title: 'Présent poli -masu et passé -mashita',
    explanation: 'Le japonais a deux temps principaux : non-passé (présent et futur) et passé. Au registre poli, les verbes finissent en -ます (-masu).',
    rules: [
      'Non-passé affirmatif : -ます (食べます — je mange / mangerai).',
      'Non-passé négatif : -ません (食べません — je ne mange pas).',
      'Passé affirmatif : -ました (食べました — j’ai mangé) ; Passé négatif : -ませんでした.',
    ],
    exampleTranslations: [
      'Je bois du café chaque matin.',
      'Hier, je suis allé à la gare.',
      'Aujourd’hui, je ne mange pas de viande.',
    ],
    exercises: [
      { prompt: 'Mettez « nomimasu » (boire) au passé (« a bu ») :', explanation: 'Remplacez -masu par -mashita pour le passé poli.' },
      { prompt: 'Comment dit-on poliment « n’est pas allé » ?', explanation: 'Le passé négatif poli se termine par -masen deshita.' },
    ],
    quiz: [
      { prompt: 'Que couvre « shimasu » ?', options: ['Les habitudes présentes et actions futures', 'Uniquement le passé', 'Uniquement l’impératif'], explanation: '-masu est un non-passé (présent et futur).' },
      { prompt: 'Complétez : « 昨日、友達に会い___。 » (ai rencontré)', explanation: '« Kinō » (hier) demande la terminaison passée -ました.' },
      { prompt: 'Quelle terminaison marque le présent négatif poli ?', explanation: '-ません (-masen) exprime la négation polie.' },
    ],
  },
  'ja-sentence-formation': {
    title: 'Ordre SOV et « Desu »',
    explanation: 'Le japonais suit l’ordre Sujet–Objet–Verbe (SOV) : le verbe ou « desu » se place TOUJOURS tout à la fin de la phrase.',
    rules: [
      'A est B : [A] は [B] です (Wa marque le thème ; desu conclut poliment).',
      'Phrase d’action : [Sujet] は [Objet] を [Verbe].',
      'La forme négative de です est じゃありません / ではありません.',
    ],
    exampleTranslations: [
      'Je suis étudiant.',
      'Maya lit un livre (verbe à la fin).',
      'Ceci n’est pas mon dictionnaire.',
    ],
    exercises: [
      { prompt: 'Où se place toujours le verbe principal en japonais ?', options: ['Au début', 'Au milieu', 'Tout à la fin'], explanation: 'Le japonais place strictement le verbe à la fin (SOV).' },
      { prompt: 'Quelle particule marque l’objet direct ?', explanation: 'を (prononcé « o ») marque l’objet direct.' },
    ],
    quiz: [
      { prompt: 'Ordonnez : (飲みます / 水 / を / 私 / は)', explanation: 'Thème + は + Objet + を + Verbe.' },
      { prompt: 'Que fait « です (desu) » ?', options: ['Rend les phrases nominales polies', 'Marque les questions', 'Remplace l’objet'], explanation: 'です termine poliment les phrases nominales ou adjectivales.' },
      { prompt: 'Forme négative polie de « desu » :', explanation: 'じゃありません (ou ではありません) nie です.' },
    ],
  },
  'ja-question-formation': {
    title: 'La particule magique か (ka)',
    explanation: 'Former une question polie en japonais est très simple : ajoutez か (ka) à la fin de la phrase sans changer l’ordre des mots !',
    rules: [
      'Phrase affirmative + か = Question (学生です → 学生ですか。).',
      'Les mots interrogatifs (何 nani, どこ doko, いつ itsu, いくら ikura) restent à la place de la réponse.',
      'Les questions polies se terminent par 。 car か joue déjà le rôle du point d’interrogation.',
    ],
    exampleTranslations: [
      'Où est la gare ?',
      'Combien coûte ceci ?',
      'Comprenez-vous le japonais ?',
    ],
    exercises: [
      { prompt: 'Transformez « Oishii desu » en question :', explanation: 'Ajoutez か juste après です.' },
      { prompt: 'Quel mot demande « Combien ça coûte ? » ?', explanation: 'いくら (ikura) interroge sur le prix.' },
    ],
    quiz: [
      { prompt: 'Quelle particule transforme un énoncé poli en question ?', explanation: 'か à la fin fonctionne comme un point d’interrogation oral.' },
      { prompt: 'Que signifie « どこ (doko) » ?', options: ['Où', 'Qui', 'Quand'], explanation: 'どこ signifie « où ».' },
      { prompt: 'Complétez : « お名前は___ですか。 » (Quel est votre nom ?)', explanation: '何 (nan devant desu) demande « quel / quoi ».' },
    ],
  },
  'ja-articles-prepositions': {
    title: 'Particules clés : は, に, で, の',
    explanation: 'Le japonais n’a pas d’articles (un/le). Des particules postposées se placent APRÈS les noms pour indiquer leur fonction.',
    rules: [
      'の (no) relie deux noms comme « de » (私の本 — mon livre).',
      'に (ni) indique la destination ou l’heure précise (東京に行きます / 七時に).',
      'で (de) indique le lieu d’une action ou le moyen de transport (図書館で勉強します / 地下鉄で行きます).',
    ],
    exampleTranslations: [
      'Je lis un livre à la bibliothèque (lieu d’action → で).',
      'J’arrive au bureau à 9 h (heure et arrivée → に).',
      'Nourriture japonaise (lien possessif → の).',
    ],
    exercises: [
      { prompt: 'Choisissez la particule pour le lieu de l’action : « レストラン___食べます。 »', explanation: 'Le lieu où l’on accomplit une action prend で.' },
      { prompt: 'Choisissez la particule pour la destination : « 空港___行きます。 »', explanation: 'La destination avec 行く (aller) prend に.' },
    ],
    quiz: [
      { prompt: 'Traduisez « mon dictionnaire » : « 私___辞書 »', explanation: 'の relie le possesseur au nom.' },
      { prompt: 'Quelle particule marque une heure précise comme « à 8 h » ?', explanation: 'Les points précis dans le temps utilisent に.' },
      { prompt: 'Moyen de transport : « 電車___行きます » (aller en train)', explanation: 'で indique le moyen ou l’outil.' },
    ],
  },
  'ja-common-mistakes': {
    title: 'Abus de « Watashi » et règles de « -san »',
    explanation: 'Les débutants répètent souvent « Watashi wa » à chaque phrase ou ajoutent « -san » à leur propre nom—ce qui sonne peu naturel.',
    rules: [
      'Omettez « Watashi wa » dès que le contexte montre clairement que vous parlez de vous.',
      'Utilisez « -san » (さん) pour les autres (Tanaka-san), JAMAIS pour vous-même !',
      'Distinguez に (présence statique : 駅にいます) et で (action : 駅で買います).',
    ],
    exampleTranslations: [
      'Pas de « -san » sur votre propre nom.',
      '« -san » poli ajouté au nom d’une autre personne.',
      '« Watashi wa » omis naturellement.',
    ],
    exercises: [
      { prompt: 'Comment Daniel doit-il se présenter ?', explanation: 'N’ajoutez jamais -san à votre propre nom.' },
      { prompt: 'Quelle réponse est la plus naturelle à « Où allez-vous ? » ?', explanation: 'Omettez « Watashi wa » lorsque le sujet est évident.' },
    ],
    quiz: [
      { prompt: 'Pouvez-vous vous appeler vous-même « Yamada-san » ?', options: ['Oui, toujours', 'Non, -san est uniquement pour les autres', 'Seulement le soir'], explanation: 'Le suffixe honorifique -san s’utilise pour autrui, jamais pour soi.' },
      { prompt: 'Choisissez la bonne particule : « カフェ___コーヒーを飲みます。 »', explanation: 'Boire un café est une action qui se déroule au café → で.' },
      { prompt: 'Pourquoi « Watashi wa » est-il souvent omis ?', options: ['Le japonais s’appuie sur le contexte clair', 'Il est impoli de parler', 'Les verbes ont un genre'], explanation: 'Une fois établi, le thème connu est sous-entendu.' },
    ],
  },

  // ===== TARGET: KOREAN =====
  'ko-parts-of-speech': {
    title: 'Verbes descriptifs (adjectifs) et noms',
    explanation: 'En coréen, les adjectifs fonctionnent comme des verbes ! Ils portent directement le temps et la politesse sans avoir besoin de « être » (이다).',
    rules: [
      'À la forme dictionnaire, les adjectifs finissent par -다 (좋다 bon, 비싸다 cher).',
      'Au style poli, ils se conjuguent directement : 비싸요 (est cher), 맛있어요 (est délicieux).',
      'Devant un nom, le radical descriptif prend -ㄴ / -은 (좋은 책 — un bon livre).',
    ],
    exampleTranslations: [
      'Ce café est vraiment délicieux (pas de verbe « être » séparé).',
      'Bonjour (matin) ! (좋다 → 좋은 devant le nom)',
      'Le nouveau sac est un peu cher.',
    ],
    exercises: [
      { prompt: 'Quelle proposition forme déjà une phrase polie complète ?', explanation: '맛있어요 signifie « (C’)est délicieux » à lui seul.' },
      { prompt: 'Modifiez le nom « 사람 » (personne) avec 좋다 (bon) :', explanation: 'Devant un nom, les adjectifs à consonne finale ajoutent -은 : 좋은 사람.' },
    ],
    quiz: [
      { prompt: 'Les adjectifs coréens ont-ils besoin de « 이에요 » après eux ?', options: ['Non, ils se conjuguent comme des verbes', 'Oui, toujours', 'Seulement dans les questions'], explanation: 'Les adjectifs coréens sont des verbes descriptifs qui se conjuguent directement.' },
      { prompt: 'Que signifie « 이 책은 싸요 » ?', options: ['Ce livre est bon marché.', 'Ce livre est lourd.', 'Je lis un livre.'], explanation: '싸다 → 싸요 signifie « est bon marché ».' },
      { prompt: 'Terminaison de dictionnaire de tous les verbes et adjectifs coréens :', explanation: 'La forme de base se termine toujours en -다.' },
    ],
  },
  'ko-tenses': {
    title: 'Présent poli -아요/어요 et passé -았/었어요',
    explanation: 'Le style poli coréen utilise -아요/-어요 au présent et -았어요/-었어요 au passé, selon l’harmonie vocalique du radical.',
    rules: [
      'Si la dernière voyelle du radical est ㅏ ou ㅗ, ajoutez -아요 (가다 → 가요, 보다 → 봐요).',
      'Pour toutes les autres voyelles, ajoutez -어요 (먹다 → 먹어요, 읽다 → 읽어요).',
      'Les verbes en 하다 deviennent toujours 해요 (공부하다 → 공부해요) et 했어요 au passé.',
    ],
    exampleTranslations: [
      'J’étudie le coréen tous les jours.',
      'Hier, je suis allé à l’aéroport (가 + 았어요 → 갔어요).',
      'J’ai mangé du pain le matin.',
    ],
    exercises: [
      { prompt: 'Conjuguez « 일하다 » (travailler) au présent poli :', explanation: 'Les verbes en 하다 deviennent toujours 해요 → 일해요.' },
      { prompt: 'Conjuguez « 읽다 » (lire, voyelle ㅣ) au présent poli :', explanation: 'La voyelle ㅣ n’est ni ㅏ ni ㅗ, donc on ajoute -어요 : 읽어요.' },
    ],
    quiz: [
      { prompt: 'Passé poli de « 먹다 » (manger) :', explanation: 'La voyelle ㅓ prend -었어요 → 먹었어요.' },
      { prompt: 'Passé poli de « 공부하다 » (étudier) :', explanation: 'Le passé de 하다 est toujours 했어요.' },
      { prompt: 'Présent poli de « 오다 » (venir, voyelle ㅗ) :', explanation: 'ㅗ + 아요 se contracte en 와요.' },
    ],
  },
  'ko-sentence-formation': {
    title: 'Ordre SOV et négation avec 안',
    explanation: 'Les phrases coréennes se terminent toujours par le verbe ou l’adjectif. Pour nier simplement une action, placez « 안 » juste devant le verbe.',
    rules: [
      'L’ordre des mots est Sujet + Objet + Verbe (저는 물을 마셔요).',
      'Placez « 안 » avant un verbe simple (안 가요 — ne va pas).',
      'Pour les verbes Nom+하다, placez « 안 » entre le nom et 하다 (공부 안 해요).',
    ],
    exampleTranslations: [
      'Je bois du thé (Sujet + Objet + Verbe).',
      'Aujourd’hui, je ne bois pas de café.',
      'Demain, je ne travaille pas (nom + 안 + 하다).',
    ],
    exercises: [
      { prompt: 'Mettez « 가요 » (aller) à la forme négative :', explanation: 'Placez « 안 » juste devant le verbe : 안 가요.' },
      { prompt: 'Mettez « 요리해요 » (cuisiner) à la forme négative :', explanation: 'Les verbes Nom + 하다 se séparent : 요리 안 해요.' },
    ],
    quiz: [
      { prompt: 'Où se place le verbe en coréen ?', options: ['Au début', 'Au milieu', 'À la fin'], explanation: 'Le coréen place toujours le verbe en fin de phrase (SOV).' },
      { prompt: 'Comment dit-on « Je ne mange pas de pommes » ?', explanation: '« 안 » se place directement devant 먹어요.' },
      { prompt: 'Copule polie « est/suis » après un nom fini par une consonne (학생) :', explanation: 'Après une consonne finale, on emploie 이에요 (학생이에요).' },
    ],
  },
  'ko-question-formation': {
    title: 'Intonation montante et -습니까?',
    explanation: 'Dans le style courant poli en -요, affirmations et questions s’écrivent pareil—montez simplement le ton à la fin ! Au style soutenu, -ㅂ니다 devient -ㅂ니까?.',
    rules: [
      'Style poli (-요) : 가요. (J’y vais.) → 가요? (Y vas-tu / allez-vous ?)',
      'Style formel : 갑니다. (affirmation) → 갑니까? (question)',
      'Mots clés : 뭐 (quoi), 어디 (où), 언제 (quand), 얼마 (combien).',
    ],
    exampleTranslations: [
      'Où se trouve la bibliothèque ?',
      'Combien coûte ceci ?',
      'Que faites-vous le week-end ?',
    ],
    exercises: [
      { prompt: 'Transformez « 먹어요 » en question polie :', explanation: 'Avec -요, il suffit de monter l’intonation et d’ajouter un point d’interrogation.' },
      { prompt: 'Quel mot signifie « Combien » ?', explanation: '얼마 interroge sur le prix ou le montant.' },
    ],
    quiz: [
      { prompt: 'Demandez « Où est la station de métro ? » :', explanation: '어디 signifie « où ».' },
      { prompt: 'Terminaison interrogative formelle correspondant à -습니다 :', explanation: '-습니다 devient -습니까? dans les questions formelles.' },
      { prompt: 'Que signifie « 뭐 (mwo) » ?', options: ['Quoi', 'Où', 'Qui'], explanation: '뭐 (abrégé de 무엇) signifie « quoi ».' },
    ],
  },
  'ko-articles-prepositions': {
    title: 'Particules : 은/는, 이/가, 을/를, 에/에서',
    explanation: 'Les particules coréennes se collent directement après les noms sans espace et varient selon que le nom finit par une voyelle ou une consonne (batchim).',
    rules: [
      'Thème : -은 (après consonne) / -는 (après voyelle) → 책은, 저는.',
      'Objet : -을 (après consonne) / -를 (après voyelle) → 책을, 커피를.',
      'Lieu : -에 pour l’existence ou la destination (집에 있어요), -에서 pour le lieu d’une action (도서관에서 공부해요).',
    ],
    exampleTranslations: [
      'J’apprends le coréen (voyelle + 는, voyelle + 를).',
      'Mon ami va à l’école (destination → 에).',
      'Je déjeune au restaurant (action → 에서).',
    ],
    exercises: [
      { prompt: 'Ajoutez la particule d’objet à « 물 » (finit par la consonne ㄹ) :', explanation: 'Les noms terminés par une consonne prennent -을 : 물을.' },
      { prompt: 'Choisissez la particule de lieu : « 사무실___ 일해요. » (travailler au bureau)', explanation: 'Travailler est une action qui se déroule sur place : utilisez -에서.' },
    ],
    quiz: [
      { prompt: 'Ajoutez la particule de thème à « 사과 » (finit par la voyelle ㅏ) :', explanation: 'Les noms terminés par une voyelle prennent -는 : 사과는.' },
      { prompt: 'Ajoutez la particule de lieu : « 집___ 있어요. » (être à la maison)', explanation: 'L’existence statique (있다) prend -에.' },
      { prompt: 'Ajoutez la particule sujet à « 선생님 » (consonne ㅁ) :', explanation: 'Les noms terminés par une consonne prennent -이 : 선생님이.' },
    ],
  },
  'ko-common-mistakes': {
    title: 'Niveaux de politesse et « 우리 » (notre)',
    explanation: 'Le coréen privilégie l’harmonie sociale : gardez -요/-세요 avec les inconnus, et notez l’emploi naturel de « notre » (우리) au lieu de « mon ».',
    rules: [
      'Conservez -요 avec les inconnus ou aînés (l’omettre donne le registre familier 반말).',
      'On dit « 우리 회사 » (notre entreprise) ou « 우리 집 » (notre maison) même pour la sienne !',
      'Distinguez 에 et 에서 : « 한국에 살아요 » (vivre = état) vs. « 카페에서 만나요 » (se retrouver = action).',
    ],
    exampleTranslations: [
      'Mon/notre professeur est très gentil (우리).',
      'Formule polie en public.',
      'Le verbe d’action « rencontrer » utilise -에서.',
    ],
    exercises: [
      { prompt: 'Comment dit-on naturellement « ma famille » en coréen ?', explanation: '우리 가족 (« notre famille ») est l’expression naturelle.' },
      { prompt: 'Quelle terminaison est sûre et polie avec de nouvelles connaissances ?', explanation: 'La forme polie -아요/-어요 est respectueuse et chaleureuse.' },
    ],
    quiz: [
      { prompt: 'Que se passe-t-il si vous omettez -요 face à un inconnu ?', options: ['Cela devient du langage familier (banmal), perçu comme impoli', 'Cela devient très formel', 'Cela passe au passé'], explanation: 'Omettre -요 fait passer au registre familier 반말.' },
      { prompt: 'Complétez : « 호텔___ 자요. » (dormir à l’hôtel — action)', explanation: 'Dormir est une action qui se déroule à l’hôtel → 에서.' },
      { prompt: 'Que signifie littéralement « 우리 » ?', options: ['Nous / notre', 'Ils / elles', 'Vous'], explanation: '우리 signifie « nous / notre » et reflète le sens collectif.' },
    ],
  },
};
