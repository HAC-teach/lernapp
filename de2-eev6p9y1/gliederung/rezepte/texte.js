// Rezepte für „Rezepte gliedern“ (Deutsch, 2. Klasse) – alle selbst geschrieben.
// Aufbau nach dem Arbeitsblatt „Tipps für die Schularbeit – Rezept & Spielanleitung“ (Seite 2):
// Titel – Zutaten – Material – Zubereitung (in Absätzen) – Schlusssatz.
// zutaten/material = Listenpunkte, zubereitung = Liste von Absätzen (je eine Liste von Sätzen), schluss = ein Satz.
// Jedes Rezept bleibt in einer sprachlichen Form (Vorgangspassiv oder man-Form). Keine Kartoffelpuffer (Wunsch der Lehrkraft).

const TEXTE = {
  // ---------- Beispiel auf der Lernkarte ----------
  beerenbecher: {
    titel: "Beeren-Joghurt-Becher",
    zutaten: ["500 g Naturjoghurt", "2 EL Honig", "200 g gemischte Beeren", "4 EL Haferflocken"],
    material: ["Rührschüssel", "Esslöffel", "Gläser"],
    zubereitung: [
      ["Zuerst werden der Joghurt und der Honig in der Rührschüssel glatt gerührt."],
      ["Danach werden die Beeren gewaschen.", "Anschließend werden abwechselnd Joghurt, Beeren und Haferflocken in die Gläser geschichtet."],
      ["Zum Schluss wird jeder Becher mit ein paar Beeren verziert."]
    ],
    schluss: "Guten Appetit!"
  },

  // ---------- II. Textteile in den Bauplan legen ----------
  shake: {
    titel: "Erdbeer-Bananen-Shake",
    zutaten: ["250 g Erdbeeren", "1 Banane", "400 ml Milch", "1 EL Honig"],
    material: ["Messer", "Schneidbrett", "Standmixer", "Gläser"],
    zubereitung: [
      ["Zuerst werden die Erdbeeren gewaschen und die grünen Stiele entfernt.", "Danach wird die Banane geschält und in Scheiben geschnitten."],
      ["Anschließend werden die Früchte, die Milch und der Honig in den Standmixer gegeben.", "Nun wird alles ca. 1 Minute lang cremig gemixt."],
      ["Zum Schluss wird der Shake in zwei Gläser gefüllt."]
    ],
    schluss: "Lass es dir schmecken!"
  },
  topfenaufstrich: {
    titel: "Topfenaufstrich mit Schnittlauch",
    zutaten: ["250 g Topfen", "3 EL Sauerrahm", "1 Bund Schnittlauch", "1 Prise Salz", "4 Scheiben Vollkornbrot"],
    material: ["Schneidbrett", "Messer", "Rührschüssel", "Esslöffel"],
    zubereitung: [
      ["Zu Beginn wäscht man den Schnittlauch und schneidet ihn auf dem Schneidbrett in feine Röllchen."],
      ["Danach verrührt man den Topfen und den Sauerrahm in der Rührschüssel mit dem Esslöffel, bis die Masse cremig ist.", "Anschließend mischt man den Schnittlauch und das Salz unter."],
      ["Zuletzt streicht man den Aufstrich mit dem Messer auf die Brotscheiben."]
    ],
    schluss: "Guten Appetit!"
  },
  kaiserschmarren: {
    titel: "Kaiserschmarren",
    zutaten: ["4 Eier", "200 g Mehl", "300 ml Milch", "2 EL Zucker", "30 g Butter", "1 EL Staubzucker"],
    material: ["Rührschüssel", "Handmixer", "Schneebesen", "Pfanne", "Pfannenwender"],
    zubereitung: [
      ["Zuerst werden die Eier getrennt.", "Danach wird das Eiklar mit dem Handmixer zu festem Schnee geschlagen."],
      ["Anschließend werden Mehl, Milch, Dotter und Zucker in der Rührschüssel mit dem Schneebesen glatt gerührt.", "Dann wird der Schnee vorsichtig untergehoben."],
      ["Nun wird die Butter in der Pfanne erhitzt und der Teig hineingegossen.", "Nach ca. 4 Minuten wird der Teig gewendet und mit dem Pfannenwender in kleine Stücke gerissen."],
      ["Zum Schluss wird der Kaiserschmarren mit Staubzucker bestreut."]
    ],
    schluss: "Viel Spaß beim Nachkochen und guten Appetit!"
  },
  marmorkuchen: {
    titel: "Marmorkuchen",
    zutaten: ["250 g Butter", "200 g Zucker", "4 Eier", "300 g Mehl", "1 Packung Backpulver", "100 ml Milch", "2 EL Kakaopulver"],
    material: ["Gugelhupfform", "Rührschüssel", "Handmixer", "Gabel", "Backrohr"],
    zubereitung: [
      ["Zuerst wird das Backrohr auf 180 °C vorgeheizt.", "Danach wird die Gugelhupfform mit etwas Butter eingefettet."],
      ["Anschließend werden die Butter und der Zucker mit dem Handmixer schaumig gerührt.", "Nach und nach werden die Eier dazugegeben.", "Dann werden Mehl, Backpulver und Milch untergerührt."],
      ["Jetzt wird die Hälfte des Teiges in die Form gefüllt.", "Unter den restlichen Teig wird das Kakaopulver gemischt.", "Der dunkle Teig wird auf den hellen Teig gegeben und mit einer Gabel spiralförmig durchgezogen."],
      ["Zum Schluss wird der Kuchen ca. 50 Minuten gebacken."]
    ],
    schluss: "Gutes Gelingen!"
  },
  spiesse: {
    titel: "Tomaten-Mozzarella-Spieße",
    zutaten: ["250 g Cocktailtomaten", "250 g Mini-Mozzarella", "1 Bund Basilikum", "2 EL Olivenöl", "1 Prise Salz"],
    material: ["Sieb", "Küchenpapier", "Holzspieße", "Teller"],
    zubereitung: [
      ["Zuerst wäscht man die Tomaten und das Basilikum in einem Sieb.", "Danach trocknet man alles mit Küchenpapier ab."],
      ["Anschließend steckt man abwechselnd eine Tomate, ein Basilikumblatt und eine Mozzarellakugel auf jeden Holzspieß."],
      ["Zum Schluss legt man die Spieße auf einen Teller, beträufelt sie mit Olivenöl und bestreut sie mit Salz."]
    ],
    schluss: "Guten Appetit!"
  },

  // ---------- III. Ein Rezept selbst gliedern ----------
  pizzatoast: {
    titel: "Pizzatoast",
    zutaten: ["4 Scheiben Toastbrot", "4 EL Tomatensauce", "4 Scheiben Schinken", "100 g geriebener Käse", "1 TL Oregano"],
    material: ["Backblech", "Backpapier", "Esslöffel", "Backrohr"],
    zubereitung: [
      ["Zuerst wird das Backrohr auf 200 °C vorgeheizt.", "Danach wird das Backblech mit Backpapier ausgelegt."],
      ["Anschließend werden die Toastscheiben auf das Blech gelegt und mit dem Esslöffel mit Tomatensauce bestrichen.", "Dann wird auf jede Scheibe eine Scheibe Schinken gelegt."],
      ["Nun werden die Toasts mit Käse und Oregano bestreut.", "Zum Schluss werden sie ca. 10 Minuten goldbraun überbacken."]
    ],
    schluss: "Guten Appetit!"
  },
  crossies: {
    titel: "Schoko-Crossies",
    zutaten: ["200 g Zartbitterschokolade", "1 EL Kokosfett", "100 g Cornflakes"],
    material: ["Topf", "Metallschüssel", "Kochlöffel", "Teelöffel", "Backpapier"],
    zubereitung: [
      ["Zuerst bricht man die Schokolade in kleine Stücke und gibt sie mit dem Kokosfett in die Metallschüssel.", "Danach stellt man die Schüssel über einen Topf mit heißem Wasser."],
      ["Während die Schokolade schmilzt, rührt man immer wieder mit dem Kochlöffel um.", "Anschließend hebt man die Cornflakes vorsichtig unter."],
      ["Mit den zwei Teelöffeln setzt man kleine Häufchen auf das Backpapier.", "Zum Schluss lässt man die Crossies ca. 1 Stunde lang fest werden."]
    ],
    schluss: "Lass es dir schmecken!"
  },
  ruehrei: {
    titel: "Rührei mit Schnittlauch",
    zutaten: ["4 Eier", "4 EL Milch", "1 Prise Salz", "½ Bund Schnittlauch", "1 EL Butter"],
    material: ["Schüssel", "Gabel", "Schneidbrett", "Messer", "Pfanne", "Pfannenwender"],
    zubereitung: [
      ["Zuerst werden die Eier, die Milch und das Salz in der Schüssel mit der Gabel verquirlt.", "Danach wird der Schnittlauch auf dem Schneidbrett fein geschnitten."],
      ["Anschließend wird die Butter in der Pfanne bei mittlerer Hitze geschmolzen.", "Dann wird die Eimasse in die Pfanne gegossen."],
      ["Mit dem Pfannenwender wird das Ei langsam vom Rand zur Mitte geschoben, bis es fest ist.", "Zum Schluss wird das Rührei mit dem Schnittlauch bestreut."]
    ],
    schluss: "Guten Appetit!"
  },
  gurkensalat: {
    titel: "Gurkensalat",
    zutaten: ["1 Salatgurke", "150 g Sauerrahm", "1 EL Essig", "1 Prise Salz", "1 Prise Pfeffer", "1 TL Dille"],
    material: ["Gurkenhobel", "kleine Schüssel", "Schneebesen", "Salatschüssel"],
    zubereitung: [
      ["Zuerst wäscht man die Gurke.", "Danach hobelt man sie mit dem Gurkenhobel in dünne Scheiben."],
      ["Anschließend verrührt man Sauerrahm, Essig, Salz, Pfeffer und Dille in der kleinen Schüssel mit dem Schneebesen."],
      ["Dann gibt man die Gurkenscheiben in die Salatschüssel und mischt die Soße darunter.", "Zum Schluss lässt man den Salat ca. 10 Minuten ziehen."]
    ],
    schluss: "Lass es dir schmecken!"
  },
  bratapfel: {
    titel: "Bratäpfel",
    zutaten: ["4 Äpfel", "2 EL Rosinen", "2 EL gehackte Walnüsse", "1 EL Honig", "1 TL Zimt", "20 g Butter"],
    material: ["Apfelausstecher", "kleine Schüssel", "Teelöffel", "Auflaufform", "Backrohr"],
    zubereitung: [
      ["Zuerst wird das Backrohr auf 180 °C vorgeheizt.", "Danach werden die Äpfel gewaschen und das Kerngehäuse wird mit dem Apfelausstecher entfernt."],
      ["Anschließend werden Rosinen, Walnüsse, Honig und Zimt in der kleinen Schüssel vermischt.", "Die Füllung wird mit dem Teelöffel in die Äpfel gedrückt."],
      ["Nun werden die Äpfel in die Auflaufform gestellt und mit kleinen Butterstücken belegt.", "Zum Schluss werden sie ca. 25 Minuten gebacken."]
    ],
    schluss: "Gutes Gelingen!"
  },
  nudelsalat: {
    titel: "Nudelsalat",
    zutaten: ["250 g Nudeln", "1 Paprika", "150 g Mais", "100 g Schinken", "3 EL Joghurt", "2 EL Mayonnaise", "1 Prise Salz"],
    material: ["Topf", "Sieb", "Schneidbrett", "Messer", "Salatschüssel", "Löffel"],
    zubereitung: [
      ["Zuerst kocht man die Nudeln ca. 10 Minuten in einem Topf mit Wasser.", "Danach gießt man sie in das Sieb ab und lässt sie abkühlen."],
      ["Inzwischen schneidet man die Paprika und den Schinken auf dem Schneidbrett in kleine Würfel.", "Anschließend lässt man den Mais abtropfen."],
      ["Dann verrührt man Joghurt, Mayonnaise und Salz in der Salatschüssel.", "Zum Schluss mischt man Nudeln, Paprika, Schinken und Mais mit dem Löffel unter."]
    ],
    schluss: "Guten Appetit!"
  },
  vanillekipferl: {
    titel: "Vanillekipferl",
    zutaten: ["250 g Mehl", "200 g Butter", "100 g geriebene Mandeln", "80 g Zucker", "50 g Staubzucker", "2 Päckchen Vanillezucker"],
    material: ["Rührschüssel", "Frischhaltefolie", "Backblech", "Backpapier", "Backrohr", "Teller"],
    zubereitung: [
      ["Zuerst werden Mehl, Butter, Mandeln und Zucker in der Rührschüssel zu einem glatten Teig verknetet.", "Danach wird der Teig in Frischhaltefolie gewickelt und 30 Minuten kühl gestellt."],
      ["Inzwischen wird das Backrohr auf 170 °C vorgeheizt und das Backblech mit Backpapier belegt.", "Anschließend werden aus dem Teig kleine Kipferl geformt und auf das Blech gelegt."],
      ["Die Kipferl werden ca. 12 Minuten hell gebacken.", "Zum Schluss werden Staubzucker und Vanillezucker auf einem Teller gemischt und die warmen Kipferl darin gewälzt."]
    ],
    schluss: "Gutes Gelingen!"
  },
  punsch: {
    titel: "Kinderpunsch",
    zutaten: ["500 ml Früchtetee", "500 ml Apfelsaft", "200 ml Orangensaft", "1 Zimtstange", "2 Gewürznelken", "2 EL Honig"],
    material: ["Wasserkocher", "großer Topf", "Kochlöffel", "Schöpfer", "Tassen"],
    zubereitung: [
      ["Zuerst bereitet man mit dem Wasserkocher den Früchtetee zu."],
      ["Danach gießt man den Tee, den Apfelsaft und den Orangensaft in den großen Topf.", "Anschließend gibt man die Zimtstange und die Gewürznelken dazu."],
      ["Nun erhitzt man den Punsch und lässt ihn ca. 10 Minuten bei kleiner Hitze ziehen.", "Zum Schluss rührt man den Honig mit dem Kochlöffel ein und füllt den Punsch mit dem Schöpfer in die Tassen."]
    ],
    schluss: "Lass es dir schmecken!"
  }
};
