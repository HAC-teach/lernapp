// Fehlertexte zu „Umlaute“ (Deutsch, 2. Klasse, Rechtschreibung)
// Alle Texte selbst ausgedacht. Jeder Text hat etwa 250 Wörter und genau 10 Fehler – nur Fehler aus dem Thema des Textes.
// Ein Fehler ist nie ein anderes richtiges Wort (darum z. B. nie schon statt schön).
// Im Text: [falsch|richtig|Erklärung]. Absätze sind durch eine Leerzeile getrennt. Alles andere muss richtig geschrieben sein.
// topic = id aus TOPICS (questions.js), title = Überschrift, hint = Hinweis, worauf die Kinder achten sollen.
const FEHLERTEXTE = [
  // ---------- I. Umlaute setzen ----------
  { topic: "uml", title: "Ferien auf dem Bauernhof", hint: "Achte nur auf die Umlaute: Manchmal fehlen die Punkte, manchmal stehen sie, wo sie nicht hingehören.",
    text: `
In den Sommerferien waren wir eine Woche auf einem Bauernhof. Schon am ersten Morgen weckte uns der Hahn. Ich war noch sehr [mude|müde|müde: Merkwort mit ü], aber ich wollte unbedingt in den Stall.

Dort standen zwölf [Kuhe|Kühe|Kuh → Kühe: Mehrzahl mit ü] und fraßen Heu. Die Bäuerin zeigte uns, wie man sie melkt. Danach durften wir die kleinen [Kalber|Kälber|Kalb → Kälber: Mehrzahl mit ä] füttern. Sie tranken die Milch aus großen Flaschen und schleckten uns die [Hande|Hände|Hand → Hände: Mehrzahl mit ä] ab. Das kitzelte!

Im Hof liefen viele Hühner herum. Mein kleiner Bruder wollte eines fangen, aber es war viel schneller als er. Ein großer [Hünd|Hund|Hund hat keinen Umlaut] schaute uns dabei zu und bellte. Wir lachten so laut, dass sogar die Gänse schnatterten.

Zu Mittag aßen alle zusammen in der Küche. Es gab Suppe mit frischem [Gemuse|Gemüse|Gemüse: Merkwort mit ü] aus dem Garten und danach Brot mit [Kase|Käse|Käse: Merkwort mit ä]. Die Bäuerin macht ihn selbst aus der Milch ihrer Kühe.

Am Nachmittag halfen wir beim Heu. Der Bauer fuhr mit dem Traktor über die Wiese, und wir trugen das Heu zusammen. Es war heiß, und bald waren wir alle durstig. Zum Glück gab es kalten Apfelsaft. Danach durften wir mit dem Traktor mitfahren. Ich saß ganz vorne neben dem Bauern und hielt mich gut fest. Es ruckelte so sehr, dass wir die ganze Zeit lachen mussten.

Am Abend saßen wir [frohlich|fröhlich|froh → fröhlich: mit ö] am Lagerfeuer. Der Bauer erzählte [Marchen|Märchen|Märchen: Merkwort mit ä] von Riesen und Zwergen. Über uns leuchteten die Sterne.

In der Nacht hörte ich durch die offenen [Turen|Türen|Tür → Türen: mit ü] die Tiere im Stall. Trotzdem schlief ich sofort ein. Am letzten Tag wollte ich gar nicht nach Hause fahren. Nächsten Sommer kommen wir sicher wieder!` },

  { topic: "uml", title: "Ein Tag in der Stadt", hint: "Achte nur auf die Umlaute: Manchmal fehlen die Punkte, manchmal stehen sie, wo sie nicht hingehören.",
    text: `
Am Samstag fuhr ich mit meiner Oma in die Stadt. Wir stiegen am Bahnhof aus dem [Büs|Bus|Bus hat keinen Umlaut]. Überall waren Menschen, Autos und Fahrräder. Es gab so viele [Gerausche|Geräusche|Geräusch kommt von rauschen → äu], dass ich mir fast die Ohren zuhalten musste.

Zuerst gingen wir in eine Buchhandlung. Ich durfte mir zwei [Bucher|Bücher|Buch → Bücher: Mehrzahl mit ü] aussuchen. Eines handelt von Drachen, das andere von einem Mädchen, das mit Tieren sprechen kann. Oma kaufte sich ein Kochbuch.

Danach gingen wir [uber|über|über: mit ü] einen großen Platz. In der Mitte stand ein Brunnen mit zwei [Lowen|Löwen|Löwe: Merkwort mit ö] aus Stein. Ich warf drei [Munzen|Münzen|Münze: mit ü] ins Wasser und wünschte mir etwas. Was, das verrate ich nicht!

Zu Mittag hatten wir großen Hunger. In einer Bäckerei aßen wir warme [Brotchen|Brötchen|Brot → Brötchen: Verkleinerung mit ö] mit Butter. Dann schauten wir uns die vielen [Geschafte|Geschäfte|Geschäft: mit ä] an. In einem Schaufenster lag eine schöne rote [Mutze|Mütze|Mütze: mit ü]. Oma kaufte sie mir für den Winter.

Danach besuchten wir ein Museum mit alten Spielsachen. Dort gab es Puppen, Kreisel und eine Eisenbahn aus Holz. Oma erzählte mir, dass sie als Kind fast die gleiche Puppe hatte. Wir blieben lange vor einem riesigen Puppenhaus stehen. Es hatte zwölf Zimmer und sogar eine kleine Küche mit winzigen Töpfen.

Am Nachmittag stiegen wir auf einen Kirchturm. Von oben sahen die Häuser ganz klein aus, und die Autos wirkten wie Spielzeug. In der Ferne konnte ich sogar die [Turme|Türme|Turm → Türme: Mehrzahl mit ü] der Burg sehen. Mir war ein bisschen schwindlig, aber es war wunderschön.

Am Abend waren meine Füße müde, doch ich war glücklich. Im Bus schlief ich fast ein. Zu Hause erzählte ich meinen Eltern alles, was wir erlebt hatten.` },

  // ---------- II. ä oder e? äu oder eu? ----------
  { topic: "aeu", title: "Herbst im Garten", hint: "Achte nur auf e oder ä und auf eu oder äu. Suche ein verwandtes Wort mit a oder au!",
    text: `
Im Herbst werden die Tage kürzer und die [Nechte|Nächte|Nächte kommt von Nacht → ä] länger. Die [Beume|Bäume|Bäume kommt von Baum → äu] im Garten verlieren ihre bunten Blätter. Der Wind weht sie über den Rasen und über das [Fäld|Feld|Feld: kein verwandtes Wort mit a → e] hinter unserem Haus.

Am Samstag helfen alle mit. Mein Vater kehrt das Laub zusammen. Meine Schwester und ich sammeln die [Epfel|Äpfel|Äpfel kommt von Apfel → Ä] auf, die vom Baum gefallen sind. Manche haben braune Flecken, die bekommen die Tiere im Wald. Die schönsten Äpfel legen wir in eine Kiste im Keller.

Meine Mutter schneidet die [Streucher|Sträucher|Sträucher kommt von Strauch → äu] zurück. Danach pflückt sie die letzten [Kreuter|Kräuter|Kräuter kommt von Kraut → äu] aus dem Beet. Sie hängt sie in der Küche zum Trocknen auf. Im Winter macht sie daraus Tee.

Zu Mittag sind wir alle hungrig. Es gibt Kürbissuppe und frisches Brot. Danach ruhen wir uns eine Weile aus, denn die Arbeit war anstrengend. Am frühen Nachmittag kommt Oma zu Besuch. Sie bringt einen Korb mit Nüssen aus ihrem Garten mit. Wir knacken sie gemeinsam am Küchentisch. Mein Bruder isst mehr Nüsse, als er knackt. Oma lacht und erzählt, dass sie als Kind genauso war.

Am Nachmittag wird es [kelter|kälter|kälter kommt von kalt → ä]. Wir zünden im Garten ein kleines [Fäuer|Feuer|Feuer: kein verwandtes Wort mit au → eu] an und braten Maroni. Unsere Nachbarn kommen auch vorbei. Ihr Hund [leuft|läuft|läuft kommt von laufen → äu] sofort zu uns und will mitessen.

Als es dunkel wird, sitzen wir noch lange am Feuer. Wir wärmen unsere [Hende|Hände|Hände kommt von Hand → ä] und erzählen uns Geschichten. Über uns funkeln die ersten Sterne. Ich mag den Herbst sehr, auch wenn der Sommer schon vorbei ist.` },

  { topic: "aeu", title: "Im Naturkundemuseum", hint: "Achte nur auf e oder ä und auf eu oder äu. Suche ein verwandtes Wort mit a oder au – und denk an die Merkwörter!",
    text: `
Gestern besuchte unsere Klasse das Naturkundemuseum. Schon das [Gebeude|Gebäude|Gebäude kommt von bauen → äu] ist beeindruckend: Vor dem Eingang stehen hohe [Seulen|Säulen|Säule: Merkwort mit äu] aus Stein, und die Tür ist riesig.

Drinnen war es zuerst sehr laut. Unsere Lehrerin bat uns, leiser zu sein, weil der [Lerm|Lärm|Lärm: Merkwort mit ä] in den großen Sälen hallt. Dann begann die Führung.

Im ersten Raum stand ein ausgestopfter [Ber|Bär|Bär: Merkwort mit ä]. Er war fast drei Meter groß und hatte [kreftige|kräftige|kräftig kommt von Kraft → ä] Pranken. Mein [Fräund|Freund|Freund: kein verwandtes Wort mit au → eu] traute sich zuerst gar nicht hin. Daneben stand ein Löwe mit einer dichten [Mehne|Mähne|Mähne: Merkwort mit ä].

Im nächsten Saal gab es Insekten. Unter Glas lagen hunderte [Kefer|Käfer|Käfer: Merkwort mit ä], manche so klein wie ein Reiskorn, andere so groß wie meine Hand. Am besten gefiel mir ein grün glänzender Käfer aus dem Regenwald.

Danach durften wir selbst Knochen untersuchen. Wir sollten herausfinden, von welchem Tier sie stammen. Unsere Gruppe hatte den Schädel eines Fuchses. Das war leicht, weil die spitzen Zähne so typisch sind.

In einem dunklen Raum hingen Fledermäuse von der Decke. Natürlich waren sie nicht echt. Daneben konnte man auf Knöpfe drücken und ihre Rufe hören. Unsere Lehrerin erklärte, dass Fledermäuse mit den Ohren sehen. Sie stoßen Laute aus und hören das Echo. So finden sie in der Nacht ihre Beute.

Zum Schluss zeigte uns der Museumsführer ein großes [Gemelde|Gemälde|Gemälde kommt von malen → ä]. Darauf sah man, wie die Gegend hier vor vielen tausend Jahren aussah: Es gab Mammuts, Wölfe und riesige Wälder.

Auf der Heimfahrt erzählten alle durcheinander. Meine [Schwäster|Schwester|Schwester: kein verwandtes Wort mit a → e] war letztes Jahr auch dort. Sie meint, das nächste Mal müssen wir unbedingt ins Planetarium gehen.` }
];
