import type { GrammarLessonLocale } from '../../../types/lexora';

export const DE_GRAMMAR_LOCALE: Record<string, GrammarLessonLocale> = {
  // ===== TARGET: ENGLISH =====
  'en-parts-of-speech': {
    title: 'Nomen, Verben und Adjektive',
    explanation: 'Jeder englische Satz stützt sich auf Nomen (Personen, Orte, Dinge), Verben (Handlungen oder Zustände) und Adjektive (beschreibende Wörter).',
    rules: [
      'Adjektive stehen fast immer vor dem Nomen (a green book, nicht a book green).',
      'Regelmäßige Nomen bilden den Plural mit -s oder -es (book → books, bus → buses).',
      'Bei he, she oder it im Present Simple erhält das Verb meist ein -s (she reads).',
    ],
    exampleTranslations: [
      'Nomen (teacher), Adjektiv (friendly), Verb (writes).',
      'Pluralnomen mit vorangestelltem Adjektiv.',
      'Verb in der 3. Person Singular erhält -s.',
    ],
    exercises: [
      { prompt: 'Welches Wort ist das Adjektiv in „a quiet library“?', explanation: '„Quiet“ beschreibt das Nomen „library“ und ist daher ein Adjektiv.' },
      { prompt: 'Wähle das richtige Verb: „Daniel ___ coffee every morning.“', explanation: 'Im Present Simple mit 3. Person Singular (Daniel) hängt man -s an: „drinks“.' },
    ],
    quiz: [
      { prompt: 'Wähle die natürliche Wortstellung:', explanation: 'Im Englischen stehen Adjektive vor dem Nomen.' },
      { prompt: 'Welches Wort ist ein Verb in „They study together“?', explanation: '„Study“ drückt die Handlung des Satzes aus.' },
      { prompt: 'Ergänze: „My colleague ___ helpful notes.“', explanation: 'Das Subjekt im Singular „My colleague“ verlangt „shares“.' },
    ],
  },
  'en-tenses': {
    title: 'Present Simple vs. Past Simple',
    explanation: 'Verwende das Present Simple für Gewohnheiten und Fakten und das Past Simple für abgeschlossene Handlungen in der Vergangenheit.',
    rules: [
      'Regelmäßige Verben enden im Past Simple auf -ed (work → worked, arrive → arrived).',
      'Häufige unregelmäßige Verben ändern ihre Form (go → went, see → saw, buy → bought).',
      'Verwende „did“ für Fragen und „didn’t“ + Grundform für Verneinungen in der Vergangenheit.',
    ],
    exampleTranslations: [
      'Present Simple für eine tägliche Gewohnheit.',
      'Past Simple mit -ed für ein abgeschlossenes Ereignis.',
      'Unregelmäßige Vergangenheitsform von „go“.',
    ],
    exercises: [
      { prompt: 'Wähle die Vergangenheitsform: „Yesterday she ___ a new notebook.“', explanation: '„Buy“ ist unregelmäßig; sein Past Simple lautet „bought“.' },
      { prompt: 'Wähle den korrekten verneinten Satz:', explanation: 'Nach „didn’t“ steht immer die Grundform („go“).' },
    ],
    quiz: [
      { prompt: 'Ergänze: „Every morning he ___ a cup of tea.“', explanation: '„Every morning“ signalisiert eine Gegenwart-Gewohnheit.' },
      { prompt: 'Ergänze: „Last week we ___ our project early.“', explanation: '„Last week“ verweist auf eine abgeschlossene Vergangenheit.' },
      { prompt: 'Welches Verb ist im Past Simple unregelmäßig?', explanation: '„Saw“ ist die unregelmäßige Form von „see“.' },
    ],
  },
  'en-sentence-formation': {
    title: 'Subjekt–Verb–Objekt-Wortstellung',
    explanation: 'Englische Aussagesätze folgen der festen Reihenfolge Subjekt + Verb + Objekt (SVO), Zeitangaben stehen meist am Ende oder Anfang.',
    rules: [
      'Immer ein explizites Subjekt verwenden (auch „it“ beim Wetter: „It is sunny“).',
      'Das Verb steht direkt nach dem Subjekt, das Objekt nach dem Verb.',
      'Zeitwörter wie „today“ oder „tomorrow“ stehen natürlich am Satzende.',
    ],
    exampleTranslations: [
      'Subjekt (Maya) + Verb (reads) + Objekt (Spanish books).',
      'Das formale Subjekt „It“ ist Pflicht.',
      'Zeitangabe am Satzende.',
    ],
    exercises: [
      { prompt: 'Ordne natürlich: (tea / drinks / he / green)', explanation: 'Subjekt (He) + Verb (drinks) + Objekt (green tea).' },
      { prompt: 'Welcher Satz ist grammatisch vollständig?', explanation: 'Englische Sätze brauchen ein Subjekt („It“).' },
    ],
    quiz: [
      { prompt: 'Wähle die korrekte SVO-Reihenfolge:', explanation: 'Subjekt (She) + Verb (bought) + Objekt (a ticket).' },
      { prompt: 'Wo stehen Zeitadverbien wie „yesterday“ meistens?', options: ['Zwischen Verb und Objekt', 'Am Satzende oder Satzanfang', 'Zwischen Adjektiv und Nomen'], explanation: 'Zeitangaben stehen am Ende oder Anfang eines Satzes.' },
      { prompt: 'Ergänze: „___ is very quiet in the library.“', explanation: 'Das neutrale Subjekt „It“ verbindet sich mit „is“.' },
    ],
  },
  'en-question-formation': {
    title: 'Do/Does- und Wh-Fragen',
    explanation: 'Das Englische bildet die meisten Ja/Nein-Fragen durch ein Hilfsverb (do, does, is, can) vor dem Subjekt.',
    rules: [
      '„Do“ für I/you/we/they und „Does“ für he/she/it (+ Grundform).',
      'Bei „be“ (is/are) oder „can“ einfach Verb und Subjekt tauschen.',
      'Fragewörter (Where, What, When, Why, How) stehen ganz am Anfang.',
    ],
    exampleTranslations: [
      'Ja/Nein-Frage mit „Do“.',
      'Wh-Wort + does + Subjekt + Grundform.',
      'Inversion mit „be“.',
    ],
    exercises: [
      { prompt: 'Wähle die richtige Frage:', explanation: 'Mit „you“ nutzt man „do“: „Where do you live?“.' },
      { prompt: 'Ergänze: „___ she work in this office?“', explanation: '3. Person Singular „she“ mit Vollverb „work“ braucht „Does“.' },
    ],
    quiz: [
      { prompt: 'Wähle die korrekte Frageform:', explanation: 'Nach „Does“ steht die Grundform „like“ ohne -s.' },
      { prompt: 'Welches Wort fragt nach einem Ort?', explanation: '„Where“ fragt nach dem Ort.' },
      { prompt: 'Ergänze: „___ this seat free?“', explanation: 'Ohne Vollverb stellt man „Is“ vor „this seat“.' },
    ],
  },
  'en-articles-prepositions': {
    title: 'A / An / The und In / On / At',
    explanation: 'Artikel zeigen an, ob ein Nomen allgemein oder bestimmt ist; Präpositionen (in, on, at) verankern Zeit und Ort.',
    rules: [
      '„a“ vor Konsonantenlaut und „an“ vor Vokallaut (a book, an apple, an hour).',
      '„the“ verwenden, wenn Sprecher und Zuhörer genau wissen, was gemeint ist.',
      'Zeit: AT für genaue Uhrzeiten (at 9:00), ON für Wochentage/Daten (on Monday), IN für Monate/Jahre/Tageszeiten (in July).',
    ],
    exampleTranslations: [
      '„An“ vor Vokallaut, „a“ vor Konsonantenlaut.',
      '„At“ für Uhrzeit, „on“ für den Wochentag.',
      '„In“ für geschlossene Räume.',
    ],
    exercises: [
      { prompt: 'Wähle den richtigen Artikel: „She waited for ___ hour.“', explanation: '„Hour“ beginnt mit einem Vokallaut (/aʊər/), daher „an“.' },
      { prompt: 'Ergänze: „Our flight leaves ___ Friday.“', explanation: 'Wochentage stehen mit „on“.' },
    ],
    quiz: [
      { prompt: 'Wähle die richtige Kombination: „___ airport is busy ___ morning.“', explanation: 'Bestimmter Flughafen („The“) und Tageszeit („in the morning“).' },
      { prompt: 'Was steht mit „at“?', options: ['Monday', '7:30 PM', 'August'], explanation: 'Uhrzeiten verwenden immer „at“.' },
      { prompt: 'Wähle den Artikel: „He ordered ___ espresso.“', explanation: '„Espresso“ beginnt mit einem Vokal → „an espresso“.' },
    ],
  },
  'en-common-mistakes': {
    title: 'Unzählbare Nomen & doppelte Verneinung',
    explanation: 'Zwei häufige Fehler im Englischen sind das Pluralisieren unzählbarer Nomen (information, advice) und doppelte Verneinungen.',
    rules: [
      'Nomen wie „information“, „advice“, „luggage“ und „homework“ bekommen nie ein -s.',
      'Verwende „much“ oder „some“ bei unzählbaren Nomen, nicht „many“.',
      'Nur ein Verneinungswort pro Teilsatz („I don’t have any time“).',
    ],
    exampleTranslations: [
      'Sage niemals „advices“.',
      '„Luggage“ ist unzählbar.',
      'Kombiniere „didn’t“ mit „anyone“, nicht „no one“.',
    ],
    exercises: [
      { prompt: 'Welcher Satz ist richtig?', explanation: '„Homework“ ist unzählbar und steht nie im Plural oder mit „a“.' },
      { prompt: 'Korrigiere: „We don’t need ___ receipts.“', explanation: 'Nach einer Verneinung („don’t need“) steht „any“.' },
    ],
    quiz: [
      { prompt: 'Wähle den natürlichen Satz:', explanation: '„Information“ ist im Englischen unzählbar.' },
      { prompt: 'Wähle den richtigen Satz:', explanation: 'Vermeide doppelte Verneinung und nutze „doesn’t“ bei „he“.' },
      { prompt: 'Welches Nomen ist zählbar?', explanation: 'Tickets kann man zählen (one ticket, two tickets).' },
    ],
  },

  // ===== TARGET: FRENCH =====
  'fr-parts-of-speech': {
    title: 'Substantivgenus & Adjektivstellung',
    explanation: 'Französische Nomen sind männlich (le/un) oder weiblich (la/une). Adjektive passen sich in Geschlecht und Zahl an.',
    rules: [
      'Die meisten Adjektive werden durch Anhängen von -e weiblich (grand → grande).',
      'Die meisten Adjektive stehen hinter dem Nomen (un livre intéressant), außer kurzen häufigen (petit, grand, bon, beau).',
      'Der Plural fügt meist ein (meist stummes) -s an.',
    ],
    exampleTranslations: [
      '„Petite“ steht vor dem weiblichen Nomen „tasse“.',
      'Das beschreibende Adjektiv folgt dem Nomen.',
      'Pluralnomen mit angeglichenem Adjektiv.',
    ],
    exercises: [
      { prompt: 'Wähle die weibliche Form: „une chemise ___“ (vert)', explanation: '„Chemise“ ist weiblich → verte.' },
      { prompt: 'Welches Adjektiv steht VOR dem Nomen?', explanation: 'Kurze häufige Adjektive wie „bon“ stehen vor dem Nomen.' },
    ],
    quiz: [
      { prompt: 'Ergänze: „Un ___ hôtel“ (grand)', explanation: '„Hôtel“ ist männlich Singular → „grand“.' },
      { prompt: 'Ergänze: „Des pommes ___“ (frais → weiblich Plural)', explanation: 'Weiblicher Plural von „frais“ ist „fraîches“.' },
      { prompt: 'Was ist der weibliche unbestimmte Artikel?', explanation: '«Une» steht für weibliche Nomen im Singular.' },
    ],
  },
  'fr-tenses': {
    title: 'Präsens auf -ER & Passé Composé',
    explanation: 'Die meisten französischen Verben enden auf -er (parler, manger). Für die Vergangenheit nutzt man das Passé composé (avoir/être + Partizip).',
    rules: [
      'Präsens-Endungen (-er): je -e, tu -es, il/elle -e, nous -ons, vous -ez, ils/elles -ent.',
      'Passé composé mit avoir: J’ai parlé (Ich sprach), Tu as fini (Du hast beendet).',
      'Bewegungsverben wie aller und arriver nutzen être: Je suis arrivé(e).',
    ],
    exampleTranslations: [
      'Präsens von parler.',
      'Passé composé mit avoir.',
      'Passé composé mit être.',
    ],
    exercises: [
      { prompt: 'Konjugiere „parler“ für „vous“:', explanation: '„Vous“ hat im Präsens immer -ez: parlez.' },
      { prompt: 'Ergänze die Vergangenheit: „J’___ mangé une pomme.“', explanation: '„Manger“ verwendet das Hilfsverb „avoir“: J’ai mangé.' },
    ],
    quiz: [
      { prompt: 'Ergänze: „Ils ___ à la bibliothèque.“ (étudier)', explanation: '3. Person Plural (-er) nimmt -ent: étudient.' },
      { prompt: 'Welches Verb nutzt «être» im Passé composé?', explanation: 'Bewegungsverben wie «arriver» nehmen «être».' },
      { prompt: 'Partizip Perfekt von «parler»:', explanation: 'Verben auf -er bilden das Partizip auf -é.' },
    ],
  },
  'fr-sentence-formation': {
    title: 'Verneinung mit Ne ... Pas',
    explanation: 'Die französische Verneinung umschließt das konjugierte Verb wie eine Klammer: „ne“ davor und „pas“ direkt danach.',
    rules: [
      'Vor Vokal oder stummem h wird „ne“ zu „n’“ (Je n’ai pas).',
      'Nach einer Verneinung werden un/une/des zu „de“ oder „d’“ (Je n’ai pas de billet).',
      'Im Passé composé umschließt ne...pas das Hilfsverb (Je n’ai pas vu).',
    ],
    exampleTranslations: [
      'Ich weiß es nicht.',
      '„Ne“ wird vor „aime“ zu „n’“.',
      'Teilungsartikel wird nach Verneinung zu „de“.',
    ],
    exercises: [
      { prompt: 'Verneine: «Je comprends.»', explanation: 'Setze „ne“ vor und „pas“ hinter das Verb.' },
      { prompt: 'Wähle die richtige Verkürzung: „Il ___ a pas de carte.“', explanation: '„Ne“ wird vor Vokal „a“ zu „n’“.' },
    ],
    quiz: [
      { prompt: 'Wähle den korrekten verneinten Satz:', explanation: 'Verwende n’ vor „ai“ und „d’“ nach „pas“ vor Vokal.' },
      { prompt: 'Wo steht „pas“ in „Tu ne parles pas“?', options: ['Vor „tu“', 'Nach dem konjugierten Verb', 'Vor „ne“'], explanation: '„Pas“ folgt auf das konjugierte Verb.' },
      { prompt: 'Verneine „J’ai compris“:', explanation: 'ne...pas umschließt das Hilfsverb „ai“.' },
    ],
  },
  'fr-question-formation': {
    title: 'Est-ce que & Inversion',
    explanation: 'Französische Fragen nutzen entweder steigende Intonation (alltäglich), „Est-ce que“ (Standard) oder Verb-Subjekt-Inversion (formell).',
    rules: [
      'Stelle „Est-ce que“ an den Anfang einer Aussage, um eine Frage zu bilden.',
      'Vor il/elle/on wird „est-ce que“ zu „est-ce qu’“ (Est-ce qu’il vient ?).',
      'Wichtige Fragewörter: Où (wo), Quand (wann), Pourquoi (warum), Combien (wie viel).',
    ],
    exampleTranslations: [
      'Höfliche Standardfrage mit Est-ce que.',
      'Wo ist der Bahnhof?',
      'Wie viel kostet dieses Ticket?',
    ],
    exercises: [
      { prompt: 'Bilde eine Standardfrage: „Tu habites ici.“', explanation: 'Stelle „Est-ce que“ an den Satzanfang.' },
      { prompt: 'Welches Wort bedeutet „Wo“?', explanation: '«Où» (mit Accent grave) bedeutet «Wo».' },
    ],
    quiz: [
      { prompt: 'Frage „Wie viel kostet das?“:', explanation: '„Combien“ fragt nach Preis oder Menge.' },
      { prompt: 'Ergänze: „Est-ce ___ elle travaille ici ?“', explanation: '„Que“ wird vor „elle“ zu „qu’“.' },
      { prompt: 'Welches Register ist „Parlez-vous français ?“ (Inversion)?', options: ['Höflich / formell', 'Umgangssprache', 'Falsch'], explanation: 'Inversion ist im höflichen/formellen Französisch üblich.' },
    ],
  },
  'fr-articles-prepositions': {
    title: 'Teilungsartikel (du, de la, de l’)',
    explanation: 'Für unbestimmte Mengen von Speisen, Getränken oder Abstrakta („etwas Brot“, „Wasser“) nutzt das Französische Teilungsartikel.',
    rules: [
      'du = de + le (männlich): du pain, du café.',
      'de la (weiblich): de la soupe, de la confiture.',
      'de l’ (vor Vokal oder stummem h): de l’eau.',
    ],
    exampleTranslations: [
      'Ich möchte bitte etwas Kaffee.',
      'Sie trinkt frisches Wasser.',
      'Wir kaufen Salat.',
    ],
    exercises: [
      { prompt: 'Ergänze: „Tu veux ___ thé ?“ (le thé)', explanation: '„Thé“ ist männlich → „du thé“.' },
      { prompt: 'Ergänze: „Il boit ___ eau.“ (l’eau)', explanation: '„Eau“ beginnt mit Vokal → „de l’eau“.' },
    ],
    quiz: [
      { prompt: 'Wähle den Teilungsartikel für „pain“ (m.):', explanation: 'Männlich Singular nimmt „du“.' },
      { prompt: 'Was wird aus „du“ in „Je ne veux pas ___ café“?', options: ['Bleibt „du“', 'Wird zu „de“', 'Wird zu „des“'], explanation: 'In verneinten Sätzen werden Teilungsartikel zu „de“.' },
      { prompt: 'Wähle den Artikel: „à ___ aéroport“ (m., Vokal)', explanation: 'Vor Vokal verwendet man „à l’“.' },
    ],
  },
  'fr-common-mistakes': {
    title: 'Tu vs. Vous & Faux Amis',
    explanation: 'Die richtige Wahl zwischen „tu“ und „vous“ sowie das Erkennen falscher Freunde lässt dein Französisch sicher und höflich klingen.',
    rules: [
      '„tu“ bei Freunden und Familie; „vous“ bei Fremden, Älteren und im Beruf.',
      '„Attendre“ heißt „warten auf“, NICHT „teilnehmen“ (assister à).',
      '„Actuellement“ heißt „derzeit“, NICHT „tatsächlich“ (en fait).',
    ],
    exampleTranslations: [
      'Höfliche Bitte an Fremde mit „vous“.',
      'Ich warte am Bahnhof auf den Zug (attendre).',
      'Derzeit arbeite ich in Paris.',
    ],
    exercises: [
      { prompt: 'Wie begrüßt man an der Hotelrezeption höflich?', explanation: 'Verwende „vous“ im Service und Berufsalltag.' },
      { prompt: 'Was bedeutet „J’attends un ami“?', options: ['Ich begleite einen Freund.', 'Ich warte auf einen Freund.', 'Ich höre einen Freund.'], explanation: '«Attendre» bedeutet «warten auf».' },
    ],
    quiz: [
      { prompt: 'Was bedeutet «actuellement»?', options: ['Tatsächlich', 'Derzeit / momentan', 'Genau'], explanation: '«Actuellement» bedeutet «derzeit».' },
      { prompt: 'Welches Pronomen nutzt man für mehrere Freunde („ihr“)?', explanation: '«Vous» steht für höfliches Sie und für alle Plural-„ihr“.' },
      { prompt: 'Welches Verb bedeutet „an einer Sitzung teilnehmen“?', explanation: '„Assister à une réunion“ bedeutet an einer Besprechung teilnehmen.' },
    ],
  },

  // ===== TARGET: SPANISH =====
  'es-parts-of-speech': {
    title: 'Genus & Adjektiv-Kongruenz',
    explanation: 'Im Spanischen ist jedes Nomen männlich oder weiblich, und Adjektive stimmen in Geschlecht und Zahl mit dem Nomen überein.',
    rules: [
      'Nomen auf -o sind meist männlich (el libro), Nomen auf -a meist weiblich (la mesa).',
      'Adjektive stehen gewöhnlich hinter dem Nomen (un café caliente, una casa blanca).',
      'Plural: -s nach Vokal, -es nach Konsonant bei Nomen und Adjektiven.',
    ],
    exampleTranslations: [
      'Das interessante Buch (männlich Singular).',
      'Die roten Äpfel (weiblich Plural).',
      'Ein modernes Büro (weiblich Singular).',
    ],
    exercises: [
      { prompt: 'Passe das Adjektiv an: „la chaqueta ___“ (rot / rojo)', explanation: '„Chaqueta“ ist weiblich Singular → „roja“.' },
      { prompt: 'Bilde den Plural: „el boleto barato“', explanation: 'Artikel, Nomen und Adjektiv erhalten das Plural-s.' },
    ],
    quiz: [
      { prompt: 'Ergänze: „Unas naranjas ___“ (frisch)', explanation: '„Naranjas“ ist weiblich Plural → «frescas».' },
      { prompt: 'Wo steht das Adjektiv im Spanischen meist?', options: ['Nach dem Nomen', 'Vor dem Artikel', 'Am Absatzende'], explanation: 'Beschreibende Adjektive folgen normalerweise dem Nomen.' },
      { prompt: 'Wähle die männliche Singular-Gruppe:', explanation: '„Hotel“ ist männlich → „el“ und „tranquilo“.' },
    ],
  },
  'es-tenses': {
    title: 'Präsens regelmäßiger Verben (-ar, -er, -ir)',
    explanation: 'Spanische Verben gehören zu drei Gruppen (-ar, -er, -ir). Endung abtrennen und passende Personalendung anhängen.',
    rules: [
      'Bei „yo“ (ich) enden alle drei Gruppen auf -o (hablo, como, vivo).',
      'Bei „tú“ (du) haben -ar-Verben -as (hablas), -er/-ir-Verben -es (comes, vives).',
      'Da die Verbendung die Person zeigt, entfallen Subjektpronomen wie „yo“ oft.',
    ],
    exampleTranslations: [
      'Ich spreche jeden Tag Spanisch. (hablar → hablo)',
      'Trinkst du morgens Kaffee? (beber → bebes)',
      'Wir wohnen in der Nähe des Bahnhofs. (vivir → vivimos)',
    ],
    exercises: [
      { prompt: 'Konjugiere „estudiar“ (lernen) für „yo“:', explanation: '-ar streichen und -o anhängen: estudio.' },
      { prompt: 'Konjugiere „comer“ (essen) für „tú“:', explanation: 'Bei -er-Verben mit „tú“: -es → comes.' },
    ],
    quiz: [
      { prompt: 'Ergänze: „Nosotros ___ en la biblioteca.“ (leer)', explanation: 'Nosotros nutzt -emos bei -er-Verben: leemos.' },
      { prompt: 'Ergänze: „Ella ___ una carta.“ (escribir)', explanation: '3. Person Singular (-ir) nimmt -e: escribe.' },
      { prompt: 'Warum ist „yo“ in „Yo hablo“ optional?', options: ['Die Endung -o zeigt bereits „yo“ an', 'Spanisch hat keine Pronomen', 'Verben ändern sich nie'], explanation: 'Die Verbendung identifiziert das Subjekt eindeutig.' },
    ],
  },
  'es-sentence-formation': {
    title: 'Verneinung & Ser vs. Estar',
    explanation: 'Spanisch hat zwei Verben für „sein“: SER (Identität, Herkunft, Dauerhaftes) und ESTAR (Gefühle, Ort, vorübergehende Zustände).',
    rules: [
      'Setze „no“ direkt vor das konjugierte Verb, um einen Satz zu verneinen.',
      'SER für Berufe, Nationalitäten und Grundmerkmale (Soy estudiante).',
      'ESTAR für Orte und Emotionen (Estoy feliz, El hotel está aquí).',
    ],
    exampleTranslations: [
      'Ich habe das Ticket nicht.',
      'Sie ist Lehrerin (Identität → ser).',
      'Wir sind sehr aufgeregt (Gefühl → estar).',
    ],
    exercises: [
      { prompt: 'Ergänze: „La estación ___ cerca del parque.“', explanation: 'Ortsangaben verwenden immer „estar“: está.' },
      { prompt: 'Verneine: „Comprendo la pregunta.“', explanation: '„No“ steht immer direkt vor dem Verb.' },
    ],
    quiz: [
      { prompt: 'Wähle das richtige Verb: „Yo ___ de México.“', explanation: 'Herkunft nutzt SER (yo soy).' },
      { prompt: 'Wähle das richtige Verb: „Hoy ___ un poco cansado.“', explanation: 'Vorübergehende Gefühle wie Müdigkeit nutzen ESTAR.' },
      { prompt: 'Wo steht „no“ im verneinten Satz?', options: ['Ganz am Ende', 'Direkt vor dem Verb', 'Nach dem Objekt'], explanation: 'Spanisch stellt „no“ unmittelbar vor das Verb.' },
    ],
  },
  'es-question-formation': {
    title: 'Umgekehrte Fragezeichen & Fragewörter',
    explanation: 'Spanische Fragen beginnen mit ¿ und enden mit ?, und Fragewörter tragen immer einen Akzent (qué, dónde, cómo, cuál).',
    rules: [
      'Fragen immer mit ¿...? einrahmen.',
      'Ja/Nein-Fragen behalten die normale Wortstellung mit steigender Intonation.',
      'Wichtige Fragewörter: ¿Qué? (was), ¿Dónde? (wo), ¿Cómo? (wie), ¿Cuánto? (wie viel).',
    ],
    exampleTranslations: [
      'Sprichst du Spanisch?',
      'Wo ist die Toilette?',
      'Wie viel kostet dieses Buch?',
    ],
    exercises: [
      { prompt: 'Welche Frage bedeutet „Woher kommst du?“?', explanation: '¿De dónde? heißt „Woher?“.' },
      { prompt: 'Wähle das korrekt akzentuierte Fragewort:', explanation: 'Das Fragewort „cómo“ trägt einen Akzent auf dem ersten o.' },
    ],
    quiz: [
      { prompt: 'Welches Zeichen eröffnet eine spanische Frage?', explanation: 'Spanisch beginnt Fragen mit einem umgekehrten ¿.' },
      { prompt: 'Ergänze: „¿___ es el precio?“ (Was/Welcher)', explanation: '„¿Cuál es el precio?“ fragt nach dem Preis.' },
      { prompt: 'Braucht Spanisch ein Hilfswort wie „do“ in Fragen?', options: ['Ja, immer', 'Nein, Intonation oder Verb-Subjekt-Folge reicht', 'Nur in der Vergangenheit'], explanation: 'Spanisch kennt kein Frage-Hilfsverb wie „do“.' },
    ],
  },
  'es-articles-prepositions': {
    title: 'Bestimmte Artikel & Verschmelzungen (al, del)',
    explanation: 'Bestimmte Artikel haben vier Formen: el, la, los, las. Treffen „a“ oder „de“ auf „el“, verschmelzen sie.',
    rules: [
      'a + el wird immer zu „al“ (Voy al aeropuerto).',
      'de + el wird immer zu „del“ (cerca del parque).',
      '„por“ für Tausch/Dauer/Grund, „para“ für Ziel oder Empfänger.',
    ],
    exampleTranslations: [
      'Wir gehen ins Restaurant (a + el → al).',
      'Der Plan des Museums (de + el → del).',
      'Dieses Geschenk ist für dich (Empfänger → para).',
    ],
    exercises: [
      { prompt: 'Ergänze: „Llegamos ___ hotel a las tres.“ (a + el)', explanation: 'a + el verschmilzt zwingend zu „al“.' },
      { prompt: 'Ergänze: „Gracias ___ tu ayuda.“', explanation: '„Gracias por“ dankt für etwas.' },
    ],
    quiz: [
      { prompt: 'Was ergibt „de + el“?', explanation: 'de + el wird zu „del“.' },
      { prompt: 'Wähle den weiblichen Pluralartikel:', explanation: '„Las“ ist weiblich Plural.' },
      { prompt: 'Ergänze: „El tren sale ___ Madrid.“ (Ziel)', explanation: 'Reiseziele verwenden „para“.' },
    ],
  },
  'es-common-mistakes': {
    title: 'Gustar & Falsche Freunde',
    explanation: 'Das Verb „gustar“ funktioniert rückwärts („etwas gefällt mir“), und einige Wörter ähneln dem Englischen/Deutschen, bedeuten aber etwas anderes.',
    rules: [
      'Sage „Me gusta el café“ (Der Kaffee gefällt mir), NICHT „Yo gusto café“.',
      'Nutze „gustan“, wenn das Gemochte im Plural steht (Me gustan los libros).',
      '„Librería“ bedeutet Buchhandlung, während „biblioteca“ Bibliothek bedeutet!',
    ],
    exampleTranslations: [
      'Ich mag Musik (Singular → gusta).',
      'Ich mag Äpfel (Plural → gustan).',
      'Ich lerne in der Bibliothek (nicht librería).',
    ],
    exercises: [
      { prompt: 'Ergänze: „Me ___ los viajes.“', explanation: '„Los viajes“ ist Plural → „gustan“.' },
      { prompt: 'Wo leiht man kostenlos Bücher aus?', explanation: '«Biblioteca» = Bibliothek; «librería» = Buchladen.' },
    ],
    quiz: [
      { prompt: 'Wie sagt man „Ich mag Tee“?', explanation: 'Singular „el té“ nimmt „Me gusta“.' },
      { prompt: 'Was bedeutet „embarazada“ wirklich?', options: ['verlegen', 'schwanger', 'aufgeregt'], explanation: '„Embarazada“ heißt schwanger (ein klassischer falscher Freund).' },
      { prompt: 'Ergänze: „¿Te ___ las clases?“', explanation: 'Das Plural-Subjekt „las clases“ verlangt „gustan“.' },
    ],
  },

  // ===== TARGET: ITALIAN =====
  'it-parts-of-speech': {
    title: 'Nomen-Endungen & Plural (-o/-i, -a/-e)',
    explanation: 'Italienische Endungen zeigen Geschlecht und Zahl klar an.',
    rules: [
      'Männliche Nomen auf -o werden im Plural zu -i (il libro → i libri).',
      'Weibliche Nomen auf -a werden im Plural zu -e (la mela → le mele).',
      'Nomen auf -e (männlich oder weiblich) werden im Plural immer zu -i (il ristorante → i ristoranti).',
    ],
    exampleTranslations: [
      'Männliches Nomen mit angeglichenen Adjektiven.',
      'Weiblicher Plural -a → -e.',
      'Männlicher Plural -o → -i.',
    ],
    exercises: [
      { prompt: 'Setze in den Plural: „la domanda“ (die Frage)', explanation: 'Weibliches -a wird zu -e: le domande.' },
      { prompt: 'Setze in den Plural: „il quaderno“ (das Heft)', explanation: 'Männliches -o wird zu -i: i quaderni.' },
    ],
    quiz: [
      { prompt: 'Plural von „la stazione“:', explanation: 'Weibliche Nomen auf -e bilden den Plural auf -i (le stazioni).' },
      { prompt: 'Ergänze: „Una giacca ___“ (rot)', explanation: '„Giacca“ ist weiblich Singular → „rossa“.' },
      { prompt: 'Welche Endung ist meist männlich Singular?', explanation: '-o ist die übliche männliche Singular-Endung.' },
    ],
  },
  'it-tenses': {
    title: 'Präsens-Verben (-are, -ere, -ire)',
    explanation: 'Italienische Verben gehören zu drei Gruppen (-are, -ere, -ire). Subjektpronomen sind meist optional, da die Endung die Person anzeigt.',
    rules: [
      'Für „io“ (ich): Endung streichen und -o anhängen (parlo, leggo, parto).',
      'Für „tu“ (du): -i in allen drei Gruppen (parli, leggi, parti).',
      'Für „noi“ (wir): -iamo in allen Gruppen (parliamo, leggiamo, partiamo).',
    ],
    exampleTranslations: [
      'Ich spreche jeden Tag Italienisch.',
      'Wir lesen ein interessantes Buch.',
      'Der Zug fährt um neun ab.',
    ],
    exercises: [
      { prompt: 'Konjugiere „studiare“ für „noi“:', explanation: '„Noi“ nimmt immer -iamo: studiamo.' },
      { prompt: 'Konjugiere „scrivere“ für „tu“:', explanation: '„Tu“ nimmt -i: scrivi.' },
    ],
    quiz: [
      { prompt: 'Ergänze: «Io ___ al ristorante.» (mangiare)', explanation: '1. Person Singular nimmt -o: mangio.' },
      { prompt: 'Ergänze: „Voi ___ molto bene.“ (parlare)', explanation: '„Voi“ bei -are nimmt -ate: parlate.' },
      { prompt: 'Welche Endung gilt für „noi“ in ALLEN Verbgruppen?', explanation: '-iamo gilt universell für „noi“.' },
    ],
  },
  'it-sentence-formation': {
    title: 'Verneinung mit „Non“ & C’è / Ci sono',
    explanation: 'Zur Verneinung setzt man „non“ direkt vor das Verb. „Es gibt“ heißt „c’è“ (Singular) und „ci sono“ (Plural).',
    rules: [
      'Setze „non“ immer direkt vor das konjugierte Verb (Non capisco).',
      '„c’è“ für Einzahl („es gibt“) und „ci sono“ für Mehrzahl.',
      'Doppelte Verneinung wie „non... niente“ (nichts) ist im Italienischen Pflicht!',
    ],
    exampleTranslations: [
      'Ich habe meinen Reisepass nicht hier.',
      'In der Nähe des Platzes gibt es eine Apotheke.',
      'In der Bibliothek sind viele Studenten.',
    ],
    exercises: [
      { prompt: 'Ergänze: „___ un buon ristorante qui vicino?“', explanation: 'Einzahl „un buon ristorante“ nutzt „C’è“.' },
      { prompt: 'Verneine: „Parlo tedesco.“', explanation: 'Setze „Non“ direkt vor das Verb.' },
    ],
    quiz: [
      { prompt: 'Ergänze: „___ due biglietti sul tavolo.“', explanation: 'Mehrzahl „due biglietti“ verlangt „Ci sono“.' },
      { prompt: 'Wie sagt man „Ich weiß es nicht“?', explanation: 'Verbverneinung nutzt „non“ (nicht „no“).' },
      { prompt: 'Welcher Satz ist auf Italienisch korrekt?', explanation: 'Italienisch kombiniert „non“ + «niente» für „nichts“.' },
    ],
  },
  'it-question-formation': {
    title: 'Intonation & Fragewörter',
    explanation: 'Italienische Ja/Nein-Fragen sehen aus wie Aussagesätze – nur die steigende Betonung am Ende macht sie zur Frage.',
    rules: [
      'Kein Hilfsverb nötig: „Parli inglese?“ (Sprichst du Englisch?)',
      'Wichtige Wörter: Che / Cosa (was), Dove (wo), Quando (wann), Perché (warum), Quanto (wie viel).',
      'Vor „è“ verlieren „dove“ und „come“ ihr -e: Dov’è? Com’è?',
    ],
    exampleTranslations: [
      'Wo ist der Bahnhof? (dove + è → dov’è)',
      'Wie viel kostet dieses Ticket?',
      'Was denkst du darüber?',
    ],
    exercises: [
      { prompt: 'Ziehe zusammen „dove + è“:', explanation: '„Dove“ + „è“ wird zu „Dov’è“.' },
      { prompt: 'Welches Wort bedeutet sowohl „warum“ als auch „weil“?', explanation: '„Perché“ deckt beide Bedeutungen ab.' },
    ],
    quiz: [
      { prompt: 'Frage „Wie spät ist es?“:', explanation: '„Che ora è?“ fragt nach der Uhrzeit.' },
      { prompt: 'Frage „Wie hoch ist die Rechnung?“:', explanation: '„Quanto“ fragt nach Preis/Betrag.' },
      { prompt: 'Ja/Nein-Fragen im Italienischen:', options: ['Behalten normale Wortstellung mit steigender Intonation', 'Brauchen „do“', 'Stellen das Verb ans Ende'], explanation: 'Steigende Intonation macht die Aussage zur Frage.' },
    ],
  },
  'it-articles-prepositions': {
    title: 'Lo / Gli / L’ & Präpositionsverschmelzungen',
    explanation: 'Der männliche Artikel richtet sich nach dem Anlaut des Wortes, und Präpositionen (a, da, di, in, su) verschmelzen mit Artikeln.',
    rules: [
      '„lo“ (Plural „gli“) vor männlichen Wörtern mit z, gn, ps oder s+Konsonant (lo scontrino, gli studenti).',
      '„l’“ vor jedem Nomen im Singular, das mit Vokal beginnt (l’aeroporto, l’acqua).',
      'Verschmelzungen: in + il = nel, a + la = alla, di + il = del.',
    ],
    exampleTranslations: [
      '„Lo“ vor sc-, und in + la = nella.',
      'a + l’ = all’.',
      'Plural von „lo studente“ ist «gli studenti».',
    ],
    exercises: [
      { prompt: 'Wähle den Artikel für „studente“ (s + Konsonant):', explanation: 's + Konsonant nimmt „lo“ im männlichen Singular.' },
      { prompt: 'Verbinde „in + la“ (in der):', explanation: 'in + la verschmilzt zu „nella“.' },
    ],
    quiz: [
      { prompt: 'Plural von „lo zio“ (der Onkel):', explanation: '„Lo“ wird im Plural zu „gli“.' },
      { prompt: 'Verbinde «di + il» (des):', explanation: 'di + il = del.' },
      { prompt: 'Artikel für „orologio“ (m., beginnt mit Vokal):', explanation: 'Nomen im Singular mit Vokal-Anlaut nehmen „l’“.' },
    ],
  },
  'it-common-mistakes': {
    title: 'Avere für Alter/Gefühle & Lei vs. Tu',
    explanation: 'Für Alter, Hunger, Durst sowie Wärme und Kälte nutzt das Italienische „avere“ (haben) statt „essere“ (sein).',
    rules: [
      'Sage „Ho venti anni“ (Ich bin 20 Jahre alt), NICHT „Sono venti anni“.',
      'Sage „Ho fame / Ho sete / Ho freddo / Ho caldo“.',
      'Nutze „Lei“ (3. Person Singular) für die höfliche Anrede („Sie“).',
    ],
    exampleTranslations: [
      'Nach dem Lauf habe ich großen Durst.',
      'Wie alt bist du?',
      'Höfliche Bitte (Lei-Form).',
    ],
    exercises: [
      { prompt: 'Wie sagt man „Ich habe Hunger“?', explanation: 'Hunger drückt man mit „avere“ aus: Ho fame.' },
      { prompt: 'Welche Verbform gehört zum höflichen „Lei“?', options: ['1. Person (io)', '2. Person (tu)', '3. Person Singular (lui/lei)'], explanation: 'Das höfliche „Lei“ wird wie „lei“ (sie) konjugiert.' },
    ],
    quiz: [
      { prompt: 'Übersetze „Sie ist 25 Jahre alt“:', explanation: 'Alter verwendet immer „avere“ (ha).' },
      { prompt: 'Ergänze die höfliche Begrüßung: „Come ___ oggi, Signora?“', explanation: 'Formelles Lei nimmt 3. Person Singular: „Come sta?“.' },
      { prompt: 'Wähle den richtigen Ausdruck für „Mir ist kalt“:', explanation: '„Ho freddo“ bedeutet mir ist kalt.' },
    ],
  },

  // ===== TARGET: JAPANESE =====
  'ja-parts-of-speech': {
    title: 'i-Adjektive, na-Adjektive & Nomen',
    explanation: 'Japanische Adjektive teilen sich in zwei Gruppen: i-Adjektive (auf い) und na-Adjektive (brauchen な vor einem Nomen).',
    rules: [
      'i-Adjektive stehen direkt vor Nomen (新しい本 — ein neues Buch).',
      'na-Adjektive nehmen な vor Nomen (静かな図書館 — eine ruhige Bibliothek).',
      'Nomen ändern sich nicht nach Plural oder Geschlecht; der Kontext zeigt die Menge.',
    ],
    exampleTranslations: [
      'Es ist köstlicher Kaffee (i-Adjektiv).',
      'Ich mag ruhige Orte (na-Adjektiv + な).',
      'Ich habe ein neues Notizbuch gekauft.',
    ],
    exercises: [
      { prompt: 'Verbinde „shizuka“ (ruhig, na-Adj.) mit „heya“ (Zimmer):', explanation: 'na-Adjektive verlangen な (na) vor einem Nomen.' },
      { prompt: 'Welches ist ein i-Adjektiv?', explanation: '„Oishii“ endet auf -i und steht direkt vor Nomen.' },
    ],
    quiz: [
      { prompt: 'Wie zeigen japanische Nomen den Plural?', options: ['Immer mit -s', 'Meist unverändert; Kontext zeigt Plural', 'Artikel ändern'], explanation: 'Japanische Nomen haben keine feste Plural-Endung.' },
      { prompt: 'Ergänze: „便利___アプリ“ (praktische App, na-Adj.)', explanation: 'na-Adjektive nutzen な vor Nomen.' },
      { prompt: 'Was steht im Japanischen zuerst?', options: ['Nomen dann Adjektiv', 'Adjektiv dann Nomen', 'Verb dann Adjektiv'], explanation: 'Attribute stehen immer vor dem Nomen.' },
    ],
  },
  'ja-tenses': {
    title: 'Höfliches -masu (Gegenwart) & -mashita (Vergangenheit)',
    explanation: 'Japanische Verben haben zwei Zeitformen: Nicht-Vergangenheit (Gegenwart & Zukunft) und Vergangenheit. Höflich enden Verben auf -ます (-masu).',
    rules: [
      'Nicht-Vergangenheit bejaht: -ます (食べます — esse / werde essen).',
      'Nicht-Vergangenheit verneint: -ません (食べません — esse nicht).',
      'Vergangenheit bejaht: -ました (食べました — aß); verneint: -ませんでした.',
    ],
    exampleTranslations: [
      'Ich trinke jeden Morgen Kaffee.',
      'Gestern ging ich zum Bahnhof.',
      'Heute esse ich kein Fleisch.',
    ],
    exercises: [
      { prompt: 'Setze „nomimasu“ (trinken) in die Vergangenheit („trank“):', explanation: 'Ersetze -masu durch -mashita für höfliche Vergangenheit.' },
      { prompt: 'Wie sagt man höflich „ging nicht“?', explanation: 'Höfliche verneinte Vergangenheit endet auf -masen deshita.' },
    ],
    quiz: [
      { prompt: 'Was deckt „shimasu“ ab?', options: ['Gewohnheiten in der Gegenwart und Zukunft', 'Nur Vergangenheit', 'Nur Befehle'], explanation: '-masu ist Nicht-Vergangenheit (Gegenwart und Zukunft).' },
      { prompt: 'Ergänze: „昨日、友達に会い___。 » (traf)', explanation: '„Kinō“ (gestern) verlangt die Vergangenheitsendung -ました.' },
      { prompt: 'Welche Endung ist höfliches verneintes Präsens?', explanation: '-ません (-masen) drückt höfliche Verneinung aus.' },
    ],
  },
  'ja-sentence-formation': {
    title: 'SOV-Wortstellung & Desu',
    explanation: 'Japanisch folgt der Reihenfolge Subjekt–Objekt–Verb (SOV): Das Verb oder „desu“ steht IMMER ganz am Satzende.',
    rules: [
      'A ist B: [A] は [B] です (Wa markiert das Thema; desu schließt höflich).',
      'Handlungssatz: [Subjekt] は [Objekt] を [Verb].',
      'Verneinung von です ist じゃありません / ではありません.',
    ],
    exampleTranslations: [
      'Ich bin Student.',
      'Maya liest ein Buch (Verb am Ende).',
      'Das ist nicht mein Wörterbuch.',
    ],
    exercises: [
      { prompt: 'Wo steht das Hauptverb im Japanischen immer?', options: ['Am Anfang', 'In der Mitte', 'Ganz am Ende'], explanation: 'Japanisch ist streng verb-final (SOV).' },
      { prompt: 'Welche Partikel markiert das direkte Objekt?', explanation: 'を (gesprochen „o“) markiert das direkte Objekt.' },
    ],
    quiz: [
      { prompt: 'Ordne: (飲みます / 水 / を / 私 / は)', explanation: 'Thema + は + Objekt + を + Verb.' },
      { prompt: 'Was bewirkt „です (desu)“?', options: ['Macht Nomen-Prädikate höflich', 'Markiert Fragen', 'Ersetzt Objekte'], explanation: 'です schließt Nomen-/Adjektivsätze höflich ab.' },
      { prompt: 'Höfliche Verneinung von „desu“:', explanation: 'じゃありません (oder ではありません) verneint です.' },
    ],
  },
  'ja-question-formation': {
    title: 'Die Fragepartikel か (ka)',
    explanation: 'Eine höfliche Frage im Japanischen ist denkbar einfach: Hänge einfach か (ka) ans Satzende – die Wortstellung bleibt unverändert!',
    rules: [
      'Aussage + か = Frage (学生です → 学生ですか。).',
      'Fragewörter (何 nani, どこ doko, いつ itsu, いくら ikura) bleiben an derselben Stelle wie die Antwort.',
      'Höfliche Fragen enden mit 。, da か bereits die Frage markiert.',
    ],
    exampleTranslations: [
      'Wo ist der Bahnhof?',
      'Wie viel kostet das?',
      'Verstehen Sie Japanisch?',
    ],
    exercises: [
      { prompt: 'Mache aus „Oishii desu“ eine Frage:', explanation: 'Füge か direkt nach です an.' },
      { prompt: 'Welches Wort fragt „Wie viel kostet es?“', explanation: 'いくら (ikura) fragt nach dem Preis.' },
    ],
    quiz: [
      { prompt: 'Welche Partikel macht eine höfliche Aussage zur Frage?', explanation: 'か am Ende wirkt wie ein gesprochenes Fragezeichen.' },
      { prompt: 'Was bedeutet „どこ (doko)“?', options: ['Wo', 'Wer', 'Wann'], explanation: 'どこ bedeutet «wo».' },
      { prompt: 'Ergänze: „お名前は___ですか。 » (Wie ist Ihr Name?)', explanation: '何 (nan vor desu) fragt nach „was/wie“.' },
    ],
  },
  'ja-articles-prepositions': {
    title: 'Wichtige Partikeln: は, に, で, の',
    explanation: 'Japanisch hat keine Artikel (ein/der). Nachgestellte Partikeln stehen HINTER Nomen und zeigen deren Rolle im Satz.',
    rules: [
      'の (no) verbindet Nomen wie „von“ oder Genitiv (私の本 — mein Buch).',
      'に (ni) markiert Ziel oder genaue Uhrzeit (東京に行きます / 七時に).',
      'で (de) markiert den Handlungsort oder das Verkehrsmittel (図書館で勉強します / 地下鉄で行きます).',
    ],
    exampleTranslations: [
      'Ich lese ein Buch in der Bibliothek (Handlungsort → で).',
      'Ich komme um 9 Uhr im Büro an (Zeit & Ziel → に).',
      'Japanisches Essen (Verbindung → の).',
    ],
    exercises: [
      { prompt: 'Wähle die Partikel für den Handlungsort: „レストラン___食べます。»', explanation: 'Der Ort einer Handlung nimmt で.' },
      { prompt: 'Wähle die Partikel für das Ziel: „空港___行きます。»', explanation: 'Das Ziel bei 行く (gehen) nutzt に.' },
    ],
    quiz: [
      { prompt: 'Übersetze „mein Wörterbuch“: «私___辞書»', explanation: 'の verbindet Besitzer und Nomen.' },
      { prompt: 'Welche Partikel markiert eine Uhrzeit wie „um 8:00“?', explanation: 'Genaue Zeitpunkte nutzen に.' },
      { prompt: 'Verkehrsmittel: „電車___行きます“ (mit dem Zug fahren)', explanation: 'で bezeichnet Mittel oder Transportweise.' },
    ],
  },
  'ja-common-mistakes': {
    title: 'Zu viel „Watashi“ & „-san“-Regeln',
    explanation: 'Anfänger wiederholen oft „Watashi wa“ in jedem Satz oder hängen „-san“ an den eigenen Namen – beides klingt unnatürlich.',
    rules: [
      'Lass „Watashi wa“ weg, sobald aus dem Kontext klar ist, dass du von dir sprichst.',
      'Nutze „-san“ (さん) für andere Personen (Tanaka-san), NIEMALS für dich selbst!',
      'Beachte に vs. で: に für Anwesenheit (駅にいます), で für Handlungen (駅で買います).',
    ],
    exampleTranslations: [
      'Kein „-san“ beim eigenen Namen.',
      'Höfliches „-san“ am Namen einer anderen Person.',
      '„Watashi wa“ natürlich weggelassen.',
    ],
    exercises: [
      { prompt: 'Wie sollte sich Daniel vorstellen?', explanation: 'Hänge niemals -san an deinen eigenen Namen.' },
      { prompt: 'Was klingt am natürlichsten auf die Frage „Wohin gehst du?“', explanation: 'Lass wiederholtes „Watashi wa“ weg, wenn das Subjekt klar ist.' },
    ],
    quiz: [
      { prompt: 'Darfst du dich selbst „Yamada-san“ nennen?', options: ['Ja, immer', 'Nein, -san ist nur für andere', 'Nur abends'], explanation: 'Die Höflichkeitssilbe -san gilt nur für andere.' },
      { prompt: 'Wähle die richtige Partikel: „カフェ___コーヒーを飲みます。»', explanation: 'Kaffee trinken ist eine Handlung im Café → で.' },
      { prompt: 'Warum wird „Watashi wa“ oft weggelassen?', options: ['Japanisch baut auf klaren Kontext', 'Sprechen ist unhöflich', 'Verben haben Geschlecht'], explanation: 'Bekannte Themen werden im Kontext mitverstanden.' },
    ],
  },

  // ===== TARGET: KOREAN =====
  'ko-parts-of-speech': {
    title: 'Beschreibende Verben (Adjektive) & Nomen',
    explanation: 'Im Koreanischen verhalten sich Adjektive wie Verben! Sie tragen Zeit und Höflichkeitsendungen direkt ohne „sein“ (이다).',
    rules: [
      'In der Wörterbuchform enden Adjektive auf -다 (좋다 gut, 비싸다 teuer).',
      'Höflich konjugiert stehen sie direkt: 비싸요 (ist teuer), 맛있어요 (ist lecker).',
      'Vor einem Nomen erhalten Adjektivstämme -ㄴ / -은 (좋은 책 — ein gutes Buch).',
    ],
    exampleTranslations: [
      'Dieser Kaffee ist wirklich lecker (kein separates „ist“).',
      'Guten Morgen! (좋다 → 좋은 vor Nomen)',
      'Die neue Tasche ist etwas teuer.',
    ],
    exercises: [
      { prompt: 'Welcher Ausdruck ist bereits ein vollständiger höflicher Satz?', explanation: '맛있어요 bedeutet allein „(Es) ist lecker“.' },
      { prompt: 'Verbinde „사람“ (Mensch) mit 좋다 (gut):', explanation: 'Vor einem Nomen erhalten Konsonantstämme -은: 좋은 사람.' },
    ],
    quiz: [
      { prompt: 'Brauchen koreanische Adjektive danach „이에요“?', options: ['Nein, sie konjugieren wie Verben', 'Ja, immer', 'Nur in Fragen'], explanation: 'Koreanische Adjektive sind beschreibende Verben.' },
      { prompt: 'Was bedeutet „이 책은 싸요“?', options: ['Dieses Buch ist billig.', 'Dieses Buch ist schwer.', 'Ich lese ein Buch.'], explanation: '싸다 → 싸요 bedeutet „ist billig“.' },
      { prompt: 'Wörterbuchendung aller koreanischen Verben und Adjektive:', explanation: 'Grundformen enden immer auf -다.' },
    ],
  },
  'ko-tenses': {
    title: 'Höfliches -아요/어요 & Vergangenheit -았/었어요',
    explanation: 'Höfliches Koreanisch nutzt -아요/-어요 für die Gegenwart und -았어요/-었어요 für die Vergangenheit nach Vokalharmonie.',
    rules: [
      'Ist der letzte Stammvokal ㅏ oder ㅗ, hänge -아요 an (가다 → 가요, 보다 → 봐요).',
      'Bei allen anderen Vokalen nutze -어요 (먹다 → 먹어요, 읽다 → 읽어요).',
      '하다-Verben werden immer zu 해요 (공부하다 → 공부해요) und in der Vergangenheit 했어요.',
    ],
    exampleTranslations: [
      'Ich lerne jeden Tag Koreanisch.',
      'Gestern bin ich zum Flughafen gefahren (가 + 았어요 → 갔어요).',
      'Morgens habe ich Brot gegessen.',
    ],
    exercises: [
      { prompt: 'Konjugiere „일하다“ (arbeiten) im höflichen Präsens:', explanation: '하다-Verben werden immer zu 해요 → 일해요.' },
      { prompt: 'Konjugiere „읽다“ (lesen, Vokal ㅣ) im höflichen Präsens:', explanation: 'Stammvokal ㅣ ist nicht ㅏ/ㅗ → -어요: 읽어요.' },
    ],
    quiz: [
      { prompt: 'Höfliche Vergangenheit von „먹다“ (essen):', explanation: 'Vokal ㅓ nimmt -었어요 → 먹었어요.' },
      { prompt: 'Höfliche Vergangenheit von „공부하다“ (lernen):', explanation: '하다-Vergangenheit ist immer 했어요.' },
      { prompt: 'Höfliches Präsens von „오다“ (kommen, Vokal ㅗ):', explanation: 'ㅗ + 아요 verschmilzt zu 와요.' },
    ],
  },
  'ko-sentence-formation': {
    title: 'SOV-Reihenfolge & Verneinung mit 안',
    explanation: 'Koreanische Sätze enden immer mit dem Verb oder Adjektiv. Für eine einfache Verneinung stellt man „안“ direkt vor das Verb.',
    rules: [
      'Wortstellung: Subjekt + Objekt + Verb (저는 물을 마셔요).',
      '„안“ vor ein einfaches Verb setzen (안 가요 — gehe nicht).',
      'Bei Nomen+하다-Verben steht „안“ dazwischen (공부 안 해요).',
    ],
    exampleTranslations: [
      'Ich trinke Tee (Subjekt + Objekt + Verb).',
      'Heute trinke ich keinen Kaffee.',
      'Morgen arbeite ich nicht (Nomen + 안 + 하다).',
    ],
    exercises: [
      { prompt: 'Verneine „가요“ (gehen):', explanation: 'Stelle „안“ direkt vor das Verb: 안 가요.' },
      { prompt: 'Verneine „요리해요“ (kochen):', explanation: 'Nomen + 하다-Verben trennen sich: 요리 안 해요.' },
    ],
    quiz: [
      { prompt: 'Wo steht das Verb im Koreanischen?', options: ['Am Anfang', 'In der Mitte', 'Am Ende'], explanation: 'Koreanisch ist streng verb-final (SOV).' },
      { prompt: 'Wie sagt man „Ich esse keine Äpfel“?', explanation: '„안“ steht direkt vor 먹어요.' },
      { prompt: 'Höfliche Kopula „ist/bin“ nach Nomen auf Konsonant (학생):', explanation: 'Konsonant-Auslaut nimmt 이에요 (학생이에요).' },
    ],
  },
  'ko-question-formation': {
    title: 'Steigende Intonation & -습니까?',
    explanation: 'Im alltäglichen höflichen -요-Stil sehen Aussagen und Fragen gleich aus – einfach die Stimme am Ende heben! Formell wird -ㅂ니다 zu -ㅂ니까?.',
    rules: [
      'Höflich (-요): 가요. (Ich gehe.) → 가요? (Gehst du?)',
      'Formell: 갑니다. (Aussage) → 갑니까? (Frage)',
      'Fragewörter: 뭐 (was), 어디 (wo), 언제 (wann), 얼마 (wie viel).',
    ],
    exampleTranslations: [
      'Wo ist die Bibliothek?',
      'Wie viel kostet das?',
      'Was machst du am Wochenende?',
    ],
    exercises: [
      { prompt: 'Mache aus „먹어요“ eine höfliche Frage:', explanation: 'Im -요-Stil genügt steigende Intonation mit Fragezeichen.' },
      { prompt: 'Welches Wort bedeutet „Wie viel“?', explanation: '얼마 fragt nach Preis oder Menge.' },
    ],
    quiz: [
      { prompt: 'Frage „Wo ist die U-Bahn-Station?“:', explanation: '어디 bedeutet «wo».' },
      { prompt: 'Formelle Frageendung passend zu -습니다:', explanation: '-습니다 wird in formellen Fragen zu -습니까?.' },
      { prompt: 'Was bedeutet „뭐 (mwo)“?', options: ['Was', 'Wo', 'Wer'], explanation: '뭐 (kurz für 무엇) bedeutet «was».' },
    ],
  },
  'ko-articles-prepositions': {
    title: 'Partikeln: 은/는, 이/가, 을/를, 에/에서',
    explanation: 'Koreanische Partikeln hängen ohne Leerzeichen direkt am Nomen und richten sich nach Vokal- oder Konsonantenauslaut (Batchim).',
    rules: [
      'Thema: -은 (nach Konsonant) / -는 (nach Vokal) → 책은, 저는.',
      'Objekt: -을 (nach Konsonant) / -를 (nach Vokal) → 책을, 커피를.',
      'Ort: -에 für Aufenthalt/Ziel (집에 있어요), -에서 für Handlungsort (도서관에서 공부해요).',
    ],
    exampleTranslations: [
      'Ich lerne Koreanisch (Vokal + 는, Vokal + 를).',
      'Mein Freund geht zur Schule (Ziel → 에).',
      'Ich esse im Restaurant zu Mittag (Handlung → 에서).',
    ],
    exercises: [
      { prompt: 'Hänge die Objektpartikel an „물“ (endet auf Konsonant ㄹ):', explanation: 'Nomen auf Konsonant nehmen -을: 물을.' },
      { prompt: 'Wähle die Ortspartikel: „사무실___ 일해요.“ (im Büro arbeiten)', explanation: 'Arbeiten ist eine Handlung vor Ort → -에서.' },
    ],
    quiz: [
      { prompt: 'Hänge die Themenpartikel an „사과“ (endet auf Vokal ㅏ):', explanation: 'Nomen auf Vokal nehmen -는: 사과는.' },
      { prompt: 'Hänge die Ortspartikel an: «집___ 있어요.» (zu Hause sein)', explanation: 'Statische Existenz (있다) nimmt -에.' },
      { prompt: 'Hänge die Subjektpartikel an „선생님“ (Konsonant ㅁ):', explanation: 'Nomen auf Konsonant nehmen -이: 선생님이.' },
    ],
  },
  'ko-common-mistakes': {
    title: 'Höflichkeitsebenen & „우리“ (unser)',
    explanation: 'Im Koreanischen zählt sozialer Respekt: Verwende -요/-세요 bei Fremden und beachte, dass man oft „unser“ statt „mein“ sagt.',
    rules: [
      'Behalte -요 bei Fremden oder Älteren bei (ohne -요 ist es vertrauliches 반말).',
      'Man sagt „우리 회사“ (unsere Firma) oder „우리 집“ (unser Haus), auch wenn man das eigene meint!',
      'Beachte 에 vs. 에서: „한국에 살아요“ (leben = Zustand) vs. „카페에서 만나요“ (treffen = Handlung).',
    ],
    exampleTranslations: [
      'Mein/unser Lehrer ist sehr nett (우리).',
      'Höfliche Formulierung in der Öffentlichkeit.',
      'Das Handlungsverb „treffen“ nutzt -에서.',
    ],
    exercises: [
      { prompt: 'Wie sagt man im Koreanischen natürlich „meine Familie“?', explanation: '우리 가족 („unsere Familie“) ist der natürliche Ausdruck.' },
      { prompt: 'Welche Endung ist bei neuen Bekannten sicher und höflich?', explanation: 'Höfliches -아요/-어요 ist respektvoll und freundlich.' },
    ],
    quiz: [
      { prompt: 'Was passiert, wenn man bei einem Fremden -요 weglässt?', options: ['Es wird vertrauliche Sprache (Banmal) und wirkt unhöflich', 'Es wird besonders formell', 'Es wird Vergangenheit'], explanation: 'Das Weglassen von -요 macht daraus informelles 반말.' },
      { prompt: 'Ergänze: „호텔___ 자요.“ (im Hotel schlafen — Handlung)', explanation: 'Schlafen ist eine Handlung im Hotel → 에서.' },
      { prompt: 'Was bedeutet „우리“ wörtlich?', options: ['Wir / unser', 'Sie (Plural)', 'Du'], explanation: '우리 heißt „wir/unser“.' },
    ],
  },
};
