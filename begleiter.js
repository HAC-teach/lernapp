// Tier-Begleiter – gemeinsam für alle Schüler-Seiten: Guckfuchs (Biologie), gestreifte Schneeeule mit Brief (Deutsch).
// Einbinden: nach marke.js und fortschritt.js  <script src="…/begleiter.js?v=1"></script>  – mehr braucht eine Seite nicht.
// Das Fach kommt aus <span data-marke="bio|de">. Neues Fach: in TIERE eintragen.
// Das Tier schaut über den Rand seiner Sprechblase. Es steht am breiten Bildschirm rechts unten neben dem Inhalt, sonst im Seitenfluss
// (Übersicht: unter dem Titel, Quiz: unter der Karte) – so verdeckt es nie eine Aufgabe.
// Was gerade zu sehen ist, liest es aus der Seite (#app bzw. main .list) – die Lernspiele selbst wissen nichts von ihm.
// Im Browser gespeichert: "lernspiele-begleiter" = { tour: { "bio-spiel": 1, … }, aus: 0|1 }
(() => {
  // ---------- Zeichnen (Raster 240 × 260, Rand der Sprechblase bei y = 214) ----------
  const sp = s => s + `<g transform="matrix(-1 0 0 1 240 0)">${s}</g>`;
  const p = (d, f, x = "") => `<path d="${d}" fill="${f}" ${x}/>`;
  const li = (d, c, w = 3, x = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const el = (x, y, a, b, f, r = 0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${r ? `transform="rotate(${r} ${x} ${y})"` : ""}/>`;
  const auge = (x, y, r, o = {}) => `<g class="auge">${o.rand ? el(x, y, r + 2.6, r + 2.6, o.rand) : ""}${el(x, y, r, r, o.iris || "#fff")}
  ${el(x + (o.dx || 0), y + (o.dy || 0), r * (o.p || .68), r * (o.p || .68), o.pupille || "#2a211d")}
  ${el(x + (o.dx || 0) - r * .24, y + (o.dy || 0) - r * .27, r * .25, r * .25, "#fff")}${el(x + (o.dx || 0) + r * .24, y + (o.dy || 0) + r * .26, r * .11, r * .11, "#fff")}</g>`;
  const mund = (y, c) => li(`M120 ${y}v6c-3 6-11 6-15 1M120 ${y + 6}c3 6 11 6 15 1`, c, 2.6);
  const drehpunkt = (x, y) => `style="transform-origin:${x}px ${y}px"`;
  const tupfen = (l, f, w = 3) => li(l.map(([x, y]) => `M${x - 5} ${y}q5 6 10 0`).join(""), f, w);
  const baender = (l, f, w = 3.2) => li(l.map(([x, y, b = 6]) => `M${x - b} ${y}q${b} ${b * .8} ${b * 2} 0`).join(""), f, w);
  // guck: Körper hinter dem Rand (wird bei y = 214 abgeschnitten), davor Pfoten oder Flügelspitzen
  const guck = (id, hinten, links, rechts, arm) => `<svg viewBox="0 0 240 238" aria-hidden="true"><defs><clipPath id="${id}"><path d="M-90-200H330V214H-90Z"/></clipPath></defs>
    <g clip-path="url(#${id})"><g class="alles">${hinten}</g></g><g class="arm" ${drehpunkt(...arm)}>${links}</g><g class="arm2" transform="matrix(-1 0 0 1 240 0)">${rechts}</g></svg>`;

  // Fuchs
  const F = { o: "#d9752f", d: "#b95b20", h: "#e8924c", w: "#fdf4e8", g: "#ead8c3", k: "#3a2922", t: "#f3e2cb" };
  const fuchsOhr = `<g class="ohr">${p("M56 92C42 58 42 30 52 8 78 18 100 38 110 62Z", F.o)}${p("M52 8C46 21 44 35 45 49 57 39 70 33 83 29 74 20 64 13 52 8Z", F.k)}${p("M66 78C57 60 55 46 58 33 74 40 87 51 94 64Z", F.g)}${p("M66 78C62 66 62 58 64 51 74 56 82 62 88 69Z", F.w)}</g>`;
  const pfote = f => p("M44 208C44 192 82 192 82 208V222C82 236 44 236 44 222Z", f) + li("M57 220v10M69 220v10", "#00000055", 2.5);
  const fuchs = guck("bg-f", `
  <g class="schwanz" ${drehpunkt(196, 220)}>${p("M168 300C210 214 236 162 222 104 202 122 184 160 168 206Z", F.o)}${p("M222 104C205 119 193 139 184 164 194 160 198 168 206 162 212 168 220 162 226 160 229 142 228 124 222 104Z", F.t)}</g>
  ${p("M80 180C70 200 64 220 60 300H180C178 220 170 200 160 180Z", F.o)}${p("M92 180L84 300H156L148 180Z", F.w)}
  <g transform="translate(0 46)"><g class="kopf">${sp(fuchsOhr)}
    ${p("M120 50C152 50 180 64 187 94 190 106 198 114 207 120 190 128 172 135 158 146 147 156 134 163 120 163 106 163 93 156 82 146 68 135 50 128 33 120 42 114 50 106 53 94 60 64 88 50 120 50Z", F.o)}
    ${p("M106 51C110 74 109 98 104 122L120 138 136 122C131 98 130 74 134 51 125 49.5 115 49.5 106 51Z", F.h)}
    ${sp(p("M33 120C58 106 90 107 104 122 109 129 113 138 120 138V163C106 163 93 156 82 146 68 135 50 128 33 120Z", F.w) + p("M33 120C50 128 68 135 82 146 93 156 106 163 120 163V157C108 157 97 151 87 142 73 130 55 124 33 120Z", F.g))}
    ${sp(p("M66 82C74 68 94 65 106 77 94 74 80 75 66 82Z", F.d))}
    ${[88, 152].map(x => auge(x, 102, 18, { p: .7, dx: 1.5, dy: 1 })).join("")}
    ${el(120, 137, 11, 8, F.k)}${el(116, 134, 3.5, 2, "#8a756b")}${mund(145, F.k)}</g></g>`, pfote(F.k), pfote(F.k), [63, 222]);

  // Schneeeule: Gesichtsschleier, V-Stirn, dunkle Bänder; der Brief steckt mit einer Ecke im offenen Schnabel (kein eigener Mund!)
  const S = { s: "#e6eaee", h: "#dde4ea", g: "#c9d2db", k: "#fafbfc", r: "#a9b3bd", q: "#6f6458" };
  const fluegelAus = f => `<g class="schwinge" ${drehpunkt(74, 206)}>${p("M62 196C42 214 34 250 44 300 52 296 54 290 56 284 60 292 66 290 68 280 74 286 80 280 80 270 90 262 94 226 88 202Z", f.g)}${p("M62 196C42 214 34 250 44 300 46 262 58 232 88 202Z", f.h)}</g>`;
  const schwungfedern = f => { const u = "M25 208C25 190 42 181 60 181 78 181 94 190 94 208 95 214 93 221 87 222 83 223 80 221 78 218 77 228 65 231 61 224 57 232 46 231 43 223 39 229 28 227 26 218Z"; return `<path d="${u}" fill="${f.k}" stroke="${f.r}" stroke-width="3" stroke-linejoin="round"/>${li("M78 218V211M61 224V215M43 223V214", f.r, 2.4)}${tupfen([[60, 190], [46, 198], [74, 198]], f.q, 2.8)}`; };
  const brief = `<rect x="4" y="172" width="62" height="42" rx="4" fill="#fdf1d6" stroke="#b9975b" stroke-width="2.5"/>${li("M6 175L35 196 64 175", "#b9975b", 2.5)}${el(35, 195, 7, 7, "#c8483b")}`;
  const eule = guck("bg-e", `${sp(fluegelAus(S))}
    ${p("M120 160C176 160 194 200 196 300H44C46 200 64 160 120 160Z", S.r)}${p("M120 164C172 164 190 202 192 300H48C50 202 68 164 120 164Z", "#fdfefe")}
    ${sp([[120, 220], [106, 224], [92, 221], [113, 231], [99, 232], [85, 231], [106, 240], [92, 242]].map(([x, y]) => el(x, y, 2.4, 3, S.q)).join("") + baender([[64, 200, 5], [60, 214, 5], [58, 228, 5]], S.q, 4))}
    <g transform="translate(120 178) scale(1.17) translate(-120 -148)"><g class="kopf">
      ${p("M120 31C139 21 164 24 176 38 189 53 194 76 192 97 188 133 160 154 120 154 80 154 52 133 48 97 46 76 51 53 64 38 76 24 101 21 120 31Z", S.r)}${p("M120 35C139 25 161 28 173 41 185 55 190 77 188 97 184 130 157 150 120 150 83 150 56 130 52 97 50 77 55 55 67 41 79 28 101 25 120 35Z", "#f1f4f6")}
      ${baender([[120, 46], [105, 41], [135, 41], [90, 38], [150, 38], [76, 46], [164, 46], [112, 54], [128, 54], [97, 49], [143, 49], [66, 57], [174, 57], [120, 62], [83, 53], [157, 53]], S.q, 3.8)}
      ${sp(el(89, 101, 38, 39, "#b9c2cb") + el(90, 102, 35, 36, "#fff") + li("M60 92l8 2M58 103h8M60 115l8-3M67 126l6-5", "#cbd2d9", 2.8))}
      ${sp(p("M120 104C114 86 99 71 66 63 88 54 111 62 120 80Z", "#8b8074") + p("M120 97C113 80 99 69 74 64 92 60 111 66 120 82Z", "#fbfcfd"))}
      ${[[91, 1.5], [149, -1.5]].map(([x, dx]) => auge(x, 103, 18.5, { iris: "#f2b92f", rand: "#6b5d50", p: .8, dx, dy: .5, pupille: "#2a201b" })).join("")}
      ${p("M74 127C84 121 98 122 108 128 114 124 126 124 132 128 142 122 156 121 166 127 160 142 142 148 120 148 98 148 80 142 74 127Z", "#fff")}
      ${p("M107 114C107 126 112 138 120 142 128 138 133 126 133 114Z", "#3b3733")}${p("M109 113C110 121 114 127 120 129 126 127 130 121 131 113Z", "#a8584c")}
      <g transform="translate(118 121) rotate(24) scale(.8) translate(-5 -173)">${brief}</g>
      ${p("M120 99C129 100 134 108 132 115 129 119 126 121 124 126 123 130 121 132 119 133 117 131 116 126 114 122 111 119 108 118 108 114 107 107 111 100 120 99Z", "#55504b")}${p("M120 99C124 100 126 107 125 114 124 121 122 127 119 131 117 125 115 120 115 114 114 107 116 100 120 99Z", "#7d766f")}
    </g></g>`, schwungfedern(S), schwungfedern(S), [60, 216]);

  // ---------- Tiere und Texte ----------
  const TIERE = {
    bio: { name: "Fuchs", ich: "dein Fuchs", bild: fuchs, anim: ["ducken", "winken", "hops"], froh: "hops", teile: ["#6b9a45", "#c98a2b", "#b95b20", "#8a9a3c"],
      wissen: ["Wusstest du das? Füchse springen in hohem Bogen auf Mäuse.", "Mein buschiger Schwanz hält mich beim Schlafen warm.", "Ich höre sehr gut. Sogar eine Maus unter dem Schnee!"] },
    de: { name: "Eule", ich: "deine Eule", bild: eule, anim: ["ducken", "flattern", "winken", "neigen"], froh: "flattern", teile: ["#c8483b", "#3d6fc4", "#2f2a22", "#c98a2b"],
      wissen: ["Hu-hu! Ich habe Post für dich: Du machst das gut.", "Wusstest du das? Eulen können ihren Kopf sehr weit drehen.", "Ich bin eine Schneeeule. Ich lebe im hohen Norden."] }
  };
  const MOTIV = ["Du schaffst das!", "Schritt für Schritt kommst du ans Ziel.", "Fehler helfen dir beim Lernen.", "Jede Runde macht dich sicherer.", "Mach ruhig einmal eine kurze Pause.", "Dranbleiben lohnt sich!", "Lass dir Zeit. Es gibt keine Uhr."];
  const SERIE = { 3: "3 richtige hintereinander! Weiter so!", 6: "Schon 6 hintereinander! Stark!", 10: "10 hintereinander! Unglaublich!" };
  const TROST = ["Nicht aufgeben! Lies die Erklärung noch einmal in Ruhe.", "Das war knifflig. Mit der Erklärung klappt es beim nächsten Mal."];
  // So geht die Aufgabe: Hilfe zur Bedienung, nie zur Lösung
  const HILFE = {
    mc: "Lies zuerst alle Antworten. Eine davon ist richtig.", tf: "Lies den Satz genau. Stimmt er oder stimmt er nicht?",
    multi: "Hier sind mehrere Antworten richtig. Prüfe jede einzeln.", order: "Tippe die Kärtchen in der richtigen Reihenfolge an. Tippst du ein Kärtchen oben an, geht es zurück.",
    match: "Fang mit dem an, was du sicher weißt. Dann bleibt weniger übrig.", gap: "Lies den Satz mit jedem Wort einmal durch. Was passt?",
    label: "Tippe auf eine Nummer am Bildrand. Die Linie zeigt dir die Stelle im Bild.",
    fall: "Stell die Fragen: Wer oder was? Wessen? Wem? Wen oder was?", fallwahl: "Stell zu jeder Wortgruppe die passende Frage. Tippe alle an, die passen.",
    gross: "Tippe auf ein Wort, dann wird der erste Buchstabe groß. Tippst du noch einmal, wird er wieder klein.", wahl: "Tippe auf die markierten Stellen, bis die Schreibung stimmt. Manche passen schon.",
    wortart: "Tippe auf das Kästchen unter dem Wort, bis der richtige Buchstabe dasteht.", umlaut: "Tippe auf a, o oder u, um die Punkte zu setzen. Nicht jeder Buchstabe braucht welche.",
    zeichen: "Lies den Satz halblaut. Dann merkst du, wo ein Zeichen hingehört.", bauplan: "Tippe auf ein Feld im Bauplan und wähle den passenden Textteil.",
    gliedern: "Tippe auf das ＋, wo ein neuer Teil beginnt. Dann wählst du, welcher Teil es ist.", liste: "Schau dir das Bildrezept genau an. Nicht jede Karte kommt darin vor.",
    bild: "Schau dir das Bildrezept genau an, bevor du antwortest.", bildwahl: "Schau dir alle Bilder genau an. Eines passt.", bilder: "Fang mit den Bildern an, die du sicher kennst."
  };

  // ---------- Start ----------
  const marke = document.querySelector("[data-marke]"), fach = marke && marke.dataset.marke, tier = TIERE[fach];
  const app = document.getElementById("app"), liste = document.querySelector("main .list");
  if (!tier || !(app || liste)) return;
  const main = document.querySelector("main"), ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const KEY = "lernspiele-begleiter";
  const lade = () => { try { return Object.assign({ tour: {}, aus: 0 }, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch { return { tour: {}, aus: 0 }; } };
  const merke = f => { try { const d = lade(); f(d); localStorage.setItem(KEY, JSON.stringify(d)); } catch {} };
  const tourKey = `${fach}-${app ? "spiel" : "liste"}`;
  const zufall = a => a[Math.floor(Math.random() * a.length)];

  const box = document.createElement("div");
  box.className = "bg-box";
  box.innerHTML = `<button type="button" class="bg-tier" aria-label="${tier.name} anklicken">${tier.bild}</button><div class="bg-blase" role="status"></div>`;
  const knopf = box.firstElementChild, blase = box.lastElementChild;
  const zeigen = document.createElement("button");
  zeigen.type = "button"; zeigen.className = "bg-zeigen"; zeigen.textContent = `${tier.name} wieder zeigen`;

  // ---------- Bewegen ----------
  const DAUER = { ducken: 1700, winken: 1200, hops: 1000, flattern: 1500, neigen: 1700 };
  let bewegt;
  function bewege(art, teile) {
    if (ruhig) return;
    clearTimeout(bewegt);
    knopf.className = "bg-tier"; void knopf.offsetWidth;
    knopf.classList.add("bg-" + art);
    bewegt = setTimeout(() => { knopf.className = "bg-tier"; }, DAUER[art]);
    if (teile) for (let i = 0; i < 9; i++) { // Blätter oder Buchstaben fliegen hoch
      const f = document.createElement("span"), w = Math.PI * (1.08 + .84 * i / 8), r = 80 + Math.random() * 40, farbe = tier.teile[i % 4];
      f.className = "bg-flug"; f.setAttribute("aria-hidden", "true");
      f.style.cssText = `--x:${Math.cos(w) * r}px;--y:${Math.sin(w) * r}px;--r:${Math.random() * 300 - 150}deg;color:${farbe};animation-delay:${Math.random() * .15}s`;
      if (fach === "bio") f.innerHTML = `<svg viewBox="0 0 24 24"><path d="M3 21C3 9 9 3 21 3c0 12-6 18-18 18z" fill="${farbe}"/><path d="M3 21L14 10" stroke="#fff" stroke-width="1.6"/></svg>`;
      else f.textContent = "AbcßÄdeüM"[i];
      knopf.append(f); setTimeout(() => f.remove(), 1600);
    }
  }

  // ---------- Sprechen ----------
  let still, spricht = false;
  function ruhe() { // kleines Schild, wenn das Tier nichts sagt
    clearTimeout(still); spricht = false;
    // im Seitenfluss nie von selbst kleiner werden, sonst springen die Karten darunter
    blase.style.minHeight = box.classList.contains("bg-oben") && box.isConnected ? blase.offsetHeight + "px" : "";
    blase.className = "bg-blase bg-ruhe";
    blase.innerHTML = `<span>Tippe mich an!</span><button type="button" class="bg-weg" aria-label="${tier.name} ausblenden" title="${tier.name} ausblenden">✕</button>`;
    blase.lastElementChild.onclick = () => { stopTour(); merke(d => { d.aus = 1; }); platz(); zeigen.focus({ preventScroll: true }); };
  }
  function sage(text, knoepfe = [], dauer) { // knoepfe = [[Text, Funktion], …]; mit Knöpfen bleibt die Blase stehen
    clearTimeout(still); spricht = true;
    blase.className = "bg-blase"; blase.textContent = text;
    if (knoepfe.length) {
      const z = document.createElement("div"); z.className = "bg-knoepfe";
      knoepfe.forEach(([t, f]) => { const b = document.createElement("button"); b.type = "button"; b.textContent = t; b.onclick = f; z.append(b); });
      blase.append(z);
    }
    if (!knoepfe.length || dauer) still = setTimeout(ruhe, dauer || Math.max(5000, text.length * 95));
  }

  // ---------- Was ist gerade zu sehen? ----------
  const $ = s => app && app.querySelector(s);
  function seite() {
    if (!app) return "liste";
    if ($(".ftext")) return "fehlertext";
    if ($(".learn")) return "karten";
    if ($(".q")) return "frage";
    if ($(".big")) return "ergebnis";
    if ($(".levels")) return "stufen";
    if ($(".topic")) return "start";
    return "sonst";
  }
  const aufgabe = () => { // Aufgabentyp der laufenden Frage (state gehört der Seite)
    if ($(".joker")) return "Du bist unsicher? Dann nimm einen Joker. Oder du steigst mit deinem Gewinn aus."; // Millionenshow: state ist noch vom letzten Quiz
    try { const x = state.list[state.i], q = x.q && x.q.type ? x.q : x; return HILFE[q.type] ? (q.bild && HILFE.bild) || HILFE[q.type] : ""; } catch { return ""; }
  };

  // ---------- Rundgang ----------
  const SPIEL_TOUR = [
    [".topic[data-id]:not(.all):not(.showmode):not(.sa):not(.ft)", () => `Das sind die Themen. Tippe eines an: Zuerst kommen die Lernkarten, dann ${document.querySelector(".fs-lv") ? "wählst du, wie schwer es sein soll" : "die Aufgaben"}.`],
    [".fs-sum:not(.fs-kurs)", () => `Hier siehst du deine Sterne. ★ gibt es ab 50 %, ★★ ab 80 % und ★★★, wenn alles richtig ist.`],
    [".fs-kurs", () => "Hier gibt es einen Stempel. Schaffe jedes Thema und den Großen Check mit mindestens 80 %, dann gehört er dir."],
    [".topic[data-id=spick]", () => "Auf dem Spickzettel stehen alle Lernkarten auf einer Seite."],
    [".topic[data-id=check]", () => "Im Großen Check kommen Aufgaben aus allen Themen. Mach ihn am besten zum Schluss."],
    [".topic.ft", () => "In den Fehlertexten suchst du versteckte Fehler."],
    [".topic.all", () => "Hier kommen alle Themen gemischt. Das ist gut zum Wiederholen."],
    [".topic.showmode", () => "In der Millionenshow spielst du um Spielgeld. Du hast 3 Joker."]
  ];
  const LISTEN_TOUR = [
    [".list a[href]", () => app ? "" : `Tippe auf eine Karte, dann geht es los.`],
    [".fs-panel", () => "Hier siehst du deinen Fortschritt: deinen Rang, deine Sterne und deine Stempel."]
  ];
  let schritte = null, nr = 0, ziel = null;
  const markiere = el => { if (ziel) ziel.classList.remove("bg-ziel"); ziel = el; if (el) el.classList.add("bg-ziel"); };
  function stopTour() { schritte = null; markiere(null); box.classList.remove("bg-tour"); }
  function rundgang() {
    merke(d => { d.tour[tourKey] = 1; });
    schritte = (app ? SPIEL_TOUR : LISTEN_TOUR).map(([s, t]) => [document.querySelector(s), t]).filter(([el]) => el).map(([el, t]) => [el, t()]);
    schritte.push([null, `Tippe mich an, wenn du einen Tipp brauchst. Mit ✕ kannst du mich ausblenden. Viel Spaß!`]);
    nr = 0; box.classList.add("bg-tour"); platz(); schritt();
  }
  function schritt() {
    if (!schritte || nr >= schritte.length) { stopTour(); platz(); return ruhe(); }
    const [el, text] = schritte[nr++], ende = nr === schritte.length;
    markiere(el);
    if (el) { // freie Fläche über dem Tier nutzen
      const r = el.getBoundingClientRect(), frei = innerHeight - (box.classList.contains("bg-fest") ? 0 : 260);
      window.scrollTo({ top: Math.max(0, scrollY + r.top - Math.max(16, (frei - r.height) / 2)), behavior: ruhig ? "auto" : "smooth" });
    }
    sage(text, ende ? [["Los geht's", schritt]] : [["Weiter", schritt], ["Beenden", () => { nr = 1e3; schritt(); }]]);
    if (ende || nr === 1) bewege(ende ? "winken" : "hops");
  }

  // ---------- Anklicken ----------
  let klicks = 0, klickArt = "", animNr = 0;
  knopf.onclick = () => {
    if (schritte) return bewege("hops");
    const art = seite();
    if (art !== klickArt) { klickArt = art; klicks = 0; }
    const n = klicks++;
    bewege(tier.anim[animNr++ % tier.anim.length], true);
    const tipp = { karten: "Lies die Karte in Ruhe. Dann sag die Punkte mit eigenen Worten auf.", stufen: "Fang ruhig leicht an. Schwerer geht es dann immer noch.",
      fehlertext: "Lies langsam, Wort für Wort. Tippe jedes Wort an, das falsch ist.", ergebnis: "Willst du noch eine Runde? Dann sitzt es noch besser.", frage: aufgabe() }[art];
    if (art === "start" || art === "liste") {
      return sage(n % 2 ? MOTIV[(n >> 1) % MOTIV.length] : tier.wissen[(n >> 1) % tier.wissen.length], [["Rundgang", rundgang]], 9000);
    }
    sage(n === 0 && tipp ? tipp : zufall(MOTIV));
  };

  // ---------- Reagieren ----------
  let gesehen = null, artVorher = "", serie = 0, daneben = 0;
  function schaue() {
    if (!app) return;
    const art = seite(), fb = art === "frage" && $("#fb .feedback"), marker = fb || $(".q, .learn, .big, .levels, .topic") || app;
    platz();
    if (marker === gesehen) return;
    gesehen = marker;
    blase.style.minHeight = "";
    if (schritte && art !== "start") stopTour();
    if (fb) { // Antwort geprüft: nur bei einer Serie oder nach zwei Fehlern etwas sagen
      if (fb.classList.contains("ok")) { serie++; daneben = 0; if (SERIE[serie]) { sage(SERIE[serie]); bewege(tier.froh, true); } }
      else { serie = 0; if (++daneben % 2 === 0) { sage(zufall(TROST)); bewege("winken"); } }
      return;
    }
    if (art === "frage") { if (artVorher !== "frage") serie = daneben = 0; klicks = 0; if (spricht && artVorher !== "frage") ruhe(); }
    else if (art === "ergebnis") {
      const m = /(\d+) %/.exec(($(".card") || app).textContent), pct = $(".big").textContent.includes("€") || !m ? null : +m[1];
      const text = pct == null ? "Gut gespielt! Bis zur nächsten Runde." : pct === 100 ? "Alles richtig! Das hast du toll gemacht." : pct >= 80 ? "Sehr stark! Fast alles richtig."
        : pct >= 50 ? "Gut gemacht! Schau dir noch an, was nicht geklappt hat." : "Das war schwer. Lies die Lernkarten noch einmal, dann klappt es besser.";
      setTimeout(() => { if (seite() === "ergebnis") { sage(text, [], 12000); bewege(pct >= 80 ? tier.froh : "winken", pct >= 80); } }, 700);
    } else if (artVorher !== art && !schritte && artVorher) ruhe();
    artVorher = art;
  }

  // ---------- Platz auf der Seite ----------
  function platz() {
    const aus = lade().aus;
    if (aus) { box.remove(); if (zeigen.parentNode !== main.parentNode || zeigen.previousElementSibling !== main) main.after(zeigen); return; }
    zeigen.remove();
    const rand = document.documentElement.clientWidth - main.getBoundingClientRect().right + 16;
    const fest = rand >= 236, art = seite(), titel = (art === "start" || art === "liste") && main.querySelector(".sub");
    box.classList.toggle("bg-fest", fest);
    box.classList.toggle("bg-oben", !fest && !!titel);
    if (fest || !titel) { if (box.parentNode !== document.body || box.previousElementSibling !== main) main.after(box); }
    else if (titel.nextElementSibling !== box) titel.after(box);
  }
  zeigen.onclick = () => { merke(d => { d.aus = 0; }); platz(); ruhe(); sage("Da bin ich wieder!"); knopf.focus({ preventScroll: true }); if (!box.classList.contains("bg-fest")) box.scrollIntoView({ block: "center", behavior: ruhig ? "auto" : "smooth" }); bewege("winken", true); };
  addEventListener("resize", platz);

  document.head.insertAdjacentHTML("beforeend", `<style>
    .bg-box { --b: 132px; display: flex; flex-direction: column; align-items: flex-end; width: 100%; max-width: 820px; margin: -8px auto 40px; padding: 0 16px; pointer-events: none; position: relative; z-index: 4; }
    .bg-box.bg-oben { max-width: none; padding: 0; margin: -34px 0 20px; }
    .bg-oben .bg-blase { min-height: 68px; }
    @media (min-width: 700px) { .bg-box.bg-oben { margin-top: -120px; } .sub:has(+ .bg-oben) { padding-right: 180px; min-height: 48px; } }
    .bg-box.bg-fest, .bg-box.bg-tour { position: fixed; right: 14px; bottom: 14px; margin: 0; padding: 0; z-index: 20; }
    .bg-box.bg-fest { --b: 160px; width: 210px; }
    .bg-box.bg-tour:not(.bg-fest) { left: 14px; width: auto; max-width: none; }
    .bg-tier { position: relative; z-index: 2; width: var(--b); margin: calc(var(--b) * -.1) 8px calc(var(--b) * -.1) 0; padding: 0; border: 0; background: none; cursor: pointer; pointer-events: none; -webkit-tap-highlight-color: transparent; border-radius: 20px; }
    .bg-tier > svg { display: block; width: 100%; height: auto; overflow: visible; pointer-events: none; } .bg-tier > svg * { pointer-events: auto; }
    .bg-tier:focus-visible, .bg-blase button:focus-visible, .bg-zeigen:focus-visible { outline: 3px solid #f2c94c; outline-offset: 2px; }
    .bg-blase { position: relative; box-sizing: border-box; pointer-events: auto; max-width: 400px; min-width: calc(var(--b) + 16px); background: #fffdf3; color: #2f2a22; border: 1.5px solid #2f2a22; border-radius: 14px; padding: 20px 14px 10px; font-size: .95rem; line-height: 1.4; box-shadow: 1px 3px 6px rgba(0, 0, 0, .1); }
    .bg-ruhe { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 16px 6px 2px 14px; font-size: .84rem; color: #7c7466; }
    .bg-blase button, .bg-zeigen { font: inherit; color: inherit; cursor: pointer; }
    .bg-weg { border: 0; background: none; padding: 4px 8px; line-height: 1; }
    .bg-weg:hover { color: #2f2a22; }
    .bg-knoepfe { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
    .bg-knoepfe button { background: #fff; border: 1.5px solid #2f2a22; border-radius: 8px; padding: 4px 12px; font-weight: 650; font-size: .9rem; }
    .bg-knoepfe button:first-child { background: #ffd96a; }
    .bg-zeigen { display: block; margin: 0 auto 32px; background: #fff; border: 1.5px dashed #b9b0a0; border-radius: 99px; padding: 4px 14px; font-size: .84rem; color: #7c7466; }
    .bg-ziel { outline: 4px solid #f5b800 !important; outline-offset: 4px; }
    .bg-flug { position: absolute; left: 50%; top: 45%; opacity: 0; pointer-events: none; font: 800 22px Georgia, serif; animation: bg-flug 1.3s cubic-bezier(.2,.7,.4,1) forwards; }
    .bg-flug svg { width: 22px; height: 22px; display: block; }
    @media (max-width: 480px) { .bg-box { --b: 112px; } }
    @media print { .bg-box, .bg-zeigen { display: none; } }
    @media (prefers-reduced-motion: no-preference) {
      .bg-tier .alles { transform-origin: 120px 246px; animation: bg-atmen 3.6s ease-in-out infinite; }
      .bg-tier .kopf { transform-origin: 120px 150px; }
      .bg-tier .auge { transform-box: fill-box; transform-origin: center; animation: bg-blinzeln 4.6s infinite; }
      .bg-tier .ohr { transform-box: fill-box; transform-origin: 60% 100%; animation: bg-ohr 6.2s infinite; }
      .bg-tier .schwanz { animation: bg-wedeln 3.2s ease-in-out infinite; }
      .bg-ducken .alles { animation: bg-ducken 1.7s cubic-bezier(.4,0,.3,1); }
      .bg-hops .alles { animation: bg-hops 1s ease-in-out; }
      .bg-winken .arm { animation: bg-winken 1.2s ease-in-out; } .bg-winken .kopf { animation: bg-nicken 1.2s ease-in-out; }
      .bg-neigen .kopf { transform-origin: 120px 96px; animation: bg-neigen 1.7s ease-in-out; }
      .bg-flattern .alles { animation: bg-flugauf 1.5s ease-in-out; } .bg-flattern .schwinge { animation: bg-schwinge 1.5s ease-in-out; }
      .bg-flattern .arm, .bg-flattern .arm2 { animation: bg-los 1.5s; }
    }
    @keyframes bg-atmen { 50% { transform: scale(1.012, .986); } }
    @keyframes bg-blinzeln { 0%, 93%, 100% { transform: none; } 96% { transform: scaleY(.07); } }
    @keyframes bg-ohr { 0%, 78%, 86%, 100% { transform: none; } 81% { transform: rotate(-7deg); } 84% { transform: rotate(5deg); } }
    @keyframes bg-wedeln { 0%, 100% { transform: rotate(-2deg); } 50% { transform: rotate(5deg); } }
    @keyframes bg-ducken { 0%, 100% { transform: none; } 8% { transform: translateY(-10px); } 28%, 52% { transform: translateY(215px); } 70% { transform: translateY(-20px); } 82% { transform: translateY(5px); } 92% { transform: translateY(-4px); } }
    @keyframes bg-hops { 0%, 100% { transform: none; } 20%, 65% { transform: translateY(-26px); } 42%, 85% { transform: translateY(6px); } }
    @keyframes bg-winken { 0%, 100% { transform: none; } 18%, 50%, 82% { transform: translate(-26px, -26px) rotate(140deg); } 34%, 66% { transform: translate(-26px, -26px) rotate(185deg); } }
    @keyframes bg-nicken { 0%, 100% { transform: none; } 30%, 70% { transform: rotate(-6deg); } 50% { transform: rotate(5deg); } }
    @keyframes bg-neigen { 0%, 100% { transform: none; } 18%, 38% { transform: rotate(-40deg); } 58%, 80% { transform: rotate(40deg); } }
    @keyframes bg-flugauf { 0%, 100% { transform: none; } 25%, 75% { transform: translateY(-22px); } 50% { transform: translateY(-14px); } }
    @keyframes bg-schwinge { 0%, 100% { transform: none; } 16%, 44%, 72% { transform: rotate(128deg); } 30%, 58%, 86% { transform: rotate(82deg); } }
    @keyframes bg-los { 0%, 100% { opacity: 1; } 8%, 92% { opacity: 0; } }
    @keyframes bg-flug { 0% { transform: translate(-50%, -50%) scale(.3); opacity: 0; } 20% { opacity: 1; } 100% { transform: translate(calc(-50% + var(--x)), calc(-50% + var(--y))) rotate(var(--r)); opacity: 0; } }
  </style>`);

  // Die Seite baut #app erst nach diesem Skript auf – darum nach dem Laden beginnen und dann jede Änderung ansehen
  function los() {
    ruhe(); platz(); schaue();
    if (app) { let wartet = false; new MutationObserver(() => { if (!wartet) { wartet = true; requestAnimationFrame(() => { wartet = false; schaue(); }); } }).observe(app, { childList: true, subtree: true }); }
    if (lade().aus) return;
    let neu = true;
    try { neu = !sessionStorage.getItem(KEY); sessionStorage.setItem(KEY, "1"); } catch {}
    if (!lade().tour[tourKey]) {
      sage(`Hallo! Ich bin ${tier.ich} und helfe dir beim Lernen. Soll ich dir zeigen, wie es hier geht?`, [["Ja, gerne", rundgang],
        ["Nein, danke", () => { merke(d => { d.tour[tourKey] = 1; }); sage("Alles klar. Tippe mich an, wenn du mich brauchst."); }]]);
    } else if (neu) { sage("Hallo! Schön, dass du wieder da bist."); bewege("winken"); }
    // ab und zu ein Spruch: einmal, wenn auf der Übersicht länger nichts passiert
    setTimeout(() => { if (!spricht && !schritte && !document.hidden && box.isConnected && ["start", "liste"].includes(seite())) { sage(zufall(MOTIV)); bewege("winken"); } }, 45000);
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", los) : los();
})();
