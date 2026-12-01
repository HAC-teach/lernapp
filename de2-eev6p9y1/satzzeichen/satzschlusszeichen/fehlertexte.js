// Fehlertexte zu „Punkt, Fragezeichen und Rufzeichen“ (Deutsch, 2. Klasse, Satzzeichen)
// Alle Texte selbst ausgedacht. Jeder Text hat etwa 250 Wörter und genau 10 Fehler – nur Fehler aus dem Thema des Textes.
// Ein Fehler steckt im Wort mit seinem Satzzeichen: [falsch|richtig|Erklärung], z. B. [sein.|sein?|…]. Die Kinder tippen das Wort an.
// Thema I: falsches Zeichen am Satzende (nur eindeutige Fälle). Thema II: fehlendes Zeichen am Satzende oder ein Punkt mitten im Satz.
// Absätze sind durch eine Leerzeile getrennt. Alles andere muss richtig sein.
const FEHLERTEXTE = [
  // ---------- I. Punkt, Fragezeichen oder Rufzeichen? ----------
  { topic: "ende", title: "Wo ist mein Turnbeutel?", hint: "Achte nur auf die Zeichen am Satzende: Passt Punkt, Fragezeichen oder Rufzeichen? Tippe das Wort mit dem falschen Zeichen an.",
    text: `
Am Dienstag haben wir immer Turnen. Ich packe meine Schultasche und suche meinen Turnbeutel. Wo kann er nur [sein.|sein?|Frage mit dem Fragewort „wo“ → Fragezeichen] Im Vorzimmer hängt er nicht. Unter meinem Bett liegt er auch [nicht?|nicht.|Aussage → Punkt]

Ich laufe in die Küche. Mama trinkt gerade Kaffee. Hat sie ihn vielleicht [gesehen.|gesehen?|Frage: Das Verb steht vorne → Fragezeichen] Mama schüttelt den Kopf. Dann fällt mir etwas ein. War ich gestern nicht bei [Oma.|Oma?|Frage: Das Verb steht vorne → Fragezeichen] Ja, das stimmt. Vielleicht liegt er noch dort.

Plötzlich steht mein Bruder in der Tür. Was macht er so früh in der [Küche.|Küche?|Frage mit dem Fragewort „was“ → Fragezeichen] Ich erzähle ihm alles. Er grinst und holt etwas aus seinem Zimmer. Es ist mein [Turnbeutel?|Turnbeutel.|Aussage, keine Frage → Punkt]

[Hurra.|Hurra!|Ausruf der Freude → Rufzeichen] Ich habe ihn wieder. Aber warum hat mein Bruder ihn [genommen.|genommen?|Frage mit dem Fragewort „warum“ → Fragezeichen] Er hat ihn gestern für das Fußballtraining ausgeborgt, weil sein eigener kaputt ist. Seine Turnschuhe sind auch noch drin. Typisch [Bruder?|Bruder!|Ausruf, keine Frage → Rufzeichen]

Jetzt muss ich mich beeilen. Der Bus fährt in fünf Minuten. Wo ist bloß meine [Jacke.|Jacke?|Frage mit dem Fragewort „wo“ → Fragezeichen] Sie hängt an der Garderobe, wie immer. Ich renne los und erwische den Bus gerade noch. In der Turnstunde spielen wir Völkerball. Mein Team gewinnt mit drei Punkten Vorsprung. Am Nachmittag bringe ich meinem Bruder seine Turnschuhe zurück. Er bedankt sich und verspricht, das nächste Mal vorher zu fragen.

Am Abend erzähle ich Papa die ganze Geschichte. Er lacht und sagt, dass ihm das früher auch oft passiert ist. Dann zeigt er mir einen Trick. Ich soll meine Sachen schon am Vorabend neben die Tür stellen. Das mache ich ab jetzt jeden Montag. So vergesse ich nichts mehr.` },

  { topic: "ende", title: "Ausflug in den Zoo", hint: "Achte nur auf die Zeichen am Satzende: Passt Punkt, Fragezeichen oder Rufzeichen? Tippe das Wort mit dem falschen Zeichen an.",
    text: `
Heute fährt unsere Klasse in den Zoo. Schon im Bus sind alle aufgeregt. Welche Tiere werden wir [sehen.|sehen?|Frage mit dem Fragewort „welche“ → Fragezeichen] Ich hoffe auf Elefanten und Giraffen.

Am Eingang bekommt jeder einen Plan. Unsere Lehrerin teilt uns in Gruppen ein. Meine Gruppe darf zuerst zu den [Affen?|Affen.|Aussage → Punkt] Die Affen turnen an Seilen und Ästen herum. Einer klaut einem anderen eine Banane. So ein [Frechdachs?|Frechdachs!|Ausruf, keine Frage → Rufzeichen]

Danach gehen wir zu den Pinguinen. Sie watscheln lustig über die Felsen. Wusstest du, dass Pinguine nicht fliegen [können.|können?|Frage: Das Verb steht vorne → Fragezeichen] Dafür schwimmen sie sehr schnell.

Beim Löwengehege bleiben alle stehen. Der Löwe liegt faul in der Sonne und gähnt. Wie groß seine Zähne [sind?|sind!|Ausruf des Staunens, keine Frage → Rufzeichen] Plötzlich brüllt er laut. Ein paar Kinder erschrecken sich. Keine Angst, er kann nicht [heraus?|heraus.|Aussage, keine Frage → Punkt]

Zu Mittag essen wir auf einer Wiese. Mein Freund hat seine Jause vergessen. Was soll er jetzt nur [essen.|essen?|Frage mit dem Fragewort „was“ → Fragezeichen] Ich gebe ihm die Hälfte von meinem Brot. Er freut sich sehr.

Am Nachmittag besuchen wir das Reptilienhaus. Dort ist es warm und feucht. Hinter einer Glasscheibe liegt eine riesige Schlange. Wo ist ihr [Kopf.|Kopf?|Frage mit dem Fragewort „wo“ → Fragezeichen] Wir suchen lange, bis wir ihn unter einem Ast entdecken. Zum Schluss dürfen wir noch auf den Spielplatz. Dort gibt es ein großes Klettergerüst in Form einer Giraffe. Wir klettern bis ganz nach oben und rutschen über ihren langen Hals hinunter.

Um drei Uhr müssen wir zurück zum Bus. Ich frage mich, wann wir wieder einen Ausflug [machen?|machen.|Versteckte Frage: „Ich frage mich, wann …“ ist eine Aussage → Punkt] Auf der Heimfahrt singen wir Lieder. Der Busfahrer lacht und singt mit. Was für ein schöner [Tag?|Tag!|„Was für ein …“ ist hier ein Ausruf → Rufzeichen]` },

  // ---------- II. Satzgrenzen finden ----------
  { topic: "grenzen", title: "Unser Wandertag", hint: "Achte auf das Satzende: Manchmal fehlt ein Satzzeichen, manchmal steht ein Punkt mitten im Satz. Tippe das Wort an, hinter dem der Fehler ist.",
    text: `
Gestern hatten wir Wandertag. Um acht Uhr trafen wir uns vor der [Schule|Schule.|Hier endet der Satz → Punkt] Jeder hatte einen Rucksack mit Jause und Getränken dabei. Unsere Lehrerin zählte alle [Kinder|Kinder.|Hier endet der Satz → Punkt] Dann ging es los.

Zuerst wanderten wir durch einen dichten [Wald|Wald.|Hier endet der Satz → Punkt] Vögel zwitscherten in den Bäumen. Einmal sahen wir sogar ein Reh. Es lief schnell davon, als es uns bemerkte. Hast du schon einmal ein Reh [gesehen|gesehen?|Hier endet eine Frage → Fragezeichen] Rehe sind sehr scheu.

Nach zwei Stunden kamen wir zu einer großen Wiese. Dort machten wir [Rast|Rast.|Hier endet der Satz → Punkt] Wir [aßen.|aßen|Der Satz geht weiter: „Wir aßen Brote, Äpfel und Kekse.“ → kein Punkt] Brote, Äpfel und Kekse. Danach spielten wir Fangen und [Verstecken|Verstecken.|Hier endet der Satz → Punkt] Mein Freund versteckte sich so gut, dass ihn lange niemand fand.

Am Nachmittag zogen dunkle Wolken auf. Bald fing es an zu tröpfeln. Unsere Lehrerin trieb uns zur Eile an. Zum Glück erreichten wir rechtzeitig eine [Hütte|Hütte.|Hier endet der Satz → Punkt] Dort warteten wir, bis der Regen vorbei war. Der Wirt [brachte.|brachte|Der Satz geht weiter: „Der Wirt brachte Tee und Kuchen für alle.“ → kein Punkt] Tee und Kuchen für alle. Draußen prasselte der Regen auf das Dach, aber drinnen war es warm und gemütlich.

Als der Regen aufgehört hatte, gingen wir weiter. Der Weg war jetzt rutschig und voller Pfützen. Mein Freund sprang absichtlich in jede Pfütze. Bald waren seine Schuhe ganz nass. Unsere Lehrerin schüttelte nur den Kopf. Auf dem letzten Stück sangen wir gemeinsam Lieder, damit der Weg nicht so lang wirkte.

Am Abend kamen wir müde, aber glücklich zurück. Meine Eltern warteten schon vor der Schule. Zu Hause erzählte ich ihnen alles. Dann fiel ich sofort ins [Bett|Bett.|Hier endet der Satz → Punkt]` },

  { topic: "grenzen", title: "Unser neuer Hund", hint: "Achte auf das Satzende: Manchmal fehlt ein Satzzeichen, manchmal steht ein Punkt mitten im Satz. Tippe das Wort an, hinter dem der Fehler ist.",
    text: `
Seit einer Woche haben wir einen [Hund|Hund.|Hier endet der Satz → Punkt] Er heißt Bruno und ist ein Mischling. Sein Fell ist braun mit weißen Flecken. Am liebsten spielt er mit seinem [Ball|Ball.|Hier endet der Satz → Punkt] Wenn ich ihn werfe, bringt er ihn sofort zurück.

Jeden Morgen gehe ich mit Bruno [spazieren|spazieren.|Hier endet der Satz → Punkt] Wir laufen durch den Park bis zum Teich. Dort gibt es viele Enten. Bruno will sie immer jagen, aber er darf nicht. Er muss an der Leine [bleiben|bleiben.|Hier endet der Satz → Punkt]

Am Anfang war Bruno sehr ängstlich. Er versteckte sich unter dem Sofa und kam nicht heraus. Was sollten wir nur [tun|tun?|Hier endet eine Frage → Fragezeichen] Meine Mutter legte ihm Futter vor das Sofa. Langsam kam er hervor und fraß alles auf.

Inzwischen kann Bruno [schon.|schon|Der Satz geht weiter: „Bruno kann schon Sitz und Platz.“ → kein Punkt] Sitz und Platz. Pfote geben übt er noch. Dafür bekommt er kleine Leckerlis. Er lernt sehr schnell, denn er ist sehr [klug|klug.|Hier endet der Satz → Punkt]

Nur eines mag Bruno gar nicht: das Baden. Sobald er die Badewanne sieht, läuft er davon. Dann müssen wir ihn im ganzen Haus [suchen|suchen.|Hier endet der Satz → Punkt] Einmal fanden wir ihn im Kleiderschrank zwischen den Pullovern. Wie ist er dort nur [hineingekommen|hineingekommen?|Hier endet eine Frage → Fragezeichen] Das ist bis heute ein Rätsel.

Am Wochenende gehen wir mit Bruno in die Hundeschule. Dort trifft er viele andere Hunde. Mit einem kleinen Pudel hat er schon Freundschaft geschlossen. Die beiden spielen nach dem Training immer zusammen. Die Trainerin sagt, dass Bruno große Fortschritte macht.

Am Abend schläft Bruno in seinem Korb im Vorzimmer. Manchmal schnarcht er ganz leise. Ich bin so froh, dass wir ihn [haben|haben.|Hier endet der Satz → Punkt]` }
];
