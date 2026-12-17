// Lernkarten zu „das oder dass?“ (Regeln nach den Buchseiten „Die dass-/das-Schreibung“, alle Beispiele selbst ausgedacht)
// LESSONS[topicId] = Liste von Karten: { title, points: [...], tip? }. Höchstens 5 Karten pro Thema.

const LESSONS = {
  dass: [
    { title: "dass = Konjunktion (Bindewort)",
      points: [
        "verbindet zwei Sätze",
        "Hauptsatz + Gliedsatz",
        "„dass“ leitet den Gliedsatz ein",
        "Ich hoffe, dass du kommst."
      ] },
    { title: "Der dass-Satz",
      points: [
        "Personalform (gebeugtes Verb) an letzter Stelle",
        "Ich weiß, dass du gut singen kannst.",
        "„welches“ oder „dieses“ passt nie statt „dass“"
      ] },
    { title: "Der Beistrich",
      points: [
        "vor „dass“ steht ein Beistrich",
        "Wir glauben, dass es klappt.",
        "andere Wörter davor: ohne dass, anstatt dass",
        "Er ging, ohne dass ihn jemand sah."
      ],
      tip: "Bei „ohne dass“ und „anstatt dass“ steht der Beistrich vor dem ganzen Ausdruck." },
    { title: "Typisch vor „dass“",
      points: [
        "wissen, glauben, hoffen, sagen, merken, sich freuen",
        "die Angst, dass … · das Gefühl, dass …",
        "so …, dass …: Es war so kalt, dass der See zufror.",
        "sodass: Es regnete, sodass wir drinnen blieben."
      ] },
    { title: "„Dass“ am Satzanfang",
      points: [
        "Der dass-Satz kann auch vorne stehen.",
        "Dass du da bist, freut mich.",
        "Beistrich nach dem dass-Satz"
      ],
      tip: "Umdrehen: Es freut mich, dass du da bist. → Dass du da bist, freut mich." }
  ],
  das: [
    { title: "das = Artikel (Begleiter)",
      points: [
        "steht immer vor einem Nomen",
        "das Buch, das Fenster",
        "auch mit Adjektiv dazwischen: das alte Haus",
        "Fall und Zahl passen zum Nomen."
      ] },
    { title: "das = Demonstrativpronomen",
      points: [
        "hinweisendes Fürwort",
        "zeigt auf etwas: eine Sache, eine Handlung",
        "steht allein, ohne Nomen",
        "Ersatzprobe: dies, dieses, jenes",
        "Das glaube ich nicht. → Dies glaube ich nicht."
      ] },
    { title: "das = Relativpronomen",
      points: [
        "bezügliches Fürwort",
        "bezieht sich auf ein Nomen davor",
        "leitet einen Gliedsatz ein (Beistrich davor)",
        "Ersatzprobe: welches",
        "das Haus, das (welches) dort steht"
      ] },
    { title: "Die drei Arten im Überblick",
      points: [
        "Nomen danach → Artikel",
        "dies / dieses / jenes passt → Demonstrativpronomen",
        "welches passt → Relativpronomen",
        "Das ist das Rad, das ich meine.",
        "→ Demonstrativpronomen · Artikel · Relativpronomen"
      ],
      tip: "Alle drei schreibt man mit einem s." }
  ],
  probe: [
    { title: "Die Ersatzprobe",
      points: [
        "Setze dieses, jenes oder welches ein.",
        "Es passt → das",
        "Es passt nicht → dass"
      ],
      tip: "Merksatz: Kannst du „dieses“ oder „welches“ sagen, schreibst du „das“ mit einem s." },
    { title: "Beispiele",
      points: [
        "Das Lied, das (welches) du singst, ist schön. → das",
        "Das (Dies) stimmt! → das",
        "Ich glaube, dass es regnet. → welches? passt nicht → dass"
      ] },
    { title: "Achtung: Beistrich",
      points: [
        "vor dem Relativpronomen „das“: Beistrich",
        "vor „dass“: auch Beistrich",
        "Der Beistrich hilft also nicht beim Entscheiden.",
        "Immer die Ersatzprobe machen!"
      ] },
    { title: "Am Satzanfang",
      points: [
        "Das ist mein Platz. → Dies ist … → das",
        "Das Spiel beginnt. → Nomen danach → das",
        "Dass du kommst, freut mich. → dass"
      ] },
    { title: "Mehrere in einem Satz",
      points: [
        "Jede Stelle einzeln prüfen!",
        "Ich weiß, dass das Spiel, das wir spielen, lustig ist.",
        "dass = Konjunktion · das = Artikel · das = Relativpronomen",
        "auch möglich: dass das (Ich hoffe, dass das klappt.)"
      ] }
  ]
};
