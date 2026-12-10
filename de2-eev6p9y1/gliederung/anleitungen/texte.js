// Spielanleitungen für „Anleitungen gliedern“ (Deutsch, 2. Klasse) – alle selbst geschrieben, bekannte freie Spiele, keine Markennamen.
// Aufbau nach dem Arbeitsblatt „Tipps für die Schularbeit – Rezept & Spielanleitung“ (Seite 2):
// Titel – Anzahl der Spieler – Material – Ziel des Spieles – Regeln (Vorbereitung, Spielablauf, Spielende) – Schlusssatz.
// Jeder Teil ist eine Liste von Sätzen (Material: Listenpunkte). Die Teile sind in SPIEL.teile (questions.js) beschrieben.
// Nicht verwenden (Wunsch der Lehrkraft): Flip 7, Just One, Völkerball, Activity, The Mind.

const TEXTE = {
  // ---------- Beispiel auf der Lernkarte ----------
  sackhuepfen: {
    titel: "Sackhüpfen",
    spieler: "ab 4 Spieler",
    material: ["1 großer Sack pro Spieler", "2 Seile für die Start- und die Ziellinie"],
    ziel: ["Wer als Erster über die Ziellinie hüpft, gewinnt."],
    vorbereitung: ["Zu Beginn werden die Start- und die Ziellinie mit den Seilen markiert.", "Danach steigt jeder Spieler in seinen Sack und stellt sich hinter die Startlinie."],
    ablauf: ["Auf ein Startsignal hüpfen alle Spieler los.", "Wer hinfällt, steht wieder auf und hüpft weiter."],
    ende: ["Das Spiel endet, sobald der erste Spieler die Ziellinie überquert."],
    schluss: "Viel Spaß beim Spielen!"
  },

  // ---------- II. Teile zuordnen (Bauplan) ----------
  schiffe: {
    titel: "Schiffe versenken",
    spieler: "2 Spieler",
    material: ["2 Blätter Karopapier", "2 Bleistifte"],
    ziel: ["Wer zuerst alle Schiffe des anderen Spielers versenkt, gewinnt."],
    vorbereitung: ["Zu Beginn zeichnet jeder Spieler zwei Felder mit 10 mal 10 Kästchen auf sein Blatt.", "Die Spalten werden mit A bis J beschriftet, die Zeilen mit 1 bis 10.", "Danach malt jeder Spieler heimlich seine Schiffe in das linke Feld: 1 Schiff mit 4 Kästchen, 2 Schiffe mit 3 Kästchen und 3 Schiffe mit 2 Kästchen."],
    ablauf: ["Der jüngere Spieler beginnt und nennt ein Kästchen, zum Beispiel „C5“.", "Der andere Spieler antwortet mit „Wasser“, „Treffer“ oder „versenkt“.", "Jeder Schuss wird im rechten Feld eingetragen.", "Nach einem Wasser ist der andere Spieler an der Reihe."],
    ende: ["Das Spiel endet, sobald ein Spieler alle Schiffe des Gegners versenkt hat."],
    schluss: "Viel Spaß beim Spielen!"
  },
  elferraus: {
    titel: "Elfer raus",
    spieler: "2 bis 6 Spieler",
    material: ["80 Zahlenkarten (1 bis 20 in vier Farben)"],
    ziel: ["Wer als Erster alle seine Karten abgelegt hat, gewinnt."],
    vorbereitung: ["Zuerst werden die Karten gut gemischt.", "Danach bekommt jeder Spieler zehn Karten.", "Die restlichen Karten werden als verdeckter Stapel in die Mitte gelegt."],
    ablauf: ["Wer eine Elf hat, beginnt und legt sie offen in die Mitte.", "Reihum legt jeder Spieler eine passende Karte an: eine andere Elf oder eine Karte derselben Farbe, die um eins höher oder niedriger ist.", "Wer nicht anlegen kann, zieht eine Karte vom Stapel, und der nächste Spieler ist an der Reihe."],
    ende: ["Sobald ein Spieler keine Karten mehr auf der Hand hat, ist das Spiel aus."],
    schluss: "Viel Spaß!"
  },
  werbinich: {
    titel: "Wer bin ich?",
    spieler: "3 bis 8 Spieler",
    material: ["1 Klebezettel pro Spieler", "1 Stift pro Spieler"],
    ziel: ["Wer als Erster herausfindet, wer er ist, gewinnt."],
    vorbereitung: ["Zu Beginn schreibt jeder Spieler heimlich den Namen eines bekannten Tieres oder einer bekannten Figur auf einen Klebezettel.", "Danach klebt er den Zettel seinem linken Nachbarn auf die Stirn, ohne dass dieser ihn lesen kann."],
    ablauf: ["Der jüngste Spieler beginnt und stellt eine Frage, die man mit Ja oder Nein beantworten kann, zum Beispiel: „Bin ich ein Tier?“", "Bei einem Ja darf er weiterfragen.", "Bei einem Nein ist der nächste Spieler an der Reihe."],
    ende: ["Wer seinen Namen errät, hat gewonnen.", "Die anderen spielen weiter, bis alle ihren Namen erraten haben."],
    schluss: "Viel Spaß beim Raten!"
  },
  kettenfangen: {
    titel: "Kettenfangen",
    spieler: "ab 8 Spieler",
    material: ["4 Hütchen"],
    ziel: ["Wer als Letzter übrig bleibt und nicht gefangen wurde, gewinnt."],
    vorbereitung: ["Zuerst wird mit den Hütchen ein Spielfeld abgegrenzt.", "Danach wird ein Fänger bestimmt."],
    ablauf: ["Auf ein Startsignal versucht der Fänger, einen anderen Spieler abzuschlagen.", "Wer gefangen wird, nimmt den Fänger an der Hand und fängt gemeinsam mit ihm weiter.", "So wird die Kette immer länger.", "Nur die Spieler an den beiden Enden der Kette dürfen abschlagen."],
    ende: ["Das Spiel endet, wenn nur noch ein Spieler frei ist."],
    schluss: "Viel Spaß beim Spielen!"
  },
  muehle: {
    titel: "Mühle",
    spieler: "2 Spieler",
    material: ["1 Mühlebrett", "9 weiße Spielsteine", "9 schwarze Spielsteine"],
    ziel: ["Wer dem Gegner so viele Steine wegnimmt, dass er nur noch zwei hat, gewinnt."],
    vorbereitung: ["Zu Beginn wird das Brett zwischen die Spieler gelegt.", "Jeder Spieler nimmt sich die neun Steine einer Farbe."],
    ablauf: ["Weiß beginnt und setzt einen Stein auf einen freien Punkt des Brettes.", "Danach setzen die Spieler abwechselnd ihre Steine.", "Wenn alle Steine gesetzt sind, wird in jedem Zug ein Stein entlang einer Linie auf einen freien Nachbarpunkt geschoben.", "Wer drei Steine in eine Reihe bringt, hat eine Mühle und darf einen Stein des Gegners vom Brett nehmen."],
    ende: ["Das Spiel ist aus, wenn ein Spieler nur noch zwei Steine hat oder nicht mehr ziehen kann."],
    schluss: "Viel Spaß!"
  },

  // ---------- III. Text selbst gliedern ----------
  kaesekaestchen: {
    titel: "Käsekästchen",
    spieler: "2 Spieler",
    material: ["1 Blatt Karopapier", "2 Stifte in verschiedenen Farben"],
    ziel: ["Wer am Ende die meisten Kästchen besitzt, gewinnt."],
    vorbereitung: ["Zu Beginn wird auf dem Karopapier ein Spielfeld mit 5 mal 5 Kästchen umrandet.", "Jeder Spieler bekommt einen Stift."],
    ablauf: ["Der jüngere Spieler beginnt und zieht eine Linie entlang einer Kästchenseite.", "Danach ist der andere Spieler an der Reihe.", "Wer die vierte Seite eines Kästchens zeichnet, schreibt seinen Anfangsbuchstaben hinein und darf noch eine Linie ziehen."],
    ende: ["Das Spiel endet, wenn alle Kästchen vergeben sind.", "Dann zählt jeder Spieler seine Kästchen."],
    schluss: "Viel Spaß beim Spielen!"
  },
  schokolade: {
    titel: "Schokoladenspiel",
    spieler: "4 bis 8 Spieler",
    material: ["1 Tafel Schokolade", "1 Teller", "1 Messer und 1 Gabel", "1 Mütze, 1 Schal und 1 Paar Handschuhe", "1 Würfel"],
    ziel: ["Wer die meisten Stücke Schokolade isst, hat gewonnen."],
    vorbereitung: ["Zu Beginn wird die Schokolade ausgepackt und auf den Teller in die Mitte gelegt.", "Messer, Gabel, Mütze, Schal und Handschuhe werden daneben bereitgelegt."],
    ablauf: ["Der jüngste Spieler beginnt zu würfeln, danach geht der Würfel reihum.", "Wer eine Sechs würfelt, zieht schnell Mütze, Schal und Handschuhe an.", "Dann darf er mit Messer und Gabel Stücke von der Schokolade abschneiden und essen, bis der nächste Spieler eine Sechs würfelt."],
    ende: ["Das Spiel ist aus, sobald die ganze Schokolade aufgegessen ist."],
    schluss: "Viel Spaß und guten Appetit!"
  },
  dame: {
    titel: "Dame",
    spieler: "2 Spieler",
    material: ["1 Schachbrett", "12 weiße Spielsteine", "12 schwarze Spielsteine"],
    ziel: ["Wer alle Steine des Gegners schlägt oder ihn so einsperrt, dass er nicht mehr ziehen kann, gewinnt."],
    vorbereitung: ["Zuerst wird das Brett so hingelegt, dass jeder Spieler links unten ein dunkles Feld hat.", "Danach stellt jeder Spieler seine zwölf Steine auf die dunklen Felder der drei Reihen vor sich."],
    ablauf: ["Weiß beginnt, danach wird abwechselnd gezogen.", "Ein Stein zieht immer schräg nach vorne auf das nächste freie dunkle Feld.", "Steht ein Stein des Gegners schräg vor einem eigenen Stein und ist das Feld dahinter frei, wird er übersprungen und geschlagen.", "Erreicht ein Stein die letzte Reihe, wird er zur Dame und darf auch rückwärts ziehen."],
    ende: ["Das Spiel endet, wenn ein Spieler keine Steine mehr hat oder nicht mehr ziehen kann."],
    schluss: "Viel Spaß!"
  },
  bingo: {
    titel: "Zahlen-Bingo",
    spieler: "3 bis 30 Spieler",
    material: ["1 Bingokarte mit 25 Zahlen pro Spieler", "1 Stift pro Spieler", "75 Zahlenkärtchen in einem Beutel"],
    ziel: ["Wer zuerst fünf Zahlen in einer Reihe durchgestrichen hat, gewinnt."],
    vorbereitung: ["Zu Beginn bekommt jeder Spieler eine Bingokarte und einen Stift.", "Ein Spieler wird zum Spielleiter bestimmt und nimmt den Beutel mit den Zahlenkärtchen."],
    ablauf: ["Der Spielleiter zieht ein Kärtchen und liest die Zahl laut vor.", "Wer diese Zahl auf seiner Karte hat, streicht sie durch.", "Danach zieht der Spielleiter das nächste Kärtchen."],
    ende: ["Sobald ein Spieler fünf Zahlen waagrecht, senkrecht oder schräg durchgestrichen hat, ruft er laut „Bingo!“ und das Spiel ist aus."],
    schluss: "Viel Glück und viel Spaß!"
  },
  fischer: {
    titel: "Fischer, wie tief ist das Wasser?",
    spieler: "ab 6 Spieler",
    material: ["2 lange Seile"],
    ziel: ["Wer als Letzter nicht vom Fischer gefangen wird, gewinnt."],
    vorbereitung: ["Zuerst werden die beiden Seile an den gegenüberliegenden Enden des Platzes als Ufer auf den Boden gelegt.", "Danach wird ein Spieler zum Fischer bestimmt und stellt sich in die Mitte.", "Alle anderen Spieler stellen sich als Fische hinter ein Seil."],
    ablauf: ["Die Fische rufen: „Fischer, Fischer, wie tief ist das Wasser?“", "Der Fischer antwortet zum Beispiel: „Zehn Meter tief!“ und sagt dazu, wie die Fische laufen müssen, etwa auf einem Bein.", "Nun laufen alle Fische auf diese Art zum anderen Ufer, und der Fischer versucht, sie abzuschlagen.", "Wer gefangen wird, hilft ab jetzt dem Fischer beim Fangen."],
    ende: ["Das Spiel endet, wenn nur noch ein Fisch übrig ist."],
    schluss: "Viel Spaß beim Spielen!"
  },
  stopptanz: {
    titel: "Stopptanz",
    spieler: "ab 5 Spieler",
    material: ["1 Lautsprecher mit Musik"],
    ziel: ["Wer als letzter Tänzer übrig bleibt, gewinnt."],
    vorbereitung: ["Zuerst wird ein Spielleiter bestimmt, der die Musik startet und stoppt.", "Alle anderen Spieler verteilen sich im Raum."],
    ablauf: ["Sobald die Musik läuft, tanzen alle Spieler.", "Plötzlich stoppt der Spielleiter die Musik.", "Jetzt müssen alle sofort wie eine Statue stehen bleiben.", "Wer sich noch bewegt, scheidet aus.", "Danach startet der Spielleiter die Musik wieder."],
    ende: ["Das Spiel ist zu Ende, wenn nur noch ein Tänzer übrig ist."],
    schluss: "Viel Spaß beim Tanzen!"
  },
  mikado: {
    titel: "Mikado",
    spieler: "2 bis 4 Spieler",
    material: ["41 Mikadostäbe", "1 Blatt Papier", "1 Stift"],
    ziel: ["Wer am Ende die meisten Punkte hat, gewinnt."],
    vorbereitung: ["Zu Beginn nimmt ein Spieler alle Stäbe in eine Hand und stellt sie senkrecht auf den Tisch.", "Dann lässt er sie los, sodass sie durcheinanderfallen."],
    ablauf: ["Der jüngste Spieler beginnt und versucht, einen Stab aufzuheben, ohne dass sich ein anderer Stab bewegt.", "Gelingt das, darf er den Stab behalten und den nächsten aufheben.", "Wackelt ein anderer Stab, ist der nächste Spieler an der Reihe."],
    ende: ["Wenn alle Stäbe aufgehoben sind, ist das Spiel aus.", "Nun zählt jeder Spieler die Punkte seiner Stäbe zusammen und schreibt sie auf das Blatt."],
    schluss: "Viel Spaß!"
  },
  kim: {
    titel: "Kim-Spiel",
    spieler: "3 bis 10 Spieler",
    material: ["15 kleine Gegenstände (z. B. Radiergummi, Löffel, Schlüssel)", "1 Tuch", "1 Blatt Papier und 1 Stift pro Spieler"],
    ziel: ["Wer sich die meisten Gegenstände merkt, gewinnt."],
    vorbereitung: ["Zuerst wird ein Spielleiter bestimmt.", "Er legt die Gegenstände auf einen Tisch und deckt sie mit dem Tuch zu.", "Danach stellen sich alle Spieler rund um den Tisch."],
    ablauf: ["Der Spielleiter nimmt das Tuch für eine Minute weg.", "In dieser Zeit schauen sich alle Spieler die Gegenstände genau an.", "Dann werden die Gegenstände wieder zugedeckt, und jeder Spieler schreibt auf, was er sich gemerkt hat."],
    ende: ["Zum Schluss deckt der Spielleiter die Gegenstände auf, und alle vergleichen ihre Listen.", "Wer die meisten Gegenstände richtig aufgeschrieben hat, ist der Sieger."],
    schluss: "Viel Spaß beim Merken!"
  }
};
