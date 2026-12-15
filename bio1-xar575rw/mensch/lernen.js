// Lernkarten zum Thema "2. Der Mensch" (Inhalt aus den Präsentationen und Arbeitsblättern, ohne ausgeblendete Folien)
// LESSONS[topicId] = Liste von Karten: { title, points: [...], tip? }
// Die Karten werden vor dem Quiz zum Durchklicken angezeigt.
// Höchstens 5 Karten pro Thema, nur das Wichtigste in kurzen Stichworten.

const LESSONS = {
  skelett: [
    { title: "Aufgaben des Skeletts",
      points: [
        "Stütze: hält den Körper aufrecht",
        "Schutz: Schädel → Gehirn, Brustkorb → Herz und Lunge, Wirbelsäule → Rückenmark",
        "Bewegung: gemeinsam mit den Muskeln"
      ] },
    { title: "Die Knochen",
      points: [
        "ca. 212 Knochen",
        "härter als Granit, aber leicht: ca. 12 % des Körpergewichts",
        "lebendiges Zellgewebe mit Kalzium (macht fest)"
      ] },
    { title: "Teile des Skeletts",
      points: [
        "Kopfskelett: Schädel, Ober- und Unterkiefer",
        "Rumpfskelett: Wirbelsäule, Rippen, Brustbein, Schulterblatt, Schlüsselbein, Becken",
        "Gliedmaßenskelett: Arme und Beine"
      ],
      tip: "Rippen + Brustbein = Brustkorb · Schulterblatt + Schlüsselbein = Schultergürtel" },
    { title: "Arm und Bein",
      points: [
        "Arm: Oberarmknochen, Elle und Speiche",
        "Bein: Oberschenkelknochen, Schienbein und Wadenbein"
      ] },
    { title: "Fußformen",
      points: [
        "Sohlengänger: Mensch",
        "Zehengänger: Hund und Katze",
        "Zehenspitzengänger: Pferd und Rind"
      ] }
  ],
  gelenke: [
    { title: "Gelenke",
      points: [
        "Verbindungsstellen zwischen Knochen",
        "über 100 Gelenke im Körper",
        "glatter Knorpel + Gelenkschmiere → wenig Reibung"
      ] },
    { title: "Bau eines Gelenks",
      points: [
        "Gelenkkopf passt in die Gelenkpfanne",
        "Gelenkknorpel, Gelenkspalt mit Gelenkschmiere",
        "Gelenkkapsel umhüllt das Gelenk, Knochenhaut am Knochen"
      ] },
    { title: "Gelenkarten",
      points: [
        "Kugelgelenk (Anhängerkupplung): viele Richtungen – Schulter, Hüfte",
        "Scharniergelenk (Buch): beugen und strecken – Ellbogen, Knie",
        "Sattelgelenk (Pferdesattel): zwei Richtungen – Daumen",
        "Eigelenk (eiförmig): beugen, strecken, zur Seite – Handgelenk"
      ] },
    { title: "Knorpel",
      points: [
        "glatt, ohne Blutgefäße",
        "elastisch und stabil",
        "Polster, fängt Stöße ab",
        "Bandscheiben: Fehlhaltung schadet"
      ] }
  ],
  muskeln: [
    { title: "Wichtige Begriffe",
      points: [
        "Muskeln: das „Fleisch“ unseres Körpers",
        "Sehne: dünnes Ende, befestigt den Muskel am Knochen",
        "Kontraktion: Zusammenziehen"
      ] },
    { title: "Gegenspielerprinzip",
      points: [
        "jeder Muskel braucht einen Gegenspieler",
        "Bizeps = Armbeuger, Trizeps = Armstrecker",
        "Beugen: Bizeps zieht sich zusammen",
        "Strecken: Trizeps zieht sich zusammen"
      ] },
    { title: "Aufbau und Steuerung",
      points: [
        "viele Muskelfasern",
        "Gehirn steuert über Nerven"
      ] }
  ],
  haut: [
    { title: "Die Haut",
      points: [
        "größtes Organ des Menschen",
        "3 Schichten: Oberhaut, Lederhaut, Unterhaut"
      ] },
    { title: "4 Aufgaben",
      points: [
        "Schutz",
        "Regelung der Körpertemperatur (Schweiß kühlt)",
        "Ausscheidung von Abfallstoffen",
        "Sinnesfunktion: Berührung, Temperatur, Schmerz"
      ] }
  ],
  zaehne: [
    { title: "Bau eines Backenzahns",
      points: [
        "Zahnschmelz, Zahnbein",
        "Zahnhöhle mit Nerven und Blutgefäßen",
        "Zahnfleisch, Wurzelhaut, Zahnzement",
        "Kieferknochen"
      ] },
    { title: "Karies",
      points: [
        "Nahrungsreste → Beläge mit Bakterien",
        "Bakterien zersetzen Zahnschmelz, eventuell Zahnbein",
        "Loch → Plombe beim Zahnarzt"
      ] },
    { title: "Zahnfleischentzündung",
      points: [
        "Ausscheidungen der Bakterien reizen das Zahnfleisch",
        "Zahnfleisch geht zurück, kann bluten"
      ] }
  ],
  verdauung: [
    { title: "Weg der Nahrung",
      points: [
        "Mund: kauen + Speichel",
        "Speiseröhre",
        "Magen: sammeln + Magensaft",
        "Dünndarm: Bauchspeichel, Gallensaft, Dünndarmsaft verdauen fertig",
        "Dickdarm: Wasser entziehen → After: Kot"
      ] },
    { title: "Stoffe in der Nahrung",
      points: [
        "Kohlenhydrate: Zucker, Stärke",
        "Eiweiße (Proteine): Baustoffe, Muskelaufbau",
        "Fette: viel Energie, langsam, speicherbar",
        "Mineralstoffe, Vitamine, Ballaststoffe, Wasser"
      ] },
    { title: "Gummibärchen-Versuch",
      points: [
        "Essig: aufgelöst (Säure)",
        "Öl: unverändert",
        "Wasser: groß (Gelatine saugt Wasser auf)",
        "Salzwasser: etwas größer, weniger Farbe"
      ] }
  ],
  herz: [
    { title: "Blutgefäße",
      points: [
        "Arterien: vom Herzen in den Körper",
        "Venen: vom Körper zurück zum Herzen"
      ] },
    { title: "Aufgaben des Blutes",
      points: [
        "Lunge: Sauerstoff ins Blut",
        "Dünndarm: Nährstoffe ins Blut",
        "versorgt alle Organe",
        "Abfallstoffe → Nieren"
      ] },
    { title: "Das Herz",
      points: [
        "faustgroß, Hohlmuskel",
        "mittig, eher links im Brustkorb",
        "2 Vorhöfe, 2 Kammern, Herzscheidewand",
        "Herzklappen: Blut fließt in die richtige Richtung"
      ] },
    { title: "Herzschlag (Puls)",
      points: [
        "Zusammenziehen und Entspannen des Herzmuskels",
        "in Ruhe 70- bis 80-mal pro Minute",
        "schneller bei Gefahr und Bewegung"
      ],
      tip: "Puls messen: 20 Sekunden zählen, mal 3 nehmen." }
  ],
  atmung: [
    { title: "Weg der Luft",
      points: [
        "Nase oder Mund → Rachen → Luftröhre",
        "Bronchien → kleine Röhrchen → Lungenbläschen"
      ] },
    { title: "Nase und Lungenbläschen",
      points: [
        "Nase: reinigt, erwärmt, befeuchtet die Luft",
        "Lungenbläschen: Sauerstoff ins Blut, Kohlenstoffdioxid hinaus"
      ] },
    { title: "Zwerchfell",
      points: [
        "Muskel unter der Lunge",
        "Einatmen: zieht sich zusammen",
        "Ausatmen: entspannt sich"
      ] }
  ],
  sinne: [
    { title: "Die fünf Sinne",
      points: [
        "Sehen (Auge), Hören (Ohr), Riechen (Nase)",
        "Schmecken (Zunge), Tasten (Haut)",
        "nehmen die Umwelt mit Sinneszellen wahr"
      ] },
    { title: "Ohr und Nase",
      points: [
        "Ohr: Hörsinneszellen → Lautstärke und Richtung",
        "Nase: Riechsinneszellen → Gerüche unterscheiden"
      ] },
    { title: "Zunge und Haut",
      points: [
        "Geschmacksknospen: süß, sauer, salzig, bitter, umami",
        "scharf ist keine Geschmacksrichtung",
        "Haut: Tastsinneszellen ertasten Gegenstände"
      ] },
    { title: "Das Auge",
      points: [
        "Sehsinneszellen nehmen Licht wahr → Formen und Farben",
        "Zapfen: Farbsehen",
        "Stäbchen: Hell-Dunkel-Sehen"
      ] }
  ]
};
