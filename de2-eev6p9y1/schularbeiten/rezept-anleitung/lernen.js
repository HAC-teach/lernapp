// Lernkarten zum „Crashkurs: Rezept und Spielanleitung“ – nur das Wichtigste für die Schularbeit.
// LESSONS[topicId] = Liste von Karten: { title, points: [...], tip?, beispiel? } – beispiel = Schlüssel in TEXTE, wird als Heftseite gezeigt.
// Höchstens 5 Karten pro Thema. Alle Karten zusammen gibt es auch als „Spickzettel“ auf einer Seite.

const LESSONS = {
  rezept: [
    { title: "So ist ein Rezept aufgebaut",
      points: [
        "Titel – groß, oben in der Mitte",
        "Zutaten: mit Mengen (200 g Mehl, 2 Eier)",
        "Material: Küchengeräte, ohne Mengen",
        "Zubereitung: Schritt für Schritt, in Absätzen",
        "Schlusssatz – ohne Überschrift"
      ],
      tip: "Die Zwischenüberschriften werden unterstrichen." },
    { title: "So schreibst du die Zubereitung",
      points: [
        "Präsens",
        "Satzanfänge: Zuerst, Danach, Anschließend, Zum Schluss",
        "genaue Angaben: 200 g, ca. 10 Minuten",
        "eine Form: Vorgangspassiv oder man-Form"
      ] },
    { title: "Sachlich bleiben",
      points: [
        "keine Gefühle oder Meinungen („mega lecker“)",
        "keine Erzählung („Gestern kochte ich …“)",
        "genaue Mengen statt „ein bisschen“"
      ] },
    { title: "So sieht ein Rezept im Heft aus",
      beispiel: "palatschinken" }
  ],
  anleitung: [
    { title: "So ist eine Spielanleitung aufgebaut",
      points: [
        "Titel – groß, oben in der Mitte",
        "Anzahl der Spieler: 2 bis 4 Spieler",
        "Material: mit Anzahl (1 Würfel, 4 Figuren)",
        "Ziel des Spieles: Wer gewinnt?",
        "Regeln: in drei Absätzen",
        "Schlusssatz – ohne Überschrift"
      ],
      tip: "Die Zwischenüberschriften werden unterstrichen." },
    { title: "Die Regeln in drei Absätzen",
      points: [
        "1. Vorbereitung – Was wird vor dem Spiel aufgebaut oder verteilt?",
        "2. Spielablauf – Wer beginnt? Was passiert in einem Zug?",
        "3. Spielende – Wann ist das Spiel aus?"
      ] },
    { title: "Sprache und Stil",
      points: [
        "Präsens",
        "sachlich: keine Meinung, keine Erlebnisse",
        "genau: Wer? Wie viele? Wohin?",
        "Schlusssatz: Viel Spaß beim Spielen!"
      ] },
    { title: "So sieht eine Spielanleitung im Heft aus",
      beispiel: "boeseeins" }
  ],
  gliedern: [
    { title: "Rezept: Wo beginnt ein neuer Teil?",
      points: [
        "erste Zeile mit Menge → Zutaten",
        "erstes Küchengerät → Material",
        "erster ganzer Satz („Zuerst …“) → Zubereitung",
        "„Guten Appetit!“ am Ende → Schlusssatz"
      ] },
    { title: "Spielanleitung: Wo beginnt ein neuer Teil?",
      points: [
        "„2 bis 4 Spieler“ → Anzahl der Spieler",
        "erstes Ding mit Anzahl → Material",
        "„Wer …, gewinnt.“ → Ziel des Spieles",
        "„Zu Beginn …“ / „Zuerst …“ → Vorbereitung",
        "„… beginnt“ → Spielablauf",
        "„Das Spiel endet …“ → Spielende"
      ] },
    { title: "So geht die Aufgabe",
      points: [
        "Der Text steht ohne Überschriften da.",
        "Tippe auf das ＋, wo ein neuer Teil beginnt.",
        "Wähle den passenden Teil.",
        "Noch einmal antippen: ändern oder löschen."
      ] }
  ],
  formen: [
    { title: "Vier Formen für Anweisungen",
      points: [
        "man-Form: Man schneidet die Gurke.",
        "Infinitiv: Die Gurke schneiden.",
        "Vorgangspassiv: Die Gurke wird geschnitten.",
        "Imperativ: Schneide die Gurke!"
      ],
      tip: "Bleib in einem Text bei einer Form!" },
    { title: "Umformen Schritt für Schritt",
      points: [
        "man-Form: Man mischt die Karten.",
        "Infinitiv: Verb ans Ende – Die Karten mischen.",
        "Passiv: werden + Partizip II – Die Karten werden gemischt.",
        "Imperativ: Verb nach vorne – Misch die Karten!"
      ] }
  ],
  imperativ: [
    { title: "Der Imperativ (Befehlsform)",
      points: [
        "Aufforderung, Bitte oder Befehl",
        "Verb an erster Stelle",
        "am Ende meist ein Rufzeichen",
        "Zieh eine Karte! Würfelt der Reihe nach!"
      ] },
    { title: "Bildung",
      points: [
        "1. Du-Form suchen: du mischst",
        "2. „du“ und -st weglassen: Misch! (auch: Mische!)",
        "mehrere Personen: ihr mischt → Mischt!",
        "höflich mit „bitte“: Gib mir bitte den Würfel!"
      ] },
    { title: "Sonderfälle",
      points: [
        "e wird zu i: du nimmst → Nimm!, du liest → Lies!",
        "Umlaut fällt weg: du fährst → Fahr!",
        "Verben auf -eln: du würfelst → Würfle!",
        "Stamm auf -t oder -d: du wartest → Warte!"
      ] }
  ],
  manform: [
    { title: "Die man-Form",
      points: [
        "„man“ = jeder, der die Anleitung liest",
        "man + Verb wie bei er/sie/es: man nimmt, man liest",
        "Satz endet mit Punkt",
        "man – klein, ein n (am Satzanfang groß)"
      ],
      tip: "Nicht verwechseln: der Mann = eine männliche Person." },
    { title: "In die man-Form umformen",
      points: [
        "Imperativ: Schäle den Apfel! → Man schält den Apfel.",
        "Passiv: Der Apfel wird geschält. → Man schält den Apfel.",
        "trennbare Verben: Man rührt den Teig um.",
        "nach Zuerst, Dann, Danach: Dann schält man …"
      ] }
  ],
  passiv: [
    { title: "Das Vorgangspassiv",
      points: [
        "werden + Partizip II",
        "Wichtig ist, was passiert – nicht, wer es tut.",
        "Der Teig wird geknetet.",
        "passt gut in Rezepte und Anleitungen"
      ] },
    { title: "Einzahl und Mehrzahl",
      points: [
        "Einzahl: wird – Die Gurke wird geschält.",
        "Mehrzahl: werden – Die Gurken werden geschält.",
        "Das Partizip II steht am Satzende."
      ] },
    { title: "Von der man-Form zum Passiv",
      points: [
        "Man schneidet den Apfel.",
        "1. Was wird gemacht? den Apfel",
        "2. den wird zu der: Der Apfel …",
        "3. werden + Partizip II: Der Apfel wird geschnitten.",
        "„man“ fällt weg."
      ] },
    { title: "Achtung: Passiv oder Futur?",
      points: [
        "Passiv: werden + Partizip II – Der Kuchen wird gebacken.",
        "Futur: werden + Infinitiv – Wir werden Kuchen backen."
      ] }
  ],
  praep: [
    { title: "Präpositionen in Anleitungen",
      points: [
        "sagen genau, wo, wann, warum und wie",
        "lokal (Wo? Wohin?): in die Schüssel, auf dem Spielbrett",
        "temporal (Wann?): nach 10 Minuten, vor dem Spiel",
        "kausal (Warum?): wegen des Regens",
        "modal (Wie?): mit dem Schneebesen"
      ] },
    { title: "Präpositionen bestimmen den Fall",
      points: [
        "immer 3. Fall: aus, bei, mit, nach, seit, von, zu",
        "immer 4. Fall: durch, für, gegen, ohne, um",
        "2. Fall: wegen, während, trotz"
      ] },
    { title: "Wo? oder Wohin?",
      points: [
        "an, auf, hinter, in, neben, über, unter, vor, zwischen",
        "Wo? → 3. Fall: Der Topf steht auf dem Herd.",
        "Wohin? → 4. Fall: Stell den Topf auf den Herd!"
      ],
      tip: "Wo? = Ruhe an einem Ort. Wohin? = Bewegung zu einem Ziel." },
    { title: "Kurzformen",
      points: [
        "im = in dem, ins = in das",
        "am = an dem, vom = von dem",
        "zum = zu dem, zur = zu der"
      ] }
  ]
};
