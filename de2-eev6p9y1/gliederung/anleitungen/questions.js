// Aufgaben zu „Anleitungen gliedern“ – Spielanleitungen (Deutsch, 2. Klasse)
// Grundlage: Arbeitsblatt „Tipps für die Schularbeit – Rezept & Spielanleitung“, Seite 2 („So ist eine Spielanleitung aufgebaut“).
// Alle Beispiele und Texte sind selbst geschrieben (texte.js). Keine Millionenshow.
// Fragetypen:
//   mc, tf, order, match, multi, gap – wie in den anderen Lernspielen
//   bauplan  – text = Schlüssel in TEXTE: die Textteile liegen gemischt da und kommen in die Felder des Bauplans
//   gliedern – text = Schlüssel in TEXTE: der Text steht ohne Überschriften da, die Kinder tippen dort, wo ein neuer Teil beginnt
// "info" wird nach dem Beantworten als Erklärung angezeigt.

// Einstellungen für die gemeinsame index.html (gleiche Datei wie in gliederung/rezepte/)
// teile = Bauplan nach dem Arbeitsblatt: k = Schlüssel in TEXTE, name = Name des Teils, h = unterstrichene Zwischenüberschrift,
// tag = graues Kärtchen (Absatz der Regeln, Schlusssatz ohne Überschrift), liste = Aufzählungspunkte, inline = steht in derselben Zeile wie h,
// regel = Absatz der Regeln
const SPIEL = {
  title: "Anleitungen gliedern",
  key: "gliederung-anleitungen",
  kapitel: "Gliederung",
  sub: "Hier übst du, wie eine Spielanleitung aufgebaut ist. Zuerst lernst du mit den Karten, dann gliederst du selbst.",
  lob: "Perfekt! Du kannst Spielanleitungen richtig gliedern!",
  teile: [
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
  { id: "bauplan", title: "I. Der Bauplan einer Spielanleitung", color: "#c8483b" },
  { id: "zuordnen", title: "II. Textteile in den Bauplan legen", color: "#3a86b0" },
  { id: "gliedern", title: "III. Eine Spielanleitung selbst gliedern", color: "#5f9a3a" }
];

const QUESTIONS = [
  // ---------- I. Der Bauplan einer Spielanleitung ----------
  { topic: "bauplan", type: "order", q: "In welcher Reihenfolge stehen die Teile einer Spielanleitung?",
    items: ["Titel", "Anzahl der Spieler", "Material", "Ziel des Spieles", "Regeln", "Schlusssatz"],
    info: "Titel – Anzahl der Spieler – Material – Ziel des Spieles – Regeln – Schlusssatz. Die Teile stehen immer in dieser Reihenfolge." },
  { topic: "bauplan", type: "order", q: "Die Regeln stehen in drei Absätzen. In welcher Reihenfolge?",
    items: ["Vorbereitung: Was wird vor dem Spiel aufgebaut oder verteilt?", "Spielablauf: Wer beginnt? Was passiert in einem Zug?", "Spielende: Wann ist das Spiel aus?"],
    info: "Zuerst die Vorbereitung, dann der Spielablauf, zum Schluss das Spielende." },
  { topic: "bauplan", type: "match", q: "Wie schreibt man diese Teile? Ordne zu.",
    pairs: [
      ["Titel", "groß, oben in der Mitte"],
      ["Material", "untereinander, mit Aufzählungspunkten und Anzahl"],
      ["Ziel des Spieles", "kurz, in ein bis zwei Sätzen: Wer gewinnt?"],
      ["Regeln", "in drei Absätzen"],
      ["Schlusssatz", "ohne Überschrift"]
    ],
    info: "So steht es im Bauplan: Der Titel ist groß und in der Mitte, das Material ist eine Liste mit Anzahl, das Ziel ist kurz, die Regeln haben drei Absätze." },
  { topic: "bauplan", type: "match", q: "Zu welchem Teil gehört die Zeile?",
    pairs: [
      ["3 bis 5 Spieler", "Anzahl der Spieler"],
      ["2 Würfel", "Material"],
      ["Zu Beginn bekommt jeder Spieler sieben Karten.", "Regeln: Vorbereitung"],
      ["Danach zieht der linke Nachbar eine Karte.", "Regeln: Spielablauf"],
      ["Das Spiel endet, sobald der Stapel leer ist.", "Regeln: Spielende"],
      ["Viel Spaß beim Spielen!", "Schlusssatz"]
    ],
    info: "Verteilen und Aufbauen gehört zur Vorbereitung, was in einem Zug passiert zum Spielablauf, wann es aus ist zum Spielende." },
  { topic: "bauplan", type: "mc", q: "Was steht unter „Ziel des Spieles“?",
    options: ["kurz, wer das Spiel gewinnt", "alle Regeln ganz genau", "eine Liste mit dem Material", "wie viele Spieler mitspielen können"], answer: 0,
    info: "Das Ziel des Spieles steht kurz in ein bis zwei Sätzen: Wer gewinnt? Zum Beispiel: Wer zuerst alle Karten abgelegt hat, gewinnt." },
  { topic: "bauplan", type: "mc", q: "Welcher Satz passt in den Absatz „Vorbereitung“?",
    options: ["Zuerst wird das Spielbrett in die Mitte gelegt.", "Wer zuerst im Ziel ist, gewinnt.", "Danach ist der nächste Spieler an der Reihe.", "Viel Spaß!"], answer: 0,
    info: "In der Vorbereitung steht, was vor dem Spiel aufgebaut oder verteilt wird." },
  { topic: "bauplan", type: "tf", q: "Beim Material einer Spielanleitung steht auch die Anzahl dabei, zum Beispiel „1 Spielbrett“ und „2 Würfel“.", answer: true,
    info: "Richtig: Das Material steht untereinander, mit Aufzählungspunkten und mit Anzahl." },
  { topic: "bauplan", type: "tf", q: "Der Schlusssatz bekommt die Überschrift „Schluss:“.", answer: false,
    info: "Falsch: Der Schlusssatz steht ohne Überschrift, zum Beispiel „Viel Spaß beim Spielen!“." },
  { topic: "bauplan", type: "multi", q: "Welche Zwischenüberschriften gehören in eine Spielanleitung?",
    options: ["Anzahl der Spieler:", "Material:", "Ziel des Spieles:", "Regeln:", "Zutaten:", "Zubereitung:"], answers: [0, 1, 2, 3],
    info: "Zutaten und Zubereitung gehören in ein Rezept. Die Zwischenüberschriften werden unterstrichen." },
  { topic: "bauplan", type: "mc", q: "Eine Spielanleitung hat diese Teile: Titel – Anzahl der Spieler – Material – Regeln – Viel Spaß! Welcher Teil fehlt?",
    options: ["Ziel des Spieles", "Zutaten", "Zubereitung", "Inhaltsverzeichnis"], answer: 0,
    info: "Nach dem Material kommt das Ziel des Spieles: kurz, wer gewinnt. Erst dann folgen die Regeln." },

  // ---------- II. Textteile in den Bauplan legen ----------
  { topic: "zuordnen", type: "bauplan", text: "schiffe", q: "Schiffe versenken: Lege die Textteile an die richtige Stelle im Bauplan.",
    info: "Die Zeichnung der Felder ist Vorbereitung. Der Spielablauf beginnt mit „Der jüngere Spieler beginnt …“." },
  { topic: "zuordnen", type: "bauplan", text: "elferraus", q: "Elfer raus: Lege die Textteile an die richtige Stelle im Bauplan.",
    info: "Mischen und Austeilen ist Vorbereitung. „Sobald … ist das Spiel aus“ zeigt das Spielende." },
  { topic: "zuordnen", type: "bauplan", text: "werbinich", q: "Wer bin ich?: Lege die Textteile an die richtige Stelle im Bauplan.",
    info: "Zettel beschriften und ankleben ist Vorbereitung. Wer fragt und wann der Nächste dran ist, ist der Spielablauf." },
  { topic: "zuordnen", type: "bauplan", text: "kettenfangen", q: "Kettenfangen: Lege die Textteile an die richtige Stelle im Bauplan.",
    info: "Spielfeld abgrenzen und Fänger bestimmen ist Vorbereitung. Das Spielende sagt, wann das Spiel aus ist." },
  { topic: "zuordnen", type: "bauplan", text: "muehle", q: "Mühle: Lege die Textteile an die richtige Stelle im Bauplan.",
    info: "Beim Material steht die Anzahl: 1 Mühlebrett, 9 weiße und 9 schwarze Spielsteine." },

  // ---------- III. Eine Spielanleitung selbst gliedern ----------
  { topic: "gliedern", type: "gliedern", text: "kaesekaestchen", q: "Käsekästchen: Gliedere die Spielanleitung nach dem Bauplan.",
    info: "„Der jüngere Spieler beginnt …“ ist der erste Satz des Spielablaufs. „Das Spiel endet …“ beginnt das Spielende." },
  { topic: "gliedern", type: "gliedern", text: "schokolade", q: "Schokoladenspiel: Gliedere die Spielanleitung nach dem Bauplan.",
    info: "Nach dem Material kommt das Ziel: „Wer die meisten Stücke Schokolade isst, hat gewonnen.“ Dann folgt die Vorbereitung mit „Zu Beginn …“." },
  { topic: "gliedern", type: "gliedern", text: "dame", q: "Dame: Gliedere die Spielanleitung nach dem Bauplan.",
    info: "Brett hinlegen und Steine aufstellen ist Vorbereitung. Mit „Weiß beginnt“ startet der Spielablauf." },
  { topic: "gliedern", type: "gliedern", text: "bingo", q: "Zahlen-Bingo: Gliedere die Spielanleitung nach dem Bauplan.",
    info: "Karten und Stifte verteilen ist Vorbereitung. Der Spielablauf beginnt, wenn der Spielleiter die erste Zahl zieht." },
  { topic: "gliedern", type: "gliedern", text: "fischer", q: "Fischer, wie tief ist das Wasser?: Gliedere die Spielanleitung nach dem Bauplan.",
    info: "Seile hinlegen, Fischer bestimmen, aufstellen: Das ist alles Vorbereitung. Der Spielablauf beginnt mit dem Ruf der Fische." },
  { topic: "gliedern", type: "gliedern", text: "stopptanz", q: "Stopptanz: Gliedere die Spielanleitung nach dem Bauplan.",
    info: "Spielleiter bestimmen und im Raum verteilen ist Vorbereitung. „Sobald die Musik läuft …“ beginnt den Spielablauf." },
  { topic: "gliedern", type: "gliedern", text: "mikado", q: "Mikado: Gliedere die Spielanleitung nach dem Bauplan.",
    info: "Das Ziel steht gleich nach dem Material. „Wenn alle Stäbe aufgehoben sind, ist das Spiel aus“ beginnt das Spielende." },
  { topic: "gliedern", type: "gliedern", text: "kim", q: "Kim-Spiel: Gliedere die Spielanleitung nach dem Bauplan.",
    info: "Vorbereitung: Spielleiter bestimmen, Gegenstände zudecken, aufstellen. „Zum Schluss …“ zeigt das Spielende." }
];
