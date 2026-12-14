import type { GrammarLessonLocale } from '../../../types/lexora';

export const IT_GRAMMAR_LOCALE: Record<string, GrammarLessonLocale> = {
  'en-parts-of-speech': {
    title: 'Nomi, verbi e aggettivi',
    explanation: 'Ogni frase inglese si basa su nomi (persone, luoghi, cose), verbi (azioni o stati) e aggettivi (parole che descrivono i nomi).',
    rules: [
      'Gli aggettivi precedono quasi sempre il nome (a green book, non a book green).',
      'I nomi regolari aggiungono -s o -es al plurale (book → books, bus → buses).',
      'Con he, she o it al presente semplice, il verbo prende di solito la -s (she reads).',
    ],
    exampleTranslations: ['Nome (teacher), aggettivo (friendly), verbo (writes).', 'Nome plurale preceduto dall’aggettivo.', 'Il verbo alla 3ª persona singolare aggiunge -s.'],
    exercises: [
      { prompt: 'Qual è l’aggettivo in «a quiet library»?', explanation: '«Quiet» descrive il nome «library», quindi è un aggettivo.' },
      { prompt: 'Scegli il verbo corretto: «Daniel ___ coffee every morning.»', explanation: 'Al presente semplice con soggetto singolare di 3ª persona (Daniel), aggiungi -s: «drinks».' },
    ],
    quiz: [
      { prompt: 'Seleziona l’ordine naturale delle parole:', explanation: 'In inglese gli aggettivi precedono i nomi.' },
      { prompt: 'Quale parola è un verbo in «They study together»?', explanation: '«Study» esprime l’azione della frase.' },
      { prompt: 'Completa: «My colleague ___ helpful notes.»', explanation: 'Il soggetto singolare «My colleague» richiede «shares».' },
    ],
  },
  'en-tenses': {
    title: 'Present Simple vs. Past Simple',
    explanation: 'Usa il Present Simple per abitudini e fatti, e il Past Simple per azioni concluse in un momento passato.',
    rules: [
      'I verbi regolari al Past Simple terminano in -ed (work → worked).',
      'I verbi irregolari comuni cambiano forma (go → went, see → saw, buy → bought).',
      'Usa «did» per le domande al passato e «didn’t» + forma base per le negazioni.',
    ],
    exampleTranslations: ['Present Simple per un’abitudine quotidiana.', 'Past Simple con -ed per un evento concluso.', 'Forma passata irregolare di «go».'],
    exercises: [
      { prompt: 'Scegli la forma passata: «Yesterday she ___ a new notebook.»', explanation: '«Buy» è irregolare e il suo passato è «bought».' },
      { prompt: 'Scegli la frase negativa corretta:', explanation: 'Dopo «didn’t» si usa sempre il verbo base («go»).' },
    ],
    quiz: [
      { prompt: 'Completa: «Every morning he ___ a cup of tea.»', explanation: '«Every morning» indica un’abitudine presente.' },
      { prompt: 'Completa: «Last week we ___ our project early.»', explanation: '«Last week» indica un evento passato concluso.' },
      { prompt: 'Quale verbo è irregolare al Past Simple?', explanation: '«Saw» è il passato irregolare di «see».' },
    ],
  },
  'en-sentence-formation': {
    title: 'Ordine Soggetto–Verbo–Oggetto',
    explanation: 'Le frasi affermative inglesi seguono un ordine rigoroso Soggetto + Verbo + Oggetto (SVO), con il tempo alla fine o all’inizio.',
    rules: [
      'Includi sempre un soggetto esplicito (anche «it» per il meteo: «It is sunny»).',
      'Metti il verbo subito dopo il soggetto e l’oggetto dopo il verbo.',
      'Espressioni di tempo come «today» o «tomorrow» vanno naturalmente alla fine.',
    ],
    exampleTranslations: ['Soggetto (Maya) + Verbo (reads) + Oggetto (Spanish books).', 'Il soggetto neutro «It» è obbligatorio.', 'Espressione temporale collocata alla fine.'],
    exercises: [
      { prompt: 'Ordina in modo naturale: (tea / drinks / he / green)', explanation: 'Soggetto (He) + Verbo (drinks) + Oggetto (green tea).' },
      { prompt: 'Quale frase è grammaticalmente completa?', explanation: 'Le frasi inglesi richiedono un soggetto («It»).' },
    ],
    quiz: [
      { prompt: 'Scegli l’ordine SVO corretto:', explanation: 'Soggetto (She) + Verbo (bought) + Oggetto (a ticket).' },
      { prompt: 'Dove vanno di solito gli avverbi di tempo come «yesterday»?', options: ['Tra verbo e oggetto', 'Alla fine o all’inizio', 'Tra aggettivo e nome'], explanation: 'Le espressioni di tempo vanno alla fine o all’inizio della frase.' },
      { prompt: 'Completa: «___ is very quiet in the library.»', explanation: 'Il soggetto neutro singolare «It» si abbina a «is».' },
    ],
  },
  'en-question-formation': {
    title: 'Domande con Do/Does e Wh-',
    explanation: 'L’inglese forma la maggior parte delle domande sì/no mettendo un ausiliare (do, does, is, can) prima del soggetto.',
    rules: [
      'Usa «Do» con I/you/we/they e «Does» con he/she/it (+ forma base).',
      'Con «be» (is/are) o «can», inverti semplicemente verbo e soggetto.',
      'Le parole interrogative (Where, What, When, Why, How) vanno all’inizio.',
    ],
    exampleTranslations: ['Domanda sì/no con «Do».', 'Parola Wh- + does + soggetto + verbo base.', 'Inversione con «be».'],
    exercises: [
      { prompt: 'Scegli la domanda corretta:', explanation: 'Con «you» si usa «do»: «Where do you live?».' },
      { prompt: 'Completa: «___ she work in this office?»', explanation: 'La 3ª persona singolare «she» con «work» prende «Does».' },
    ],
    quiz: [
      { prompt: 'Seleziona la forma interrogativa corretta:', explanation: 'Dopo «Does», usa il verbo base «like» senza -s.' },
      { prompt: 'Quale parola chiede un luogo?', explanation: '«Where» significa «dove».' },
      { prompt: 'Completa: «___ this seat free?»', explanation: 'Senza verbo d’azione, inverti «Is» prima di «this seat».' },
    ],
  },
  'en-articles-prepositions': {
    title: 'A / An / The e In / On / At',
    explanation: 'Gli articoli chiariscono se un nome è generico o specifico, mentre le preposizioni (in, on, at) collocano tempo e luogo.',
    rules: [
      'Usa «a» davanti a suono consonantico e «an» davanti a suono vocalico (an hour).',
      'Usa «the» quando chi parla e chi ascolta sanno a cosa ci si riferisce.',
      'Tempo: AT ore esatte (at 9:00), ON giorni/date (on Monday), IN mesi/anni/parti del giorno (in July).',
    ],
    exampleTranslations: ['«An» prima di suono vocalico, «a» prima di consonantico.', '«At» per l’ora, «on» per il giorno della settimana.', '«In» per spazi chiusi.'],
    exercises: [
      { prompt: 'Scegli l’articolo: «She waited for ___ hour.»', explanation: '«Hour» inizia con suono vocalico (/aʊər/), quindi richiede «an».' },
      { prompt: 'Completa: «Our flight leaves ___ Friday.»', explanation: 'I giorni della settimana usano «on».' },
    ],
    quiz: [
      { prompt: 'Scegli la combinazione corretta: «___ airport is busy ___ morning.»', explanation: 'Aeroporto specifico («The») e parte del giorno («in the morning»).' },
      { prompt: 'Quale usa «at»?', options: ['Monday', '7:30 PM', 'August'], explanation: 'Gli orari esatti usano sempre «at».' },
      { prompt: 'Scegli l’articolo: «He ordered ___ espresso.»', explanation: '«Espresso» inizia con vocale → «an espresso».' },
    ],
  },
  'en-common-mistakes': {
    title: 'Nomi non numerabili e doppia negazione',
    explanation: 'Due errori frequenti sono rendere plurali i nomi non numerabili (information, advice) e usare due negazioni nella stessa frase.',
    rules: [
      'Nomi come «information», «advice», «luggage» e «homework» non prendono mai -s.',
      'Usa «much» o «some» con i non numerabili, mai «many».',
      'Usa una sola parola negativa per proposizione («I don’t have any time»).',
    ],
    exampleTranslations: ['Non dire mai «advices».', '«Luggage» è non numerabile.', 'Abbina «didn’t» ad «anyone», non «no one».'],
    exercises: [
      { prompt: 'Quale frase è corretta?', explanation: '«Homework» è non numerabile: niente plurale né «a».' },
      { prompt: 'Correggi: «We don’t need ___ receipts.»', explanation: 'Dopo una negazione («don’t need»), usa «any».' },
    ],
    quiz: [
      { prompt: 'Scegli la frase naturale:', explanation: '«Information» è non numerabile in inglese.' },
      { prompt: 'Scegli la frase corretta:', explanation: 'Evita la doppia negazione e usa «doesn’t» con «he».' },
      { prompt: 'Quale nome è numerabile?', explanation: 'Puoi contare i biglietti (one ticket, two tickets).' },
    ],
  },

  'es-parts-of-speech': {
    title: 'Genere e accordo degli aggettivi',
    explanation: 'In spagnolo ogni nome è maschile o femminile e gli aggettivi concordano in genere e numero.',
    rules: [
      'I nomi in -o sono di solito maschili (el libro); quelli in -a di solito femminili (la mesa).',
      'Gli aggettivi seguono di norma il nome (un café caliente).',
      'Aggiungi -s alle vocali o -es alle consonanti per formare il plurale.',
    ],
    exampleTranslations: ['Il libro interessante (maschile singolare).', 'Le mele rosse (femminile plurale).', 'Un ufficio moderno (femminile singolare).'],
    exercises: [
      { prompt: 'Accorda l’aggettivo: «la chaqueta ___» (rosso / rojo)', explanation: '«Chaqueta» è femminile singolare → «roja».' },
      { prompt: 'Metti al plurale: «el boleto barato»', explanation: 'Articolo, nome e aggettivo prendono la -s.' },
    ],
    quiz: [
      { prompt: 'Completa: «Unas naranjas ___» (fresche)', explanation: '«Naranjas» è femminile plurale → «frescas».' },
      { prompt: 'Dove va di solito l’aggettivo in spagnolo?', options: ['Dopo il nome', 'Prima dell’articolo', 'Alla fine del paragrafo'], explanation: 'Gli aggettivi descrittivi seguono normalmente il nome.' },
      { prompt: 'Scegli la frase maschile singolare:', explanation: '«Hotel» è maschile → «el» e «tranquilo».' },
    ],
  },
  'es-tenses': {
    title: 'Presente dei verbi regolari (-ar, -er, -ir)',
    explanation: 'I verbi spagnoli si dividono in tre gruppi (-ar, -er, -ir): togli la desinenza e aggiungi quella della persona.',
    rules: [
      'Per «yo» (io), tutti e tre i gruppi terminano in -o (hablo, como, vivo).',
      'Per «tú» (tu), i verbi in -ar prendono -as e quelli in -er/-ir prendono -es.',
      'Poiché la desinenza indica il soggetto, i pronomi come «yo» si omettono spesso.',
    ],
    exampleTranslations: ['Parlo spagnolo ogni giorno.', 'Bevi caffè la mattina?', 'Viviamo vicino alla stazione.'],
    exercises: [
      { prompt: 'Coniuga «estudiar» per «yo»:', explanation: 'Togli -ar e aggiungi -o: estudio.' },
      { prompt: 'Coniuga «comer» per «tú»:', explanation: 'Per i verbi in -er con «tú», aggiungi -es: comes.' },
    ],
    quiz: [
      { prompt: 'Completa: «Nosotros ___ en la biblioteca.» (leer)', explanation: 'Nosotros prende -emos per -er: leemos.' },
      { prompt: 'Completa: «Ella ___ una carta.» (escribir)', explanation: '3ª persona singolare (-ir) prende -e: escribe.' },
      { prompt: 'Perché «yo» è facoltativo in «Yo hablo»?', options: ['La desinenza -o identifica già «yo»', 'Lo spagnolo non ha pronomi', 'I verbi non cambiano mai'], explanation: 'Le desinenze verbali segnalano chiaramente il soggetto.' },
    ],
  },
  'es-sentence-formation': {
    title: 'Negazione e Ser vs. Estar',
    explanation: 'Lo spagnolo usa due verbi per «essere»: SER (identità, origine, tratti permanenti) ed ESTAR (emozioni, luogo, stati temporanei).',
    rules: [
      'Metti «no» direttamente prima del verbo coniugato per negare.',
      'Usa SER per professioni, nazionalità e tratti stabili (Soy estudiante).',
      'Usa ESTAR per luoghi ed emozioni (Estoy feliz, El hotel está aquí).',
    ],
    exampleTranslations: ['Non ho il biglietto.', 'Lei è insegnante (identità → ser).', 'Siamo molto emozionati (sentimento → estar).'],
    exercises: [
      { prompt: 'Completa: «La estación ___ cerca del parque.»', explanation: 'La posizione usa sempre «estar»: está.' },
      { prompt: 'Rendi negativa: «Comprendo la pregunta.»', explanation: '«No» va sempre subito prima del verbo.' },
    ],
    quiz: [
      { prompt: 'Scegli il verbo giusto: «Yo ___ de México.»', explanation: 'L’origine usa SER (yo soy).' },
      { prompt: 'Scegli il verbo giusto: «Hoy ___ un poco cansado.»', explanation: 'Stati temporanei come la stanchezza usano ESTAR.' },
      { prompt: 'Dove va «no» in una frase negativa?', options: ['Alla fine', 'Direttamente prima del verbo', 'Dopo l’oggetto'], explanation: 'Lo spagnolo mette «no» subito prima del verbo.' },
    ],
  },
  'es-question-formation': {
    title: 'Punto interrogativo capovolto ¿ e interrogativi',
    explanation: 'Le domande spagnole iniziano con ¿ e finiscono con ?, e le parole interrogative portano sempre l’accento (qué, dónde, cómo, cuál).',
    rules: [
      'Inquadra sempre le domande con ¿...?.',
      'Le domande sì/no mantengono l’ordine normale con intonazione ascendente.',
      'Parole chiave: ¿Qué? (che cosa), ¿Dónde? (dove), ¿Cómo? (come), ¿Cuánto? (quanto).',
    ],
    exampleTranslations: ['Parli spagnolo?', 'Dov’è il bagno?', 'Quanto costa questo libro?'],
    exercises: [
      { prompt: 'Quale domanda significa «Di dove sei?»?', explanation: '¿De dónde? significa «Da dove?».' },
      { prompt: 'Seleziona la parola interrogativa accentata correttamente:', explanation: '«Cómo» interrogativo porta l’accento sulla prima o.' },
    ],
    quiz: [
      { prompt: 'Quale punteggiatura apre una domanda spagnola?', explanation: 'Lo spagnolo apre le domande con ¿.' },
      { prompt: 'Completa: «¿___ es el precio?» (Qual è)', explanation: '«¿Cuál es el precio?» chiede il prezzo.' },
      { prompt: 'Lo spagnolo richiede un ausiliare come «do»?', options: ['Sì, sempre', 'No, bastano intonazione o ordine verbo-soggetto', 'Solo al passato'], explanation: 'Lo spagnolo non usa l’ausiliare «do».' },
    ],
  },
  'es-articles-prepositions': {
    title: 'Articoli determinativi e contrazioni (al, del)',
    explanation: 'Gli articoli determinativi sono el, la, los, las. Quando «a» o «de» incontrano «el», si contraggono.',
    rules: [
      'a + el si contrae sempre in «al» (Voy al aeropuerto).',
      'de + el si contrae sempre in «del» (cerca del parque).',
      'Usa «por» per scambio/durata e «para» per destinazione o destinatario.',
    ],
    exampleTranslations: ['Andiamo al ristorante (a + el → al).', 'La mappa del museo (de + el → del).', 'Questo regalo è per te (destinatario → para).'],
    exercises: [
      { prompt: 'Completa: «Llegamos ___ hotel a las tres.» (a + el)', explanation: 'a + el deve contrarsi in «al».' },
      { prompt: 'Completa: «Gracias ___ tu ayuda.»', explanation: '«Gracias por» esprime gratitudine per qualcosa.' },
    ],
    quiz: [
      { prompt: 'Cosa diventa «de + el»?', explanation: 'de + el si contrae in «del».' },
      { prompt: 'Scegli l’articolo femminile plurale:', explanation: '«Las» è femminile plurale.' },
      { prompt: 'Completa: «El tren sale ___ Madrid.» (destinazione)', explanation: 'Le destinazioni usano «para».' },
    ],
  },
  'es-common-mistakes': {
    title: 'Gustar e falsi amici',
    explanation: 'Il verbo «gustar» funziona al contrario rispetto a «piacere/amare» (la cosa gradita è il soggetto) e alcune parole simili all’italiano cambiano significato.',
    rules: [
      'Di’ «Me gusta el café» (il caffè mi piace), NON «Yo gusto café».',
      'Usa «gustan» se ciò che piace è plurale (Me gustan los libros).',
      '«Librería» significa libreria (negozio), mentre «biblioteca» significa biblioteca!',
    ],
    exampleTranslations: ['Mi piace la musica (singolare → gusta).', 'Mi piacciono le mele (plurale → gustan).', 'Studio in biblioteca (non librería).'],
    exercises: [
      { prompt: 'Completa: «Me ___ los viajes.»', explanation: '«Los viajes» è plurale → «gustan».' },
      { prompt: 'Dove si prendono in prestito libri gratis?', explanation: '«Biblioteca» = biblioteca; «librería» = libreria.' },
    ],
    quiz: [
      { prompt: 'Come si dice «Mi piace il tè»?', explanation: 'Singolare «el té» usa «Me gusta el té».' },
      { prompt: 'Cosa significa davvero «embarazada»?', options: ['imbarazzata', 'incinta', 'emozionata'], explanation: '«Embarazada» è un falso amico che significa incinta.' },
      { prompt: 'Completa: «¿Te ___ las clases?»', explanation: 'Soggetto plurale «las clases» richiede «gustan».' },
    ],
  },

  'fr-parts-of-speech': {
    title: 'Genere dei nomi e posizione dell’aggettivo',
    explanation: 'I nomi francesi sono maschili (le/un) o femminili (la/une) e gli aggettivi concordano in genere e numero.',
    rules: [
      'La maggior parte degli aggettivi forma il femminile aggiungendo -e (grand → grande).',
      'La maggior parte segue il nome (un livre intéressant), tranne alcuni brevi comuni (petit, grand, bon, beau).',
      'Il plurale aggiunge generalmente -s (spesso muta).',
    ],
    exampleTranslations: ['«Petite» precede il nome femminile «tasse».', 'Aggettivo descrittivo dopo il nome.', 'Nome plurale e aggettivo concordato.'],
    exercises: [
      { prompt: 'Scegli la forma femminile: «une chemise ___» (vert)', explanation: '«Chemise» è femminile → verte.' },
      { prompt: 'Quale aggettivo va PRIMA del nome?', explanation: 'Aggettivi brevi e frequenti come «bon» precedono il nome.' },
    ],
    quiz: [
      { prompt: 'Completa: «Un ___ hôtel» (grand)', explanation: '«Hôtel» è maschile singolare → «grand».' },
      { prompt: 'Completa: «Des pommes ___» (frais → femminile plurale)', explanation: 'Femminile plurale di «frais» è «fraîches».' },
      { prompt: 'Qual è l’articolo indeterminativo femminile?', explanation: '«Une» indica un nome femminile singolare.' },
    ],
  },
  'fr-tenses': {
    title: 'Presente -ER e Passé Composé',
    explanation: 'Quasi tutti i verbi francesi finiscono in -er (parler, manger). Per il passato si usa il passé composé (avoir/être + participio).',
    rules: [
      'Desinenze presente -er: je -e, tu -es, il/elle -e, nous -ons, vous -ez, ils/elles -ent.',
      'Passé composé con avoir: J’ai parlé (Ho parlato).',
      'Verbi di movimento come aller e arriver usano être: Je suis arrivé(e).',
    ],
    exampleTranslations: ['Presente di parler.', 'Passé composé con avoir.', 'Passé composé con être.'],
    exercises: [
      { prompt: 'Coniuga «parler» per «vous»:', explanation: '«Vous» prende sempre -ez al presente: parlez.' },
      { prompt: 'Completa il passato: «J’___ mangé une pomme.»', explanation: '«Manger» usa l’ausiliare «avoir»: J’ai mangé.' },
    ],
    quiz: [
      { prompt: 'Completa: «Ils ___ à la bibliothèque.» (étudier)', explanation: '3ª persona plurale (-er) prende -ent: étudient.' },
      { prompt: 'Quale verbo usa «être» al passé composé?', explanation: 'Verbi di movimento come «arriver» usano «être».' },
      { prompt: 'Participio passato di «parler»:', explanation: 'I verbi in -er formano il participio in -é.' },
    ],
  },
  'fr-sentence-formation': {
    title: 'Negazione con Ne ... Pas',
    explanation: 'La negazione francese circonda il verbo coniugato: «ne» prima del verbo e «pas» subito dopo.',
    rules: [
      'Davanti a vocale o h muta, «ne» diventa «n’» (Je n’ai pas).',
      'Dopo un verbo negativo, un/une/des diventano «de» o «d’».',
      'Al passé composé, ne...pas circonda l’ausiliare (Je n’ai pas vu).',
    ],
    exampleTranslations: ['Non lo so.', '«Ne» diventa «n’» davanti ad «aime».', 'Il partitivo diventa «de» dopo la negazione.'],
    exercises: [
      { prompt: 'Rendi negativa: «Je comprends.»', explanation: 'Metti «ne» prima e «pas» dopo il verbo.' },
      { prompt: 'Scegli la contrazione corretta: «Il ___ a pas de carte.»', explanation: '«Ne» si contrae in «n’» davanti a vocale «a».' },
    ],
    quiz: [
      { prompt: 'Seleziona la frase negativa corretta:', explanation: 'Usa n’ prima di «ai» e «d’» dopo «pas» davanti a vocale.' },
      { prompt: 'Dove si trova «pas» in «Tu ne parles pas»?', options: ['Prima di «tu»', 'Dopo il verbo coniugato', 'Prima di «ne»'], explanation: '«Pas» segue il verbo coniugato.' },
      { prompt: 'Nega «J’ai compris»:', explanation: 'ne...pas circonda l’ausiliare «ai».' },
    ],
  },
  'fr-question-formation': {
    title: 'Est-ce que e inversione',
    explanation: 'Il francese ha tre modi per fare domande: intonazione ascendente (informale), «Est-ce que» (standard) e inversione verbo-soggetto (formale).',
    rules: [
      'Metti «Est-ce que» all’inizio di qualsiasi affermazione per renderla domanda.',
      'Davanti a il/elle/on diventa «est-ce qu’».',
      'Parole utili: Où (dove), Quand (quando), Pourquoi (perché), Combien (quanto).',
    ],
    exampleTranslations: ['Domanda standard cortese con Est-ce que.', 'Dov’è la stazione?', 'Quanto costa questo biglietto?'],
    exercises: [
      { prompt: 'Trasforma in domanda standard: «Tu habites ici.»', explanation: 'Metti «Est-ce que» all’inizio della frase.' },
      { prompt: 'Quale parola significa «Dove»?', explanation: '«Où» (con accento grave) significa «Dove».' },
    ],
    quiz: [
      { prompt: 'Chiedi «Quanto costa?»:', explanation: '«Combien» chiede prezzo o quantità.' },
      { prompt: 'Completa: «Est-ce ___ elle travaille ici ?»', explanation: '«Que» si contrae in «qu’» davanti a «elle».' },
      { prompt: 'Che registro è «Parlez-vous français ?» (inversione)?', options: ['Cortese / formale', 'Gergale', 'Scorretto'], explanation: 'L’inversione è standard nel francese cortese e formale.' },
    ],
  },
  'fr-articles-prepositions': {
    title: 'Articoli partitivi (du, de la, de l’)',
    explanation: 'Per indicare una quantità indefinita di cibo o bevande («del pane», «dell’acqua»), il francese usa gli articoli partitivi.',
    rules: [
      'du = de + le (maschile): du pain, du café.',
      'de la (femminile): de la soupe.',
      'de l’ (davanti a vocale o h muta): de l’eau.',
    ],
    exampleTranslations: ['Vorrei del caffè, per favore.', 'Beve dell’acqua fresca.', 'Compriamo dell’insalata.'],
    exercises: [
      { prompt: 'Completa: «Tu veux ___ thé ?» (le thé)', explanation: '«Thé» è maschile → «du thé».' },
      { prompt: 'Completa: «Il boit ___ eau.» (l’eau)', explanation: '«Eau» inizia per vocale → «de l’eau».' },
    ],
    quiz: [
      { prompt: 'Scegli il partitivo per «pain» (m.):', explanation: 'Maschile singolare prende «du».' },
      { prompt: 'Cosa succede a «du» in «Je ne veux pas ___ café»?', options: ['Resta «du»', 'Diventa «de»', 'Diventa «des»'], explanation: 'Nelle frasi negative i partitivi diventano «de».' },
      { prompt: 'Scegli l’articolo: «à ___ aéroport» (m., vocale)', explanation: 'Davanti a vocale si usa «à l’».' },
    ],
  },
  'fr-common-mistakes': {
    title: 'Tu vs. Vous e falsi amici',
    explanation: 'Sapere quando usare «tu» o «vous» ed evitare i falsi amici rende il tuo francese naturale ed educato.',
    rules: [
      'Usa «tu» con amici e famiglia; «vous» con estranei, anziani e sul lavoro.',
      '«Attendre» significa «aspettare», NON «partecipare» (assister à).',
      '«Actuellement» significa «attualmente», NON «in realtà» (en fait).',
    ],
    exampleTranslations: ['Richiesta cortese a uno sconosciuto con «vous».', 'Aspetto il treno in stazione (attendre).', 'Attualmente lavoro a Parigi.'],
    exercises: [
      { prompt: 'Come saluti cortesemente alla reception di un hotel?', explanation: 'Usa «vous» nei servizi e in ambito professionale.' },
      { prompt: 'Cosa significa «J’attends un ami»?', options: ['Accompagno un amico.', 'Sto aspettando un amico.', 'Sento un amico.'], explanation: '«Attendre» significa «aspettare».' },
    ],
    quiz: [
      { prompt: 'Cosa significa «actuellement»?', options: ['In realtà', 'Attualmente / ora', 'Esattamente'], explanation: '«Actuellement» significa «attualmente».' },
      { prompt: 'Quale pronome si usa per il «voi» plurale (due o più amici)?', explanation: '«Vous» vale sia per il Lei singolare che per il voi plurale.' },
      { prompt: 'Quale verbo significa «partecipare a una riunione»?', explanation: '«Assister à une réunion» significa partecipare a una riunione.' },
    ],
  },

  'de-parts-of-speech': {
    title: 'Nomi maiuscoli e tre generi',
    explanation: 'In tedesco tutti i nomi iniziano con la lettera maiuscola! Inoltre hanno tre generi: maschile (der), femminile (die) e neutro (das).',
    rules: [
      'Scrivi sempre con la maiuscola tutti i nomi (das Buch, der Kaffee).',
      'Al plurale tutti i nomi usano «die» indipendentemente dal genere singolare (die Bücher).',
      'Impara ogni nuovo nome insieme al suo articolo (der/die/das).',
    ],
    exampleTranslations: ['Il caffè è caldo (maschile).', 'La biblioteca è silenziosa (femminile).', 'Il pane è fresco (neutro).'],
    exercises: [
      { prompt: 'Quale frase rispetta le regole delle maiuscole in tedesco?', explanation: 'I nomi come «Buch» sono sempre maiuscoli.' },
      { prompt: 'Qual è l’articolo determinativo per TUTTI i nomi plurali?', explanation: 'Al nominativo plurale ogni nome usa «die».' },
    ],
    quiz: [
      { prompt: 'Quanti generi grammaticali ha il tedesco?', options: ['Due', 'Tre', 'Quattro'], explanation: 'Maschile (der), femminile (die) e neutro (das).' },
      { prompt: 'Individua il nome: «Wir kaufen heute frisches Brot.»', explanation: '«Brot» è maiuscolo perché è un nome.' },
      { prompt: 'Completa al plurale: «___ Tickets sind hier.»', explanation: 'Il plurale «Tickets» prende «Die».' },
    ],
  },
  'de-tenses': {
    title: 'Presente e passato parlato (Perfekt)',
    explanation: 'Il tedesco usa il presente sia per il presente che per il futuro vicino; nel parlato il passato usa il Perfekt (haben/sein + participio in ge-).',
    rules: [
      'Desinenze presente: ich -e, du -st, er/sie/es -t, wir/sie -en, ihr -t.',
      'Il Perfekt mette haben/sein in posizione 2 e il participio passato alla fine.',
      'Molti participi passati iniziano con ge- (gemacht, gelernt).',
    ],
    exampleTranslations: ['Oggi studio tedesco.', 'Ieri ho comprato un libro (participio alla fine).', 'Il verbo di movimento «gehen» usa «sein».'],
    exercises: [
      { prompt: 'Coniuga «trinken» per «du»:', explanation: '«Du» prende -st: du trinkst.' },
      { prompt: 'Dove va il participio passato nel Perfekt?', options: ['Subito dopo il soggetto', 'Alla fine della frase', 'Prima di haben'], explanation: 'Il participio passato si sposta alla fine.' },
    ],
    quiz: [
      { prompt: 'Completa: «Er ___ in Berlin.» (wohnen)', explanation: '«Er» prende -t: wohnt.' },
      { prompt: 'Completa: «Ich ___ Kaffee getrunken.»', explanation: '«Trinken» usa «haben» → Ich habe.' },
      { prompt: 'Participio passato di «lernen»:', explanation: 'I verbi regolari formano ge- + radice + -t: gelernt.' },
    ],
  },
  'de-sentence-formation': {
    title: 'La regola V2 (verbo in seconda posizione)',
    explanation: 'Nelle frasi affermative tedesche, il verbo coniugato DEVE occupare sempre il secondo posto grammaticale, qualunque cosa inizi la frase.',
    rules: [
      'Ordine normale: Soggetto (1) + Verbo (2) + Resto.',
      'Se inizia un complemento di tempo o luogo (1), il Verbo resta in (2) e il Soggetto passa in (3).',
      'Non mettere mai due elementi prima del verbo coniugato.',
    ],
    exampleTranslations: ['Soggetto (1) + Verbo (2).', 'Tempo (1) + Verbo (2) + Soggetto (3).', '«haben» rimane in posizione 2.'],
    exercises: [
      { prompt: 'Inizia con «Morgen» (domani):', explanation: 'Il verbo «gehe» deve rimanere al secondo posto.' },
      { prompt: 'Quale elemento è in posizione 2 in «Jetzt verstehe ich das»?', explanation: 'Il verbo coniugato «verstehe» è al 2° posto.' },
    ],
    quiz: [
      { prompt: 'Scegli la frase tedesca valida:', explanation: 'La regola V2 richiede «trinke» subito dopo «Heute».' },
      { prompt: 'Dove va di solito «nicht» per negare l’intera frase?', options: ['Posizione 1', 'Verso la fine (prima di infiniti/participi)', 'Prima del soggetto'], explanation: '«Nicht» si colloca verso la fine dopo oggetti/pronomi.' },
      { prompt: 'Ordina: (im Park / wir / gehen / spazieren)', explanation: 'Soggetto + verbo «gehen» + luogo + infinito.' },
    ],
  },
  'de-question-formation': {
    title: 'W-Fragen e Ja/Nein-Fragen',
    explanation: 'Le domande tedesche iniziano con una parola W- (verbo al 2° posto) oppure direttamente con il verbo al 1° posto per le domande sì/no.',
    rules: [
      'Domande sì/no: Verbo (1) + Soggetto (2) + Resto? (Sprechen Sie Deutsch?)',
      'Domande W-: Parola W- (1) + Verbo (2) + Soggetto (3)? (Woher kommst du?)',
      'Parole W-: Wer (chi), Was (cosa), Wo (dove), Wann (quando), Wie (come).',
    ],
    exampleTranslations: ['La domanda sì/no inizia con il verbo.', 'Dov’è la stazione?', 'Quanto costa questa giacca?'],
    exercises: [
      { prompt: 'Chiedi «Hai tempo?»:', explanation: 'Le domande sì/no iniziano con il verbo: «Hast du Zeit?».' },
      { prompt: 'Quale parola W- significa «Quando»?', explanation: '«Wann» chiede il momento.' },
    ],
    quiz: [
      { prompt: 'Completa: «___ heißt du?» (Come ti chiami?)', explanation: 'In tedesco si chiede letteralmente «Come ti chiami?»: «Wie heißt du?».' },
      { prompt: 'In «Wo arbeitet Anna?», in che posizione è «arbeitet»?', options: ['Prima', 'Seconda', 'Ultima'], explanation: 'Parola W- è 1ª, verbo è 2°.' },
      { prompt: 'Domanda cortese: «___ Sie mir helfen?»', explanation: 'Il «Sie» formale usa il verbo al plurale: «Können».' },
    ],
  },
  'de-articles-prepositions': {
    title: 'Nominativo vs. Accusativo (der → den)',
    explanation: 'Quando un nome maschile è oggetto diretto della frase, il suo articolo cambia da «der/ein» a «den/einen».',
    rules: [
      'Nominativo = il soggetto che compie l’azione (Der Mann trinkt).',
      'Accusativo = l’oggetto diretto che riceve l’azione (Ich sehe den Mann).',
      'Femminile (die), neutro (das) e plurale (die) restano uguali.',
    ],
    exampleTranslations: ['«Der Kaffee» è oggetto → «einen Kaffee».', 'L’oggetto maschile prende «den».', 'Il neutro «das» resta «das».'],
    exercises: [
      { prompt: 'Completa: «Ich kaufe ___ Stadtplan.» (der Stadtplan)', explanation: 'L’oggetto diretto maschile prende «einen».' },
      { prompt: 'Completa: «Sie hat ___ Fahrkarte.» (die Fahrkarte)', explanation: 'Il femminile «die/eine» non cambia all’accusativo.' },
    ],
    quiz: [
      { prompt: 'Quale articolo cambia all’accusativo?', options: ['Maschile (der → den)', 'Femminile (die)', 'Neutro (das)'], explanation: 'Solo il maschile singolare cambia tra nominativo e accusativo.' },
      { prompt: 'Completa: «Ich brauche ___ Reisepass.» (der Reisepass)', explanation: 'Oggetto diretto dopo «brauche» prende «den».' },
      { prompt: 'La preposizione «für» regge sempre l’accusativo: «Das ist für ___ Lehrer.»', explanation: '«Für» richiede l’accusativo → «den Lehrer».' },
    ],
  },
  'de-common-mistakes': {
    title: 'Sie vs. du e «Ich bin heiß»',
    explanation: 'Evita di tradurre alla lettera le sensazioni di temperatura e distingui «Sie» maiuscolo (Lei formale) da «sie» minuscolo.',
    rules: [
      'Di’ «Mir ist heiß/kalt» (Ho caldo/freddo), NON «Ich bin heiß».',
      'Usa «Sie» (sempre maiuscolo!) per il Lei formale, «sie» per lei/loro.',
      'Distingui «wo» (dove), «woher» (da dove) e «wohin» (verso dove).',
    ],
    exampleTranslations: ['Oggi ho freddo (letteralmente «A me è freddo»).', 'Il «Sie» formale va maiuscolo.', 'Da dove viene?'],
    exercises: [
      { prompt: 'Come si dice «Ho freddo»?', explanation: 'Usa il pronome dativo: «Mir ist kalt».' },
      { prompt: 'Chiedi «Dove stai andando?»:', explanation: '«Wohin» indica la destinazione.' },
    ],
    quiz: [
      { prompt: 'Cosa significa «Sie» con la maiuscola?', options: ['lei', 'Lei (formale)', 'esso'], explanation: '«Sie» maiuscolo è sempre il Lei formale.' },
      { prompt: 'Scegli la frase giusta per «Ho caldo»:', explanation: 'Le sensazioni termiche usano «Mir ist ...».' },
      { prompt: '«Woher» chiede:', options: ['Origine (da dove)', 'Posizione attuale', 'Ora'], explanation: '«Woher» significa «da dove».' },
    ],
  },

  'ja-parts-of-speech': {
    title: 'Aggettivi in -i, aggettivi in -na e nomi',
    explanation: 'Gli aggettivi giapponesi si dividono in due gruppi: in -i (terminano in い) e in -na (richiedono な prima di un nome).',
    rules: [
      'Gli aggettivi in -i si legano direttamente al nome (新しい本 — un libro nuovo).',
      'Gli aggettivi in -na prendono な prima del nome (静かな図書館 — una biblioteca silenziosa).',
      'I nomi non cambiano per genere o plurale; il contesto indica la quantità.',
    ],
    exampleTranslations: ['È un caffè delizioso (aggettivo in -i).', 'Mi piacciono i posti tranquilli (aggettivo in -na + な).', 'Ho comprato un quaderno nuovo.'],
    exercises: [
      { prompt: 'Collega «shizuka» (tranquillo, agg. -na) a «heya» (stanza):', explanation: 'Gli aggettivi in -na richiedono な (na) prima di un nome.' },
      { prompt: 'Qual è un aggettivo in -i?', explanation: '«Oishii» termina in -i e modifica direttamente i nomi.' },
    ],
    quiz: [
      { prompt: 'Come mostrano il plurale i nomi giapponesi?', options: ['Aggiungono sempre -s', 'Di solito invariati; il contesto indica il plurale', 'Cambiano l’articolo'], explanation: 'I nomi giapponesi non hanno desinenza plurale obbligatoria.' },
      { prompt: 'Completa: «便利___アプリ» (app pratica, agg. -na)', explanation: 'Gli aggettivi in -na usano な prima dei nomi.' },
      { prompt: 'Cosa viene prima in giapponese?', options: ['Nome poi aggettivo', 'Aggettivo poi nome', 'Verbo poi aggettivo'], explanation: 'I modificatori precedono sempre il nome.' },
    ],
  },
  'ja-tenses': {
    title: 'Presente cortese -masu e passato -mashita',
    explanation: 'I verbi giapponesi hanno due tempi base: non-passato (presente e futuro) e passato. Nel parlato cortese terminano in -ます (-masu).',
    rules: [
      'Non-passato affermativo: -ます (食べます — mangio / mangerò).',
      'Non-passato negativo: -ません (食べません — non mangio).',
      'Passato affermativo: -ました (食べました — ho mangiato); Passato negativo: -ませんでした.',
    ],
    exampleTranslations: ['Bevo caffè ogni mattina.', 'Ieri sono andato alla stazione.', 'Oggi non mangio carne.'],
    exercises: [
      { prompt: 'Volgi «nomimasu» (bere) al passato («ho bevuto»):', explanation: 'Sostituisci -masu con -mashita per il passato cortese.' },
      { prompt: 'Come si dice cortesemente «non sono andato»?', explanation: 'Il passato negativo cortese termina in -masen deshita.' },
    ],
    quiz: [
      { prompt: 'Cosa copre «shimasu»?', options: ['Abitudini presenti e azioni future', 'Solo azioni passate', 'Solo comandi'], explanation: '-masu è non-passato (presente e futuro).' },
      { prompt: 'Completa: «昨日、友達に会い___。» (ho incontrato)', explanation: '«Kinō» (ieri) richiede la desinenza passata -ました.' },
      { prompt: 'Quale desinenza è presente negativo cortese?', explanation: '-ません (-masen) esprime negazione cortese.' },
    ],
  },
  'ja-sentence-formation': {
    title: 'Ordine SOV e «Desu»',
    explanation: 'Il giapponese segue l’ordine Soggetto–Oggetto–Verbo (SOV): il verbo o «desu» sta SEMPRE alla fine della frase.',
    rules: [
      'A è B: [A] は [B] です (Wa segna il tema; desu conclude cortesemente).',
      'Frase d’azione: [Soggetto] は [Oggetto] を [Verbo].',
      'La forma negativa di です è じゃありません / ではありません.',
    ],
    exampleTranslations: ['Sono uno studente.', 'Maya legge un libro (verbo alla fine).', 'Questo non è il mio dizionario.'],
    exercises: [
      { prompt: 'Dove va sempre il verbo principale in giapponese?', options: ['All’inizio', 'Nel mezzo', 'Alla fine'], explanation: 'Il giapponese mette rigorosamente il verbo alla fine (SOV).' },
      { prompt: 'Quale particella segna l’oggetto diretto?', explanation: 'を (pronunciata «o») segna l’oggetto diretto.' },
    ],
    quiz: [
      { prompt: 'Ordina: (飲みます / 水 / を / 私 / は)', explanation: 'Tema + は + Oggetto + を + Verbo.' },
      { prompt: 'Cosa fa «です (desu)»?', options: ['Rende cortesi i predicati nominali', 'Segna le domande', 'Sostituisce gli oggetti'], explanation: 'です conclude cortesemente frasi nominali o aggettivali.' },
      { prompt: 'Forma negativa cortese di «desu»:', explanation: 'じゃありません (o ではありません) nega です.' },
    ],
  },
  'ja-question-formation': {
    title: 'La particella magica か (ka)',
    explanation: 'Formare una domanda cortese in giapponese è facilissimo: aggiungi か (ka) alla fine della frase senza cambiare ordine delle parole!',
    rules: [
      'Affermazione + か = Domanda (学生です → 学生ですか。).',
      'Gli interrogativi (何 nani, どこ doko, いつ itsu, いくら ikura) restano nella posizione della risposta.',
      'Le domande cortesi terminano con 。 perché か segna già la domanda.',
    ],
    exampleTranslations: ['Dov’è la stazione?', 'Quanto costa questo?', 'Capisci il giapponese?'],
    exercises: [
      { prompt: 'Trasforma «Oishii desu» in domanda:', explanation: 'Aggiungi か subito dopo です.' },
      { prompt: 'Quale parola chiede «Quanto costa?»?', explanation: 'いくら (ikura) chiede il prezzo.' },
    ],
    quiz: [
      { prompt: 'Quale particella trasforma un’affermazione cortese in domanda?', explanation: 'か alla fine funge da punto interrogativo parlato.' },
      { prompt: 'Cosa significa «どこ (doko)»?', options: ['Dove', 'Chi', 'Quando'], explanation: 'どこ significa «dove».' },
      { prompt: 'Completa: «お名前は___ですか。» (Qual è il suo nome?)', explanation: '何 (nan prima di desu) chiede «cosa/quale».' },
    ],
  },
  'ja-articles-prepositions': {
    title: 'Particelle chiave: は, に, で, の',
    explanation: 'Il giapponese non ha articoli (il/un). Usa particelle posposte DOPO i nomi per mostrarne il ruolo.',
    rules: [
      'の (no) collega nomi come «di» (私の本 — il mio libro).',
      'に (ni) indica destinazione o ora esatta (東京に行きます / 七時に).',
      'で (de) indica il luogo dell’azione o il mezzo di trasporto (図書館で勉強します / 地下鉄で行きます).',
    ],
    exampleTranslations: ['Leggo un libro in biblioteca (luogo azione → で).', 'Arrivo in ufficio alle 9 (ora e arrivo → に).', 'Cibo giapponese (collegamento → の).'],
    exercises: [
      { prompt: 'Scegli la particella per luogo dell’azione: «レストラン___食べます。»', explanation: 'Il luogo in cui compi un’azione usa で.' },
      { prompt: 'Scegli la particella per destinazione: «空港___行きます。»', explanation: 'La destinazione con 行く (andare) usa に.' },
    ],
    quiz: [
      { prompt: 'Traduci «il mio dizionario»: «私___辞書»', explanation: 'の collega possessore e nome.' },
      { prompt: 'Quale particella segna un’ora esatta come «alle 8:00»?', explanation: 'I momenti precisi nel tempo usano に.' },
      { prompt: 'Mezzo di trasporto: «電車___行きます» (andare in treno)', explanation: 'で indica mezzo o strumento.' },
    ],
  },
  'ja-common-mistakes': {
    title: 'Abusare di «Watashi» e regole di «-san»',
    explanation: 'I principianti ripetono spesso «Watashi wa» in ogni frase o aggiungono «-san» al proprio nome—entrambi suonano innaturali.',
    rules: [
      'Ometti «Watashi wa» quando il contesto mostra chiaramente che parli di te.',
      'Usa «-san» (さん) per gli altri (Tanaka-san), MAI per te stesso!',
      'Distingui に (esistenza: 駅にいます) e で (azioni: 駅で買います).',
    ],
    exampleTranslations: ['Niente «-san» sul tuo nome.', '«-san» cortese aggiunto al nome di un’altra persona.', '«Watashi wa» omesso naturalmente.'],
    exercises: [
      { prompt: 'Come dovrebbe presentarsi Daniel?', explanation: 'Non aggiungere mai -san al tuo nome.' },
      { prompt: 'Quale risposta suona più naturale a «Dove stai andando?»?', explanation: 'Ometti «Watashi wa» quando il soggetto è ovvio.' },
    ],
    quiz: [
      { prompt: 'Puoi chiamarti da solo «Yamada-san»?', options: ['Sì, sempre', 'No, -san è solo per gli altri', 'Solo la sera'], explanation: 'L’onorifico -san si usa per altri, mai per se stessi.' },
      { prompt: 'Scegli la particella giusta: «カフェ___コーヒーを飲みます。»', explanation: 'Bere caffè è un’azione al bar → で.' },
      { prompt: 'Perché «Watashi wa» viene spesso omesso?', options: ['Il giapponese si affida al contesto chiaro', 'È scortese parlare', 'I verbi hanno genere'], explanation: 'Una volta stabilito il tema, viene sottinteso.' },
    ],
  },

  'ko-parts-of-speech': {
    title: 'Verbi descrittivi (aggettivi) e nomi',
    explanation: 'In coreano gli aggettivi si comportano come verbi! Portano direttamente tempo e cortesia senza bisogno di «essere» (이다).',
    rules: [
      'Al dizionario terminano in -다 (좋다 buono, 비싸다 costoso).',
      'Nel parlato cortese si coniugano direttamente: 비싸요 (è costoso), 맛있어요 (è delizioso).',
      'Prima di un nome, la radice prende -ㄴ / -은 (좋은 책 — un buon libro).',
    ],
    exampleTranslations: ['Questo caffè è davvero delizioso.', 'Buongiorno! (좋다 → 좋은 prima del nome)', 'La borsa nuova è un po’ costosa.'],
    exercises: [
      { prompt: 'Quale è già una frase cortese completa?', explanation: '맛있어요 significa «È delizioso» da solo.' },
      { prompt: 'Modifica il nome «사람» (persona) con 좋다 (buono):', explanation: 'Prima di un nome, i temi in consonante aggiungono -은: 좋은 사람.' },
    ],
    quiz: [
      { prompt: 'Gli aggettivi coreani hanno bisogno di «이에요» dopo?', options: ['No, si coniugano come verbi', 'Sì, sempre', 'Solo nelle domande'], explanation: 'Gli aggettivi coreani sono verbi descrittivi.' },
      { prompt: 'Cosa significa «이 책은 싸요»?', options: ['Questo libro è economico.', 'Questo libro è pesante.', 'Leggo un libro.'], explanation: '싸다 → 싸요 significa «è economico».' },
      { prompt: 'Desinenza da dizionario di tutti i verbi e aggettivi coreani:', explanation: 'Le forme base terminano sempre in -다.' },
    ],
  },
  'ko-tenses': {
    title: 'Presente cortese -아요/어요 e passato -았/었어요',
    explanation: 'Il parlato cortese coreano usa -아요/-어요 per il presente e -았어요/-었어요 per il passato in base all’armonia vocalica.',
    rules: [
      'Se l’ultima vocale della radice è ㅏ o ㅗ, aggiungi -아요 (가다 → 가요, 보다 → 봐요).',
      'Per tutte le altre vocali, aggiungi -어요 (먹다 → 먹어요, 읽다 → 읽어요).',
      'I verbi in 하다 diventano sempre 해요 (공부하다 → 공부해요) e 했어요 al passato.',
    ],
    exampleTranslations: ['Studio coreano ogni giorno.', 'Ieri sono andato in aeroporto (가 + 았어요 → 갔어요).', 'Ho mangiato pane la mattina.'],
    exercises: [
      { prompt: 'Coniuga «일하다» (lavorare) al presente cortese:', explanation: 'I verbi in 하다 diventano sempre 해요 → 일해요.' },
      { prompt: 'Coniuga «읽다» (leggere, vocale ㅣ) al presente cortese:', explanation: 'La vocale ㅣ non è ㅏ/ㅗ, quindi aggiungi -어요: 읽어요.' },
    ],
    quiz: [
      { prompt: 'Passato cortese di «먹다» (mangiare):', explanation: 'La vocale ㅓ prende -었어요 → 먹었어요.' },
      { prompt: 'Passato cortese di «공부하다» (studiare):', explanation: 'Il passato di 하다 è sempre 했어요.' },
      { prompt: 'Presente cortese di «오다» (venire, vocale ㅗ):', explanation: 'ㅗ + 아요 si contrae in 와요.' },
    ],
  },
  'ko-sentence-formation': {
    title: 'Ordine SOV e negazione con 안',
    explanation: 'Le frasi coreane finiscono sempre con il verbo o l’aggettivo. Per negare facilmente, metti «안» subito prima del verbo.',
    rules: [
      'Ordine delle parole: Soggetto + Oggetto + Verbo (저는 물을 마셔요).',
      'Metti «안» prima di un verbo semplice (안 가요 — non vado).',
      'Per i verbi Nome+하다, metti «안» tra nome e 하다 (공부 안 해요).',
    ],
    exampleTranslations: ['Bevo tè (Soggetto + Oggetto + Verbo).', 'Oggi non bevo caffè.', 'Domani non lavoro (nome + 안 + 하다).'],
    exercises: [
      { prompt: 'Nega «가요» (andare):', explanation: 'Metti «안» subito prima del verbo: 안 가요.' },
      { prompt: 'Nega «요리해요» (cucinare):', explanation: 'I verbi Nome + 하다 si separano: 요리 안 해요.' },
    ],
    quiz: [
      { prompt: 'Dove si trova il verbo in coreano?', options: ['All’inizio', 'Nel mezzo', 'Alla fine'], explanation: 'Il coreano mette sempre il verbo alla fine (SOV).' },
      { prompt: 'Come si dice «Non mangio mele»?', explanation: '«안» va direttamente prima di 먹어요.' },
      { prompt: 'Copula cortese «è/sono» dopo un nome che finisce in consonante (학생):', explanation: 'I nomi in consonante prendono 이에요 (학생이에요).' },
    ],
  },
  'ko-question-formation': {
    title: 'Intonazione ascendente e -습니까?',
    explanation: 'Nel parlato cortese con -요, affermazioni e domande si scrivono uguali—alza solo il tono alla fine! Nel registro formale, -ㅂ니다 diventa -ㅂ니까?.',
    rules: [
      'Cortese (-요): 가요. (Vado.) → 가요? (Vai?)',
      'Formale: 갑니다. (affermazione) → 갑니까? (domanda)',
      'Interrogativi: 뭐 (cosa), 어디 (dove), 언제 (quando), 얼마 (quanto).',
    ],
    exampleTranslations: ['Dov’è la biblioteca?', 'Quanto costa questo?', 'Cosa fai nel weekend?'],
    exercises: [
      { prompt: 'Trasforma «먹어요» in domanda cortese:', explanation: 'Con -요 basta alzare l’intonazione con il punto interrogativo.' },
      { prompt: 'Quale parola significa «Quanto»?', explanation: '얼마 chiede il prezzo o la quantità.' },
    ],
    quiz: [
      { prompt: 'Chiedi «Dov’è la stazione della metro?»:', explanation: '어디 significa «dove».' },
      { prompt: 'Desinenza interrogativa formale corrispondente a -습니다:', explanation: '-습니다 diventa -습니까? nelle domande formali.' },
      { prompt: 'Cosa significa «뭐 (mwo)»?', options: ['Cosa', 'Dove', 'Chi'], explanation: '뭐 (abbreviazione di 무엇) significa «cosa».' },
    ],
  },
  'ko-articles-prepositions': {
    title: 'Particelle: 은/는, 이/가, 을/를, 에/에서',
    explanation: 'Le particelle coreane si attaccano subito dopo i nomi senza spazi e cambiano se il nome finisce in vocale o consonante (batchim).',
    rules: [
      'Tema: -은 (dopo consonante) / -는 (dopo vocale) → 책은, 저는.',
      'Oggetto: -을 (dopo consonante) / -를 (dopo vocale) → 책을, 커피를.',
      'Luogo: -에 per stato/destinazione (집에 있어요), -에서 per luogo d’azione (도서관에서 공부해요).',
    ],
    exampleTranslations: ['Sto imparando il coreano.', 'Il mio amico va a scuola (destinazione → 에).', 'Pranzo al ristorante (azione → 에서).'],
    exercises: [
      { prompt: 'Aggiungi la particella oggetto a «물» (finisce in consonante ㄹ):', explanation: 'I nomi in consonante prendono -을: 물을.' },
      { prompt: 'Scegli la particella di luogo: «사무실___ 일해요.» (lavorare in ufficio)', explanation: 'Lavorare è un’azione sul posto → -에서.' },
    ],
    quiz: [
      { prompt: 'Aggiungi la particella tema a «사과» (finisce in vocale ㅏ):', explanation: 'I nomi in vocale prendono -는: 사과는.' },
      { prompt: 'Aggiungi la particella di luogo: «집___ 있어요.» (essere a casa)', explanation: 'Esistenza statica (있다) prende -에.' },
      { prompt: 'Aggiungi la particella soggetto a «선생님» (consonante ㅁ):', explanation: 'I nomi in consonante prendono -이: 선생님이.' },
    ],
  },
  'ko-common-mistakes': {
    title: 'Livelli di cortesia e «우리» (nostro)',
    explanation: 'Il coreano valorizza l’armonia sociale: usa -요/-세요 con gli sconosciuti e nota come si dica «nostro» invece di «mio».',
    rules: [
      'Mantieni -요 con sconosciuti o anziani (toglierlo è registro informale 반말).',
      'Si dice «우리 회사» (la nostra azienda) o «우리 집» (la nostra casa) anche per la propria!',
      'Distingui 에 e 에서: «한국에 살아요» (vivere = stato) vs. «카페에서 만나요» (incontrarsi = azione).',
    ],
    exampleTranslations: ['Il mio/nostro insegnante è molto gentile (우리).', 'Espressione cortese in pubblico.', 'Il verbo d’azione «incontrare» usa -에서.'],
    exercises: [
      { prompt: 'Come si dice naturalmente «la mia famiglia» in coreano?', explanation: '우리 가족 («la nostra famiglia») è l’espressione naturale.' },
      { prompt: 'Quale finale è sicuro e cortese con nuove conoscenze?', explanation: 'Il cortese -아요/-어요 è rispettoso e cordiale.' },
    ],
    quiz: [
      { prompt: 'Cosa succede se togli -요 parlando con uno sconosciuto?', options: ['Diventa registro informale (banmal) e può sembrare scortese', 'Diventa molto formale', 'Passa al passato'], explanation: 'Omettere -요 trasforma la frase in 반말 informale.' },
      { prompt: 'Completa: «호텔___ 자요.» (dormire in hotel — azione)', explanation: 'Dormire è un’azione che avviene in hotel → 에서.' },
      { prompt: 'Cosa significa letteralmente «우리»?', options: ['Noi / nostro', 'Loro', 'Tu'], explanation: '우리 significa «noi/nostro».' },
    ],
  },
};
