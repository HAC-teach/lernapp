// Aufgaben zum „Crashkurs: Rezept und Spielanleitung“ (Deutsch, 2. Klasse) – Übung für die Schularbeit.
// Fasst zusammen: Textsorten (Rezepte, Anleitungen), Gliederung (Arbeitsblatt „Tipps für die Schularbeit“, Seite 2)
// und die Grammatik dazu (Imperativ, Vorgangspassiv, Präpositionen). Alle Beispiele und Texte sind selbst geschrieben.
// Fragetypen:
//   mc, tf, order, match, multi, gap – wie in den anderen Lernspielen
//   bauplan  – text = Schlüssel in TEXTE: die Textteile liegen gemischt da und kommen in die Felder des Bauplans
//   gliedern – text = Schlüssel in TEXTE: der Text steht ohne Überschriften da, die Kinder tippen dort, wo ein neuer Teil beginnt
// "info" wird nach dem Beantworten als Erklärung angezeigt. Keine Millionenshow.
// Der „Große Check“ nimmt SPIEL.check zufällige Aufgaben aus jedem Thema.
// Keine Sterne: Jedes Thema und der Große Check ab 80 % = geschafft; alles geschafft = Abschluss-Stempel (SPIEL.stempel, siehe FS.kursHome).

const SPIEL = {
  title: "Crashkurs: Rezept und Spielanleitung",
  key: "schularbeit-rezept-anleitung",
  kapitel: "Für Schularbeiten",
  sub: "Das Wichtigste für die Schularbeit: wie Rezepte und Spielanleitungen aufgebaut sind und welche Grammatik du dafür brauchst.",
  lob: "Perfekt! Du bist bereit für die Schularbeit!",
  check: 2,
  stempel: { oben: "Crashkurs", unten: "Rezept · Spielanleitung", farbe: "#c8372d" }
};

// Bauplan nach dem Arbeitsblatt, je nach Textsorte (TEXTE[…].art):
// k = Schlüssel in TEXTE, name = Name des Teils, h = unterstrichene Zwischenüberschrift, tag = graues Kärtchen,
// liste = Aufzählungspunkte, absaetze = Arbeitsschritte in Absätzen, inline = steht in derselben Zeile wie h, regel = Absatz der Regeln
const BAUPLAN = {
  rezept: [
    { k: "zutaten", name: "Zutaten", h: "Zutaten:", liste: true },
    { k: "material", name: "Material", h: "Material:", liste: true },
    { k: "zubereitung", name: "Zubereitung", h: "Zubereitung:", absaetze: true },
    { k: "schluss", name: "Schlusssatz", tag: "Schlusssatz (ohne Überschrift)" }
  ],
  anleitung: [
    { k: "spieler", name: "Anzahl der Spieler", h: "Anzahl der Spieler:", inline: true },
    { k: "material", name: "Material", h: "Material:", liste: true },
    { k: "ziel", name: "Ziel des Spieles", h: "Ziel des Spieles:" },
    { k: "vorbereitung", name: "Regeln: Vorbereitung", h: "Regeln:", tag: "1. Vorbereitung", regel: true },
    { k: "ablauf", name: "Spielablauf", tag: "2. Spielablauf", regel: true },
    { k: "ende", name: "Spielende", tag: "3. Spielende", regel: true },
    { k: "schluss", name: "Schlusssatz", tag: "Schlusssatz (ohne Überschrift)" }
  ]
};

const TOPICS = [
  { id: "rezept", title: "I. Das Rezept", color: "#c76a14" },
  { id: "anleitung", title: "II. Die Spielanleitung", color: "#c8483b" },
  { id: "gliedern", title: "III. Texte gliedern", color: "#2f8f83" },
  { id: "formen", title: "IV. Vier Formen für Anweisungen", color: "#7a62b8" },
  { id: "imperativ", title: "V. Der Imperativ", color: "#3a86b0" },
  { id: "manform", title: "VI. Die man-Form", color: "#b0417e" },
  { id: "passiv", title: "VII. Das Vorgangspassiv", color: "#5f9a3a" },
  { id: "praep", title: "VIII. Präpositionen", color: "#b8860b" }
];

const QUESTIONS = [
  // ---------- I. Das Rezept ----------
  { topic: "rezept", type: "match", q: "Zu welchem Teil des Rezepts gehört die Zeile?",
    pairs: [
      ["Apfelstrudel", "Titel"],
      ["3 Äpfel", "Zutaten"],
      ["Nudelholz", "Material"],
      ["Danach wird der Teig dünn ausgerollt.", "Zubereitung"],
      ["Guten Appetit!", "Schlusssatz"]
    ],
    info: "Zutaten haben eine Menge, Material sind Küchengeräte, die Zubereitung besteht aus ganzen Sätzen." },
  { topic: "rezept", type: "mc", q: "Was steht bei den Zutaten immer dabei?",
    options: ["die genaue Menge", "das passende Küchengerät", "die Kochzeit", "ein Bild"], answer: 0,
    info: "Zutaten immer mit Menge: 200 g Mehl, 2 Eier, 1 Prise Salz." },
  { topic: "rezept", type: "tf", q: "Beim Material schreibt man auch Mengen dazu, zum Beispiel „2 Schüsseln“.", answer: false,
    info: "Beim Rezept stehen Mengen nur bei den Zutaten. Das Material ist eine Liste der Küchengeräte." },
  { topic: "rezept", type: "mc", q: "Wie schreibt man die Zubereitung?",
    options: ["Schritt für Schritt in der richtigen Reihenfolge, in Absätzen", "als Liste mit Aufzählungspunkten", "in der Vergangenheit", "mit einer Überschrift über jedem Satz"], answer: 0,
    info: "Die Zubereitung besteht aus ganzen Sätzen, der Reihe nach, in Absätzen." },
  { topic: "rezept", type: "multi", q: "Welche Sätze passen in ein Rezept?",
    options: ["Danach werden die Zwiebeln geschnitten.", "Ich finde Zwiebeln eklig.", "Anschließend wird alles 10 Minuten gekocht.", "Gestern kochte meine Tante eine Suppe.", "Zum Schluss wird die Suppe mit Petersilie bestreut."], answers: [0, 2, 4],
    info: "Ein Rezept ist sachlich: keine Meinung („eklig“) und keine Erzählung in der Vergangenheit." },
  { topic: "rezept", type: "mc", q: "In welcher Zeitform schreibt man ein Rezept?",
    options: ["Präsens", "Präteritum", "Perfekt", "Futur"], answer: 0,
    info: "Rezepte stehen im Präsens: Man schneidet … / Die Butter wird geschmolzen." },
  { topic: "rezept", type: "mc", q: "Welche Überschrift hat der Schlusssatz?",
    options: ["keine", "Schluss:", "Ende:", "Schlusssatz:"], answer: 0,
    info: "Der Schlusssatz (z. B. „Guten Appetit!“) steht ohne Überschrift am Ende." },
  { topic: "rezept", type: "gap", q: "Setze abwechslungsreiche Satzanfänge ein.",
    text: "{Zuerst} werden die Eier aufgeschlagen. {Danach} wird der Zucker dazugegeben. {Zum Schluss} wird alles schaumig gerührt.",
    extra: ["Gestern", "Vielleicht"],
    info: "Zuerst – Danach – Anschließend – Zum Schluss: So erkennt man die Reihenfolge, und es wird nicht langweilig." },
  { topic: "rezept", type: "mc", q: "Welche Angabe ist genau genug für ein Rezept?",
    options: ["200 g Mehl", "ein bisschen Mehl", "viel Mehl", "Mehl nach Gefühl"], answer: 0,
    info: "Im Rezept braucht man genaue Mengen, sonst gelingt es nicht." },
  { topic: "rezept", type: "bauplan", text: "muffins", q: "Schoko-Bananen-Muffins: Lege die Textteile in den Bauplan.",
    info: "Titel – Zutaten (mit Mengen) – Material – Zubereitung in Absätzen – Schlusssatz ohne Überschrift." },

  // ---------- II. Die Spielanleitung ----------
  { topic: "anleitung", type: "match", q: "Zu welchem Teil der Spielanleitung gehört die Zeile?",
    pairs: [
      ["2 bis 4 Spieler", "Anzahl der Spieler"],
      ["1 Würfel", "Material"],
      ["Wer zuerst im Ziel ist, gewinnt.", "Ziel des Spieles"],
      ["Zuerst werden die Karten gemischt.", "Vorbereitung"],
      ["Der jüngste Spieler beginnt.", "Spielablauf"],
      ["Das Spiel endet, sobald alle Karten abgelegt sind.", "Spielende"]
    ],
    info: "Vorbereitung = vor dem Spiel, Spielablauf = während des Spiels, Spielende = wann es aus ist." },
  { topic: "anleitung", type: "order", q: "Die Regeln stehen in drei Absätzen. Bring sie in die richtige Reihenfolge.",
    items: ["Vorbereitung", "Spielablauf", "Spielende"],
    info: "Regeln: 1. Vorbereitung – 2. Spielablauf – 3. Spielende." },
  { topic: "anleitung", type: "mc", q: "Was steht beim Material einer Spielanleitung immer dabei?",
    options: ["die Anzahl, z. B. 1 Würfel", "der Preis", "die Farbe der Schachtel", "wo man es kaufen kann"], answer: 0,
    info: "Material immer mit Anzahl: 1 Würfel, 4 Spielfiguren, 32 Karten." },
  { topic: "anleitung", type: "mc", q: "Was steht unter „Ziel des Spieles“?",
    options: ["wer gewinnt", "wie viele mitspielen", "was man braucht", "wie man die Karten mischt"], answer: 0,
    info: "Das Ziel sagt kurz, wer gewinnt: „Wer zuerst …, gewinnt.“" },
  { topic: "anleitung", type: "tf", q: "Die Zwischenüberschriften einer Spielanleitung werden unterstrichen.", answer: true,
    info: "Anzahl der Spieler, Material, Ziel des Spieles und Regeln werden unterstrichen." },
  { topic: "anleitung", type: "mc", q: "Welcher Satz gehört zum Spielablauf?",
    options: ["Der älteste Spieler beginnt und würfelt.", "Zuerst werden die Figuren aufgestellt.", "Das Spiel endet, wenn alle Karten weg sind.", "Wer die meisten Paare hat, gewinnt."], answer: 0,
    info: "Im Spielablauf steht, wer beginnt und was in einem Zug passiert." },
  { topic: "anleitung", type: "multi", q: "Welche Sätze sind sachlich und passen in eine Spielanleitung?",
    options: ["Jeder Spieler bekommt fünf Karten.", "Dieses Spiel ist das coolste überhaupt!", "Wer eine Sechs würfelt, darf noch einmal würfeln.", "Letzten Sonntag habe ich dreimal gewonnen.", "Die Karten werden verdeckt in die Mitte gelegt."], answers: [0, 2, 4],
    info: "Eine Spielanleitung ist sachlich: keine Meinung und keine Erlebnisse." },
  { topic: "anleitung", type: "mc", q: "Welcher Schlusssatz passt zu einer Spielanleitung?",
    options: ["Viel Spaß beim Spielen!", "Guten Appetit!", "Das waren die Regeln.", "Ich gehe jetzt spielen."], answer: 0,
    info: "Ein typischer Schlusssatz: „Viel Spaß beim Spielen!“ – ohne Überschrift." },
  { topic: "anleitung", type: "tf", q: "Eine Spielanleitung schreibt man im Präsens.", answer: true,
    info: "Präsens: Jeder Spieler bekommt … / Der Würfel wird weitergegeben." },
  { topic: "anleitung", type: "bauplan", text: "domino", q: "Domino: Lege die Textteile in den Bauplan.",
    info: "Titel – Anzahl der Spieler – Material – Ziel des Spieles – Regeln (Vorbereitung, Spielablauf, Spielende) – Schlusssatz." },

  // ---------- III. Texte gliedern ----------
  { topic: "gliedern", type: "gliedern", text: "gemuesesuppe", q: "Gemüsesuppe: Wo beginnt ein neuer Teil?",
    info: "Zutaten beginnen mit der ersten Menge, das Material mit dem ersten Küchengerät, die Zubereitung mit „Zuerst …“." },
  { topic: "gliedern", type: "gliedern", text: "obstspiesse", q: "Obstspieße mit Schokosauce: Wo beginnt ein neuer Teil?",
    info: "Achte auf den ersten ganzen Satz: Dort beginnt die Zubereitung. Der Schlusssatz steht ganz am Ende." },
  { topic: "gliedern", type: "gliedern", text: "schnippschnapp", q: "Schnipp-Schnapp: Wo beginnt ein neuer Teil?",
    info: "„Zuerst …“ = Vorbereitung, „… beginnt“ = Spielablauf, „Das Spiel endet …“ = Spielende." },
  { topic: "gliedern", type: "gliedern", text: "zeitungstanz", q: "Zeitungstanz: Wo beginnt ein neuer Teil?",
    info: "Das Ziel sagt, wer gewinnt. Die Regeln beginnen mit „Zu Beginn …“." },
  { topic: "gliedern", type: "mc", q: "Du gliederst ein Rezept. Wo beginnt die Zubereitung?",
    options: ["beim ersten ganzen Satz, z. B. „Zuerst …“", "bei der ersten Mengenangabe", "beim ersten Küchengerät", "bei „Guten Appetit!“"], answer: 0,
    info: "Zutaten und Material sind Listen. Die Zubereitung besteht aus ganzen Sätzen." },
  { topic: "gliedern", type: "match", q: "Spielanleitung gliedern: Woran erkennst du den Teil?",
    pairs: [
      ["„Wer …, gewinnt.“", "Ziel des Spieles"],
      ["„Zu Beginn …“ / „Zuerst …“", "Vorbereitung"],
      ["„… beginnt und …“", "Spielablauf"],
      ["„Das Spiel endet, sobald …“", "Spielende"]
    ],
    info: "Diese Wörter verraten dir, wo ein neuer Teil beginnt." },

  // ---------- IV. Vier Formen für Anweisungen ----------
  { topic: "formen", type: "match", q: "Welche Form hat der Satz?",
    pairs: [
      ["Man schneidet die Gurke.", "man-Form"],
      ["Die Gurke schneiden.", "Infinitiv"],
      ["Die Gurke wird geschnitten.", "Vorgangspassiv"],
      ["Schneide die Gurke!", "Imperativ"]
    ],
    info: "Vier Formen, derselbe Inhalt: man-Form, Infinitiv (Nennform), Vorgangspassiv, Imperativ." },
  { topic: "formen", type: "mc", q: "„Man wäscht den Salat.“ – Wie heißt der Satz im Vorgangspassiv?",
    options: ["Der Salat wird gewaschen.", "Den Salat waschen.", "Wasch den Salat!", "Der Salat wäscht."], answer: 0,
    info: "Vorgangspassiv: werden + Partizip II. Aus „den Salat“ wird „der Salat“." },
  { topic: "formen", type: "mc", q: "Was ist beim Schreiben einer Anleitung wichtig?",
    options: ["Man bleibt bei einer Form.", "Man wechselt in jedem Satz die Form.", "Man schreibt in der Ich-Form.", "Man schreibt nur Fragesätze."], answer: 0,
    info: "Bleib in einem Text bei einer Form, z. B. immer Vorgangspassiv oder immer man-Form." },
  { topic: "formen", type: "multi", q: "Ein Rezept steht in der man-Form. Welche Sätze passen dazu?",
    options: ["Man gibt die Butter in die Pfanne.", "Danach verquirlt man die Eier.", "Die Eier werden gesalzen.", "Rühr die Eier um!", "Zum Schluss streut man Schnittlauch darüber."], answers: [0, 1, 4],
    info: "„werden gesalzen“ ist Vorgangspassiv, „Rühr …!“ ist Imperativ – die passen nicht in ein Rezept in der man-Form." },
  { topic: "formen", type: "mc", q: "„Man rollt den Teig aus.“ – Wie heißt der Satz im Infinitiv?",
    options: ["Den Teig ausrollen.", "Der Teig wird ausgerollt.", "Roll den Teig aus!", "Der Teig rollt aus."], answer: 0,
    info: "Infinitiv = Nennform: Das Verb steht ungebeugt am Ende. Den Teig ausrollen." },
  { topic: "formen", type: "mc", q: "„Man würfelt noch einmal.“ – Wie sagst du es einem Mitspieler im Imperativ?",
    options: ["Würfle noch einmal!", "Noch einmal würfeln.", "Es wird noch einmal gewürfelt.", "Du würfelst noch einmal."], answer: 0,
    info: "Imperativ: Das Verb steht vorne, am Ende ein Rufzeichen. Bei würfeln: Würfle!" },
  { topic: "formen", type: "mc", q: "„Die Äpfel werden geschält. Sie werden in Stücke geschnitten. Gib Zimt dazu! Alles wird 10 Minuten gedünstet.“ Welcher Satz passt nicht zu den anderen?",
    options: ["Gib Zimt dazu!", "Die Äpfel werden geschält.", "Sie werden in Stücke geschnitten.", "Alles wird 10 Minuten gedünstet."], answer: 0,
    info: "Die anderen Sätze stehen im Vorgangspassiv. Richtig wäre: Zimt wird dazugegeben." },
  { topic: "formen", type: "gap", q: "Schreib das Rezept in der man-Form weiter.",
    text: "Zuerst {schält} man die Kartoffeln. Danach {schneidet} man sie in Scheiben. Zum Schluss {brät} man sie in der Pfanne.",
    extra: ["geschält", "schneiden", "brate"],
    info: "man-Form: man + Verb in der 3. Person Einzahl (er/sie/es): man schält, man schneidet, man brät." },

  // ---------- V. Der Imperativ ----------
  { topic: "imperativ", type: "mc", q: "Wo steht das Verb in einem Imperativsatz?",
    options: ["an erster Stelle", "an letzter Stelle", "an zweiter Stelle", "Es fehlt ganz."], answer: 0,
    info: "Im Imperativ steht das Verb vorne: Zieh eine Karte!" },
  { topic: "imperativ", type: "mc", q: "„Du mischst die Karten.“ – Wie heißt der Imperativ?",
    options: ["Misch die Karten!", "Mischst die Karten!", "Gemischt die Karten!", "Du misch die Karten!"], answer: 0,
    info: "Du-Form suchen (du mischst), „du“ und -st weglassen: Misch! (auch: Mische!)" },
  { topic: "imperativ", type: "match", q: "Bilde den Imperativ für eine Person.",
    pairs: [
      ["nehmen", "Nimm!"],
      ["lesen", "Lies!"],
      ["geben", "Gib!"],
      ["warten", "Warte!"],
      ["fahren", "Fahr!"]
    ],
    info: "e wird zu i (nimm, lies, gib), der Umlaut fällt weg (fahr), bei -t bleibt das -e (warte)." },
  { topic: "imperativ", type: "mc", q: "Mehrere Spieler: „Ihr legt die Karten ab.“ – Wie heißt der Imperativ?",
    options: ["Legt die Karten ab!", "Legen die Karten ab!", "Leg ihr die Karten ab!", "Ihr legt die Karten ab!"], answer: 0,
    info: "Für mehrere Personen: ihr-Form ohne „ihr“: Legt die Karten ab!" },
  { topic: "imperativ", type: "tf", q: "Am Ende eines Imperativsatzes steht meist ein Rufzeichen.", answer: true,
    info: "Aufforderungen enden meist mit „!“." },
  { topic: "imperativ", type: "multi", q: "Welche Sätze stehen im Imperativ?",
    options: ["Zieh eine Karte!", "Du ziehst eine Karte.", "Würfelt der Reihe nach!", "Eine Karte wird gezogen.", "Stell deine Figur auf das Startfeld!"], answers: [0, 2, 4],
    info: "Imperativ: Verb vorne, kein „du“ oder „ihr“, am Ende ein Rufzeichen." },
  { topic: "imperativ", type: "mc", q: "Mit „bitte“ wird der Imperativ höflicher. Welcher Satz ist richtig?",
    options: ["Gib mir bitte den Würfel!", "Gibst bitte mir den Würfel!", "Bitte geben mir den Würfel!", "Bitte du gibst den Würfel!"], answer: 0,
    info: "„bitte“ kommt dazu, der Imperativ bleibt gleich: Gib mir bitte den Würfel!" },
  { topic: "imperativ", type: "gap", q: "Schreib die Spielanleitung im Imperativ.",
    text: "{Mische} die Karten! {Verteile} an jeden Spieler fünf Karten! {Lege} den Rest verdeckt in die Mitte!",
    extra: ["Gemischt", "Verteilen", "Legst"],
    info: "Imperativ für eine Person: Mische! Verteile! Lege! (auch kurz: Misch! Leg!)" },
  { topic: "imperativ", type: "mc", q: "„Du sammelst die Karten ein.“ – Wie heißt der Imperativ?",
    options: ["Sammle die Karten ein!", "Sammelst die Karten ein!", "Gesammelt die Karten ein!", "Du sammle die Karten ein!"], answer: 0,
    info: "Verben auf -eln: sammeln → Sammle! (so auch: würfeln → Würfle!)" },

  // ---------- VI. Die man-Form ----------
  { topic: "manform", type: "mc", q: "Wer ist mit „man“ in einer Anleitung gemeint?",
    options: ["jeder, der die Anleitung liest", "nur ein Mann", "nur der Spielleiter", "nur ich selbst"], answer: 0,
    info: "„man“ steht für irgendeine Person – also für jeden, der die Anleitung benutzt." },
  { topic: "manform", type: "mc", q: "„Leg die Butter in die Pfanne!“ – Wie heißt der Satz in der man-Form?",
    options: ["Man legt die Butter in die Pfanne.", "Man lege die Butter in die Pfanne.", "Man legen die Butter in die Pfanne.", "Die Butter wird in die Pfanne gelegt."], answer: 0,
    info: "man + Verb wie bei er/sie/es: er legt → man legt. Aus dem Rufzeichen wird ein Punkt." },
  { topic: "manform", type: "mc", q: "„Das Gemüse wird gewaschen.“ – Wie heißt der Satz in der man-Form?",
    options: ["Man wäscht das Gemüse.", "Man wascht das Gemüse.", "Man waschen das Gemüse.", "Man gewaschen das Gemüse."], answer: 0,
    info: "Aus dem Passiv „wird gewaschen“ wird „man wäscht“ – mit ä wie bei er wäscht." },
  { topic: "manform", type: "match", q: "Bilde die man-Form.",
    pairs: [
      ["nehmen", "man nimmt"],
      ["lesen", "man liest"],
      ["schlagen", "man schlägt"],
      ["warten", "man wartet"]
    ],
    info: "Das Verb steht wie bei er/sie/es: er nimmt, er liest, er schlägt, er wartet." },
  { topic: "manform", type: "mc", q: "Welche Wortstellung ist richtig?",
    options: ["Dann zieht man eine Karte.", "Dann man zieht eine Karte.", "Man dann zieht eine Karte.", "Dann zieht eine Karte man."], answer: 0,
    info: "Nach „Zuerst“, „Dann“ oder „Danach“ kommt zuerst das Verb, dann „man“." },
  { topic: "manform", type: "tf", q: "Ein Satz in der man-Form endet mit einem Punkt, nicht mit einem Rufzeichen.", answer: true,
    info: "Die man-Form ist ein Aussagesatz. Das Rufzeichen gehört zum Imperativ." },
  { topic: "manform", type: "gap", q: "„man“ oder „Mann“? Setze richtig ein.",
    text: "{Man} braucht zwei Spieler. Der {Mann} mit dem Würfel beginnt. Danach würfelt {man} reihum.",
    info: "man = irgendwer (am Satzanfang groß: Man). der Mann = eine männliche Person." },
  { topic: "manform", type: "mc", q: "„Schenk den Tee ein!“ – Wie heißt der Satz in der man-Form?",
    options: ["Man schenkt den Tee ein.", "Man einschenkt den Tee.", "Man schenkt ein den Tee.", "Man einschenken den Tee."], answer: 0,
    info: "einschenken ist trennbar: Die Vorsilbe „ein“ steht am Satzende." },
  { topic: "manform", type: "gap", q: "Schreib die Spielanleitung in der man-Form.",
    text: "Zuerst {verteilt} man die Karten. Dann {nimmt} man eine Karte vom Stapel. Danach {legt} man eine Karte ab.",
    extra: ["verteile", "nehmen", "leg"],
    info: "man verteilt, man nimmt, man legt – immer wie bei er/sie/es." },

  // ---------- VII. Das Vorgangspassiv ----------
  { topic: "passiv", type: "mc", q: "Wie bildet man das Vorgangspassiv?",
    options: ["werden + Partizip II", "haben + Infinitiv", "sein + Infinitiv", "werden + Infinitiv"], answer: 0,
    info: "werden + Partizip II: Der Teig wird geknetet. (werden + Infinitiv ist das Futur.)" },
  { topic: "passiv", type: "mc", q: "„Man schneidet die Tomaten.“ – Wie heißt der Satz im Vorgangspassiv?",
    options: ["Die Tomaten werden geschnitten.", "Die Tomaten wird geschnitten.", "Die Tomaten werden schneiden.", "Die Tomaten sind schneiden."], answer: 0,
    info: "Mehrzahl (die Tomaten) → werden. Partizip II: geschnitten." },
  { topic: "passiv", type: "mc", q: "„Man rührt den Teig um.“ – Wie heißt der Satz im Vorgangspassiv?",
    options: ["Der Teig wird umgerührt.", "Den Teig wird umgerührt.", "Der Teig werden umgerührt.", "Der Teig wird umrühren."], answer: 0,
    info: "Aus „den Teig“ wird „der Teig“. Einzahl → wird. „man“ fällt weg." },
  { topic: "passiv", type: "match", q: "Bilde das Partizip II.",
    pairs: [
      ["kochen", "gekocht"],
      ["schälen", "geschält"],
      ["schneiden", "geschnitten"],
      ["backen", "gebacken"],
      ["aufschlagen", "aufgeschlagen"]
    ],
    info: "Das Partizip II brauchst du für das Vorgangspassiv: Das Ei wird aufgeschlagen." },
  { topic: "passiv", type: "tf", q: "„Der Opa wird gleich Kuchen backen.“ steht im Vorgangspassiv.", answer: false,
    info: "werden + Infinitiv (backen) ist das Futur. Passiv wäre: Der Kuchen wird gebacken." },
  { topic: "passiv", type: "multi", q: "Welche Sätze stehen im Vorgangspassiv?",
    options: ["Die Butter wird geschmolzen.", "Die Eier werden verquirlt.", "Wir werden morgen Kekse backen.", "Das Backrohr heizt vor.", "Das Mehl wird gesiebt."], answers: [0, 1, 4],
    info: "Vorgangspassiv: wird/werden + Partizip II (geschmolzen, verquirlt, gesiebt)." },
  { topic: "passiv", type: "gap", q: "Setze die richtige Form von „werden“ ein.",
    text: "Zuerst {wird} das Wasser gekocht. Dann {werden} die Nudeln hineingegeben. Danach {wird} die Sauce erwärmt.",
    extra: ["werdet", "worden"],
    info: "Einzahl (das Wasser, die Sauce) → wird. Mehrzahl (die Nudeln) → werden." },
  { topic: "passiv", type: "mc", q: "Wo steht das Partizip II im Passivsatz?",
    options: ["am Satzende", "am Satzanfang", "immer direkt nach „wird“", "Es steht nicht im Satz."], answer: 0,
    info: "Die Milch wird langsam erwärmt. – Das Partizip II steht am Ende." },
  { topic: "passiv", type: "mc", q: "Warum passt das Vorgangspassiv gut in ein Rezept?",
    options: ["Wichtig ist, was gemacht wird – nicht, wer es macht.", "Weil man damit von früher erzählt.", "Weil es Gefühle zeigt.", "Weil man damit Fragen stellt."], answer: 0,
    info: "Im Rezept zählt die Handlung: Die Zwiebel wird geschnitten. Wer schneidet, ist egal." },

  // ---------- VIII. Präpositionen ----------
  { topic: "praep", type: "gap", q: "Setze die passenden Präpositionen ein.",
    text: "Zuerst wird das Mehl {in die} Schüssel gegeben. {Nach} fünf Minuten wird der Topf {vom} Herd genommen. Dann wird der Kuchen {mit} Staubzucker bestreut.",
    extra: ["auf der", "seit"],
    info: "in die Schüssel (Wohin?), nach fünf Minuten (Wann?), vom Herd (Woher?), mit Staubzucker (Wie?)." },
  { topic: "praep", type: "mc", q: "„Leg die Karte ___ Stapel!“ Was passt?",
    options: ["auf den", "auf dem", "auf der", "auf das"], answer: 0,
    info: "Wohin? → 4. Fall (Akkusativ): auf den Stapel." },
  { topic: "praep", type: "mc", q: "„Die Figuren stehen ___ Startfeld.“ Was passt?",
    options: ["auf dem", "auf den", "auf die", "auf der"], answer: 0,
    info: "Wo? → 3. Fall (Dativ): auf dem Startfeld." },
  { topic: "praep", type: "match", q: "Welche Art von Präposition ist es?",
    pairs: [
      ["Die Karten liegen in der Mitte.", "lokal (Wo?)"],
      ["Nach dem Würfeln zieht man die Figur.", "temporal (Wann?)"],
      ["Wegen des Regens wird drinnen gespielt.", "kausal (Warum?)"],
      ["Der Teig wird mit dem Schneebesen gerührt.", "modal (Wie?)"]
    ],
    info: "Frag nach: Wo? → lokal, Wann? → temporal, Warum? → kausal, Wie? → modal." },
  { topic: "praep", type: "multi", q: "Nach welchen Präpositionen steht immer der 3. Fall (Dativ)?",
    options: ["mit", "aus", "für", "nach", "ohne"], answers: [0, 1, 3],
    info: "Immer 3. Fall: aus, bei, mit, nach, seit, von, zu. Für und ohne verlangen den 4. Fall." },
  { topic: "praep", type: "mc", q: "„Gib die Nudeln ___ kochende Wasser!“ Welche Kurzform passt?",
    options: ["ins", "im", "am", "zum"], answer: 0,
    info: "Wohin? → in das = ins. (im = in dem, Wo?)" },
  { topic: "praep", type: "multi", q: "Finde alle Präpositionen: „Nach dem Essen stellt man die Teller in die Spüle und wischt mit einem Tuch über den Tisch.“",
    options: ["Nach", "in", "mit", "über", "stellt", "Tisch"], answers: [0, 1, 2, 3],
    info: "Präpositionen stehen vor einem Nomen mit Begleiter: nach dem Essen, in die Spüle, mit einem Tuch, über den Tisch." },
  { topic: "praep", type: "tf", q: "In Anleitungen sagen Präpositionen genau, wo, wann und wie etwas gemacht wird.", answer: true,
    info: "Zum Beispiel: in die Schüssel, nach 10 Minuten, mit dem Kochlöffel." },
  { topic: "praep", type: "mc", q: "„___ 20 Minuten wird der Kuchen aus dem Backrohr genommen.“ Was passt?",
    options: ["Nach", "Seit", "Wegen", "Ohne"], answer: 0,
    info: "Nach 20 Minuten – eine temporale Präposition (Wann?)." }
];
