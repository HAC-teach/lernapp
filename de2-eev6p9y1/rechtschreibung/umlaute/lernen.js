// Lernkarten zu „Umlaute“ (übliches Schulwissen, alle Beispiele selbst ausgedacht)
// LESSONS[topicId] = Liste von Karten: { title, points: [...], tip? }. Höchstens 5 Karten pro Thema.

const LESSONS = {
  uml: [
    { title: "Was sind Umlaute?",
      points: [
        "a, o, u mit zwei Punkten: ä, ö, ü",
        "dazu: äu (aus au)",
        "groß: Ä, Ö, Ü – z. B. Äpfel, Öl, Übung",
        "Die Punkte ändern den Klang und den Sinn: schon – schön"
      ] },
    { title: "Mehrzahl",
      points: [
        "Hand → Hände, Glas → Gläser",
        "Vogel → Vögel, Hof → Höfe",
        "Buch → Bücher, Kuh → Kühe",
        "Haus → Häuser, Baum → Bäume"
      ],
      tip: "Nicht immer: Hund → Hunde, Tag → Tage. Sprich das Wort deutlich!" },
    { title: "Verkleinern und vergleichen",
      points: [
        "-chen, -lein: Haus → Häuschen, Buch → Büchlein",
        "alt → älter → am ältesten",
        "groß → größer, jung → jünger",
        "warm → Wärme, kalt → Kälte"
      ] },
    { title: "Verben",
      points: [
        "fahren → er fährt, tragen → sie trägt",
        "laufen → er läuft, stoßen → er stößt",
        "aus Nomen: Zahl → zählen, Traum → träumen",
        "Wunschform: hätte, wäre, würde, könnte"
      ] },
    { title: "Merkwörter",
      points: [
        "ohne Wort mit a, o, u: Käse, Bär, Mädchen, Märchen",
        "Tür, müde, grün, Gemüse, Glück",
        "Löwe, Möbel, schön, hören",
        "Achtung: zahlen – zählen, drucken – drücken"
      ],
      tip: "Lies den Satz leise mit: Passt der Sinn mit oder ohne Punkte?" }
  ],
  aeu: [
    { title: "ä oder e?",
      points: [
        "ä und e klingen fast gleich",
        "Hände – Ende, Bälle – hell",
        "Suche ein verwandtes Wort mit a!",
        "Gibt es eines → ä, sonst meistens e"
      ] },
    { title: "So findest du das a",
      points: [
        "Einzahl: Hände → Hand, Gäste → Gast",
        "Grundform: fährt → fahren, hält → halten",
        "Verb: Bäcker → backen, Fähre → fahren",
        "Nomen oder Adjektiv: kräftig → Kraft, kälter → kalt"
      ] },
    { title: "äu oder eu?",
      points: [
        "äu und eu klingen gleich",
        "verwandtes Wort mit au → äu",
        "Bäume (Baum), Häuser (Haus), läuft (laufen)",
        "Räuber (rauben), Gebäude (bauen)",
        "sonst eu: Feuer, heute, Freund, neu, Leute"
      ] },
    { title: "Merkwörter mit ä und äu",
      points: [
        "Käse, Käfer, Bär, Säge",
        "Lärm, Märchen, Mähne, März",
        "Säule, Knäuel"
      ],
      tip: "Diese Wörter haben kein verwandtes Wort mit a oder au. Du musst sie dir merken." },
    { title: "Stolperfallen",
      points: [
        "Eltern mit E – obwohl es von alt kommt",
        "Fälle (Fall) – Felle (Fell)",
        "Häute (Haut) – heute",
        "e ohne Verwandte: Feld, hell, Herbst, Bett"
      ] }
  ]
};
