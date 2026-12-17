// Fehlertexte zu „das oder dass?“ (Deutsch, 2. Klasse, Rechtschreibung)
// Alle Texte selbst ausgedacht. Jeder Text hat etwa 250 Wörter und genau 10 Fehler – nur Fehler aus dem Thema des Textes:
//   I. dass:  „das“ steht, wo die Konjunktion „dass“ hingehört.
//   II. das:  „dass“ steht, wo „das“ (Artikel, Demonstrativ- oder Relativpronomen) hingehört.
//   III. probe: beides gemischt.
// Jede falsche Stelle ist eindeutig: Nur eine Schreibweise ergibt einen richtigen Satz.
// Im Text: [falsch|richtig|Erklärung]. Absätze sind durch eine Leerzeile getrennt. Alles andere muss richtig geschrieben sein.
const FEHLERTEXTE = [
  // ---------- I. dass – die Konjunktion ----------
  { topic: "dass", title: "Der verlorene Schlüssel", hint: "An 10 Stellen steht „das“, wo die Konjunktion „dass“ hingehört. Alle anderen „das“ und „dass“ sind richtig.",
    text: `
Am Montag merkte ich in der Früh, [das|dass|merken, dass …: Konjunktion] mein Haustürschlüssel fehlte. Das war schlimm, denn meine Eltern arbeiten bis zum Abend. Ich hoffte, [das|dass|hoffen, dass …: Konjunktion] er irgendwo in meiner Schultasche steckte. Also leerte ich das ganze Fach aus. Leider fand ich nur Stifte, ein altes Jausenbrot und das Heft, das ich seit Tagen suchte.

In der Pause erzählte ich meiner Freundin, [das|dass|erzählen, dass …: Konjunktion] ich den Schlüssel verloren hatte. Sie meinte, dass ich nicht in Panik geraten sollte. „Ich bin sicher, [das|dass|sicher, dass …: Konjunktion] er wieder auftaucht“, sagte sie. Gemeinsam gingen wir meinen Schulweg in Gedanken durch. Da fiel mir ein, [das|dass|einfallen, dass …: Konjunktion] ich am Morgen beim Bäcker gewesen war.

Nach der Schule liefen wir sofort hin. Die Verkäuferin lächelte, als sie uns sah. Sie erzählte, [das|dass|erzählen, dass …: Konjunktion] ein Kunde einen Schlüssel mit einem roten Anhänger gefunden hatte. Das war meiner! Ich war so erleichtert, [das|dass|so …, dass: Konjunktion] ich ihr am liebsten um den Hals gefallen wäre. Sie gab mir den Schlüssel, ohne [das|dass|ohne dass: Konjunktion] ich lange erklären musste.

Am Abend erzählte ich meinen Eltern alles. Mein Vater lachte und sagte, dass ihm das früher auch oft passiert sei. [Das|Dass|Gliedsatz am Satzanfang: Konjunktion] ich so ruhig geblieben war, fand meine Mutter toll. Trotzdem bekam ich ein neues Band für den Schlüssel. Jetzt hängt er um meinen Hals, sodass ich ihn nicht mehr verlieren kann. Ich glaube, [das|dass|glauben, dass …: Konjunktion] das eine gute Idee war.` },

  { topic: "dass", title: "Die Landschulwoche", hint: "An 10 Stellen steht „das“, wo die Konjunktion „dass“ hingehört. Alle anderen „das“ und „dass“ sind richtig.",
    text: `
Schon seit Wochen wussten wir, [das|dass|wissen, dass …: Konjunktion] unsere Klasse im Mai auf Landschulwoche fährt. Alle freuten sich darauf. Nur mein bester Freund hatte Angst, [das|dass|die Angst, dass …: Konjunktion] er Heimweh bekommen könnte. Ich versprach ihm, dass ich im Bett neben ihm schlafe.

Am Tag der Abreise regnete es so stark, [das|dass|so …, dass: Konjunktion] der Bus nur langsam fahren konnte. Unsere Lehrerin erklärte, [das|dass|erklären, dass …: Konjunktion] wir trotzdem pünktlich ankommen würden. Das Haus, das auf einem Hügel stand, sah aus wie eine kleine Burg. Wir staunten, [das|dass|staunen, dass …: Konjunktion] es sogar einen eigenen Teich hatte.

Am ersten Abend machten wir eine Nachtwanderung. Der Förster erzählte uns, [das|dass|erzählen, dass …: Konjunktion] im Wald Uhus und Füchse leben. Plötzlich knackte es im Gebüsch. [Das|Dass|Gliedsatz am Satzanfang: Konjunktion] es nur ein Igel war, merkten wir erst später. Mein Freund hielt meine Hand so fest, [das|dass|so …, dass: Konjunktion] sie danach ganz rot war. Trotzdem gab er nicht zu, dass er sich gefürchtet hatte.

Am nächsten Tag bauten wir ein Floß aus Ästen. Wir hofften, [das|dass|hoffen, dass …: Konjunktion] es auf dem Teich nicht sinkt. Das tat es zum Glück nicht, aber es drehte sich ständig im Kreis. Wir lachten so sehr, dass uns der Bauch wehtat.

Am letzten Abend sagte mein Freund, [das|dass|sagen, dass …: Konjunktion] er gar kein Heimweh gehabt hatte. Ich glaube, das war die schönste Woche des ganzen Schuljahres. Wir hoffen alle, dass wir nächstes Jahr wieder fahren dürfen.` },

  // ---------- II. Die drei Arten von das ----------
  { topic: "das", title: "Opas altes Fahrrad", hint: "An 10 Stellen steht „dass“, wo „das“ hingehört (Artikel, Demonstrativpronomen oder Relativpronomen). Alle anderen „das“ und „dass“ sind richtig.",
    text: `
Im Keller meiner Großeltern steht ein Fahrrad, [dass|das|Relativpronomen: ein Fahrrad, welches …] schon über fünfzig Jahre alt ist. Opa hat es als Bub zum Geburtstag bekommen. [Dass|Das|Artikel vor dem Nomen „Rad“] Rad ist schwarz und hat einen braunen Sattel. Letzten Sommer fragte ich Opa, ob ich es reparieren darf. „[Dass|Das|Demonstrativpronomen: Dies ist …] ist eine gute Idee!“, rief er sofort.

Zuerst putzten wir den Rahmen. Dann pumpten wir die Reifen auf. Leider merkten wir, dass der Hinterreifen ein Loch hatte. Opa zeigte mir, wie man [dass|das|Artikel vor dem Nomen „Loch“] Loch findet: Man legt den Schlauch in eine Schüssel mit Wasser. Dort, wo Bläschen aufsteigen, ist die undichte Stelle. [Dass|Das|Demonstrativpronomen: Dies wusste ich nicht] wusste ich nicht. Wir klebten einen Flicken darauf, und schon hielt die Luft.

Danach kam die Kette dran. Sie war so verrostet, dass sie sich kaum bewegte. Opa holte ein Öl, [dass|das|Relativpronomen: ein Öl, welches …] nach Werkstatt roch. Wir ölten jedes Glied einzeln. [Dass|Das|Demonstrativpronomen: Dies dauerte …] dauerte fast eine Stunde.

Am Ende fehlte nur noch die Klingel. In einer alten Kiste fanden wir eine, die noch funktionierte. Ich schraubte sie fest und ließ sie läuten. [Dass|Das|Artikel vor dem Nomen „Geräusch“] Geräusch war laut und hell. Oma kam in den Hof und staunte, dass das alte Rad wieder fuhr.

Seitdem fahre ich mit Opas Rad zur Schule. Viele Kinder fragen mich, woher ich [dass|das|Artikel vor „schöne Rad“] schöne Rad habe. Dann erzähle ich ihnen die Geschichte. Ich sage immer, dass Reparieren mehr Spaß macht als Neukaufen. [Dass|Das|Demonstrativpronomen: Dies glaube ich …] glaube ich wirklich.` },

  { topic: "das", title: "Ein Tag im Tierheim", hint: "An 10 Stellen steht „dass“, wo „das“ hingehört (Artikel, Demonstrativpronomen oder Relativpronomen). Alle anderen „das“ und „dass“ sind richtig.",
    text: `
Am Samstag durfte ich meine Tante ins Tierheim begleiten. [Dass|Das|Artikel vor dem Nomen „Haus“] Haus liegt am Stadtrand und hat einen großen Garten. Gleich am Eingang lag ein Kätzchen in einem Korb. Die Pflegerin erzählte, dass man es im Wald gefunden hatte. [Dass|Das|Demonstrativpronomen: Dies fand ich …] fand ich traurig.

Zuerst fütterten wir die Kaninchen. Jedes bekam eine Schüssel mit Heu und Karotten. Ein Kaninchen, [dass|das|Relativpronomen: ein Kaninchen, welches …] ganz weiß war, hoppelte sofort zu mir. Meine Tante meinte, dass es mich offenbar mag. Danach mussten wir [dass|das|Artikel vor dem Nomen „Gehege“] Gehege sauber machen. [Dass|Das|Demonstrativpronomen: Dies war …] war anstrengend, aber auch lustig, weil die Kaninchen ständig um unsere Füße liefen.

Später gingen wir zu den Hunden. Ein großer, brauner Hund wedelte so wild mit dem Schwanz, dass er fast umfiel. Ich durfte ihm [dass|das|Artikel vor dem Nomen „Halsband“] Halsband anlegen und mit ihm eine Runde im Garten drehen. Er zog nicht an der Leine und hörte aufs Wort. Die Pflegerin sagte, dass er schon seit einem Jahr auf eine Familie wartet.

Zum Schluss besuchten wir noch das Katzenzimmer. Dort saß das Kätzchen, [dass|das|Relativpronomen: das Kätzchen, welches …] wir am Morgen gesehen hatten, auf einem Kratzbaum. [Dass|Das|Artikel vor dem Nomen „Fell“] Fell war jetzt trocken und flauschig. Ich hätte es am liebsten mitgenommen.

Am Abend erzählte ich meinen Eltern alles. Ich fragte, ob wir nicht ein Tier aus dem Tierheim holen könnten. Mama sagte: „[Dass|Das|Demonstrativpronomen: Dies überlegen wir …] überlegen wir uns gut.“ Papa nickte und meinte, dass ein Tier viel Zeit braucht. Ich weiß, dass er recht hat. Trotzdem denke ich jeden Tag an [dass|das|Artikel vor „kleine Kätzchen“] kleine Kätzchen.` },

  // ---------- III. das oder dass? ----------
  { topic: "probe", title: "Das Geheimnis im Garten", hint: "Hier sind beide Fehler versteckt: Manchmal steht „das“ statt „dass“, manchmal „dass“ statt „das“. Mach die Ersatzprobe!",
    text: `
Seit ein paar Tagen hatte ich das Gefühl, [das|dass|Konjunktion: „welches“ passt nicht] in unserem Garten etwas nicht stimmte. Jeden Morgen lagen frische Erdhaufen auf dem Rasen. [Dass|Das|Demonstrativpronomen: Dies war …] war seltsam, denn wir haben weder Hund noch Katze.

Mein Bruder behauptete, dass ein Riesenwurm dahinterstecke. Ich glaubte ihm kein Wort. Also legte ich mich am Abend mit einer Taschenlampe auf die Lauer. Das Gras war feucht und kalt, und bald taten mir die Knie weh. Ich hoffte, [das|dass|Konjunktion: hoffen, dass …] ich nicht einschlafen würde.

Plötzlich bewegte sich die Erde direkt vor mir. Ein kleiner Hügel wuchs in die Höhe. Dann schob sich eine rosa Schnauze heraus. Es war ein Maulwurf! Er war so klein, [das|dass|Konjunktion: so …, dass] ich ihn fast übersehen hätte. Mit seinen breiten Schaufelhänden grub er sich durch die Erde, als wäre [dass|das|Demonstrativpronomen: als wäre dies …] ganz leicht.

Am nächsten Morgen erzählte ich beim Frühstück, [das|dass|Konjunktion: erzählen, dass …] ich den Täter gefunden hatte. Mein Vater lachte und meinte, dass Maulwürfe sehr nützliche Tiere sind. Ich lese gerade ein Buch, [dass|das|Relativpronomen: ein Buch, welches …] alles über Tiere im Garten erklärt. Darin steht, [das|dass|Konjunktion: „welches“ passt nicht] ein Maulwurf jeden Tag ungefähr so viel frisst, wie er selbst wiegt. Er jagt vor allem Regenwürmer und Larven.

[Das|Dass|Konjunktion: Gliedsatz am Satzanfang] wir einen Maulwurf im Garten haben, ist eigentlich ein gutes Zeichen. Er zeigt nämlich, dass der Boden gesund ist. Jetzt stören mich die Erdhaufen nicht mehr. Ich habe sogar ein Schild gemalt, das am Gartenzaun hängt: „Hier wohnt ein Maulwurf!“ Mein Bruder findet [dass|das|Artikel vor dem Nomen „Schild“] Schild ein bisschen kindisch. Aber ich weiß, dass er heimlich auch nach dem Maulwurf Ausschau hält.` },

  { topic: "probe", title: "Ein Kuchen für Oma", hint: "Hier sind beide Fehler versteckt: Manchmal steht „das“ statt „dass“, manchmal „dass“ statt „das“. Mach die Ersatzprobe!",
    text: `
Am Sonntag hatte Oma Geburtstag. Meine Schwester und ich beschlossen, [das|dass|Konjunktion: beschließen, dass …] wir ihr einen Schokoladenkuchen backen. Wir fanden ein Rezept, das ganz einfach klang. Das dachten wir zumindest.

Zuerst schmolzen wir die Schokolade. Meine Schwester rührte so kräftig, [das|dass|Konjunktion: so …, dass] die Hälfte auf dem Herd landete. Dann schlug ich die Eier auf. Leider merkte ich zu spät, [das|dass|Konjunktion: merken, dass …] ein Stück Schale in die Schüssel gefallen war. Wir fischten es mit einem Löffel heraus. Das war knapp!

[Das|Dass|Konjunktion: Gliedsatz am Satzanfang] wir vergessen hatten, die Form einzufetten, merkten wir erst später. Der Kuchen kam in den Ofen, und bald roch die ganze Küche herrlich. Nach einer Stunde holten wir ihn heraus. Er klebte so fest in der Form, [das|dass|Konjunktion: so …, dass] er beim Stürzen in drei Teile zerbrach.

Wir waren ganz verzweifelt. Da hatte meine Schwester eine Idee: Wir schnitten den Kuchen in kleine Würfel und füllten sie in Gläser. Darauf kam Schlagobers, [dass|das|Relativpronomen: Schlagobers, welches …] wir mit Zucker steif geschlagen hatten. Ganz oben streuten wir bunte Streusel. [Dass|Das|Artikel vor dem Nomen „Ergebnis“] Ergebnis sah aus wie ein Nachtisch aus einem Restaurant.

Am Nachmittag überreichten wir Oma die Gläser. Sie freute sich so sehr, dass sie Tränen in den Augen hatte. Wir erzählten ihr, [das|dass|Konjunktion: erzählen, dass …] eigentlich ein Kuchen geplant war. Oma lachte und sagte, [das|dass|Konjunktion: sagen, dass …] auch ihr erster Kuchen zerbrochen war. Dann verriet sie uns einen Trick: Man muss die Form immer gut einfetten. [Dass|Das|Demonstrativpronomen: Dies merken wir uns] merken wir uns für das nächste Mal.` }
];
