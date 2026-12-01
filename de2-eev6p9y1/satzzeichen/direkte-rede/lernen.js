// Lernkarten zu „Direkte Rede“ (übliches Schulwissen, alle Beispiele selbst ausgedacht)
// LESSONS[topicId] = Liste von Karten: { title, points: [...], tip? }. Höchstens 5 Karten pro Thema.

const LESSONS = {
  vorne: [
    { title: "Was ist direkte Rede?",
      points: [
        "Was jemand wörtlich sagt = wörtliche Rede",
        "Sie steht zwischen Anführungszeichen.",
        "Begleitsatz: Wer spricht? Wie?",
        "sagen, fragen, rufen, antworten, flüstern, erzählen …"
      ] },
    { title: "Anführungszeichen",
      points: [
        "am Anfang unten: „ (wie 99)",
        "am Ende oben: “ (wie 66)",
        "nur am Anfang und am Ende der ganzen Rede",
        "Mama sagt: „Ich gehe einkaufen. Ich bin gleich da.“"
      ] },
    { title: "Begleitsatz vorne",
      points: [
        "nach dem Begleitsatz: Doppelpunkt",
        "Die Rede beginnt groß.",
        "Mama sagt: „Das Essen ist fertig.“"
      ],
      tip: "Merke: vorne → Doppelpunkt." },
    { title: "Satzzeichen der Rede",
      points: [
        "Punkt, ? oder ! gehören zur Rede.",
        "Sie stehen vor dem Schlusszeichen.",
        "Oma fragt: „Wie geht es dir?“",
        "Das Kind ruft: „Hilfe!“"
      ] },
    { title: "Komma in der Rede",
      points: [
        "Anrede mit Komma: „Mama, wo bist du?“",
        "ja und nein mit Komma: „Ja, gern.“",
        "Ausrufe mit Komma: „Psst, leise!“"
      ],
      tip: "Das brauchst du erst in der Stufe „sehr schwer“." }
  ],
  hinten: [
    { title: "Begleitsatz hinten",
      points: [
        "zuerst die Rede, dann der Begleitsatz",
        "nach dem Schlusszeichen: Komma",
        "am Ende des Begleitsatzes: Punkt",
        "„Das Essen ist fertig“, sagt Mama."
      ] },
    { title: "Der Punkt fällt weg",
      points: [
        "Aussage in der Rede: kein Punkt",
        "„Ich komme“, sagt er.",
        "nicht: „Ich komme.“, sagt er."
      ] },
    { title: "? und ! bleiben",
      points: [
        "Fragezeichen und Rufzeichen bleiben stehen.",
        "„Wie spät ist es?“, fragt Opa.",
        "„Hilfe!“, ruft das Kind.",
        "Das Komma kommt trotzdem dazu."
      ] },
    { title: "Begleitsatz klein",
      points: [
        "Der Satz geht nach dem Komma weiter.",
        "Darum klein: „…“, sagt Mama.",
        "Oft steht das Verb vorne: sagt er, fragt Oma, ruft Papa."
      ] },
    { title: "Vorne, hinten, in der Mitte",
      points: [
        "vorne: Mama sagt: „Ich komme.“",
        "hinten: „Ich komme“, sagt Mama.",
        "in der Mitte: „Heute“, sagt Mama, „gehen wir ins Kino.“"
      ],
      tip: "In der Mitte (sehr schwer): Komma vor und nach dem Begleitsatz, dann geht die Rede klein weiter." }
  ]
};
