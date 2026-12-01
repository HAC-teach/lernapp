// Fehlertexte zu „Direkte Rede“ (Deutsch, 2. Klasse, Satzzeichen)
// Alle Texte selbst ausgedacht. Jeder Text hat etwa 250 Wörter und genau 10 Fehler – nur Fehler aus dem Thema des Textes
// (Thema I: nur Reden mit Begleitsatz vorne, Thema II: nur Reden mit Begleitsatz hinten).
// Ein Fehler steckt im Wort mit seinen Satzzeichen: [falsch|richtig|Erklärung]. Die Kinder tippen das Wort an.
// Absätze sind durch eine Leerzeile getrennt. Alles andere muss richtig sein.
const FEHLERTEXTE = [
  // ---------- I. Begleitsatz vorne ----------
  { topic: "vorne", title: "Mein Geburtstag", hint: "Achte auf die wörtliche Rede: Doppelpunkt nach dem Begleitsatz, Anführungszeichen unten und oben, Satzzeichen vor dem Schlusszeichen.",
    text: `
Am Samstag hatte ich Geburtstag. Schon am Morgen weckte mich Mama mit einem Lied. Dann [sagte|sagte:|Begleitsatz vorne → Doppelpunkt] „Alles Gute zum Geburtstag!“ Mein kleiner Bruder sprang auf mein Bett und rief: „Ich habe ein Geschenk für dich!“

Beim Frühstück lag ein großes Paket auf dem Tisch. Papa meinte: „Mach es ruhig gleich auf.“ Darin war ein neuer Fahrradhelm. Ich rief: [Danke!“|„Danke!“|Am Anfang der Rede fehlt das Anführungszeichen unten]

Am Nachmittag kamen meine Freunde. Meine Freundin fragte [sofort,|sofort:|Begleitsatz vorne → Doppelpunkt, kein Komma] „Wo ist die Torte?“ Mama antwortete: „Die bringe ich gleich. Zuerst spielen wir etwas.“

Wir spielten Topfschlagen und Sackhüpfen. Mein Freund rief: „Ich habe [gewonnen“!|gewonnen!“|Das Rufzeichen gehört zur Rede: vor das Schlusszeichen] Dann brachte Mama endlich die Torte. Sie war mit Erdbeeren und Schokolade verziert. Mein Bruder fragte: „Darf ich das größte Stück [haben.“|haben?“|Die Rede ist eine Frage → Fragezeichen] Alle lachten.

Nach dem Essen sagte Papa: „Jetzt gibt es noch eine [Überraschung“.|Überraschung.“|Der Punkt gehört zur Rede: vor das Schlusszeichen] Er führte uns in den Garten. Dort stand ein großes Zelt. Papa erklärte: „Heute dürft ihr draußen [schlafen.|schlafen.“|Am Ende der Rede fehlt das Anführungszeichen oben] Wir jubelten [laut|laut:|Begleitsatz vorne → Doppelpunkt] „Hurra!“

Bevor es dunkel wurde, brachte Mama Decken und Kissen in das Zelt. Sie fragte: „Habt ihr auch eure Taschenlampen?“ Wir nickten und zeigten sie ihr. Mein Bruder wollte unbedingt mit uns im Zelt schlafen. Papa sagte: „Du bist noch zu klein. Nächstes Jahr darfst du mitmachen.“ Mein Bruder war ein bisschen traurig, aber dann bekam er noch ein Stück Torte.

In der Nacht erzählten wir uns Gruselgeschichten. Irgendwann flüsterte meine Freundin: [“Ich|„Ich|Am Anfang steht das Anführungszeichen unten: „] höre etwas.“ Es war nur unsere Katze. Am Morgen sagte ich zu Mama: „Das war der schönste [Geburtstag.“|Geburtstag.|Die Rede geht noch weiter: Das Schlusszeichen steht erst am Ende der ganzen Rede] Danke für alles.“` },

  { topic: "vorne", title: "Einkaufen mit Opa", hint: "Achte auf die wörtliche Rede: Doppelpunkt nach dem Begleitsatz, Anführungszeichen unten und oben, Satzzeichen vor dem Schlusszeichen.",
    text: `
Am Freitag ging ich mit Opa einkaufen. Vor der Tür [fragte|fragte:|Begleitsatz vorne → Doppelpunkt] „Hast du den Einkaufszettel?“ Ich nickte und zog ihn aus der Tasche. Opa las vor: „Milch, Brot, Äpfel und [Käse“.|Käse.“|Der Punkt gehört zur Rede: vor das Schlusszeichen]

Im Geschäft holte ich einen Einkaufswagen. Opa sagte: „Du darfst schieben. Aber fahr bitte [langsam!|langsam!“|Am Ende der Rede fehlt das Anführungszeichen oben]

Bei den Äpfeln stand eine Verkäuferin. Sie [fragte,|fragte:|Begleitsatz vorne → Doppelpunkt, kein Komma] „Möchten Sie die grünen oder die roten?“ Opa antwortete: „Wir nehmen die [roten?“|roten.“|Die Rede ist eine Aussage → Punkt]

Dann suchten wir die Milch. Ich fand sie nicht und rief: [Opa,|„Opa,|Am Anfang der Rede fehlt das Anführungszeichen unten] wo ist die Milch?“ Opa zeigte nach hinten und sagte: „Ganz hinten im Kühlregal.“

An der Kassa stand eine lange Schlange. Ein kleines Kind weinte und rief: „Ich will [Schokolade“!|Schokolade!“|Das Rufzeichen gehört vor das Schlusszeichen] Seine Mutter sagte [ruhig|ruhig:|Begleitsatz vorne → Doppelpunkt] „Zu Hause gibt es gleich Abendessen.“

Als wir dran waren, fragte die Kassiererin: „Haben Sie eine [Kundenkarte.“|Kundenkarte?“|Die Rede ist eine Frage → Fragezeichen] Opa suchte lange in seiner Geldbörse. Dann sagte er: [“Leider|„Leider|Am Anfang steht das Anführungszeichen unten: „] nicht. Ich habe sie zu Hause vergessen.“ Die Kassiererin lächelte und sagte: „Das macht nichts. Sie bekommen die Punkte beim nächsten Mal.“

Dann packten wir alles in unsere Taschen. Opa fragte mich: „Kannst du die schwere Tasche tragen?“ Ich antwortete: „Natürlich, ich bin ja schon groß.“ Opa lachte und gab mir trotzdem die leichte Tasche.

Auf dem Heimweg trug ich das Brot und die Äpfel. Opa meinte: „Du bist ein toller Helfer.“ Darüber habe ich mich sehr gefreut. Zu Hause backten wir zusammen einen Apfelkuchen.` },

  // ---------- II. Begleitsatz hinten ----------
  { topic: "hinten", title: "Der Wackelzahn", hint: "Achte auf die wörtliche Rede mit Begleitsatz hinten: Der Punkt fällt weg, nach dem Schlusszeichen steht ein Komma, der Begleitsatz ist klein und endet mit einem Punkt.",
    text: `
Beim Abendessen biss ich in einen Apfel. Plötzlich tat es weh. [„Au!“|„Au!“,|Begleitsatz hinten → Komma nach dem Schlusszeichen] rief ich. Mama schaute mich erschrocken an. „Was ist [los?“|los?“,|Begleitsatz hinten → Komma nach dem Schlusszeichen] fragte sie. „Mein Zahn [wackelt.“,|wackelt“,|Begleitsatz hinten → Der Punkt in der Rede fällt weg] sagte ich.

Papa kam dazu. „Zeig mal her“, sagte er. Er schaute in meinen Mund und lachte. „Der fällt bald [raus“|raus“,|Begleitsatz hinten → Komma nach dem Schlusszeichen] meinte er. „Tut das sehr weh?“, fragte meine kleine Schwester. „Nur ein bisschen“, [Antwortete|antwortete|Der Begleitsatz geht nach dem Komma weiter: klein schreiben] ich.

Nach dem Essen wackelte ich die ganze Zeit mit der Zunge am Zahn. „Hör auf damit!“, sagte Mama. Aber ich konnte einfach nicht aufhören. Am Abend rief mein großer Cousin an. „Morgen ist er sicher draußen“, meinte er. „Hast du dabei geblutet?“, fragte ich ein bisschen ängstlich. „Nur ganz wenig“, antwortete er. „Das ist überhaupt nicht schlimm“, sagte er noch. Danach war ich viel ruhiger.

Vor dem Schlafengehen putzte ich vorsichtig die Zähne. Plötzlich hatte ich etwas Kleines in der Hand. „Er ist [draußen!“:|draußen!“,|Nach dem Schlusszeichen steht ein Komma, kein Doppelpunkt] jubelte ich. Alle kamen ins Badezimmer gelaufen. „Wie mutig du [bist!“|bist!“,|Begleitsatz hinten → Komma nach dem Schlusszeichen] lobte mich Papa.

Mama legte den Zahn in eine kleine Dose. „Den legen wir unter dein [Kopfkissen.“|Kopfkissen“,|Begleitsatz hinten → Der Punkt fällt weg, dafür steht ein Komma] sagte sie und zwinkerte. „Vielleicht kommt heute Nacht die Zahnfee“, flüsterte meine [Schwester|Schwester.|Am Ende des Begleitsatzes steht ein Punkt]

Am Morgen lag eine glänzende Münze unter meinem Kissen. [Ich|„Ich|Am Anfang der Rede fehlt das Anführungszeichen unten] habe eine Münze!“, rief ich und lief in die Küche. Ich zeigte sie allen. Jetzt warte ich schon auf den nächsten Wackelzahn. „Hoffentlich bringt die Zahnfee dann wieder eine Münze“, sagte ich zu meiner Schwester. Sie grinste nur.` },

  { topic: "hinten", title: "Das Fußballspiel", hint: "Achte auf die wörtliche Rede mit Begleitsatz hinten: Der Punkt fällt weg, nach dem Schlusszeichen steht ein Komma, der Begleitsatz ist klein und endet mit einem Punkt.",
    text: `
Am Sonntag spielte unsere Mannschaft gegen die Klasse nebenan. „Heute gewinnen [wir!“|wir!“,|Begleitsatz hinten → Komma nach dem Schlusszeichen] rief unser Kapitän vor dem Anpfiff. „Gebt alle euer Bestes“, sagte die Trainerin.

Das Spiel begann schnell. Nach fünf Minuten lag der Ball schon in unserem Tor. „Das gibt es doch [nicht“!|nicht!“,|Das Rufzeichen gehört vor das Schlusszeichen, danach ein Komma] schimpfte unser Torwart. „Kopf hoch, das schaffen wir [noch.“,|noch“,|Begleitsatz hinten → Der Punkt in der Rede fällt weg] rief die Trainerin vom Rand.

In der Pause saßen wir auf der Bank und tranken Wasser. „Wie steht es [eigentlich“?,|eigentlich?“,|Das Fragezeichen gehört vor das Schlusszeichen] fragte mein Freund. Er hatte nicht aufgepasst. „Eins zu null für die anderen“, [Antwortete|antwortete|Der Begleitsatz geht nach dem Komma weiter: klein schreiben] ich. Dann rief uns die Trainerin zusammen. „Ihr müsst mehr miteinander spielen“, erklärte sie. „Wer soll vorne stürmen?“, fragte unser Kapitän. „Du und dein Freund“, antwortete die Trainerin und zeigte auf mich. Ich war ganz aufgeregt.

In der zweiten Hälfte spielten wir viel besser. Ich bekam den Ball und lief los. „Schieß [doch!“|doch!“,|Begleitsatz hinten → Komma nach dem Schlusszeichen] rief mein Freund. Ich schoss, und der Ball flog ins Tor. [Tor!“,|„Tor!“,|Am Anfang der Rede fehlt das Anführungszeichen unten] schrien alle.

Kurz vor Schluss bekamen wir einen Eckball. Der Ball landete genau auf dem Kopf unseres Kapitäns, und er köpfte ihn ins Netz. Zwei zu eins für uns!

„Was für ein [Spiel!“:|Spiel!“,|Nach dem Schlusszeichen steht ein Komma, kein Doppelpunkt] jubelte die Trainerin nach dem Abpfiff. „Bekommen wir jetzt ein [Eis?“|Eis?“,|Begleitsatz hinten → Komma nach dem Schlusszeichen] fragte ich vorsichtig. „Natürlich“, lachte sie. „Ihr habt euch alle eines [verdient.“|verdient“,|Begleitsatz hinten → Der Punkt fällt weg, dafür steht ein Komma] sagte sie stolz. Auf dem Heimweg aßen wir alle ein großes Eis. „Das war der beste Sonntag überhaupt“, sagte mein Freund. Da hatte er recht.` }
];
