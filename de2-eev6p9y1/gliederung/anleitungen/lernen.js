// Lernkarten zu „Anleitungen gliedern“ (nach dem Arbeitsblatt „Tipps für die Schularbeit – Rezept & Spielanleitung“, Seite 2)
// LESSONS[topicId] = Liste von Karten: { title, points: [...], tip?, beispiel? } – beispiel = Schlüssel in TEXTE, wird als Heftseite gezeigt.
// Höchstens 5 Karten pro Thema.

const LESSONS = {
  bauplan: [
    { title: "So ist eine Spielanleitung aufgebaut",
      points: [
        "Titel – groß, oben in der Mitte",
        "Anzahl der Spieler: 2–4 Spieler",
        "Material:",
        "Ziel des Spieles:",
        "Regeln:",
        "Schlusssatz – ohne Überschrift"
      ],
      tip: "Die Teile stehen immer in dieser Reihenfolge. Die Zwischenüberschriften werden unterstrichen." },
    { title: "Material und Ziel des Spieles",
      points: [
        "Material: untereinander, mit Aufzählungspunkten",
        "immer mit Anzahl: 1 Würfel, 4 Spielfiguren",
        "Ziel: kurz, in ein bis zwei Sätzen",
        "Wer gewinnt?"
      ] },
    { title: "Regeln in drei Absätzen",
      points: [
        "1. Vorbereitung – Was wird vor dem Spiel aufgebaut oder verteilt?",
        "2. Spielablauf – Wer beginnt? Was passiert in einem Zug?",
        "3. Spielende – Wann ist das Spiel aus?",
        "Schlusssatz: Viel Spaß! / Viel Spaß beim Spielen!"
      ] },
    { title: "So sieht das im Heft aus",
      beispiel: "sackhuepfen",
      tip: "Merke: Anzahl der Spieler und Material, danach Ziel des Spieles und Regeln. Am Ende steht der Schlusssatz." }
  ],
  zuordnen: [
    { title: "So erkennst du die Teile",
      points: [
        "„2 bis 4 Spieler“ → Anzahl der Spieler",
        "Liste mit Anzahl (1 Würfel …) → Material",
        "„Wer …, gewinnt.“ → Ziel des Spieles",
        "aufbauen, mischen, verteilen → Vorbereitung",
        "„… beginnt“, „ist an der Reihe“ → Spielablauf",
        "„Das Spiel endet, wenn …“ → Spielende"
      ] },
    { title: "So geht die Aufgabe",
      points: [
        "Tippe auf ein Feld im Bauplan.",
        "Wähle darunter den passenden Textteil.",
        "Falsch gelegt? Antippen und neu wählen."
      ],
      tip: "Lies jeden Textteil genau: Passiert das vor dem Spiel, während des Spiels oder am Ende?" }
  ],
  gliedern: [
    { title: "Wo beginnt ein neuer Teil?",
      points: [
        "nach dem Titel: die Anzahl der Spieler",
        "das erste Ding mit Anzahl: Material",
        "der erste Satz „Wer …, gewinnt.“: Ziel des Spieles",
        "„Zu Beginn …“ / „Zuerst …“: Regeln – Vorbereitung",
        "„… beginnt“: Spielablauf",
        "„Das Spiel endet …“: Spielende"
      ] },
    { title: "So geht die Aufgabe",
      points: [
        "Der Text steht ohne Überschriften da.",
        "Tippe auf das ＋, wo ein neuer Teil beginnt.",
        "Wähle den passenden Teil aus.",
        "Noch einmal antippen: ändern oder löschen."
      ],
      tip: "Setze alle Teile: Anzahl der Spieler, Material, Ziel, die drei Absätze der Regeln und den Schlusssatz." }
  ]
};
