// Aufgaben zu „Rezepte gliedern“ (Deutsch, 2. Klasse)
// Grundlage: Arbeitsblatt „Tipps für die Schularbeit – Rezept & Spielanleitung“, Seite 2 („So ist ein Rezept aufgebaut“).
// Alle Beispiele und Rezepte sind selbst geschrieben (texte.js). Keine Millionenshow.
// Fragetypen:
//   mc, tf, order, match, multi, gap – wie in den anderen Lernspielen
//   bauplan  – text = Schlüssel in TEXTE: die Textteile liegen gemischt da und kommen in die Felder des Bauplans
//              (jeder Absatz der Zubereitung ist ein eigenes Feld, also auch die Reihenfolge der Arbeitsschritte)
//   gliedern – text = Schlüssel in TEXTE: der Text steht ohne Überschriften da, die Kinder tippen dort, wo ein neuer Teil beginnt
// "info" wird nach dem Beantworten als Erklärung angezeigt.

// Einstellungen für die gemeinsame index.html (gleiche Datei wie in gliederung/anleitungen/)
// teile = Bauplan nach dem Arbeitsblatt: k = Schlüssel in TEXTE, name = Name des Teils, h = unterstrichene Zwischenüberschrift,
// tag = graues Kärtchen (Schlusssatz ohne Überschrift), liste = Aufzählungspunkte, absaetze = Arbeitsschritte in Absätzen
const SPIEL = {
  title: "Rezepte gliedern",
  key: "gliederung-rezepte",
  kapitel: "Gliederung",
  sub: "Hier übst du, wie ein Rezept aufgebaut ist. Zuerst lernst du mit den Karten, dann gliederst du selbst.",
  lob: "Perfekt! Du kannst Rezepte richtig gliedern!",
  teile: [
    { k: "zutaten", name: "Zutaten", h: "Zutaten:", liste: true },
    { k: "material", name: "Material", h: "Material:", liste: true },
    { k: "zubereitung", name: "Zubereitung", h: "Zubereitung:", absaetze: true },
    { k: "schluss", name: "Schlusssatz", tag: "Schlusssatz (ohne Überschrift)" }
  ]
};

const TOPICS = [
  { id: "bauplan", title: "I. Der Bauplan eines Rezepts", color: "#c76a14" },
  { id: "zuordnen", title: "II. Textteile in den Bauplan legen", color: "#7a62b8" },
  { id: "gliedern", title: "III. Ein Rezept selbst gliedern", color: "#2f8f83" }
];

const QUESTIONS = [
  // ---------- I. Der Bauplan eines Rezepts ----------
  { topic: "bauplan", type: "order", q: "In welcher Reihenfolge stehen die Teile eines Rezepts?",
    items: ["Titel", "Zutaten", "Material", "Zubereitung", "Schlusssatz"],
    info: "Titel – Zutaten – Material – Zubereitung – Schlusssatz. Die Teile stehen immer in dieser Reihenfolge." },
  { topic: "bauplan", type: "match", q: "Wie schreibt man diese Teile? Ordne zu.",
    pairs: [
      ["Titel", "groß, oben in der Mitte"],
      ["Zutaten", "untereinander, mit Aufzählungspunkten und Mengenangaben"],
      ["Material", "untereinander, mit Aufzählungspunkten"],
      ["Zubereitung", "Arbeitsschritte der Reihe nach, in Absätzen"],
      ["Schlusssatz", "ohne Überschrift"]
    ],
    info: "Zutaten und Material sind Listen. Nur bei den Zutaten stehen Mengen dabei. Die Zubereitung steht in Absätzen." },
  { topic: "bauplan", type: "match", q: "Zu welchem Teil gehört die Zeile?",
    pairs: [
      ["Grießschnitten", "Titel"],
      ["300 g Topfen", "Zutaten"],
      ["Schneebesen", "Material"],
      ["Danach wird die Masse in die Form gefüllt.", "Zubereitung"],
      ["Gutes Gelingen!", "Schlusssatz"]
    ],
    info: "Eine Menge wie „300 g“ zeigt eine Zutat. Ein Küchengerät gehört zum Material. Ganze Sätze mit Arbeitsschritten gehören zur Zubereitung." },
  { topic: "bauplan", type: "tf", q: "Die Zwischenüberschriften „Zutaten:“, „Material:“ und „Zubereitung:“ werden unterstrichen.", answer: true,
    info: "Richtig: Die Zwischenüberschriften werden unterstrichen." },
  { topic: "bauplan", type: "mc", q: "Welcher Teil eines Rezepts hat keine Überschrift?",
    options: ["der Schlusssatz", "die Zutaten", "das Material", "die Zubereitung"], answer: 0,
    info: "Der Schlusssatz steht ohne Überschrift am Ende, zum Beispiel „Guten Appetit!“." },
  { topic: "bauplan", type: "multi", q: "Welche Sätze passen als Schlusssatz?",
    options: ["Guten Appetit!", "Lass es dir schmecken!", "Gutes Gelingen!", "Zum Schluss wird der Kuchen gebacken.", "Material: Pfanne"], answers: [0, 1, 2],
    info: "Der Schlusssatz ist ein kurzer Wunsch. „Zum Schluss wird …“ ist noch ein Arbeitsschritt der Zubereitung." },
  { topic: "bauplan", type: "mc", q: "Was muss bei jeder Zutat dabeistehen?",
    options: ["die Mengenangabe, z. B. 250 g", "das Küchengerät", "der Preis", "ein Bild"], answer: 0,
    info: "Zutaten stehen mit Mengenangaben in der Liste: 250 g Mehl, 2 Eier, 1 Prise Salz." },
  { topic: "bauplan", type: "tf", q: "Das Material steht vor den Zutaten.", answer: false,
    info: "Falsch: Zuerst kommen die Zutaten, danach das Material." },
  { topic: "bauplan", type: "mc", q: "Wie schreibt man die Zubereitung?",
    options: ["die Arbeitsschritte der Reihe nach, mit abwechslungsreichen Satzanfängen, in Absätzen", "als Liste mit Aufzählungspunkten, ohne ganze Sätze", "in einem einzigen langen Satz", "nur mit Bildern"], answer: 0,
    info: "Die Zubereitung besteht aus ganzen Sätzen: Zuerst … Anschließend … Zum Schluss … – aufgeteilt in Absätze." },
  { topic: "bauplan", type: "mc", q: "Ein Rezept hat diese Teile: Titel – Zutaten – Zubereitung – „Guten Appetit!“. Welcher Teil fehlt?",
    options: ["Material", "Ziel des Spieles", "Anzahl der Spieler", "Regeln"], answer: 0,
    info: "Zwischen den Zutaten und der Zubereitung fehlt das Material: die Küchengeräte, die man braucht." },

  // ---------- II. Textteile in den Bauplan legen ----------
  { topic: "zuordnen", type: "bauplan", text: "shake", q: "Erdbeer-Bananen-Shake: Lege die Textteile an die richtige Stelle im Bauplan.",
    info: "Bei den Zutaten stehen Mengen, beim Material nur Geräte. Die Absätze der Zubereitung erkennst du an „Zuerst“, „Anschließend“ und „Zum Schluss“." },
  { topic: "zuordnen", type: "bauplan", text: "topfenaufstrich", q: "Topfenaufstrich mit Schnittlauch: Lege die Textteile an die richtige Stelle im Bauplan.",
    info: "„Zu Beginn …“ ist der erste Absatz, „Zuletzt …“ der letzte. Das Vollkornbrot ist eine Zutat, weil eine Menge dabeisteht." },
  { topic: "zuordnen", type: "bauplan", text: "kaiserschmarren", q: "Kaiserschmarren: Lege die Textteile an die richtige Stelle im Bauplan.",
    info: "Zuerst wird der Schnee geschlagen, dann der Teig gerührt und gebacken. Der Staubzucker kommt zum Schluss darauf." },
  { topic: "zuordnen", type: "bauplan", text: "marmorkuchen", q: "Marmorkuchen: Lege die Textteile an die richtige Stelle im Bauplan.",
    info: "Erst wird das Backrohr vorgeheizt, dann der Teig gerührt, dann wird er in die Form gefüllt und marmoriert. Gebacken wird zum Schluss." },
  { topic: "zuordnen", type: "bauplan", text: "spiesse", q: "Tomaten-Mozzarella-Spieße: Lege die Textteile an die richtige Stelle im Bauplan.",
    info: "Holzspieße, Sieb und Teller sind Material. Erst waschen, dann aufstecken, zum Schluss würzen." },

  // ---------- III. Ein Rezept selbst gliedern ----------
  { topic: "gliedern", type: "gliedern", text: "pizzatoast", q: "Pizzatoast: Gliedere das Rezept nach dem Bauplan.",
    info: "Die Zutaten haben Mengen (4 Scheiben, 100 g …). Mit „Backblech“ beginnt das Material, mit dem ersten ganzen Satz die Zubereitung." },
  { topic: "gliedern", type: "gliedern", text: "crossies", q: "Schoko-Crossies: Gliedere das Rezept nach dem Bauplan.",
    info: "Nach „100 g Cornflakes“ beginnt das Material mit „Topf“. Der Schlusssatz ist der Wunsch am Ende." },
  { topic: "gliedern", type: "gliedern", text: "ruehrei", q: "Rührei mit Schnittlauch: Gliedere das Rezept nach dem Bauplan.",
    info: "„1 EL Butter“ ist die letzte Zutat, „Schüssel“ das erste Material. „Zuerst werden …“ beginnt die Zubereitung." },
  { topic: "gliedern", type: "gliedern", text: "gurkensalat", q: "Gurkensalat: Gliedere das Rezept nach dem Bauplan.",
    info: "Die Gewürze haben Mengen (1 Prise, 1 TL) und sind Zutaten. Der Gurkenhobel ist das erste Material." },
  { topic: "gliedern", type: "gliedern", text: "bratapfel", q: "Bratäpfel: Gliedere das Rezept nach dem Bauplan.",
    info: "Das Material beginnt mit dem Apfelausstecher. Die Zubereitung beginnt mit „Zuerst wird das Backrohr …“." },
  { topic: "gliedern", type: "gliedern", text: "nudelsalat", q: "Nudelsalat: Gliedere das Rezept nach dem Bauplan.",
    info: "„1 Prise Salz“ ist die letzte Zutat. Topf, Sieb, Schneidbrett, Messer, Salatschüssel und Löffel sind das Material." },
  { topic: "gliedern", type: "gliedern", text: "vanillekipferl", q: "Vanillekipferl: Gliedere das Rezept nach dem Bauplan.",
    info: "Auch der Teller ist Material. Der Schlusssatz „Gutes Gelingen!“ steht ohne Überschrift." },
  { topic: "gliedern", type: "gliedern", text: "punsch", q: "Kinderpunsch: Gliedere das Rezept nach dem Bauplan.",
    info: "Die Säfte und Gewürze sind Zutaten. Mit dem Wasserkocher beginnt das Material, mit „Zuerst bereitet man …“ die Zubereitung." }
];
