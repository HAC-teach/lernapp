// Fragen zu „Die man-Form“ (Deutsch, 2. Klasse)
// Fragetypen:
//   mc    – Multiple Choice: options[], answer = Index der richtigen Antwort
//   tf    – Richtig/Falsch: answer = true | false
//   order – Reihenfolge: items[] in der richtigen Reihenfolge (werden gemischt angezeigt)
//   match – Zuordnen: pairs[] = [[Begriff, Erklärung], ...]
//   multi – Mehrfachauswahl: options[], answers[] = Indizes ALLER richtigen Antworten
//   gap   – Lückentext: text mit {Lücken}, extra[] = zusätzliche falsche Wörter zur Auswahl
// Die Millionenshow verwendet nur mc-Fragen (mindestens 15 im Spiel).
// "info" wird nach dem Beantworten als Erklärung angezeigt.
// Auf Wunsch der Lehrkraft: die man-Form als dritte Schreibart für Anleitungen (neben Imperativ und Vorgangspassiv).
// Übliches Schulwissen, kein Schulbuch als Vorlage; alle Sätze selbst ausgedacht. 15 Fragen pro Thema wie bei den anderen Grammatik-Lernspielen.

const TOPICS = [
  { id: "erkennen", title: "I. Die man-Form erkennen", color: "#2f8f83" },
  { id: "bilden", title: "II. In die man-Form umformen", color: "#c76a14" }
];

const QUESTIONS = [
  // ---------- I. Die man-Form erkennen ----------
  { topic: "erkennen", type: "mc", q: "Wer ist mit „man“ gemeint?",
    options: ["irgendeine Person – egal wer", "nur ein Mann", "nur der Leser", "nur der Koch"], answer: 0,
    info: "„man“ steht für irgendeine Person. Es ist egal, wer die Arbeit macht." },
  { topic: "erkennen", type: "multi", q: "Welche Sätze stehen in der man-Form?",
    options: ["Man schneidet das Brot.", "Schneide das Brot!", "Das Brot wird geschnitten.", "Danach bestreicht man es mit Butter.", "Das Brot schneiden."], answers: [0, 3],
    info: "In der man-Form ist „man“ das Subjekt: Man schneidet …, … bestreicht man …" },
  { topic: "erkennen", type: "mc", q: "Welche Verbform steht nach „man“?",
    options: ["wie bei er/sie/es: man legt", "wie bei ich: man lege", "wie bei wir: man legen", "wie bei du: man legst"], answer: 0,
    info: "Das Verb steht wie bei er/sie/es: er legt → man legt." },
  { topic: "erkennen", type: "match", q: "Welche Form hat der Satz?",
    pairs: [
      ["Man mischt die Karten.", "man-Form"],
      ["Mischt die Karten!", "Imperativ"],
      ["Die Karten werden gemischt.", "Vorgangspassiv"],
      ["Die Karten mischen.", "Infinitiv"]
    ],
    info: "Vier Formen für Anleitungen: man-Form, Imperativ, Vorgangspassiv und Infinitiv." },
  { topic: "erkennen", type: "tf", q: "„man“ wird immer kleingeschrieben – auch am Satzanfang.", answer: false,
    info: "Am Satzanfang schreibt man es groß: Man nimmt … Sonst immer klein: Dann nimmt man …" },
  { topic: "erkennen", type: "gap", q: "Setze „man“ oder „Mann“ ein.",
    text: "Zuerst rührt {man} den Teig. Der {Mann} am Herd hilft mit. Dann gießt {man} den Teig in die Form.",
    info: "man (klein, ein n) = irgendwer. der Mann (groß, zwei n) = eine männliche Person." },
  { topic: "erkennen", type: "mc", q: "In welchem Satz ist alles richtig?",
    options: ["Danach legt man die Karte ab.", "Danach legt Man die Karte ab.", "Danach legt mann die Karte ab.", "Danach legen man die Karte ab."], answer: 0,
    info: "„man“ klein und mit einem n, das Verb wie bei er/sie/es: legt." },
  { topic: "erkennen", type: "mc", q: "Wo findest du die man-Form besonders oft?",
    options: ["in Rezepten und Spielanleitungen", "in Briefen an Freunde", "in Gedichten", "in Erlebniserzählungen"], answer: 0,
    info: "Anleitungen erklären, was man tun muss: Man nimmt …, man legt …" },
  { topic: "erkennen", type: "mc", q: "„Man würfelt mit zwei Würfeln.“ Was ist das Subjekt?",
    options: ["man", "würfelt", "Würfeln", "zwei"], answer: 0,
    info: "Wer oder was würfelt? – man. „man“ ist das Subjekt des Satzes." },
  { topic: "erkennen", type: "multi", q: "In welchen Sätzen ist „man“ falsch geschrieben?",
    options: ["Mann nimmt einen Löffel.", "Der Mann kocht Suppe.", "Dann stellt mann den Topf weg.", "Man wartet zehn Minuten.", "Zuletzt deckt man den Tisch."], answers: [0, 2],
    info: "Gemeint ist irgendwer, also „man“ mit einem n: Man nimmt …, Dann stellt man …" },
  { topic: "erkennen", type: "tf", q: "Ein Satz in der man-Form endet meist mit einem Rufzeichen.", answer: false,
    info: "Die man-Form ist ein normaler Aussagesatz mit Punkt. Das Rufzeichen gehört zum Imperativ." },
  { topic: "erkennen", type: "mc", q: "Warum passt die man-Form gut in eine Anleitung?",
    options: ["Sie spricht alle an, ohne eine bestimmte Person zu nennen.", "Sie erzählt, was gestern passiert ist.", "Sie zeigt, was der Schreiber fühlt.", "Sie stellt dem Leser Fragen."], answer: 0,
    info: "Eine Anleitung gilt für alle. Mit „man“ ist jeder gemeint, der sie liest." },
  { topic: "erkennen", type: "mc", q: "„Man schält die Kartoffeln.“ Welches Wort ist das Verb?",
    options: ["schält", "Man", "die", "Kartoffeln"], answer: 0,
    info: "Das Verb sagt, was man tut: schält." },
  { topic: "erkennen", type: "tf", q: "In Anleitungen steht die man-Form im Präsens: Man schneidet …", answer: true,
    info: "Rezepte und Spielanleitungen stehen im Präsens." },
  { topic: "erkennen", type: "mc", q: "Welcher Satz in der man-Form ist sachlich?",
    options: ["Man gibt 200 g Mehl dazu.", "Man gibt mega viel Mehl dazu.", "Man liebt dieses Rezept einfach.", "Man hat das gestern auch so gemacht."], answer: 0,
    info: "Eine Anleitung ist sachlich: genaue Angaben, keine Gefühle, keine Erlebnisse." },

  // ---------- II. In die man-Form umformen ----------
  { topic: "bilden", type: "mc", q: "„Schneide die Zwiebel!“ – Wie heißt der Satz in der man-Form?",
    options: ["Man schneidet die Zwiebel.", "Man schneide die Zwiebel.", "Man schneiden die Zwiebel.", "Die Zwiebel wird geschnitten."], answer: 0,
    info: "Aus dem Imperativ wird: Man + Verb wie bei er/sie/es. Aus dem Rufzeichen wird ein Punkt." },
  { topic: "bilden", type: "mc", q: "„Die Milch erwärmen.“ – Wie heißt der Satz in der man-Form?",
    options: ["Man erwärmt die Milch.", "Man erwärmen die Milch.", "Man erwärmst die Milch.", "Erwärm die Milch!"], answer: 0,
    info: "Aus dem Infinitiv (erwärmen) wird: man erwärmt." },
  { topic: "bilden", type: "mc", q: "„Der Teig wird geknetet.“ – Wie heißt der Satz in der man-Form?",
    options: ["Man knetet den Teig.", "Man knetet der Teig.", "Man wird den Teig kneten.", "Man geknetet den Teig."], answer: 0,
    info: "Aus dem Passiv: der Teig → den Teig, aus „wird geknetet“ wird „man knetet“." },
  { topic: "bilden", type: "match", q: "Bilde die man-Form.",
    pairs: [
      ["nehmen", "man nimmt"],
      ["lesen", "man liest"],
      ["laufen", "man läuft"],
      ["geben", "man gibt"],
      ["halten", "man hält"]
    ],
    info: "Wie bei er/sie/es: er nimmt → man nimmt, sie liest → man liest, es läuft → man läuft." },
  { topic: "bilden", type: "gap", q: "Setze die richtige Verbform ein.",
    text: "Zuerst {nimmt} man einen Topf. Dann {gibt} man Wasser hinein. Danach {wartet} man, bis es kocht.",
    extra: ["nehmt", "geben", "warte"],
    info: "Nach „man“ steht das Verb wie bei er/sie/es: nimmt, gibt, wartet." },
  { topic: "bilden", type: "mc", q: "„Rühr die Suppe um!“ – Wie heißt der Satz in der man-Form?",
    options: ["Man rührt die Suppe um.", "Man umrührt die Suppe.", "Man rührt um die Suppe.", "Man umrühren die Suppe."], answer: 0,
    info: "Bei trennbaren Verben (umrühren) steht die Vorsilbe am Satzende: Man rührt die Suppe um." },
  { topic: "bilden", type: "mc", q: "Welche Wortstellung ist richtig?",
    options: ["Danach legt man die Karte ab.", "Danach man legt die Karte ab.", "Danach legt die Karte man ab.", "Man danach legt die Karte ab."], answer: 0,
    info: "Nach „Danach“, „Zuerst“ oder „Dann“ kommt zuerst das Verb, dann „man“." },
  { topic: "bilden", type: "order", q: "Bilde einen Satz in der man-Form.",
    items: ["Zuerst", "mischt", "man", "die", "Karten."],
    info: "Zuerst mischt man die Karten. – Nach „Zuerst“ kommt das Verb, dann „man“." },
  { topic: "bilden", type: "multi", q: "Welche Sätze sind richtig?",
    options: ["Man fährt mit dem Rad zur Schule.", "Man fahrt mit dem Rad zur Schule.", "Man liest die Anleitung genau.", "Man lest die Anleitung genau.", "Man hält den Würfel in der Hand."], answers: [0, 2, 4],
    info: "Wie bei er/sie/es ändert sich manchmal der Vokal: man fährt, man liest, man hält." },
  { topic: "bilden", type: "mc", q: "„Würfle zweimal!“ – Wie heißt der Satz in der man-Form?",
    options: ["Man würfelt zweimal.", "Man würfle zweimal.", "Man würfeln zweimal.", "Man würfelst zweimal."], answer: 0,
    info: "würfeln → er würfelt → man würfelt." },
  { topic: "bilden", type: "tf", q: "Aus „Gießt das Wasser ab!“ wird in der man-Form „Man gießt das Wasser ab.“", answer: true,
    info: "Auch der Imperativ für mehrere Personen wird so umgeformt: Man gießt … ab." },
  { topic: "bilden", type: "gap", q: "Schreib die Spielanleitung in der man-Form.",
    text: "Zuerst {legt} man das Spielbrett in die Mitte. Dann {stellt} man die Figuren auf das Startfeld. Danach {würfelt} man reihum.",
    extra: ["leg", "stellen", "würfle"],
    info: "man legt, man stellt, man würfelt – immer wie bei er/sie/es." },
  { topic: "bilden", type: "mc", q: "„Die Eier werden aufgeschlagen.“ – Wie heißt der Satz in der man-Form?",
    options: ["Man schlägt die Eier auf.", "Man aufschlägt die Eier.", "Man schlagt die Eier auf.", "Man schlägt auf die Eier."], answer: 0,
    info: "aufschlagen ist trennbar: man schlägt … auf. Aus a wird ä wie bei er schlägt." },
  { topic: "bilden", type: "mc", q: "Welches Wort passt? „Beim Kochen ___ man eine Schürze.“",
    options: ["trägt", "trage", "tragen", "trägst"], answer: 0,
    info: "er trägt → man trägt." },
  { topic: "bilden", type: "mc", q: "Ein Rezept steht in der man-Form. Welcher Satz muss noch umgeschrieben werden?",
    options: ["Gib eine Prise Salz dazu!", "Man schält die Kartoffeln.", "Dann kocht man sie weich.", "Zum Schluss stampft man sie."], answer: 0,
    info: "„Gib …!“ ist Imperativ. In der man-Form: Man gibt eine Prise Salz dazu." }
];
