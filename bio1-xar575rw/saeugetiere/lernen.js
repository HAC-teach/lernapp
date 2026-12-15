// Lernkarten zum Thema "3. Säugetiere" (Inhalt aus PPP_Säugetiere.pptx ohne ausgeblendete Folien und den Buchseiten, auf die sie verweisen)
// LESSONS[topicId] = Liste von Karten: { title, points: [...], tip? }
// Die Karten werden vor dem Quiz zum Durchklicken angezeigt.
// Höchstens 5 Karten pro Thema, nur das Wichtigste in kurzen Stichworten.

const LESSONS = {
  merkmale: [
    { title: "Die 3 Top-Kennzeichen",
      points: [
        "lebend gebärend (bis auf 5 Arten in Australien)",
        "säugen ihre Jungen mit Milch (Zitzen)",
        "Haut mit Haaren (Fell)"
      ] },
    { title: "Milch",
      points: [
        "aus Milchdrüsen, sehr nahrhaft",
        "Junge wachsen schnell, müssen keine Nahrung suchen"
      ] },
    { title: "Gleichwarm",
      points: [
        "Körpertemperatur immer ungefähr gleich",
        "nur Säugetiere und Vögel",
        "können alle Lebensräume besiedeln"
      ] },
    { title: "Fell und Schweiß",
      points: [
        "Fell wärmt: Deckhaare außen (wasserabweisend), Unterfell innen",
        "Schweiß kühlt: verdunstet auf der Haut",
        "Wale, Elefanten: fettreiche Hautschicht statt Fell",
        "Kälte: Blutgefäße der Haut werden eng"
      ] }
  ],
  brutpflege: [
    { title: "Nestflüchter",
      points: [
        "bei der Geburt schon selbstständig",
        "Fohlen kann nach wenigen Stunden gehen",
        "Pferd, Schaf, Elefant, Meerschweinchen"
      ] },
    { title: "Nesthocker",
      points: [
        "hilflos, werden im Nest versorgt (Brutpflege)",
        "Hausmaus: nackt, zahnlos, blind – sieht nach 10 Tagen",
        "Katze, Kaninchen, Hamster, Eichhörnchen, Igel"
      ] },
    { title: "Traglinge",
      points: [
        "hilflos, werden von der Mutter getragen",
        "krallen sich im Fell fest",
        "Koala, Schimpanse, Gorilla, Orang-Utan, Faultier, Mensch"
      ] }
  ],
  systematik: [
    { title: "Die Systematik",
      points: [
        "teilt Lebewesen nach Übereinstimmungen ein",
        "kleinste Einheit: Art",
        "nur Tiere gleicher Art können sich fortpflanzen"
      ] },
    { title: "Die Stufen",
      points: [
        "Reich – Stamm – Klasse – Ordnung – Familie – Gattung – Art"
      ],
      tip: "Mehrere Arten bilden eine Gattung, mehrere Gattungen eine Familie …" },
    { title: "Beispiel Braunbär",
      points: [
        "Tiere – Wirbeltiere – Säugetiere – Raubtiere – Bären",
        "Gattung Ursus, Art Ursus arctos",
        "Eisbär: Ursus maritimus"
      ] },
    { title: "Zweiteilige Namen",
      points: [
        "1. Teil: Gattung (groß)",
        "2. Teil: Art (klein)",
        "Feldhase: Ordnung Hasenartige"
      ] },
    { title: "Wirbeltiere",
      points: [
        "Knorpelfische, Knochenfische, Amphibien, „Reptilien“, Vögel, Säugetiere",
        "Vierfüßer: Amphibien, Säugetiere, „Reptilien“, Vögel"
      ] }
  ],
  gebisse: [
    { title: "Gebisse",
      points: [
        "an die Ernährung angepasst",
        "Fleischfresser, Pflanzenfresser, Allesfresser",
        "Schneidezähne, Eckzähne, Backenzähne"
      ] },
    { title: "Fleischfresser",
      points: [
        "Raubtiergebiss (Hund, Katze): dolchartige Eckzähne = Fangzähne",
        "Reißzähne: große Backenzähne, schneiden wie Scheren",
        "Insektenfresser (Igel): viele spitze, ähnliche Zähne"
      ] },
    { title: "Pflanzenfresser",
      points: [
        "Wiederkäuer (Rind): Hornplatte statt oberer Schneidezähne, breite Mahlzähne",
        "Nagetiere (Biber): Nagezähne wachsen nach, bleiben scharf",
        "Hasenartige: zwei kleine Stiftzähne hinter den Nagezähnen"
      ] },
    { title: "Allesfresser",
      points: [
        "Mensch, Schwein, Bär",
        "Merkmale von Fleisch- und Pflanzenfressern"
      ] }
  ],
  haustiere: [
    { title: "Vom Wildtier zum Haustier",
      points: [
        "Haustiere aus Wildtieren gezüchtet",
        "seit ca. 15 000–10 000 Jahren (Huftiere)",
        "Haus- oder Nutztiere: Fleisch, Milch, Wolle, Reit- und Zugtiere"
      ] },
    { title: "Züchtung",
      points: [
        "nur Tiere mit gewünschten Eigenschaften pflanzen sich fort",
        "unerwünscht: Fluchtbereitschaft, Angriffslust",
        "künstliche Auslese verändert die Erbanlagen"
      ] },
    { title: "Stammformen",
      points: [
        "Hausrind ← Ur (Auerochse)",
        "Hausschwein ← Wildschwein, Hausschaf ← Wildschaf",
        "Hauspferd ← Wildpferd, Lama ← Guanako"
      ] },
    { title: "Hunderassen",
      points: [
        "ca. 400 Rassen",
        "alle dieselbe Art → Mischlinge möglich"
      ] }
  ],
  katze: [
    { title: "Katze und Mensch",
      points: [
        "Stammform: afrikanische Wildkatze (Falbkatze)",
        "zuerst von den Ägyptern gezähmt",
        "schützte Vorräte vor Ratten und Mäusen"
      ] },
    { title: "Körperbau",
      points: [
        "Zehengänger",
        "scharfe Krallen, einziehbar",
        "Fleischfressergebiss",
        "sehr biegsame Wirbelsäule"
      ] },
    { title: "Sinne",
      points: [
        "Dämmerung: sieht 6× besser als der Mensch",
        "Pupillen: Schlitz bei Licht, weit bei Nacht",
        "Schicht im Auge spiegelt Licht",
        "Schnurrhaare spüren Luftwirbel"
      ] },
    { title: "Jagd und Fortpflanzung",
      points: [
        "Schleichjäger: anschleichen – auflauern – Angriff",
        "Kater = männliche Katze",
        "Tragzeit 63–65 Tage, Junge: Nesthocker"
      ] },
    { title: "Wildkatzen in Gefahr",
      points: [
        "Jagd (Fell, Medizin), Verlust des Lebensraums",
        "CITES schützt bedrohte Arten"
      ] }
  ],
  hund: [
    { title: "Vom Wolf zum Hund",
      points: [
        "Stammform: Wolf, gezähmt vor ca. 35 000 Jahren",
        "Wölfe leben in Rudeln (meist 5–12)",
        "Mensch = „Leittier“ für den Hund"
      ] },
    { title: "Körperbau",
      points: [
        "Zehengänger, stumpfe Krallen (nicht einziehbar)",
        "Fleischfressergebiss",
        "keine Schweißdrüsen am Körper → Hecheln",
        "Hetzjäger"
      ] },
    { title: "Sinne und Fortpflanzung",
      points: [
        "Geruchssinn: 130 Mio. Riechzellen (Mensch 20–30 Mio.)",
        "sehr gutes Gehör",
        "Rüde, Hündin, Welpen (Nesthocker), Tragzeit ca. 63 Tage"
      ] },
    { title: "Hundesprache",
      points: [
        "ängstlich: Ohren angelegt, Schwanz eingezogen",
        "drohend: Zähne gefletscht, Ohren aufgerichtet",
        "stolz: Kopf und Schwanz erhoben"
      ] },
    { title: "Hunde helfen",
      points: [
        "Blindenführ-, Spür-, Hirten-, Jagd- und Polizeihund",
        "Wolf in Österreich: ausgerottet, kehrt zurück"
      ] }
  ],
  insektenfresser: [
    { title: "Insektenfresser",
      points: [
        "Igel, Maulwurf, Spitzmaus",
        "klein, lange Schnauze, spitze Zähne",
        "Einzelgänger, dämmerungs- und nachtaktiv",
        "Junge: Nesthocker"
      ] },
    { title: "Besonderheiten",
      points: [
        "Igel: Stacheln",
        "Maulwurf: lebt unter der Erde",
        "Spitzmaus: schmeckt unangenehm oder ist giftig"
      ] },
    { title: "Der Igel",
      points: [
        "ca. 5 000 Stacheln",
        "Rückenmuskel + Muskelring → Stachelkugel",
        "frisst Würmer, Schnecken, Insekten, Aas, Früchte",
        "Winterschlaf in Laub und Zweigen"
      ] },
    { title: "Gefahren",
      points: [
        "Straßenverkehr",
        "Schmarotzer: Flöhe, Zecken"
      ] }
  ],
  huftiere: [
    { title: "Wiederkäuer und Nichtwiederkäuer",
      points: [
        "Nichtwiederkäuer: Pferd (Unpaarhufer), Schwein, Flusspferd",
        "Wiederkäuer: Rind, Reh, Hirsch, Giraffe, Kamel"
      ] },
    { title: "Der Magen des Rindes",
      points: [
        "Pansen (ca. 100 l, Bakterien) → Netzmagen",
        "zurück ins Maul: wiederkäuen",
        "Blättermagen → Labmagen (wie Pferdemagen)",
        "bessere Verwertung der Nahrung"
      ] },
    { title: "Hörner",
      points: [
        "hohl, unverzweigt, nicht abgeworfen",
        "Rind, Gämse, Ziege, Schaf, Antilope"
      ] },
    { title: "Geweihe",
      points: [
        "Knochenstangen, jedes Jahr abgeworfen",
        "Bast → fegen",
        "Rehbock: Knopfbock → Spießer → Gabler → Sechserbock"
      ] }
  ]
};
