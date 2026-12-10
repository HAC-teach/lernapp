// Lernkarten zu „Rezepte gliedern“ (nach dem Arbeitsblatt „Tipps für die Schularbeit – Rezept & Spielanleitung“, Seite 2)
// LESSONS[topicId] = Liste von Karten: { title, points: [...], tip?, beispiel? } – beispiel = Schlüssel in TEXTE, wird als Heftseite gezeigt.
// Höchstens 5 Karten pro Thema.

const LESSONS = {
  bauplan: [
    { title: "So ist ein Rezept aufgebaut",
      points: [
        "Titel – groß, oben in der Mitte",
        "Zutaten:",
        "Material:",
        "Zubereitung:",
        "Schlusssatz – ohne Überschrift"
      ],
      tip: "Die Teile stehen immer in dieser Reihenfolge. Die Zwischenüberschriften werden unterstrichen." },
    { title: "Zutaten und Material",
      points: [
        "untereinander, mit Aufzählungspunkten",
        "Zutaten mit Mengenangaben: 250 g Mehl, 2 Eier",
        "Material: die Küchengeräte, ohne Menge"
      ] },
    { title: "Zubereitung und Schlusssatz",
      points: [
        "die Arbeitsschritte der Reihe nach",
        "abwechslungsreiche Satzanfänge: Zuerst, Anschließend, Zum Schluss",
        "in Absätzen",
        "Schlusssatz: Guten Appetit! / Lass es dir schmecken! / Gutes Gelingen!"
      ] },
    { title: "So sieht das im Heft aus",
      beispiel: "beerenbecher",
      tip: "Merke: Zutaten und Material, danach die Zubereitung. Am Ende steht der Schlusssatz." }
  ],
  zuordnen: [
    { title: "So erkennst du die Teile",
      points: [
        "Liste mit Mengen (250 g …) → Zutaten",
        "Liste mit Küchengeräten → Material",
        "ganze Sätze mit Arbeitsschritten → Zubereitung",
        "„Zuerst …“ → erster Absatz, „Zum Schluss …“ → letzter Absatz",
        "kurzer Wunsch → Schlusssatz"
      ] },
    { title: "So geht die Aufgabe",
      points: [
        "Tippe auf ein Feld im Bauplan.",
        "Wähle darunter den passenden Textteil.",
        "Falsch gelegt? Antippen und neu wählen."
      ],
      tip: "Bei der Zubereitung zählt auch die Reihenfolge: Was muss vorher schon passiert sein?" }
  ],
  gliedern: [
    { title: "Wo beginnt ein neuer Teil?",
      points: [
        "nach dem Titel: die erste Zutat",
        "das erste Küchengerät ohne Menge: Material",
        "der erste ganze Satz: Zubereitung",
        "der Wunsch am Ende: Schlusssatz"
      ] },
    { title: "So geht die Aufgabe",
      points: [
        "Der Text steht ohne Überschriften da.",
        "Tippe auf das ＋, wo ein neuer Teil beginnt.",
        "Wähle den passenden Teil aus.",
        "Noch einmal antippen: ändern oder löschen."
      ],
      tip: "Setze alle vier Teile: Zutaten, Material, Zubereitung und Schlusssatz." }
  ]
};
