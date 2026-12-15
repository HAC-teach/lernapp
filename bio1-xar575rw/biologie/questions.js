// Fragen zum Thema "1. Was ist Biologie?"
// Fragetypen:
//   mc    – Multiple Choice: options[], answer = Index der richtigen Antwort
//   tf    – Richtig/Falsch: answer = true | false
//   order – Reihenfolge: items[] in der richtigen Reihenfolge (werden gemischt angezeigt)
//   match – Zuordnen: pairs[] = [[Begriff, Erklärung], ...]
//   multi – Mehrfachauswahl: options[], answers[] = Indizes ALLER richtigen Antworten
//   gap   – Lückentext: text mit {Lücken}, extra[] = zusätzliche falsche Wörter zur Auswahl
//   label – Bild beschriften: image = Name aus IMAGES (bilder.js), markers[] = { x, y, answer }
// Die Millionenshow verwendet nur mc-Fragen (mindestens 15 im Kapitel).
// "info" wird nach dem Beantworten als Erklärung angezeigt.
// Höchstens 10 Fragen pro Thema, kein Inhalt wird doppelt abgefragt.

// Quelle: PPP_Was ist Biologie.pptx (ohne ausgeblendete Folien).
// Folienthemen: Biologie und ihre Bereiche, A. Lebewesen (Kennzeichen des Lebens), Ordnen und Vergleichen, Wirbeltiere.
// Kennzeichen der Wirbeltiere (Folie „S. 18/2“ ohne Text): übliches Schulwissen (Wirbelsäule, Innenskelett aus Knochen).
const TOPICS = [
  { id: "bereiche", title: "I. Biologie und ihre Bereiche", color: "#3f9a6f" },
  { id: "leben", title: "II. Kennzeichen des Lebens", color: "#c2577a" },
  { id: "ordnen", title: "III. Ordnen und Vergleichen", color: "#3a86b0" },
  { id: "wirbeltiere", title: "IV. Wirbeltiere", color: "#c9932a" }
];

const QUESTIONS = [
  // ---------- I. Biologie und ihre Bereiche ----------
  { topic: "bereiche", type: "mc", q: "Was bedeutet das Wort „Biologie“?",
    options: ["Lehre vom Leben", "Lehre von den Steinen", "Lehre vom Wetter", "Lehre von den Sternen"], answer: 0,
    info: "„bios“ heißt Leben, „logos“ heißt Lehre. Biologie ist die Lehre vom Leben und den Lebewesen." },
  { topic: "bereiche", type: "mc", q: "Wie viele verschiedene Lebewesen kennt man heute etwa?",
    options: ["etwa 2 000", "etwa 20 000", "etwa 2 Millionen", "etwa 2 Milliarden"], answer: 2,
    info: "Heute kennt man etwa 2 Millionen (2 000 000) verschiedene Lebewesen." },
  { topic: "bereiche", type: "multi", q: "Womit beschäftigen sich Biologinnen und Biologen? Wähle alle richtigen Antworten.",
    options: ["mit Tieren", "mit Pflanzen", "mit kleinsten Lebewesen wie Bakterien", "mit Planeten", "mit dem Wetter"], answers: [0, 1, 2],
    info: "Die Biologie erforscht unsere lebendige Umwelt: Tiere, Pflanzen und kleinste Lebewesen wie Bakterien." },
  { topic: "bereiche", type: "match", q: "Ordne jedem Bereich der Biologie sein Thema zu.",
    pairs: [["Botanik", "Pflanzen"], ["Zoologie", "Tiere"], ["Anatomie", "Körper und Organe"], ["Systematik", "Einteilung der Lebewesen in Gruppen"]],
    info: "Botanik = Pflanzen, Zoologie = Tiere, Anatomie = Aufbau von Körper und Organen, Systematik = Einteilung der Lebewesen in Gruppen." },
  { topic: "bereiche", type: "mc", q: "Welcher Bereich der Biologie heißt auch „Menschenkunde“?",
    options: ["Botanik", "Anthropologie", "Ökologie", "Genetik"], answer: 1,
    info: "Die Anthropologie ist die Menschenkunde." },
  { topic: "bereiche", type: "mc", q: "Welcher Bereich der Biologie wird auch „Taxonomie“ genannt?",
    options: ["Zoologie", "Anatomie", "Systematik", "Pilzkunde"], answer: 2,
    info: "Taxonomie ist ein anderes Wort für Systematik: Lebewesen werden in Gruppen eingeteilt." },
  { topic: "bereiche", type: "multi", q: "Welche davon sind auch Bereiche der Biologie? Wähle alle richtigen Antworten.",
    options: ["Genetik", "Ökologie", "Pilzkunde", "Verhaltensbiologie", "Geografie", "Astronomie"], answers: [0, 1, 2, 3],
    info: "Genetik, Ökologie, Pilzkunde und Verhaltensbiologie gehören zur Biologie. Dazu kommen z. B. Mikrobiologie, Physiologie und Evolutionsbiologie. Geografie und Astronomie sind andere Fächer." },

  // ---------- II. Kennzeichen des Lebens ----------
  { topic: "leben", type: "multi", q: "Welche davon sind Lebewesen? Wähle alle richtigen Antworten.",
    options: ["Baum", "Pilz", "Katze", "Bakterie", "Stein", "Auto"], answers: [0, 1, 2, 3],
    info: "Baum, Pilz, Katze und Bakterie zeigen alle Kennzeichen des Lebens. Stein und Auto nicht." },
  { topic: "leben", type: "multi", q: "Welche sind Kennzeichen des Lebens? Wähle alle richtigen Antworten.",
    options: ["Fortpflanzung", "Stoffwechsel", "Wachstum und Entwicklung", "Reaktion auf die Umwelt", "Bewegung", "eine bunte Farbe"], answers: [0, 1, 2, 3, 4],
    info: "Die Kennzeichen sind Fortpflanzung, Stoffwechsel, Wachstum und Entwicklung, Reaktion auf die Umwelt (Reizbarkeit) und selbständige Bewegung." },
  { topic: "leben", type: "tf", q: "Ein Ding ist schon ein Lebewesen, wenn nur ein Kennzeichen des Lebens zutrifft.",
    answer: false,
    info: "Falsch. Nur wenn ALLE Kennzeichen zutreffen, sprechen wir von einem Lebewesen." },
  { topic: "leben", type: "match", q: "Was bedeutet das Kennzeichen? Ordne zu.",
    pairs: [["Stoffwechsel", "Stoffe aufnehmen, verarbeiten und Unnötiges ausscheiden"], ["Wachstum", "Größe, Gestalt und Gewicht verändern sich"],
      ["Reizbarkeit", "Reize aufnehmen, verarbeiten und darauf reagieren"], ["Bewegung", "sich aus eigener Kraft bewegen"], ["Fortpflanzung", "Nachkommen bekommen"]],
    info: "Stoffwechsel: aufnehmen, verarbeiten, ausscheiden. Wachstum: Veränderung von Größe, Gestalt und Gewicht. Reizbarkeit: Reize aufnehmen, verarbeiten, reagieren." },
  { topic: "leben", type: "mc", q: "Ein Auto fährt und braucht Benzin. Warum ist es trotzdem kein Lebewesen?",
    options: ["Es ist zu schnell.", "Es wächst nicht und bekommt keine Nachkommen.", "Es ist nicht grün.", "Es macht Lärm."], answer: 1,
    info: "Ein Auto wächst nicht, pflanzt sich nicht fort und bewegt sich nicht aus eigener Kraft. Es fehlen also Kennzeichen des Lebens." },
  { topic: "leben", type: "mc", q: "Du ziehst die Hand schnell von der heißen Herdplatte weg. Welches Kennzeichen des Lebens zeigt das?",
    options: ["Wachstum", "Fortpflanzung", "Reizbarkeit", "Stoffwechsel"], answer: 2,
    info: "Die Hitze ist ein Reiz. Du nimmst ihn auf und reagierst darauf – das ist Reizbarkeit." },
  { topic: "leben", type: "mc", q: "Eine Katze frisst Futter und scheidet später Kot aus. Welches Kennzeichen des Lebens ist das?",
    options: ["Stoffwechsel", "Bewegung", "Reizbarkeit", "Wachstum"], answer: 0,
    info: "Beim Stoffwechsel werden Stoffe aufgenommen, verarbeitet und nicht benötigte Stoffe ausgeschieden." },
  { topic: "leben", type: "mc", q: "Aus einem kleinen Keimling wird ein großer Baum. Welches Kennzeichen des Lebens ist das?",
    options: ["Fortpflanzung", "Wachstum und Entwicklung", "Reizbarkeit", "Stoffwechsel"], answer: 1,
    info: "Größe, Gestalt und Gewicht verändern sich – das ist Wachstum und Entwicklung." },
  { topic: "leben", type: "tf", q: "Auch Pflanzen bewegen sich, zum Beispiel drehen sie ihre Blätter zum Licht.",
    answer: true,
    info: "Richtig. Pflanzen können nicht laufen, aber sie bewegen sich aus eigener Kraft, z. B. zum Licht hin." },
  { topic: "leben", type: "mc", q: "Woraus bestehen alle Lebewesen?",
    options: ["aus Zellen", "aus Metall", "aus Kunststoff", "nur aus Wasser"], answer: 0,
    info: "Alle Lebewesen bestehen aus Zellen – auch das ist ein Kennzeichen des Lebens." },

  // ---------- III. Ordnen und Vergleichen ----------
  { topic: "ordnen", type: "mc", q: "Warum ordnen und vergleichen Biologinnen und Biologen Lebewesen?",
    options: ["Um Gruppen zu bilden und einen Überblick zu bekommen", "Damit die Tiere schneller wachsen", "Um neue Tiere zu erfinden", "Weil es lustig aussieht"], answer: 0,
    info: "Durch Ordnen und Vergleichen entstehen Gruppen von Lebewesen. So behält man den Überblick über die vielen Arten." },
  { topic: "ordnen", type: "mc", q: "Was haben Lebewesen gemeinsam, die zur selben Gruppe gehören?",
    options: ["Sie leben im selben Land.", "Sie haben ähnliche Merkmale.", "Sie sind gleich groß.", "Sie haben denselben Namen."], answer: 1,
    info: "Lebewesen mit ähnlichen Merkmalen kommen in dieselbe Gruppe." },
  { topic: "ordnen", type: "tf", q: "Die Säugetiere sind eine Gruppe der Tiere, die Blütenpflanzen sind eine Gruppe der Pflanzen.",
    answer: true,
    info: "Richtig. Durch Ordnen und Vergleichen entstehen Gruppen wie Säugetiere (Tiere) oder Blütenpflanzen (Pflanzen)." },
  { topic: "ordnen", type: "mc", q: "Was zeigt ein Stammbaum der Lebewesen?",
    options: ["Wie alt ein Baum ist", "Wie die Lebewesen miteinander verwandt sind", "Wo die Tiere wohnen", "Wie groß die Lebewesen sind"], answer: 1,
    info: "Ein Stammbaum zeigt die Verwandtschaft: Nah verwandte Lebewesen sitzen auf benachbarten Ästen." },
  { topic: "ordnen", type: "multi", q: "Welche großen Gruppen findest du im Stammbaum der Lebewesen? Wähle alle richtigen Antworten.",
    options: ["Tiere", "Pflanzen", "Pilze", "Bakterien", "Steine", "Maschinen"], answers: [0, 1, 2, 3],
    info: "Im Stammbaum stehen Tiere, Pflanzen, Pilze, Algen, Bakterien und weitere Gruppen. Steine und Maschinen sind keine Lebewesen." },
  { topic: "ordnen", type: "mc", q: "Welches Tier passt nicht in die Gruppe? Hund – Katze – Pferd – Forelle",
    options: ["Hund", "Katze", "Pferd", "Forelle"], answer: 3,
    info: "Hund, Katze und Pferd sind Säugetiere mit Fell. Die Forelle ist ein Fisch." },
  { topic: "ordnen", type: "mc", q: "Welches Merkmal haben Löwe, Hund und Krokodil gemeinsam?",
    options: ["Fell", "eine Wirbelsäule aus Knochen", "Federn", "Kiemen"], answer: 1,
    info: "Alle drei haben eine Wirbelsäule. Das Krokodil hat kein Fell – trotzdem ist es mit Hund und Löwe näher verwandt als z. B. mit einer Muschel." },
  { topic: "ordnen", type: "tf", q: "Je mehr Merkmale zwei Lebewesen gemeinsam haben, desto näher sind sie miteinander verwandt.",
    answer: true,
    info: "Richtig. Viele gemeinsame Merkmale bedeuten eine nahe Verwandtschaft." },

  // ---------- IV. Wirbeltiere ----------
  { topic: "wirbeltiere", type: "mc", q: "Was haben alle Wirbeltiere?",
    options: ["eine Wirbelsäule", "ein Fell", "sechs Beine", "Flügel"], answer: 0,
    info: "Alle Wirbeltiere haben ein Innenskelett aus Knochen mit einer Wirbelsäule." },
  { topic: "wirbeltiere", type: "multi", q: "Welche Gruppen gehören zu den Wirbeltieren? Wähle alle richtigen Antworten.",
    options: ["Säugetiere", "Vögel", "„Reptilien“", "Amphibien", "Fische", "Insekten"], answers: [0, 1, 2, 3, 4],
    info: "Die fünf Gruppen der Wirbeltiere sind Säugetiere, Vögel, „Reptilien“, Amphibien und Fische. Insekten haben keine Wirbelsäule." },
  { topic: "wirbeltiere", type: "match", q: "Zu welcher Gruppe der Wirbeltiere gehört das Tier?",
    pairs: [["Elefant", "Säugetiere"], ["Hai", "Fische"], ["Pinguin", "Vögel"], ["Salamander", "Amphibien"], ["Gecko", "„Reptilien“"]],
    info: "Elefant = Säugetier, Hai = Fisch, Pinguin = Vogel, Salamander = Amphibie, Gecko = „Reptil“." },
  { topic: "wirbeltiere", type: "mc", q: "Der Delfin lebt im Meer. Zu welcher Gruppe gehört er?",
    options: ["Fische", "Säugetiere", "Amphibien", "„Reptilien“"], answer: 1,
    info: "Der Delfin ist ein Säugetier: Er atmet mit der Lunge und säugt seine Jungen mit Milch." },
  { topic: "wirbeltiere", type: "mc", q: "Die Fledermaus kann fliegen. Zu welcher Gruppe gehört sie?",
    options: ["Vögel", "Insekten", "Säugetiere", "Amphibien"], answer: 2,
    info: "Die Fledermaus ist ein Säugetier mit Fell, das seine Jungen säugt – kein Vogel." },
  { topic: "wirbeltiere", type: "mc", q: "Die Kröte gehört zu den …",
    options: ["Amphibien", "„Reptilien“", "Fischen", "Säugetieren"], answer: 0,
    info: "Kröten, Frösche und Salamander sind Amphibien." },
  { topic: "wirbeltiere", type: "tf", q: "Schildkröten und Schlangen gehören zu den „Reptilien“.",
    answer: true,
    info: "Richtig. Schildkröten, Schlangen und Geckos sind „Reptilien“." },
  { topic: "wirbeltiere", type: "mc", q: "Wie viele Arten von Säugetieren gibt es ungefähr?",
    options: ["etwa 650", "etwa 6 500", "etwa 65 000", "etwa 650 000"], answer: 1,
    info: "Es gibt etwa 6 500 Arten von Säugetieren." },
  { topic: "wirbeltiere", type: "order", q: "Ordne die Gruppen der Wirbeltiere nach der Zahl ihrer Arten – von wenigen zu vielen.",
    items: ["Säugetiere", "Amphibien", "Vögel", "„Reptilien“", "Fische"],
    info: "Säugetiere ca. 6 500, Amphibien ca. 8 500, Vögel ca. 11 000, „Reptilien“ ca. 11 700, Fische ca. 34 800 Arten. Die Fische haben die meisten Arten." }
];
