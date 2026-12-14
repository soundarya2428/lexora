import type { GrammarLessonLocale } from '../../../types/lexora';

export const ES_GRAMMAR_LOCALE: Record<string, GrammarLessonLocale> = {
  // ===== TARGET: ENGLISH =====
  'en-parts-of-speech': {
    title: 'Sustantivos, verbos y adjetivos',
    explanation: 'Toda oración en inglés se apoya en sustantivos (personas, lugares, cosas), verbos (acciones o estados) y adjetivos (palabras que describen sustantivos).',
    rules: [
      'Los adjetivos casi siempre van antes del sustantivo (a green book, no a book green).',
      'Los sustantivos regulares añaden -s o -es en plural (book → books, bus → buses).',
      'Con he, she o it en presente simple, los verbos suelen añadir -s (she reads).',
    ],
    exampleTranslations: [
      'Sustantivo (teacher), adjetivo (friendly), verbo (writes).',
      'Sustantivo plural con adjetivo delante.',
      'El verbo en 3.ª persona singular añade -s.',
    ],
    exercises: [
      { prompt: '¿Qué palabra es el adjetivo en «a quiet library»?', explanation: '«Quiet» describe al sustantivo «library», por lo que es un adjetivo.' },
      { prompt: 'Elige el verbo correcto: «Daniel ___ coffee every morning.»', explanation: 'En presente simple con sujeto singular de 3.ª persona (Daniel), se añade -s: «drinks».' },
    ],
    quiz: [
      { prompt: 'Selecciona el orden natural:', explanation: 'En inglés, los adjetivos preceden a los sustantivos.' },
      { prompt: '¿Qué palabra es un verbo en «They study together»?', explanation: '«Study» expresa la acción de la oración.' },
      { prompt: 'Completa: «My colleague ___ helpful notes.»', explanation: 'El sujeto singular «My colleague» lleva «shares».' },
    ],
  },
  'en-tenses': {
    title: 'Presente simple frente a pasado simple',
    explanation: 'Usa el presente simple para hábitos y hechos, y el pasado simple para acciones terminadas en un momento concreto del pasado.',
    rules: [
      'Los verbos regulares en pasado terminan en -ed (work → worked, arrive → arrived).',
      'Los verbos irregulares comunes cambian de forma (go → went, see → saw, buy → bought).',
      'Usa «did» para preguntas en pasado y «didn’t» + verbo base para negaciones.',
    ],
    exampleTranslations: [
      'Presente simple para un hábito diario.',
      'Pasado simple con -ed para un hecho terminado.',
      'Forma pasada irregular de «go».',
    ],
    exercises: [
      { prompt: 'Elige la forma pasada: «Yesterday she ___ a new notebook.»', explanation: '«Buy» es irregular y su pasado simple es «bought».' },
      { prompt: 'Elige la oración negativa correcta:', explanation: 'Después de «didn’t», siempre se usa el verbo en forma base («go»).' },
    ],
    quiz: [
      { prompt: 'Completa: «Every morning he ___ a cup of tea.»', explanation: '«Every morning» señala un hábito presente.' },
      { prompt: 'Completa: «Last week we ___ our project early.»', explanation: '«Last week» indica un evento pasado terminado.' },
      { prompt: '¿Cuál es irregular en pasado simple?', explanation: '«Saw» es la forma pasada irregular de «see».' },
    ],
  },
  'en-sentence-formation': {
    title: 'Orden Sujeto–Verbo–Objeto',
    explanation: 'Las afirmaciones en inglés siguen un orden estricto de Sujeto + Verbo + Objeto (SVO), con expresiones de tiempo al final o al principio.',
    rules: [
      'Incluye siempre un sujeto explícito (incluso «it» para el clima: «It is sunny»).',
      'Coloca el verbo justo después del sujeto y el objeto después del verbo.',
      'Palabras de tiempo como «today» o «tomorrow» van naturalmente al final.',
    ],
    exampleTranslations: [
      'Sujeto (Maya) + Verbo (reads) + Objeto (Spanish books).',
      'El sujeto neutro «It» es obligatorio.',
      'Expresión temporal colocada al final.',
    ],
    exercises: [
      { prompt: 'Ordena con naturalidad: (tea / drinks / he / green)', explanation: 'Sujeto (He) + Verbo (drinks) + Objeto (green tea).' },
      { prompt: '¿Qué oración está gramaticalmente completa?', explanation: 'Las oraciones en inglés requieren un sujeto («It»).' },
    ],
    quiz: [
      { prompt: 'Elige el orden SVO correcto:', explanation: 'Sujeto (She) + Verbo (bought) + Objeto (a ticket).' },
      { prompt: '¿Dónde suelen ir adverbios de tiempo como «yesterday»?', options: ['Entre verbo y objeto', 'Al final o al principio', 'Entre adjetivo y sustantivo'], explanation: 'Las expresiones de tiempo van al final o al inicio de la cláusula.' },
      { prompt: 'Completa: «___ is very quiet in the library.»', explanation: 'El sujeto neutro singular «It» va con «is».' },
    ],
  },
  'en-question-formation': {
    title: 'Preguntas con Do/Does y Wh-',
    explanation: 'El inglés forma la mayoría de las preguntas cerradas colocando un verbo auxiliar (do, does, is, can) antes del sujeto.',
    rules: [
      'Usa «Do» con I/you/we/they y «Does» con he/she/it (+ verbo base).',
      'Con «be» (is/are) o «can», simplemente invierte el verbo y el sujeto.',
      'Las palabras interrogativas (Where, What, When, Why, How) van al principio.',
    ],
    exampleTranslations: [
      'Pregunta de sí/no con «Do».',
      'Palabra Wh- + does + sujeto + verbo base.',
      'Inversión con «be».',
    ],
    exercises: [
      { prompt: 'Elige la pregunta correcta:', explanation: 'Usa el auxiliar «do» con «you»: «Where do you live?».' },
      { prompt: 'Completa: «___ she work in this office?»', explanation: 'La 3.ª persona singular «she» con «work» lleva «Does».' },
    ],
    quiz: [
      { prompt: 'Selecciona la pregunta correcta:', explanation: 'Después de «Does», usa el verbo base «like» sin -s.' },
      { prompt: '¿Qué palabra pregunta por un lugar?', explanation: '«Where» significa «dónde».' },
      { prompt: 'Completa: «___ this seat free?»', explanation: 'Sin verbo de acción, invierte «Is» antes de «this seat».' },
    ],
  },
  'en-articles-prepositions': {
    title: 'A / An / The e In / On / At',
    explanation: 'Los artículos indican si un sustantivo es general o específico, mientras que las preposiciones (in, on, at) sitúan tiempo y lugar.',
    rules: [
      'Usa «a» ante sonido consonántico y «an» ante sonido vocálico (a book, an apple, an hour).',
      'Usa «the» cuando hablante y oyente saben a qué elemento concreto se refieren.',
      'Tiempo: AT horas exactas (at 9:00), ON días/fechas (on Monday), IN meses/años/partes del día (in July).',
    ],
    exampleTranslations: [
      '«An» ante sonido vocálico, «a» ante sonido consonántico.',
      '«At» para la hora, «on» para el día de la semana.',
      '«In» para espacios cerrados.',
    ],
    exercises: [
      { prompt: 'Elige el artículo: «She waited for ___ hour.»', explanation: '«Hour» empieza con sonido vocálico (/aʊər/), así que lleva «an».' },
      { prompt: 'Completa: «Our flight leaves ___ Friday.»', explanation: 'Los días de la semana usan la preposición «on».' },
    ],
    quiz: [
      { prompt: 'Elige la combinación correcta: «___ airport is busy ___ morning.»', explanation: 'Aeropuerto específico («The») y parte del día («in the morning»).' },
      { prompt: '¿Cuál usa «at»?', options: ['Monday', '7:30 PM', 'August'], explanation: 'Las horas exactas siempre llevan «at».' },
      { prompt: 'Elige el artículo: «He ordered ___ espresso.»', explanation: '«Espresso» empieza por vocal: «an espresso».' },
    ],
  },
  'en-common-mistakes': {
    title: 'Sustantivos incontables y doble negación',
    explanation: 'Dos errores frecuentes en inglés son pluralizar sustantivos incontables (information, advice) y usar dos negaciones en una misma oración.',
    rules: [
      'Sustantivos como «information», «advice», «luggage» y «homework» nunca llevan -s.',
      'Usa «much» o «some» con incontables, nunca «many».',
      'Usa solo una palabra negativa por cláusula («I don’t have any time», no «I don’t have no time»).',
    ],
    exampleTranslations: [
      'Nunca digas «advices».',
      '«Luggage» es incontable.',
      'Combina «didn’t» con «anyone», no con «no one».',
    ],
    exercises: [
      { prompt: '¿Qué oración es correcta?', explanation: '«Homework» es incontable, así que no admite plural ni «a».' },
      { prompt: 'Corrige la doble negación: «We don’t need ___ receipts.»', explanation: 'Usa «any» tras un verbo negativo («don’t need»).' },
    ],
    quiz: [
      { prompt: 'Elige la oración natural:', explanation: '«Information» es incontable en inglés.' },
      { prompt: 'Elige la oración correcta:', explanation: 'Evita la doble negación y usa «doesn’t» con «he».' },
      { prompt: '¿Qué sustantivo es contable?', explanation: 'Puedes contar entradas (one ticket, two tickets).' },
    ],
  },

  // ===== TARGET: FRENCH =====
  'fr-parts-of-speech': {
    title: 'Género del sustantivo y posición del adjetivo',
    explanation: 'Los sustantivos franceses son masculinos (le/un) o femeninos (la/une). Los adjetivos concuerdan en género y número con el sustantivo.',
    rules: [
      'La mayoría de los adjetivos forman el femenino añadiendo -e (grand → grande, content → contente).',
      'La mayoría va después del sustantivo (un livre intéressant), salvo algunos cortos frecuentes (petit, grand, bon, beau).',
      'El plural suele añadir -s (normalmente muda al hablar).',
    ],
    exampleTranslations: [
      '«Petite» va delante del sustantivo femenino «tasse».',
      'El adjetivo descriptivo sigue al sustantivo.',
      'Sustantivo plural y adjetivo concordado.',
    ],
    exercises: [
      { prompt: 'Elige la forma femenina: «une chemise ___» (vert)', explanation: '«Chemise» es femenino, así que añade -e: verte.' },
      { prompt: '¿Qué adjetivo va ANTES del sustantivo?', explanation: 'Adjetivos cortos y muy frecuentes como «bon» (bueno) preceden al sustantivo.' },
    ],
    quiz: [
      { prompt: 'Completa: «Un ___ hôtel» (grand)', explanation: '«Hôtel» es masculino singular → «grand».' },
      { prompt: 'Completa: «Des pommes ___» (frais → femenino plural)', explanation: 'El femenino plural de «frais» es «fraîches».' },
      { prompt: '¿Cuál es el artículo indefinido femenino?', explanation: '«Une» significa «una» para sustantivos femeninos.' },
    ],
  },
  'fr-tenses': {
    title: 'Presente en -ER y Passé Composé',
    explanation: 'La mayoría de los verbos franceses terminan en -er (parler, manger). Para el pasado se usa el passé composé (avoir/être + participio pasado).',
    rules: [
      'Terminaciones en presente (-er): je -e, tu -es, il/elle -e, nous -ons, vous -ez, ils/elles -ent.',
      'Passé composé con avoir: J’ai parlé (Hablé), Tu as fini (Terminaste).',
      'Verbos de movimiento como aller y arriver usan être: Je suis arrivé(e).',
    ],
    exampleTranslations: [
      'Presente del verbo parler.',
      'Passé composé con avoir.',
      'Passé composé con être.',
    ],
    exercises: [
      { prompt: 'Conjuga «parler» para «vous»:', explanation: '«Vous» siempre lleva -ez en presente: parlez.' },
      { prompt: 'Completa el pasado: «J’___ mangé une pomme.»', explanation: '«Manger» usa el auxiliar «avoir»: J’ai mangé.' },
    ],
    quiz: [
      { prompt: 'Completa: «Ils ___ à la bibliothèque.» (étudier)', explanation: 'La 3.ª persona plural (-er) lleva -ent: étudient.' },
      { prompt: '¿Qué verbo usa «être» en passé composé?', explanation: 'Verbos de movimiento como «arriver» usan «être».' },
      { prompt: 'Participio pasado de «parler»:', explanation: 'Los verbos en -er forman el participio con -é.' },
    ],
  },
  'fr-sentence-formation': {
    title: 'Negación con Ne ... Pas',
    explanation: 'La negación francesa rodea al verbo conjugado como un sándwich: «ne» antes del verbo y «pas» justo después.',
    rules: [
      'Ante vocal o h muda, «ne» se contrae en «n’» (Je n’ai pas).',
      'Tras un verbo negativo, un/une/des cambian a «de» o «d’» (Je n’ai pas de billet).',
      'En passé composé, ne...pas rodea al verbo auxiliar (Je n’ai pas vu).',
    ],
    exampleTranslations: [
      'No lo sé.',
      '«Ne» pasa a «n’» delante de «aime».',
      'El partitivo pasa a «de» tras negación.',
    ],
    exercises: [
      { prompt: 'Haz negativa: «Je comprends.»', explanation: 'Coloca «ne» antes y «pas» después del verbo.' },
      { prompt: 'Elige la contracción correcta: «Il ___ a pas de carte.»', explanation: '«Ne» se contrae a «n’» ante la vocal «a».' },
    ],
    quiz: [
      { prompt: 'Selecciona la oración negativa correcta:', explanation: 'Usa n’ antes de «ai» y «d’» tras «pas» ante vocal.' },
      { prompt: '¿Dónde va «pas» en «Tu ne parles pas»?', options: ['Antes de «tu»', 'Después del verbo conjugado', 'Antes de «ne»'], explanation: '«Pas» sigue al verbo conjugado.' },
      { prompt: 'Niega «J’ai compris»:', explanation: 'ne...pas rodea al auxiliar «ai».' },
    ],
  },
  'fr-question-formation': {
    title: 'Est-ce que e inversión',
    explanation: 'El francés ofrece tres formas de preguntar: entonación ascendente (informal), «Est-ce que» (estándar) e inversión verbo-sujeto (formal).',
    rules: [
      'Coloca «Est-ce que» al inicio de una afirmación para convertirla en pregunta.',
      'Antes de il/elle/on, «est-ce que» pasa a «est-ce qu’» (Est-ce qu’il vient ?).',
      'Palabras útiles: Où (dónde), Quand (cuándo), Pourquoi (por qué), Combien (cuánto).',
    ],
    exampleTranslations: [
      'Pregunta estándar cortés con Est-ce que.',
      '¿Dónde está la estación de tren?',
      '¿Cuánto cuesta este billete?',
    ],
    exercises: [
      { prompt: 'Convierte en pregunta estándar: «Tu habites ici.»', explanation: 'Coloca «Est-ce que» al principio de la oración.' },
      { prompt: '¿Qué palabra significa «Dónde»?', explanation: '«Où» (con acento grave) significa «Dónde».' },
    ],
    quiz: [
      { prompt: 'Pregunta «¿Cuánto cuesta?»:', explanation: '«Combien» pregunta por precio o cantidad.' },
      { prompt: 'Completa: «Est-ce ___ elle travaille ici ?»', explanation: '«Que» se contrae a «qu’» delante de «elle».' },
      { prompt: '¿Qué registro es «Parlez-vous français ?» (inversión)?', options: ['Cortés / formal', 'Jerga', 'Incorrecto'], explanation: 'La inversión es estándar en francés cortés y formal.' },
    ],
  },
  'fr-articles-prepositions': {
    title: 'Artículos partitivos (du, de la, de l’)',
    explanation: 'Para hablar de una cantidad indeterminada de comida, bebida o algo abstracto («pan», «agua»), el francés usa artículos partitivos.',
    rules: [
      'du = de + le (masculino): du pain, du café.',
      'de la (femenino): de la soupe, de la confiture.',
      'de l’ (ante vocal o h muda): de l’eau.',
    ],
    exampleTranslations: [
      'Quisiera un poco de café, por favor.',
      'Ella bebe agua fresca.',
      'Compramos ensalada.',
    ],
    exercises: [
      { prompt: 'Completa: «Tu veux ___ thé ?» (le thé)', explanation: '«Thé» es masculino → «du thé».' },
      { prompt: 'Completa: «Il boit ___ eau.» (l’eau)', explanation: '«Eau» empieza por vocal → «de l’eau».' },
    ],
    quiz: [
      { prompt: 'Elige el partitivo para «pain» (m.):', explanation: 'El masculino singular lleva «du».' },
      { prompt: '¿Qué ocurre con «du» en «Je ne veux pas ___ café»?', options: ['Sigue «du»', 'Pasa a «de»', 'Pasa a «des»'], explanation: 'En oraciones negativas, los partitivos cambian a «de».' },
      { prompt: 'Elige el artículo: «à ___ aéroport» (m., vocal)', explanation: 'Ante vocal, se usa «à l’».' },
    ],
  },
  'fr-common-mistakes': {
    title: 'Tu vs. Vous y falsos amigos',
    explanation: 'Saber cuándo usar «tu» frente a «vous» y evitar falsos amigos hará que tu francés suene natural y educado.',
    rules: [
      'Usa «tu» con amigos y familia; usa «vous» con desconocidos, mayores o en el trabajo.',
      '«Attendre» significa «esperar», NO «asistir» (assister à).',
      '«Actuellement» significa «actualmente», NO «en realidad» (en fait).',
    ],
    exampleTranslations: [
      'Petición cortés a un desconocido usando «vous».',
      'Estoy esperando el tren (attendre).',
      'Actualmente trabajo en París.',
    ],
    exercises: [
      { prompt: '¿Cómo saludas con cortesía en la recepción de un hotel?', explanation: 'Usa «vous» en atención al público y entornos profesionales.' },
      { prompt: '¿Qué significa «J’attends un ami»?', options: ['Asisto con un amigo.', 'Estoy esperando a un amigo.', 'Escucho a un amigo.'], explanation: '«Attendre» significa «esperar».' },
    ],
    quiz: [
      { prompt: '¿Qué significa «actuellement»?', options: ['En realidad', 'Actualmente / ahora mismo', 'Exactamente'], explanation: '«Actuellement» significa «actualmente».' },
      { prompt: '¿Qué pronombre se usa para «vosotros/ustedes» (dos o más amigos)?', explanation: '«Vous» sirve tanto para usted singular como para plural.' },
      { prompt: '¿Qué verbo significa «asistir a una reunión»?', explanation: '«Assister à une réunion» significa asistir a una reunión.' },
    ],
  },

  // ===== TARGET: GERMAN =====
  'de-parts-of-speech': {
    title: 'Sustantivos en mayúscula y tres géneros',
    explanation: '¡Todo sustantivo alemán empieza con mayúscula! Además, tienen tres géneros gramaticales: masculino (der), femenino (die) y neutro (das).',
    rules: [
      'Escribe siempre con mayúscula todos los sustantivos (das Buch, die Frage, der Kaffee).',
      'Todos los sustantivos en plural usan «die» sin importar su género singular (die Bücher).',
      'Aprende cada sustantivo nuevo junto con su artículo (der/die/das).',
    ],
    exampleTranslations: [
      'El café está caliente (masculino).',
      'La biblioteca es tranquila (femenino).',
      'El pan está fresco (neutro).',
    ],
    exercises: [
      { prompt: '¿Qué oración sigue las reglas de mayúsculas del alemán?', explanation: 'Sustantivos como «Buch» siempre llevan mayúscula.' },
      { prompt: '¿Cuál es el artículo definido para TODOS los sustantivos en plural?', explanation: 'En nominativo plural, todo sustantivo usa «die».' },
    ],
    quiz: [
      { prompt: '¿Cuántos géneros gramaticales tiene el alemán?', options: ['Dos', 'Tres', 'Cuatro'], explanation: 'Masculino (der), femenino (die) y neutro (das).' },
      { prompt: 'Localiza el sustantivo: «Wir kaufen heute frisches Brot.»', explanation: '«Brot» lleva mayúscula porque es un sustantivo.' },
      { prompt: 'Completa en plural: «___ Tickets sind hier.»', explanation: 'El plural «Tickets» lleva «Die».' },
    ],
  },
  'de-tenses': {
    title: 'Presente y pasado hablado (Perfekt)',
    explanation: 'El alemán usa el presente tanto para el momento actual como para planes futuros cercanos. En el habla diaria, el pasado usa el Perfekt (haben/sein + participio con ge-).',
    rules: [
      'Terminaciones de presente: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t.',
      'El Perfekt coloca haben/sein en posición 2 y el participio pasado al final.',
      'Muchos participios pasados empiezan con ge- (gemacht, gekauft, gelernt).',
    ],
    exampleTranslations: [
      'Hoy estudio alemán.',
      'Ayer compré un libro (participio al final).',
      'El verbo de movimiento «gehen» usa «sein».',
    ],
    exercises: [
      { prompt: 'Conjuga «trinken» para «du»:', explanation: '«Du» lleva -st: du trinkst.' },
      { prompt: '¿Dónde va el participio pasado en Perfekt?', options: ['Justo después del sujeto', 'Al final de la oración', 'Antes de haben'], explanation: 'El participio pasado pasa a la posición final.' },
    ],
    quiz: [
      { prompt: 'Completa: «Er ___ in Berlin.» (wohnen)', explanation: '«Er» lleva -t: wohnt.' },
      { prompt: 'Completa: «Ich ___ Kaffee getrunken.»', explanation: '«Trinken» usa «haben» → Ich habe.' },
      { prompt: 'Participio pasado de «lernen»:', explanation: 'Los verbos regulares forman ge- + raíz + -t: gelernt.' },
    ],
  },
  'de-sentence-formation': {
    title: 'La regla V2 (verbo en segunda posición)',
    explanation: 'En las oraciones enunciativas alemanas, el verbo conjugado DEBE ocupar siempre el segundo lugar gramatical, sin importar qué inicie la frase.',
    rules: [
      'Orden normal: Sujeto (1) + Verbo (2) + Resto.',
      'Si empieza por tiempo o lugar (1), el Verbe sigue en (2) y el Sujeto pasa a (3).',
      'Nunca pongas dos elementos antes del verbo conjugado.',
    ],
    exampleTranslations: [
      'Sujeto (1) + Verbo (2).',
      'Tiempo (1) + Verbo (2) + Sujeto (3).',
      '«haben» permanece en posición 2.',
    ],
    exercises: [
      { prompt: 'Empieza con «Morgen» (mañana):', explanation: 'El verbo «gehe» debe quedar en segunda posición.' },
      { prompt: '¿Qué elemento está en posición 2 en «Jetzt verstehe ich das»?', explanation: 'El verbo conjugado «verstehe» ocupa el 2.º lugar.' },
    ],
    quiz: [
      { prompt: 'Elige la oración alemana válida:', explanation: 'La regla V2 exige «trinke» justo tras «Heute».' },
      { prompt: '¿Dónde suele ir «nicht» para negar toda la oración?', options: ['Posición 1', 'Cerca del final (antes de infinitivos/participios)', 'Antes del sujeto'], explanation: '«Nicht» va tras objetos/pronombres, cerca del final.' },
      { prompt: 'Ordena: (im Park / wir / gehen / spazieren)', explanation: 'Sujeto + verbo conjugado «gehen» + lugar + infinitivo.' },
    ],
  },
  'de-question-formation': {
    title: 'W-Fragen y Ja/Nein-Fragen',
    explanation: 'Las preguntas alemanas empiezan con una palabra interrogativa W- (verbo en 2.ª posición) o directamente con el verbo en 1.ª posición para preguntas de sí/no.',
    rules: [
      'Preguntas de sí/no: Verbo (1) + Sujeto (2) + Resto? (Sprechen Sie Deutsch?)',
      'Preguntas W-: Palabra W- (1) + Verbo (2) + Sujeto (3)? (Woher kommst du?)',
      'Palabras W-: Wer (quién), Was (qué), Wo (dónde), Wann (cuándo), Wie (cómo).',
    ],
    exampleTranslations: [
      'La pregunta de sí/no empieza con el verbo.',
      '¿Dónde está la estación de tren?',
      '¿Cuánto cuesta esta chaqueta?',
    ],
    exercises: [
      { prompt: 'Pregunta «¿Tienes tiempo?»:', explanation: 'Las preguntas de sí/no empiezan por el verbo: «Hast du Zeit?».' },
      { prompt: '¿Qué palabra W- significa «Cuándo»?', explanation: '«Wann» pregunta por el tiempo.' },
    ],
    quiz: [
      { prompt: 'Completa: «___ heißt du?» (¿Cómo te llamas?)', explanation: 'En alemán se pregunta literalmente «¿Cómo te llamas?»: «Wie heißt du?».' },
      { prompt: 'En «Wo arbeitet Anna?», ¿qué posición ocupa «arbeitet»?', options: ['Primera', 'Segunda', 'Última'], explanation: 'La palabra W- es 1.ª y el verbo es 2.º.' },
      { prompt: 'Pregunta cortés: «___ Sie mir helfen?»', explanation: 'El «Sie» formal usa la forma plural del verbo: «Können».' },
    ],
  },
  'de-articles-prepositions': {
    title: 'Nominativo vs. Acusativo (der → den)',
    explanation: 'Cuando un sustantivo masculino es el objeto directo de la oración, su artículo cambia de «der/ein» a «den/einen».',
    rules: [
      'Nominativo = el sujeto que realiza la acción (Der Mann trinkt).',
      'Acusativo = el objeto directo que recibe la acción (Ich sehe den Mann).',
      'Femenino (die), neutro (das) y plural (die) son iguales en nominativo y acusativo.',
    ],
    exampleTranslations: [
      '«Der Kaffee» es objeto → «einen Kaffee».',
      'El objeto masculino lleva «den».',
      'El neutro «das» sigue siendo «das».',
    ],
    exercises: [
      { prompt: 'Completa: «Ich kaufe ___ Stadtplan.» (der Stadtplan)', explanation: 'El objeto directo masculino lleva «einen».' },
      { prompt: 'Completa: «Sie hat ___ Fahrkarte.» (die Fahrkarte)', explanation: 'El femenino «die/eine» no cambia en acusativo.' },
    ],
    quiz: [
      { prompt: '¿Qué artículo cambia en acusativo?', options: ['Masculino (der → den)', 'Femenino (die)', 'Neutro (das)'], explanation: 'Solo cambia el masculino singular entre nominativo y acusativo.' },
      { prompt: 'Completa: «Ich brauche ___ Reisepass.» (der Reisepass)', explanation: 'El objeto directo tras «brauche» lleva «den».' },
      { prompt: 'La preposición «für» siempre rige acusativo: «Das ist für ___ Lehrer.»', explanation: '«Für» exige acusativo → «den Lehrer».' },
    ],
  },
  'de-common-mistakes': {
    title: 'Sie vs. du y «Ich bin heiß»',
    explanation: 'Evita traducir literalmente sensaciones de temperatura y distingue entre «Sie» en mayúscula (usted) y «sie» en minúscula.',
    rules: [
      'Di «Mir ist heiß/kalt» (Me da calor/frío), NO «Ich bin heiß».',
      'Usa «Sie» (¡siempre con mayúscula!) para trato formal y «sie» para ella/ellos.',
      'Distingue «wo» (dónde), «woher» (de dónde) y «wohin» (a dónde).',
    ],
    exampleTranslations: [
      'Tengo frío hoy (literalmente «A mí es frío»).',
      'El «Sie» formal va en mayúscula.',
      '¿De dónde viene usted?',
    ],
    exercises: [
      { prompt: '¿Cómo se dice «Tengo frío»?', explanation: 'Usa el pronombre dativo: «Mir ist kalt».' },
      { prompt: 'Pregunta «¿Adónde vas?»:', explanation: '«Wohin» pregunta por destino o dirección.' },
    ],
    quiz: [
      { prompt: '¿Qué significa «Sie» con mayúscula?', options: ['ella', 'usted / ustedes (formal)', 'ello'], explanation: '«Sie» en mayúscula siempre es trato formal.' },
      { prompt: 'Elige la frase correcta para «Tengo calor»:', explanation: 'Las sensaciones térmicas usan «Mir ist ...».' },
      { prompt: '«Woher» pregunta por:', options: ['Origen (de dónde)', 'Ubicación actual', 'Hora'], explanation: '«Woher» significa «de dónde».' },
    ],
  },

  // ===== TARGET: ITALIAN =====
  'it-parts-of-speech': {
    title: 'Terminaciones y plurales (-o/-i, -a/-e)',
    explanation: 'Las terminaciones italianas muestran con claridad el género y el número de cada sustantivo.',
    rules: [
      'Los masculinos terminados en -o cambian a -i en plural (il libro → i libri).',
      'Los femeninos terminados en -a cambian a -e en plural (la mela → le mele).',
      'Los sustantivos en -e (masculinos o femeninos) siempre cambian a -i en plural (il ristorante → i ristoranti).',
    ],
    exampleTranslations: [
      'Sustantivo masculino y adjetivos concordados.',
      'Femenino plural -a → -e.',
      'Masculino plural -o → -i.',
    ],
    exercises: [
      { prompt: 'Pon en plural: «la domanda» (la pregunta)', explanation: 'La -a femenina cambia a -e: le domande.' },
      { prompt: 'Pon en plural: «il quaderno» (el cuaderno)', explanation: 'La -o masculina cambia a -i: i quaderni.' },
    ],
    quiz: [
      { prompt: 'Plural de «la stazione»:', explanation: 'Los sustantivos femeninos en -e cambian a -i en plural (le stazioni).' },
      { prompt: 'Completa: «Una giacca ___» (roja)', explanation: '«Giacca» es femenino singular → «rossa».' },
      { prompt: '¿Qué terminación suele ser masculina singular?', explanation: '-o es la terminación masculina singular estándar.' },
    ],
  },
  'it-tenses': {
    title: 'Verbos en presente (-are, -ere, -ire)',
    explanation: 'Los verbos italianos se dividen en tres grupos (-are, -ere, -ire). Al igual que en español, el pronombre sujeto es opcional.',
    rules: [
      'Para «io» (yo), quita la terminación y añade -o (parlo, leggo, parto).',
      'Para «tu» (tú), añade -i en los tres grupos (parli, leggi, parti).',
      'Para «noi» (nosotros), añade -iamo en todos los grupos (parliamo, leggiamo, partiamo).',
    ],
    exampleTranslations: [
      'Hablo italiano todos los días.',
      'Leemos un libro interesante.',
      'El tren sale a las nueve.',
    ],
    exercises: [
      { prompt: 'Conjuga «studiare» para «noi»:', explanation: '«Noi» siempre lleva -iamo: studiamo.' },
      { prompt: 'Conjuga «scrivere» para «tu»:', explanation: '«Tu» lleva -i: scrivi.' },
    ],
    quiz: [
      { prompt: 'Completa: «Io ___ al ristorante.» (mangiare)', explanation: 'La 1.ª persona singular lleva -o: mangio.' },
      { prompt: 'Completa: «Voi ___ molto bene.» (parlare)', explanation: '«Voi» con verbos -are lleva -ate: parlate.' },
      { prompt: '¿Qué terminación comparte «noi» en TODOS los grupos verbales?', explanation: '-iamo es universal para «noi».' },
    ],
  },
  'it-sentence-formation': {
    title: 'Negación con «Non» y C’è / Ci sono',
    explanation: 'Negar en italiano es sencillo: pon «non» justo antes del verbo. Para decir «hay», usa «c’è» (singular) y «ci sono» (plural).',
    rules: [
      'Coloca siempre «non» justo antes del verbo conjugado (Non capisco).',
      'Usa «c’è» para singular y «ci sono» para plural.',
      '¡La doble negación como «non... niente» (nada) es obligatoria en italiano!',
    ],
    exampleTranslations: [
      'No tengo el pasaporte aquí.',
      'Hay una farmacia cerca de la plaza.',
      'Hay muchos estudiantes en la biblioteca.',
    ],
    exercises: [
      { prompt: 'Completa: «___ un buon ristorante qui vicino?»', explanation: 'El singular «un buon ristorante» usa «C’è».' },
      { prompt: 'Haz negativa: «Parlo tedesco.»', explanation: 'Usa «Non» directamente antes del verbo.' },
    ],
    quiz: [
      { prompt: 'Completa: «___ due biglietti sul tavolo.»', explanation: 'El plural «due biglietti» requiere «Ci sono».' },
      { prompt: '¿Cómo se dice «No lo sé»?', explanation: 'La negación verbal usa «non» (no «no»).' },
      { prompt: '¿Cuál es correcta en italiano?', explanation: 'El italiano combina «non» + «niente» para «nada».' },
    ],
  },
  'it-question-formation': {
    title: 'Entonación y palabras interrogativas',
    explanation: 'Las preguntas de sí/no en italiano son idénticas a las afirmaciones: solo cambia la entonación ascendente al final.',
    rules: [
      'No hace falta verbo auxiliar: «Parli inglese?» (¿Hablas inglés?)',
      'Palabras clave: Che / Cosa (qué), Dove (dónde), Quando (cuándo), Perché (por qué), Quanto (cuánto).',
      'Ante «è», «dove» y «come» pierden la -e final: Dov’è? Com’è?',
    ],
    exampleTranslations: [
      '¿Dónde está la estación? (dove + è → dov’è)',
      '¿Cuánto cuesta este billete?',
      '¿Qué opinas al respecto?',
    ],
    exercises: [
      { prompt: 'Contrae «dove + è»:', explanation: '«Dove» + «è» se convierte en «Dov’è».' },
      { prompt: '¿Qué palabra significa tanto «por qué» como «porque»?', explanation: '«Perché» sirve para ambos sentidos.' },
    ],
    quiz: [
      { prompt: 'Pregunta «¿Qué hora es?»:', explanation: '«Che ora è?» pregunta la hora.' },
      { prompt: 'Pregunta «¿Cuánto es la cuenta?»:', explanation: '«Quanto» pregunta por precio o cantidad.' },
      { prompt: 'En italiano, las preguntas de sí/no:', options: ['Mantienen el orden normal con entonación ascendente', 'Requieren «do»', 'Siempre mueven el verbo al final'], explanation: 'La entonación ascendente convierte la afirmación en pregunta.' },
    ],
  },
  'it-articles-prepositions': {
    title: 'Lo / Gli / L’ y contracciones con preposiciones',
    explanation: 'El italiano elige el artículo masculino según el sonido inicial de la palabra y fusiona preposiciones (a, da, di, in, su) con los artículos.',
    rules: [
      'Usa «lo» (plural «gli») ante palabras masculinas con z, gn, ps o s+consonante (lo scontrino, gli studenti).',
      'Usa «l’» ante cualquier sustantivo singular que empiece por vocal (l’aeroporto, l’acqua).',
      'Las preposiciones se fusionan: in + il = nel, a + la = alla, di + il = del.',
    ],
    exampleTranslations: [
      '«Lo» ante sc-, e in + la = nella.',
      'a + l’ = all’.',
      'El plural de «lo studente» es «gli studenti».',
    ],
    exercises: [
      { prompt: 'Elige el artículo para «studente» (s + consonante):', explanation: 's + consonante lleva «lo» en masculino singular.' },
      { prompt: 'Combina «in + la» (en la):', explanation: 'in + la se contrae en «nella».' },
    ],
    quiz: [
      { prompt: 'Plural de «lo zio» (el tío):', explanation: '«Lo» cambia a «gli» en plural.' },
      { prompt: 'Combina «di + il» (del):', explanation: 'di + il = del.' },
      { prompt: 'Artículo para «orologio» (m., empieza por vocal):', explanation: 'Los sustantivos singulares que empiezan por vocal llevan «l’».' },
    ],
  },
  'it-common-mistakes': {
    title: 'Avere para edad/sensaciones y Lei vs. Tu',
    explanation: 'El italiano usa el verbo «avere» (tener) para la edad, el hambre, la sed y el calor o frío—igual que en español.',
    rules: [
      'Di «Ho venti anni» (Tengo 20 años), NO «Sono venti anni».',
      'Di «Ho fame / Ho sete / Ho freddo / Ho caldo».',
      'Usa «Lei» (con verbo en 3.ª persona singular) para el trato formal de usted.',
    ],
    exampleTranslations: [
      'Tengo mucha sed después de correr.',
      '¿Cuántos años tienes?',
      'Petición formal cortés (forma Lei).',
    ],
    exercises: [
      { prompt: '¿Cómo se dice «Tengo hambre»?', explanation: 'Se expresa con «avere»: Ho fame.' },
      { prompt: '¿Qué forma verbal acompaña al «Lei» formal?', options: ['1.ª persona (io)', '2.ª persona (tu)', '3.ª persona singular (lui/lei)'], explanation: 'El «Lei» formal se conjuga igual que «lei» (ella).' },
    ],
    quiz: [
      { prompt: 'Traduce «Ella tiene 25 años»:', explanation: 'La edad siempre usa «avere» (ha).' },
      { prompt: 'Completa el saludo formal: «Come ___ oggi, Signora?»', explanation: 'El Lei formal usa 3.ª persona singular: «Come sta?».' },
      { prompt: 'Elige la frase correcta para «Tengo frío»:', explanation: '«Ho freddo» significa tengo frío.' },
    ],
  },

  // ===== TARGET: JAPANESE =====
  'ja-parts-of-speech': {
    title: 'Adjetivos -i, adjetivos -na y sustantivos',
    explanation: 'Los adjetivos japoneses se dividen en dos grupos claros: adjetivos -i (terminan en い) y adjetivos -na (necesitan な antes de un sustantivo).',
    rules: [
      'Los adjetivos -i se unen directamente al sustantivo (新しい本 — un libro nuevo).',
      'Los adjetivos -na llevan な delante del sustantivo (静かな図書館 — una biblioteca tranquila).',
      'Los sustantivos no cambian por género ni plural; el contexto indica la cantidad.',
    ],
    exampleTranslations: [
      'Es un café delicioso (adjetivo -i).',
      'Me gustan los lugares tranquilos (adjetivo -na + な).',
      'Compré un cuaderno nuevo.',
    ],
    exercises: [
      { prompt: 'Une «shizuka» (tranquilo, adj. -na) con «heya» (habitación):', explanation: 'Los adjetivos -na requieren な (na) justo antes del sustantivo.' },
      { prompt: '¿Cuál es un adjetivo -i?', explanation: '«Oishii» termina en -i y modifica directamente al sustantivo.' },
    ],
    quiz: [
      { prompt: '¿Cómo muestran el plural los sustantivos japoneses?', options: ['Siempre añaden -s', 'No suelen cambiar; el contexto indica plural', 'Cambian el artículo'], explanation: 'Los sustantivos japoneses no tienen terminación obligatoria de plural.' },
      { prompt: 'Completa: «便利___アプリ» (aplicación práctica, adj. -na)', explanation: 'Los adjetivos -na usan な delante de sustantivos.' },
      { prompt: '¿Qué va primero en japonés?', options: ['Sustantivo luego adjetivo', 'Adjetivo luego sustantivo', 'Verbo luego adjetivo'], explanation: 'Los modificadores siempre preceden al sustantivo.' },
    ],
  },
  'ja-tenses': {
    title: 'Presente cortés -masu y pasado -mashita',
    explanation: 'Los verbos japoneses solo tienen dos tiempos básicos: no-pasado (presente y futuro) y pasado. En habla cortés terminan en -ます (-masu).',
    rules: [
      'No-pasado afirmativo: -ます (食べます — como / comeré).',
      'No-pasado negativo: -ません (食べません — no como).',
      'Pasado afirmativo: -ました (食べました — comí); Pasado negativo: -ませんでした.',
    ],
    exampleTranslations: [
      'Tomo café todas las mañanas.',
      'Ayer fui a la estación.',
      'Hoy no como carne.',
    ],
    exercises: [
      { prompt: 'Cambia «nomimasu» (beber) a pasado («bebí»):', explanation: 'Sustituye -masu por -mashita para el pasado cortés.' },
      { prompt: '¿Cómo se dice cortésmente «no fui»?', explanation: 'El pasado negativo cortés termina en -masen deshita.' },
    ],
    quiz: [
      { prompt: '¿Qué abarca «shimasu»?', options: ['Hábitos presentes y acciones futuras', 'Solo acciones pasadas', 'Solo órdenes'], explanation: '-masu es no-pasado (presente y futuro).' },
      { prompt: 'Completa: «昨日、友達に会い___。» (me reuní)', explanation: '«Kinō» (ayer) requiere la terminación pasada -ました.' },
      { prompt: '¿Qué terminación es presente negativo cortés?', explanation: '-ません (-masen) expresa negación cortés.' },
    ],
  },
  'ja-sentence-formation': {
    title: 'Orden SOV y «Desu»',
    explanation: 'El japonés sigue el orden Sujeto–Objeto–Verbo (SOV): el verbo o «desu» SIEMPRE va al final de la oración.',
    rules: [
      'A es B: [A] は [B] です (Wa marca el tema; desu cierra con cortesía).',
      'Oración de acción: [Sujeto] は [Objeto] を [Verbo].',
      'El negativo de です es じゃありません / ではありません.',
    ],
    exampleTranslations: [
      'Soy estudiante.',
      'Maya lee un libro (verbo al final).',
      'Este no es mi diccionario.',
    ],
    exercises: [
      { prompt: '¿Dónde va siempre el verbo principal en japonés?', options: ['Al principio', 'En medio', 'Al final del todo'], explanation: 'El japonés sitúa estrictamente el verbo al final (SOV).' },
      { prompt: '¿Qué partícula marca el objeto directo?', explanation: 'を (pronunciada «o») marca el objeto directo.' },
    ],
    quiz: [
      { prompt: 'Ordena: (飲みます / 水 / を / 私 / は)', explanation: 'Tema + は + Objeto + を + Verbe.' },
      { prompt: '¿Qué hace «です (desu)»?', options: ['Hace corteses los predicados nominales', 'Marca preguntas', 'Sustituye objetos'], explanation: 'です cierra con cortesía oraciones con sustantivos o adjetivos.' },
      { prompt: 'Forma negativa cortés de «desu»:', explanation: 'じゃありません (o ではありません) niega です.' },
    ],
  },
  'ja-question-formation': {
    title: 'La partícula mágica か (ka)',
    explanation: 'Formar una pregunta cortés en japonés es muy fácil: basta con añadir か (ka) al final de la oración sin cambiar el orden.',
    rules: [
      'Afirmación + か = Pregunta (学生です → 学生ですか。).',
      'Los interrogativos (何 nani, どこ doko, いつ itsu, いくら ikura) permanecen en el lugar de la respuesta.',
      'Las preguntas corteses terminan con 。 porque か ya marca la pregunta.',
    ],
    exampleTranslations: [
      '¿Dónde está la estación?',
      '¿Cuánto cuesta esto?',
      '¿Entiendes japonés?',
    ],
    exercises: [
      { prompt: 'Convierte «Oishii desu» en pregunta:', explanation: 'Añade か justo después de です.' },
      { prompt: '¿Qué palabra pregunta «¿Cuánto cuesta?»?', explanation: 'いくら (ikura) pregunta por el precio.' },
    ],
    quiz: [
      { prompt: '¿Qué partícula convierte una frase cortés en pregunta?', explanation: 'か al final funciona como signo de interrogación.' },
      { prompt: '¿Qué significa «どこ (doko)»?', options: ['Dónde', 'Quién', 'Cuándo'], explanation: 'どこ significa «dónde».' },
      { prompt: 'Completa: «お名前は___ですか。» (¿Cuál es su nombre?)', explanation: '何 (nan antes de desu) pregunta «qué / cuál».' },
    ],
  },
  'ja-articles-prepositions': {
    title: 'Partículas clave: は, に, で, の',
    explanation: 'El japonés no tiene artículos (el/un). Usa partículas pospuestas DESPUÉS de los sustantivos para indicar su función.',
    rules: [
      'の (no) conecta sustantivos como «de» (私の本 — mi libro).',
      'に (ni) marca destino u hora exacta (東京に行きます / 七時に).',
      'で (de) indica el lugar donde ocurre una acción o el medio de transporte (図書館で勉強します / 地下鉄で行きます).',
    ],
    exampleTranslations: [
      'Leo un libro en la biblioteca (lugar de acción → で).',
      'Llego a la oficina a las 9 (hora y llegada → に).',
      'Comida japonesa (posesión/conexión → の).',
    ],
    exercises: [
      { prompt: 'Elige la partícula para lugar de acción: «レストラン___食べます。»', explanation: 'El lugar donde realizas una acción lleva で.' },
      { prompt: 'Elige la partícula para destino: «空港___行きます。»', explanation: 'El destino con 行く (ir) usa に.' },
    ],
    quiz: [
      { prompt: 'Traduce «mi diccionario»: «私___辞書»', explanation: 'の conecta poseedor y sustantivo.' },
      { prompt: '¿Qué partícula marca una hora como «a las 8:00»?', explanation: 'Los puntos exactos en el tiempo usan に.' },
      { prompt: 'Medio de transporte: «電車___行きます» (ir en tren)', explanation: 'で indica herramienta o medio de transporte.' },
    ],
  },
  'ja-common-mistakes': {
    title: 'Abusar de «Watashi» y reglas de «-san»',
    explanation: 'Quienes empiezan suelen repetir «Watashi wa» en cada frase o añadir «-san» a su propio nombre—ambos suenan poco naturales.',
    rules: [
      'Omite «Watashi wa» cuando el contexto deje claro que hablas de ti.',
      'Usa «-san» (さん) para otras personas (Tanaka-san), ¡NUNCA para ti mismo!',
      'Distingue に (existencia: 駅にいます) y で (acciones: 駅で買います).',
    ],
    exampleTranslations: [
      'Sin «-san» en tu propio nombre.',
      '«-san» cortés añadido al nombre de otra persona.',
      '«Watashi wa» omitido con naturalidad.',
    ],
    exercises: [
      { prompt: '¿Cómo debe presentarse Daniel?', explanation: 'Nunca añadas -san a tu propio nombre.' },
      { prompt: '¿Qué respuesta suena más natural a «¿Adónde vas?»?', explanation: 'Omite «Watashi wa» cuando el sujeto es evidente.' },
    ],
    quiz: [
      { prompt: '¿Puedes llamarte a ti mismo «Yamada-san»?', options: ['Sí, siempre', 'No, -san es solo para otros', 'Solo por la noche'], explanation: 'El honorífico -san se usa para los demás, nunca para uno mismo.' },
      { prompt: 'Elige la partícula correcta: «カフェ___コーヒーを飲みます。»', explanation: 'Tomar café es una acción que ocurre en la cafetería → で.' },
      { prompt: '¿Por qué suele omitirse «Watashi wa»?', options: ['El japonés se apoya en el contexto claro', 'Es descortés hablar', 'Los verbos tienen género'], explanation: 'Una vez establecido el tema, se sobreentiende.' },
    ],
  },

  // ===== TARGET: KOREAN =====
  'ko-parts-of-speech': {
    title: 'Verbos descriptivos (adjetivos) y sustantivos',
    explanation: '¡En coreano los adjetivos se comportan como verbos! Llevan tiempo y terminaciones corteses directamente sin necesitar «ser/estar» (이다).',
    rules: [
      'En forma de diccionario terminan en -다 (좋다 bueno, 비싸다 caro).',
      'En habla cortés se conjugan directamente: 비싸요 (es caro), 맛있어요 (está delicioso).',
      'Delante de un sustantivo, la raíz descriptiva toma -ㄴ / -은 (좋은 책 — un buen libro).',
    ],
    exampleTranslations: [
      'Este café está realmente delicioso (sin «es» aparte).',
      '¡Buenos días! (좋다 → 좋은 ante sustantivo)',
      'El bolso nuevo es un poco caro.',
    ],
    exercises: [
      { prompt: '¿Cuál es ya una oración cortés completa?', explanation: '맛있어요 significa «Está delicioso» por sí solo.' },
      { prompt: 'Modifica el sustantivo «사람» (persona) con 좋다 (bueno):', explanation: 'Ante un sustantivo, los adjetivos acabados en consonante añaden -은: 좋은 사람.' },
    ],
    quiz: [
      { prompt: '¿Los adjetivos coreanos necesitan «이에요» después?', options: ['No, se conjugan como verbos', 'Sí, siempre', 'Solo en preguntas'], explanation: 'Los adjetivos coreanos son verbos descriptivos.' },
      { prompt: '¿Qué significa «이 책은 싸요»?', options: ['Este libro es barato.', 'Este libro es pesado.', 'Leo un libro.'], explanation: '싸다 → 싸요 significa «es barato».' },
      { prompt: 'Terminación de diccionario para todos los verbos y adjetivos coreanos:', explanation: 'La forma de diccionario siempre termina en -다.' },
    ],
  },
  'ko-tenses': {
    title: 'Presente cortés -아요/어요 y pasado -았/었어요',
    explanation: 'El habla cortés coreana usa -아요/-어요 para el presente y -았어요/-었어요 para el pasado según la armonía vocálica.',
    rules: [
      'Si la última vocal de la raíz es ㅏ u ㅗ, añade -아요 (가다 → 가요, 보다 → 봐요).',
      'Para el resto de las vocales, añade -어요 (먹다 → 먹어요, 읽다 → 읽어요).',
      'Los verbos con 하다 siempre pasan a 해요 (공부하다 → 공부해요) y 했어요 en pasado.',
    ],
    exampleTranslations: [
      'Estudio coreano todos los días.',
      'Ayer fui al aeropuerto (가 + 았어요 → 갔어요).',
      'Desayuné pan por la mañana.',
    ],
    exercises: [
      { prompt: 'Conjuga «일하다» (trabajar) en presente cortés:', explanation: 'Los verbos con 하다 siempre se conjugan a 해요 → 일해요.' },
      { prompt: 'Conjuga «읽다» (leer, vocal ㅣ) en presente cortés:', explanation: 'La vocal ㅣ no es ㅏ/ㅗ, así que añade -어요: 읽어요.' },
    ],
    quiz: [
      { prompt: 'Pasado cortés de «먹다» (comer):', explanation: 'La vocal ㅓ lleva -었어요 → 먹었어요.' },
      { prompt: 'Pasado cortés de «공부하다» (estudiar):', explanation: 'El pasado de 하다 es siempre 했어요.' },
      { prompt: 'Presente cortés de «오다» (venir, vocal ㅗ):', explanation: 'ㅗ + 아요 se contrae en 와요.' },
    ],
  },
  'ko-sentence-formation': {
    title: 'Orden SOV y negación con 안',
    explanation: 'Las oraciones coreanas siempre terminan con el verbo o adjetivo. Para negar de forma sencilla, coloca «안» justo antes del verbo.',
    rules: [
      'El orden es Sujeto + Objeto + Verbo (저는 물을 마셔요).',
      'Pon «안» antes de un verbo simple (안 가요 — no voy).',
      'En verbos Sustantivo+하다, pon «안» entre el sustantivo y 하다 (공부 안 해요).',
    ],
    exampleTranslations: [
      'Bebo té (Sujeto + Objeto + Verbo).',
      'Hoy no tomo café.',
      'Mañana no trabajo (sustantivo + 안 + 하다).',
    ],
    exercises: [
      { prompt: 'Niega «가요» (ir):', explanation: 'Coloca «안» justo delante del verbo: 안 가요.' },
      { prompt: 'Niega «요리해요» (cocinar):', explanation: 'Los verbos Sustantivo + 하다 se dividen: 요리 안 해요.' },
    ],
    quiz: [
      { prompt: '¿Dónde va el verbo en coreano?', options: ['Al principio', 'En medio', 'Al final'], explanation: 'El coreano siempre coloca el verbo al final (SOV).' },
      { prompt: '¿Cómo se dice «No como manzanas»?', explanation: '«안» va directamente antes de 먹어요.' },
      { prompt: 'Cópula cortés «es/soy» tras un sustantivo acabado en consonante (학생):', explanation: 'Los sustantivos terminados en consonante llevan 이에요 (학생이에요).' },
    ],
  },
  'ko-question-formation': {
    title: 'Entonación ascendente y -습니까?',
    explanation: 'En habla cortés con -요, afirmaciones y preguntas se ven iguales—¡solo sube el tono al final! En habla formal, -ㅂ니다 pasa a -ㅂ니까?.',
    rules: [
      'Cortés (-요): 가요. (Voy.) → 가요? (¿Vas?)',
      'Formal: 갑니다. (afirmación) → 갑니까? (pregunta)',
      'Interrogativos: 뭐 (qué), 어디 (dónde), 언제 (cuándo), 얼마 (cuánto).',
    ],
    exampleTranslations: [
      '¿Dónde está la biblioteca?',
      '¿Cuánto cuesta esto?',
      '¿Qué haces el fin de semana?',
    ],
    exercises: [
      { prompt: 'Convierte «먹어요» en pregunta cortés:', explanation: 'Con -요, solo eleva la entonación con signo de interrogación.' },
      { prompt: '¿Qué palabra significa «Cuánto»?', explanation: '얼마 pregunta por precio o cantidad.' },
    ],
    quiz: [
      { prompt: 'Pregunta «¿Dónde está la estación de metro?»:', explanation: '어디 significa «dónde».' },
      { prompt: 'Terminación interrogativa formal que corresponde a -습니다:', explanation: '-습니다 pasa a -습니까? en preguntas formales.' },
      { prompt: '¿Qué significa «뭐 (mwo)»?', options: ['Qué', 'Dónde', 'Quién'], explanation: '뭐 (abreviación de 무엇) significa «qué».' },
    ],
  },
  'ko-articles-prepositions': {
    title: 'Partículas: 은/는, 이/가, 을/를, 에/에서',
    explanation: 'Las partículas coreanas se unen sin espacio detrás del sustantivo y cambian según termine en vocal o en consonante (batchim).',
    rules: [
      'Tema: -은 (tras consonante) / -는 (tras vocal) → 책은, 저는.',
      'Objeto: -을 (tras consonante) / -를 (tras vocal) → 책을, 커피를.',
      'Lugar: -에 para existencia/destino (집에 있어요), -에서 donde ocurre una acción (도서관에서 공부해요).',
    ],
    exampleTranslations: [
      'Estoy aprendiendo coreano (vocal + 는, vocal + 를).',
      'Mi amigo va a la escuela (destino → 에).',
      'Almuerzo en el restaurante (acción → 에서).',
    ],
    exercises: [
      { prompt: 'Une la partícula de objeto a «물» (termina en consonante ㄹ):', explanation: 'Los sustantivos terminados en consonante llevan -을: 물을.' },
      { prompt: 'Elige la partícula de lugar: «사무실___ 일해요.» (trabajar en la oficina)', explanation: 'Trabajar es una acción que ocurre allí, así que usa -에서.' },
    ],
    quiz: [
      { prompt: 'Une la partícula de tema a «사과» (termina en vocal ㅏ):', explanation: 'Los sustantivos terminados en vocal llevan -는: 사과는.' },
      { prompt: 'Une la partícula de lugar: «집___ 있어요.» (estar en casa)', explanation: 'La existencia estática (있다) lleva -에.' },
      { prompt: 'Une la partícula de sujeto a «선생님» (consonante ㅁ):', explanation: 'Los sustantivos terminados en consonante llevan -이: 선생님이.' },
    ],
  },
  'ko-common-mistakes': {
    title: 'Niveles de habla y «우리» (nuestro)',
    explanation: 'El coreano cuida la cortesía social: usa -요/-세요 con personas desconocidas y nota cómo se dice «nuestro» en lugar de «mi».',
    rules: [
      'Mantén -요 con desconocidos o mayores (quitar -요 es habla informal 반말).',
      'Se dice «우리 회사» (nuestra empresa) o «우리 집» (nuestra casa) incluso al hablar de lo propio.',
      'Distingue 에 y 에서: «한국에 살아요» (vivir = estado) vs. «카페에서 만나요» (quedar = acción).',
    ],
    exampleTranslations: [
      'Mi/nuestro profesor es muy amable (우리).',
      'Expresión cortés en público.',
      'El verbo de acción «encontrarse» usa -에서.',
    ],
    exercises: [
      { prompt: '¿Cómo se dice con naturalidad «mi familia» en coreano?', explanation: '우리 가족 («nuestra familia») es la expresión natural.' },
      { prompt: '¿Qué terminación es segura y cortés con gente nueva?', explanation: 'El estilo cortés -아요/-어요 es respetuoso y cercano.' },
    ],
    quiz: [
      { prompt: '¿Qué pasa si quitas -요 al hablar con un desconocido?', options: ['Se vuelve habla informal (banmal) y puede sonar descortés', 'Se vuelve muy formal', 'Cambia a pasado'], explanation: 'Omitir -요 lo convierte en 반말 informal.' },
      { prompt: 'Completa: «호텔___ 자요.» (dormir en el hotel — acción)', explanation: 'Dormir es una acción que ocurre en el hotel → 에서.' },
      { prompt: '¿Qué significa literalmente «우리»?', options: ['Nosotros / nuestro', 'Ellos', 'Usted'], explanation: '우리 significa «nosotros/nuestro».' },
    ],
  },
};
