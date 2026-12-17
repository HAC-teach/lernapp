// Verzeichnis aller Lernspiele für die Lehrer-Ansicht.
// Neues Kapitel / neuer Jahrgang / neues Fach: hier eintragen.
// folder = Jahrgangsordner im Repo, path = Kapitelordner darin.
// spiele = fertige Lernspiele in Unterordnern (bei Kapiteln, die eine Liste mehrerer Lernspiele sind, z. B. Deutsch).
const FAECHER = [
  {
    id: "bio", name: "Biologie", color: "#3f9a6f", soft: "#e3f4ea",
    klassen: [
      { name: "1. Klasse", folder: "bio1-xar575rw", kapitel: [
        { name: "1. Was ist Biologie?", path: "biologie/" },
        { name: "2. Der Mensch", path: "mensch/" },
        { name: "3. Säugetiere", path: "saeugetiere/" }
      ] },
      { name: "2. Klasse", folder: "bio2-ic0yjzio", kapitel: [
        { name: "1. Pflanzen und Pilze", path: "pflanzen-pilze/" },
        { name: "2. Die Zelle", path: "zelle/" },
        { name: "3. Sinnesorgane", path: "sinnesorgane/" },
        { name: "4. Ökosystem Wald", path: "wald/" },
        { name: "5. Wirbellose Tiere", path: "wirbellose/" }
      ] },
      { name: "3. Klasse", folder: "bio3-pnnstwfb", kapitel: [
        { name: "1. Gewässer", path: "gewaesser/" }
      ] }
    ]
  },
  {
    id: "de", name: "Deutsch", color: "#c8483b", soft: "#fbe6e1",
    klassen: [
      { name: "2. Klasse", folder: "de2-eev6p9y1", kapitel: [
        { name: "1. Textsorten", path: "textsorten/", spiele: ["anleitungen/", "rezepte/"] },
        { name: "2. Grammatik", path: "grammatik/", spiele: ["verb-aktiv-passiv/", "verb-modus-modalverben/", "man-form/", "faelle/", "praepositionen/"] },
        { name: "3. Rechtschreibung", path: "rechtschreibung/", spiele: ["nomen-grossschreibung/", "doppelkonsonanten-dehnungs-h/", "langes-i-lange-vokale/", "s-schreibung/", "umlaute/", "das-dass/"] },
        { name: "4. Satzzeichen", path: "satzzeichen/", spiele: ["satzschlusszeichen/", "direkte-rede/"] },
        { name: "5. Gliederung", path: "gliederung/", spiele: ["anleitungen/", "rezepte/"] },
        { name: "Schularbeit: Crashkurs Rezept und Spielanleitung", path: "schularbeit-rezept-anleitung/" }
      ] }
    ]
  }
];
