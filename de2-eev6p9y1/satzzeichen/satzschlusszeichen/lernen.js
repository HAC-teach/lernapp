// Lernkarten zu „Punkt, Fragezeichen und Rufzeichen“ (übliches Schulwissen, alle Beispiele selbst ausgedacht)
// LESSONS[topicId] = Liste von Karten: { title, points: [...], tip? }. Höchstens 5 Karten pro Thema.

const LESSONS = {
  ende: [
    { title: "Satzschlusszeichen",
      points: [
        "Am Satzende steht immer ein Zeichen.",
        "Punkt . · Fragezeichen ? · Rufzeichen !",
        "Rufzeichen = Ausrufezeichen",
        "Danach geht es groß weiter."
      ] },
    { title: "Der Punkt .",
      points: [
        "nach einem Aussagesatz",
        "Der Satz erzählt oder berichtet etwas.",
        "Wir fahren morgen ans Meer."
      ] },
    { title: "Das Fragezeichen ?",
      points: [
        "nach einem Fragesatz",
        "mit Fragewort: Wer? Was? Wo? Wann? Wie? Warum?",
        "ohne Fragewort, das Verb steht vorne: Kommst du mit?"
      ],
      tip: "Lies den Satz laut: Bei einer Frage geht die Stimme oft nach oben." },
    { title: "Das Rufzeichen !",
      points: [
        "nach einer Aufforderung oder einem Befehl: Komm sofort her!",
        "nach einem Ausruf: Hurra, wir haben gewonnen! Au, das tut weh!",
        "nach einem Wunsch: Wären doch schon Ferien!",
        "nach einem Gruß: Guten Morgen!"
      ] },
    { title: "Aufpassen!",
      points: [
        "Fragewort, aber Ausruf: Wie schön das ist!",
        "versteckte Frage → Punkt: Ich frage mich, wo er ist.",
        "Er will wissen, ob ich komme. → Punkt",
        "Echte Frage: Du willst eine Antwort."
      ] }
  ],
  grenzen: [
    { title: "Wo endet ein Satz?",
      points: [
        "Ein Satz ist ein ganzer Gedanke.",
        "Lies laut: Wo machst du eine Pause?",
        "Dort senkt sich die Stimme → Satzzeichen",
        "Danach geht es groß weiter."
      ] },
    { title: "Großbuchstaben helfen – aber nicht immer",
      points: [
        "Nach dem Satzzeichen beginnt der nächste Satz groß.",
        "Aber: Nomen und Namen sind auch mitten im Satz groß.",
        "Ich esse einen Apfel. Brot mag ich nicht.",
        "Wir kaufen Brot und Butter. → ein Satz"
      ] },
    { title: "Jeder Satz hat ein Verb",
      points: [
        "Ein Satz braucht meistens ein Verb.",
        "Ich lese ein Buch. Mein Bruder schläft.",
        "zwei Verben → oft zwei Sätze",
        "kurze Ausrufe sind auch Sätze: Hilfe! Stopp!"
      ] },
    { title: "Nicht zu viele Punkte",
      points: [
        "nicht nach jedem Nomen einen Punkt",
        "und, aber, weil, wenn verbinden zu einem Satz",
        "Es regnet und wir bleiben drinnen. → ein Satz",
        "Ein Komma trennt Teile, beendet aber keinen Satz."
      ] },
    { title: "Satzart beachten",
      points: [
        "Auch im Text: Aussage → Punkt",
        "Frage → Fragezeichen",
        "Aufforderung, Befehl, Ausruf → Rufzeichen",
        "Kommst du heute? Ich warte auf dich."
      ],
      tip: "Lies den ganzen Text zuerst einmal durch. Setze die Zeichen erst danach." }
  ]
};
