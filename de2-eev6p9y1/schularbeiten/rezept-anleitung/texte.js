// Texte für den „Crashkurs: Rezept und Spielanleitung“ (Deutsch, 2. Klasse) – alle selbst geschrieben.
// Aufbau nach dem Arbeitsblatt „Tipps für die Schularbeit – Rezept & Spielanleitung“ (Seite 2), Bauplan in BAUPLAN (questions.js).
// art = "rezept" oder "anleitung" – danach richtet sich der Bauplan.
// Rezept: zutaten/material = Listenpunkte (Material ohne Mengen), zubereitung = Absätze (je eine Liste von Sätzen), schluss = ein Satz.
//   Jedes Rezept bleibt in einer Form (Vorgangspassiv oder man-Form). Keine Kartoffelpuffer.
// Spielanleitung: spieler = eine Zeile, material = Listenpunkte mit Anzahl, die anderen Teile = Listen von Sätzen.
//   Bekannte freie Spiele ohne Markennamen; nicht Flip 7, Just One, Völkerball, Activity, The Mind.

const TEXTE = {
  // ---------- Beispiele auf den Lernkarten ----------
  palatschinken: {
    art: "rezept",
    titel: "Palatschinken",
    zutaten: ["250 ml Milch", "2 Eier", "150 g Mehl", "1 Prise Salz", "2 EL Öl", "4 EL Marillenmarmelade"],
    material: ["Rührschüssel", "Schneebesen", "Schöpflöffel", "Pfanne", "Pfannenwender"],
    zubereitung: [
      ["Zuerst werden die Milch, die Eier, das Mehl und das Salz in der Rührschüssel mit dem Schneebesen glatt gerührt."],
      ["Danach wird etwas Öl in der Pfanne erhitzt.", "Anschließend wird ein Schöpflöffel Teig in die Pfanne gegossen und dünn verteilt."],
      ["Nach ca. 1 Minute wird die Palatschinke mit dem Pfannenwender gewendet."],
      ["Zum Schluss wird jede Palatschinke mit Marmelade bestrichen und eingerollt."]
    ],
    schluss: "Guten Appetit!"
  },
  boeseeins: {
    art: "anleitung",
    titel: "Böse Eins",
    spieler: "2 bis 5 Spieler",
    material: ["1 Würfel", "1 Blatt Papier", "1 Bleistift"],
    ziel: ["Wer zuerst 50 Punkte erreicht, gewinnt."],
    vorbereitung: ["Zu Beginn wird für jeden Spieler eine Spalte auf das Blatt gezeichnet.", "Der Würfel wird in die Mitte gelegt."],
    ablauf: ["Der jüngste Spieler beginnt und würfelt, so oft er möchte.", "Die Augen werden zusammengezählt.", "Würfelt er eine Eins, bekommt er in dieser Runde keine Punkte, und der nächste Spieler ist an der Reihe.", "Hört er vorher auf, werden seine Punkte in seine Spalte geschrieben."],
    ende: ["Das Spiel endet, sobald ein Spieler 50 Punkte oder mehr hat."],
    schluss: "Viel Spaß beim Spielen!"
  },

  // ---------- Bauplan (Themen I und II) ----------
  muffins: {
    art: "rezept",
    titel: "Schoko-Bananen-Muffins",
    zutaten: ["2 reife Bananen", "2 Eier", "100 ml Öl", "80 g Zucker", "200 g Mehl", "1 Packung Backpulver", "100 g Schokostückchen"],
    material: ["Gabel", "Rührschüssel", "Kochlöffel", "Muffinblech", "Papierförmchen", "Backrohr"],
    zubereitung: [
      ["Zuerst heizt man das Backrohr auf 180 °C vor und setzt die Papierförmchen in das Muffinblech."],
      ["Danach zerdrückt man die Bananen in der Rührschüssel mit der Gabel.", "Anschließend rührt man die Eier, das Öl und den Zucker mit dem Kochlöffel darunter."],
      ["Nun mischt man das Mehl, das Backpulver und die Schokostückchen dazu."],
      ["Zum Schluss füllt man den Teig in die Förmchen und bäckt die Muffins ca. 25 Minuten im Backrohr."]
    ],
    schluss: "Viel Spaß beim Backen!"
  },
  domino: {
    art: "anleitung",
    titel: "Domino",
    spieler: "2 bis 4 Spieler",
    material: ["28 Dominosteine"],
    ziel: ["Wer als Erster alle seine Steine angelegt hat, gewinnt."],
    vorbereitung: ["Zuerst werden alle Steine verdeckt auf den Tisch gelegt und gemischt.", "Danach nimmt sich jeder Spieler fünf Steine.", "Die übrigen Steine bleiben verdeckt liegen."],
    ablauf: ["Der älteste Spieler beginnt und legt einen Stein offen in die Mitte.", "Reihum legt jeder Spieler einen Stein an, der an einem Ende die gleiche Augenzahl hat.", "Wer nicht anlegen kann, nimmt einen der übrigen Steine."],
    ende: ["Das Spiel ist aus, sobald ein Spieler keinen Stein mehr hat."],
    schluss: "Viel Spaß!"
  },

  // ---------- III. Texte gliedern ----------
  gemuesesuppe: {
    art: "rezept",
    titel: "Gemüsesuppe",
    zutaten: ["2 Karotten", "2 Kartoffeln", "1 Zwiebel", "1 EL Öl", "1 l Wasser", "1 TL Suppenwürze"],
    material: ["Sparschäler", "Schneidbrett", "Messer", "Kochtopf", "Kochlöffel"],
    zubereitung: [
      ["Zuerst schält man die Karotten und die Kartoffeln mit dem Sparschäler.", "Danach schneidet man das Gemüse und die Zwiebel auf dem Schneidbrett in kleine Würfel."],
      ["Anschließend erhitzt man das Öl im Kochtopf und dünstet die Zwiebel kurz an."],
      ["Nun gibt man das Gemüse, das Wasser und die Suppenwürze in den Topf.", "Man lässt die Suppe ca. 20 Minuten kochen, bis das Gemüse weich ist."],
      ["Zum Schluss rührt man die Suppe mit dem Kochlöffel noch einmal um."]
    ],
    schluss: "Guten Appetit!"
  },
  obstspiesse: {
    art: "rezept",
    titel: "Obstspieße mit Schokosauce",
    zutaten: ["1 Banane", "1 Apfel", "8 Erdbeeren", "100 g Zartbitterschokolade", "3 EL Schlagobers"],
    material: ["Schneidbrett", "Messer", "Holzspieße", "kleiner Kochtopf", "Teelöffel"],
    zubereitung: [
      ["Zuerst wird das Obst gewaschen.", "Danach werden die Banane und der Apfel auf dem Schneidbrett in Stücke geschnitten."],
      ["Anschließend werden die Obststücke abwechselnd auf die Holzspieße gesteckt."],
      ["Nun wird die Schokolade mit dem Schlagobers im kleinen Kochtopf langsam geschmolzen."],
      ["Zum Schluss wird die Sauce mit dem Teelöffel über die Spieße geträufelt."]
    ],
    schluss: "Lasst es euch schmecken!"
  },
  schnippschnapp: {
    art: "anleitung",
    titel: "Schnipp-Schnapp",
    spieler: "3 bis 6 Spieler",
    material: ["1 Kartenspiel mit 32 Karten"],
    ziel: ["Wer am Ende alle Karten besitzt, gewinnt."],
    vorbereitung: ["Zuerst werden die Karten gemischt.", "Danach werden alle Karten verdeckt an die Spieler verteilt.", "Jeder Spieler legt seine Karten als Stapel vor sich hin."],
    ablauf: ["Der jüngste Spieler beginnt und deckt seine oberste Karte auf.", "Reihum deckt jeder Spieler eine Karte auf seinen offenen Stapel.", "Haben zwei offene Karten den gleichen Wert, rufen alle schnell „Schnapp!“.", "Wer zuerst ruft, bekommt beide offenen Stapel."],
    ende: ["Das Spiel endet, sobald ein Spieler alle Karten gesammelt hat."],
    schluss: "Viel Spaß beim Spielen!"
  },
  zeitungstanz: {
    art: "anleitung",
    titel: "Zeitungstanz",
    spieler: "ab 6 Spieler",
    material: ["1 Zeitungsblatt pro Paar", "1 Musikbox"],
    ziel: ["Das Paar, das als Letztes auf seiner Zeitung tanzt, gewinnt."],
    vorbereitung: ["Zu Beginn bilden die Spieler Paare.", "Jedes Paar bekommt ein Zeitungsblatt und legt es auf den Boden."],
    ablauf: ["Sobald die Musik läuft, tanzen alle Paare auf ihrer Zeitung.", "Stoppt die Musik, wird jede Zeitung einmal gefaltet.", "Danach tanzen alle weiter.", "Wer neben die Zeitung tritt, scheidet mit seinem Partner aus."],
    ende: ["Das Spiel ist aus, wenn nur noch ein Paar übrig ist."],
    schluss: "Viel Spaß beim Tanzen!"
  }
};
