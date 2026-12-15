// Lernkarten zum Thema "1. Was ist Biologie?" (Inhalt aus PPP_Was ist Biologie.pptx, ohne ausgeblendete Folien)
// LESSONS[topicId] = Liste von Karten: { title, points: [...], tip? }
// Die Karten werden vor dem Quiz zum Durchklicken angezeigt.
// Höchstens 5 Karten pro Thema, nur das Wichtigste in kurzen Stichworten.

const LESSONS = {
  bereiche: [
    { title: "Was ist Biologie?",
      points: [
        "bios = Leben, logos = Lehre",
        "Lehre vom Leben und den Lebewesen",
        "ca. 2 Millionen bekannte Lebewesen"
      ] },
    { title: "Was wird erforscht?",
      points: [
        "Tiere",
        "Pflanzen",
        "kleinste Lebewesen, z. B. Bakterien"
      ] },
    { title: "Wichtige Bereiche",
      points: [
        "Botanik: Pflanzen",
        "Zoologie: Tiere",
        "Anatomie: Körper und Organe",
        "Systematik (Taxonomie): Einteilung in Gruppen"
      ] },
    { title: "Weitere Bereiche",
      points: [
        "Anthropologie = Menschenkunde",
        "Ökologie, Genetik, Pilzkunde",
        "Mikrobiologie, Verhaltensbiologie"
      ] }
  ],
  leben: [
    { title: "Kennzeichen des Lebens",
      points: [
        "Fortpflanzung",
        "Stoffwechsel",
        "Wachstum und Entwicklung",
        "Reaktion auf die Umwelt (Reizbarkeit)",
        "selbständige Bewegung"
      ],
      tip: "Nur wenn ALLE zutreffen, ist es ein Lebewesen." },
    { title: "Stoffwechsel",
      points: [
        "Stoffe aufnehmen und verarbeiten",
        "nicht benötigte Stoffe ausscheiden"
      ] },
    { title: "Wachstum und Reizbarkeit",
      points: [
        "Wachstum: Größe, Gestalt, Gewicht verändern sich",
        "Reizbarkeit: Reize aufnehmen, verarbeiten, reagieren"
      ] },
    { title: "Bewegung und Zellen",
      points: [
        "Bewegung aus eigener Kraft (auch Pflanzen zum Licht)",
        "alle Lebewesen bestehen aus Zellen"
      ] }
  ],
  ordnen: [
    { title: "Ordnen und Vergleichen",
      points: [
        "Lebewesen mit ähnlichen Merkmalen → eine Gruppe",
        "z. B. Säugetiere (Tiere), Blütenpflanzen (Pflanzen)"
      ] },
    { title: "Verwandtschaft",
      points: [
        "je mehr gemeinsame Merkmale, desto näher verwandt"
      ] },
    { title: "Stammbaum der Lebewesen",
      points: [
        "zeigt, wie Lebewesen verwandt sind",
        "Äste: Tiere, Pflanzen, Pilze, Algen, Bakterien …"
      ] }
  ],
  wirbeltiere: [
    { title: "Kennzeichen",
      points: [
        "Innenskelett aus Knochen",
        "Wirbelsäule"
      ] },
    { title: "Fünf Gruppen",
      points: [
        "Säugetiere: Elefant, Delfin, Gämse, Fledermaus",
        "Vögel: Greifvögel, Pinguine, Papageien",
        "„Reptilien“: Schlangen, Geckos, Schildkröten",
        "Amphibien: Kröten, Salamander",
        "Fische: Haie, Anemonenfische"
      ] },
    { title: "Artenzahlen",
      points: [
        "Fische ca. 34 800",
        "„Reptilien“ ca. 11 700, Vögel ca. 11 000",
        "Amphibien ca. 8 500, Säugetiere ca. 6 500"
      ] }
  ]
};
