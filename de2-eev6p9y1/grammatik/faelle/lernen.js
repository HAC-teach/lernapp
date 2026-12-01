// Lernkarten zu „Die vier Fälle“ (übliches Schulwissen der Unterstufe, alle Beispiele selbst ausgedacht)
// LESSONS[topicId] = Liste von Karten: { title, points: [...], tip? }
// Die Karten werden vor dem Quiz zum Durchklicken angezeigt. Höchstens 5 Karten pro Thema.

const LESSONS = {
  grundlagen: [
    { title: "Die vier Fälle",
      points: [
        "1. Fall: Nominativ – Wer oder was?",
        "2. Fall: Genitiv – Wessen?",
        "3. Fall: Dativ – Wem?",
        "4. Fall: Akkusativ – Wen oder was?"
      ],
      tip: "Deutsche Namen: Werfall, Wesfall, Wemfall, Wenfall." },
    { title: "Woran erkennst du den Fall?",
      points: [
        "der Begleiter ändert sich",
        "manchmal auch die Endung des Nomens",
        "der Hund – des Hundes – dem Hund – den Hund"
      ] },
    { title: "Männlich und sächlich",
      points: [
        "männlich: der – des – dem – den",
        "sächlich: das – des – dem – das",
        "Genitiv oft mit -s / -es: des Pferdes"
      ] },
    { title: "Weiblich und Mehrzahl",
      points: [
        "weiblich: die – der – der – die",
        "Mehrzahl: die – der – den – die",
        "Dativ Mehrzahl mit -n: den Kindern"
      ],
      tip: "Bei „die“ sehen Nominativ und Akkusativ gleich aus – frag immer nach!" }
  ],
  bestimmen: [
    { title: "So bestimmst du den Fall",
      points: [
        "1. Verb im Satz finden",
        "2. Fall-Frage mit dem Verb stellen",
        "3. Die Antwort ist die Wortgruppe im gesuchten Fall"
      ] },
    { title: "Nominativ – Wer oder was?",
      points: [
        "das Subjekt steht im Nominativ",
        "Wer bellt? Der Hund.",
        "steht nicht immer am Satzanfang: Den Ball wirft der Junge."
      ] },
    { title: "Dativ und Akkusativ",
      points: [
        "Der Hund bringt dem Kind den Ball.",
        "Wem bringt er den Ball? → dem Kind → Dativ",
        "Wen oder was bringt er? → den Ball → Akkusativ"
      ] },
    { title: "Genitiv – Wessen?",
      points: [
        "steht oft hinter einem Nomen",
        "das Fahrrad meines Bruders",
        "Wessen Fahrrad? → meines Bruders"
      ],
      tip: "Frag immer mit dem ganzen Satz – nicht raten, nachfragen!" }
  ],
  verwenden: [
    { title: "Verben mit Dativ (Wem?)",
      points: [
        "helfen, danken, gratulieren",
        "gehören, gefallen, antworten",
        "Ich helfe dem Opa."
      ] },
    { title: "Verben mit Akkusativ (Wen oder was?)",
      points: [
        "besuchen, fragen, sehen",
        "füttern, kaufen, suchen",
        "Ich besuche den Opa."
      ] },
    { title: "Pronomen in den Fällen",
      points: [
        "ich – mir (Dativ) – mich (Akkusativ)",
        "du – dir (Dativ) – dich (Akkusativ)",
        "er – ihm (Dativ) – ihn (Akkusativ)"
      ],
      tip: "Hilfst du mir? (Wem?) – Holst du mich ab? (Wen?)" },
    { title: "Mein, dein … in den Fällen",
      points: [
        "Genitiv: meines Bruders, meiner Tante",
        "Dativ: meinem Bruder, meiner Tante",
        "Akkusativ: meinen Bruder, meine Tante"
      ] }
  ]
};
