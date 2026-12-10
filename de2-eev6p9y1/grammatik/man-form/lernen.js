// Lernkarten zu „Die man-Form“ (Deutsch, 2. Klasse) – übliches Schulwissen, alle Beispiele selbst ausgedacht.
// LESSONS[topicId] = Liste von Karten: { title, points: [...], tip? }
// Die Karten werden vor dem Quiz zum Durchklicken angezeigt. Höchstens 5 Karten pro Thema.

const LESSONS = {
  erkennen: [
    { title: "Die man-Form",
      points: [
        "„man“ = irgendeine Person, egal wer",
        "man + Verb wie bei er/sie/es",
        "Man rührt die Suppe um.",
        "typisch für Rezepte und Spielanleitungen"
      ] },
    { title: "So erkennst du sie",
      points: [
        "„man“ ist das Subjekt: Wer? – man",
        "Verb endet meist auf -t: man nimmt, man legt",
        "ein normaler Aussagesatz mit Punkt",
        "in Anleitungen im Präsens"
      ] },
    { title: "man oder Mann?",
      points: [
        "man – klein, ein n: irgendwer",
        "der Mann – groß, zwei n: eine männliche Person",
        "am Satzanfang groß: Man nimmt …"
      ],
      tip: "Kannst du „der“ davorsetzen? Dann ist es „der Mann“." },
    { title: "Vier Formen für Anleitungen",
      points: [
        "man-Form: Man schneidet die Gurke.",
        "Imperativ: Schneide die Gurke!",
        "Vorgangspassiv: Die Gurke wird geschnitten.",
        "Infinitiv: Die Gurke schneiden."
      ],
      tip: "Bleib in einem Text bei einer Form." }
  ],
  bilden: [
    { title: "man + er/sie/es-Form",
      points: [
        "er rührt → man rührt",
        "sie nimmt → man nimmt",
        "es läuft → man läuft",
        "Vokal ändert sich wie bei er: lesen → man liest"
      ] },
    { title: "Aus dem Imperativ",
      points: [
        "Schneide die Gurke! → Man schneidet die Gurke.",
        "Gießt das Wasser ab! → Man gießt das Wasser ab.",
        "Rufzeichen wird zum Punkt"
      ] },
    { title: "Aus Infinitiv und Passiv",
      points: [
        "Die Gurke schneiden. → Man schneidet die Gurke.",
        "Die Gurke wird geschnitten. → Man schneidet die Gurke.",
        "der wird zu den: Der Teig wird gerührt. → Man rührt den Teig."
      ] },
    { title: "Trennbare Verben",
      points: [
        "umrühren → Man rührt die Suppe um.",
        "aufschlagen → Man schlägt die Eier auf.",
        "Die Vorsilbe steht am Satzende."
      ] },
    { title: "Satzanfänge",
      points: [
        "Zuerst schält man die Äpfel.",
        "Danach legt man die Karte ab.",
        "Nach Zuerst, Dann, Danach: erst das Verb, dann „man“"
      ] }
  ]
};
