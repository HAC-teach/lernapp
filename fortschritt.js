// Fortschritt und Sterne – gemeinsam für alle Lernspiele.
// Alles bleibt im Browser des Kindes (localStorage, Schlüssel "lernspiele-fortschritt"); nichts wird verschickt.
// Sterne gibt es nur für die einzelnen Themen: ★ ab 50 %, ★★ ab 80 %, ★★★ alles richtig.
// „Alle Themen gemischt“ und die Millionenshow bekommen keine Sterne, stehen aber im Verlauf.
//
// In einem Lernspiel (<script src="../../fortschritt.js"></script> nach marke.js):
//   FS.stars(pct)                          → 0–3 Sterne
//   FS.starsHtml(n)                        → drei kleine Sterne (n gefüllt)
//   FS.home(app, units)                    → speichert die Sterne aller Übungen und zeigt Summe + „Zuletzt geübt“
//                                            units = [{ id, label, group?, stars }] (group = Zwischenüberschrift, z. B. Thema über den Stufen)
//   FS.log({ unit, label, result, stars }) → Eintrag in den Verlauf nach einer Runde (stars: null = ohne Sterne)
//   FS.resultHtml(stars, oldStars, hints?) → große Sterne für die Ergebnis-Karte
// Auf einer Liste (Kapitel / Lernspiele) reicht das Skript-Tag: Jede Karte in .list bekommt ihre Sterne, rechts daneben
// (am Handy darunter) steht „Mein Fortschritt“ zum Ausklappen – nur für Lernspiele unterhalb dieser Seite.
//
// Auf einer Liste nur mit Kursen: <div class="list" data-kurse> (dann steht dort keine Sternzahl).
//
// Kurs (z. B. Crashkurs für die Schularbeit): keine Sterne, sondern ein eigener Abschluss-Stempel.
// Ein Teil ist geschafft ab KURS_PCT %; sind alle Teile geschafft, gibt es den Stempel (zählt nicht für die Ränge).
//   FS.kursHome(app, kurs)          → kurs = { units: [{ id, label, pct? }], stempel: { oben, unten, farbe } }; Info-Kasten mit Stempel
//   FS.kursLog({ unit, label, result, pct }) → Verlauf; pct ≥ KURS_PCT und unit ist ein Teil → geschafft
//   FS.kursResultHtml(unit, pct)    → Hinweis auf der Ergebnis-Karte (und der Stempel, wenn der Kurs gerade fertig wurde)
//   FS.kursDone(id)                 → ist dieser Teil schon geschafft?
const FS = (() => {
  const KEY = "lernspiele-fortschritt", MAX_LOG = 60;
  const path = p => decodeURI(p).replace(/index\.html$/, "");
  const here = () => path(location.pathname);
  // Umgezogene Lernspiele: [alter Ordner, neuer Ordner] (ohne Klassen-Ordner) – der gespeicherte Fortschritt zieht mit
  const MOVED = [["/schularbeit-rezept-anleitung/", "/schularbeiten/rezept-anleitung/"]];
  const moved = p => { const m = MOVED.find(([a]) => String(p).endsWith(a)); return m ? p.slice(0, -m[0].length) + m[1] : p; };
  const load = () => {
    try {
      const d = JSON.parse(localStorage.getItem(KEY) || "{}"), games = d.games || {}, log = d.log || [];
      Object.keys(games).forEach(p => { const q = moved(p); if (q !== p) { games[q] = games[q] || games[p]; delete games[p]; } });
      log.forEach(e => { e.p = moved(e.p); });
      return { games, log };
    } catch { return { games: {}, log: [] }; }
  };
  const save = d => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {} };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const gameName = () => document.title.replace(/\s*Lernspiel$/, "");
  const sum = g => Object.values(g.u || {}).reduce((a, b) => a + b, 0);

  const stars = pct => pct == null ? 0 : pct >= 100 ? 3 : pct >= 80 ? 2 : pct >= 50 ? 1 : 0;
  const STAR = `<path d="M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z" />`;
  const star = on => `<svg viewBox="0 0 24 24" class="${on ? "on" : ""}" aria-hidden="true">${STAR}</svg>`;
  const starsHtml = (n, cls = "") => n == null ? "" : `<span class="fs-st ${cls}" title="${n} von 3 Sternen" aria-label="${n} von 3 Sternen">${[1, 2, 3].map(k => star(k <= n)).join("")}</span>`;
  const word = n => n === 1 ? "Stern" : "Sterne";
  const count = (g, m) => `<span class="fs-cnt" aria-label="${g} von ${m} Sternen">${star(true)} ${g}/${m}</span>`;

  // Ränge: feste Sternzahlen (gleich für alle Fächer), gezählt über alle Lernspiele des Klassen-Ordners.
  // Neue Lernspiele nehmen nichts weg, sie bringen nur neue Sterne. Nach „Meister/in“ geht es alle 60 Sterne weiter.
  const RANKS = [[5, "Neugierig"], [15, "Entdecker/in"], [30, "Spurensucher/in"], [50, "Forscher/in"], [80, "Expert/in"], [120, "Profi"], [170, "Meister/in"]];
  const STEP = 60;
  const roman = n => [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]].reduce((s, [v, r]) => { while (n >= v) { s += r; n -= v; } return s; }, "");
  const rankOf = lvl => {
    if (lvl <= 0) return { lvl: 0, at: 0, name: "Noch kein Rang" };
    if (lvl <= RANKS.length) return { lvl, at: RANKS[lvl - 1][0], name: RANKS[lvl - 1][1], base: RANKS[lvl - 1][1] };
    const k = lvl - RANKS.length;
    return { lvl, at: RANKS[RANKS.length - 1][0] + k * STEP, name: `Großmeister/in ${roman(k)}`, base: "Großmeister/in", n: k };
  };
  const rankAt = n => { let l = 0; while (rankOf(l + 1).at <= n) l++; return rankOf(l); };
  // Klassen-Ordner (z. B. …/bio2-ic0yjzio/) und alle Sterne darin
  const gradeOf = p => (p.match(/^.*?\/[a-z]+\d+-[a-z0-9]+\//) || [null])[0];
  const gradeStars = (d, prefix) => Object.keys(d.games).filter(p => p.startsWith(prefix)).reduce((s, p) => s + sum(d.games[p]), 0);
  // Ein Stempel pro Rang (eigene Farbe, eigenes Bild); je höher der Rang, desto prächtiger der Rand.
  // Ab Großmeister/in bleibt der Stempel gleich, nur die römische Zahl im Band wächst.
  const LOOK = [["#2f6fbf", "frage", 1, -6], ["#2b8a57", "kompass", 2, 4], ["#8a5a2b", "spuren", 3, -3], ["#6a4fb3", "lupe", 4, 5],
    ["#d06a14", "birne", 5, -5], ["#c8372d", "pokal", 6, 3], ["#8e1f4f", "krone", 7, -4], ["#9a6a00", "kranz", 8, 6]];
  const ring = (r, w, x = "") => `<circle cx="60" cy="60" r="${r}" fill="none" stroke="currentColor" stroke-width="${w}" ${x}/>`;
  const star5 = (x, y, s, f = "currentColor") => { let p = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? s * .45 : s; p += `${i ? "L" : "M"}${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}`; } return `<path d="${p}Z" fill="${f}"/>`; };
  const pts = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i)).join("");
  const zigzag = () => `<path d="${pts(71, i => { const a = i * Math.PI / 36, r = i % 2 ? 52 : 56.5; return `${i ? "L" : "M"}${(60 + r * Math.cos(a)).toFixed(1)} ${(60 + r * Math.sin(a)).toFixed(1)}`; })}Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>`;
  const scallop = () => `<path d="${pts(24, i => { const a = i * Math.PI / 12, x = (60 + 53 * Math.cos(a)).toFixed(1), y = (60 + 53 * Math.sin(a)).toFixed(1); return i ? `A7.3 7.3 0 0 1 ${x} ${y}` : `M${x} ${y}`; })}Z" fill="none" stroke="currentColor" stroke-width="2.5"/>`;
  const sideStars = star5(17.5, 60, 4) + star5(102.5, 60, 4);
  const FRAMES = [null,
    ring(54, 3) + ring(31, 1.6),
    ring(54, 3) + ring(50, 2.2, `stroke-dasharray="0 4.6" stroke-linecap="round"`) + ring(31, 1.6),
    ring(55, 2.5) + ring(51, 1.4) + ring(31, 1.6),
    ring(55, 2.5) + ring(51, 1.4) + ring(31, 1.6) + sideStars,
    zigzag() + ring(49, 1.6) + ring(31, 1.6),
    zigzag() + ring(49, 1.6) + ring(31, 1.6) + ring(28, 1) + sideStars,
    scallop() + ring(48, 1.6) + ring(31, 1.6) + ring(28, 1) + sideStars,
    scallop() + ring(48, 2.4) + ring(45.5, 1) + ring(31, 1.6) + sideStars];
  const paw = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(.95)" fill="currentColor"><ellipse cx="0" cy="3" rx="7" ry="5.6"/><circle cx="-6.6" cy="-4.4" r="2.6"/><circle cx="-2.3" cy="-8.6" r="2.7"/><circle cx="2.6" cy="-8.6" r="2.7"/><circle cx="6.8" cy="-4.4" r="2.6"/></g>`;
  const crown = (dy = 0, s = 1) => `<g transform="translate(60 ${60 + dy}) scale(${s}) translate(-60 -60)" fill="currentColor"><path d="M42 70 L39.5 47 L51 57 L60 42 L69 57 L80.5 47 L78 70Z"/><rect x="41" y="72.5" width="38" height="5" rx="1.5"/><circle cx="39.5" cy="45" r="3"/><circle cx="60" cy="40" r="3"/><circle cx="80.5" cy="45" r="3"/><circle cx="60" cy="63" r="2.6" fill="#fff"/></g>`;
  // Lorbeerzweig: Blätter auf einem Bogen von unten seitlich nach oben
  const laurel = side => `<path d="${side < 0 ? "M57 85 A24 24 0 0 1 40 44" : "M63 85 A24 24 0 0 0 80 44"}" fill="none" stroke="currentColor" stroke-width="1.6"/>` + pts(5, i => {
    const deg = side < 0 ? 255 - i * 22 : -75 + i * 22, a = deg * Math.PI / 180, x = (60 + 24 * Math.cos(a)).toFixed(1), y = (62 - 24 * Math.sin(a)).toFixed(1);
    return `<ellipse cx="${x}" cy="${y}" rx="5" ry="2.1" transform="rotate(${-deg + 90 - side * 35} ${x} ${y})" fill="currentColor"/>`;
  });
  const MOTIFS = {
    frage: `<path d="M50.5 52 a10 10 0 1 1 14.5 8.8 c-3.6 2 -5 3.8 -5 8.2" fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round"/><circle cx="60" cy="77.5" r="3.6" fill="currentColor"/><path d="M41 45v8M37 49h8M79 60v7M75.5 63.5h7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
    kompass: `<circle cx="60" cy="60" r="20" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M60 43 L66 60 L54 60Z" fill="currentColor"/><path d="M60 77 L66 60 L54 60Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M40 60h4M76 60h4" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="60" cy="60" r="2.2" fill="#fff"/>`,
    spuren: paw(50, 71, -18) + paw(70, 50, 18),
    lupe: `<circle cx="55" cy="55" r="13" fill="none" stroke="currentColor" stroke-width="4.5"/><path d="M64.5 64.5 L77 77" stroke="currentColor" stroke-width="8" stroke-linecap="round"/><path d="M48 51 a8 8 0 0 1 6 -5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
    birne: `<path d="M60 39 a14 14 0 0 1 8 25.5 v4.5 h-16 v-4.5 A14 14 0 0 1 60 39z" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linejoin="round"/><path d="M53 73.5h14M54.5 78h11M56 55l4 5 4-5M60 60v9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 33v-3M42 44l-2.5-2M78 44l2.5-2M38 55h-3M82 55h3" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>`,
    pokal: `<path d="M47 40 h26 v9 a13 13 0 0 1 -26 0z" fill="currentColor"/><path d="M47 43 h-5 a6.5 6.5 0 0 0 7 12 M73 43 h5 a6.5 6.5 0 0 1 -7 12" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><rect x="57" y="61" width="6" height="8" fill="currentColor"/><rect x="49" y="69" width="22" height="6.5" rx="1.5" fill="currentColor"/>${star5(60, 49, 5, "#fff")}`,
    krone: crown(),
    kranz: laurel(-1) + laurel(1) + crown(-6, .58),
  };
  let uid = 0;
  // btn = antippbar → öffnet die große Ansicht (openStamp)
  function stamp(r, cls = "", btn = true) {
    if (!r.lvl) return `<span class="fs-slot ${cls}" aria-hidden="true"><b>?</b></span>`;
    const [ink, motif, frame, rot] = LOOK[Math.min(r.lvl, LOOK.length) - 1], id = "fs" + uid++;
    const top = r.base.toUpperCase(), band = r.n ? `<path d="M45 71h30l-3 5 3 5H45l3-5z" fill="currentColor"/><text x="60" y="79.3" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff" font-family="Georgia, serif">${roman(r.n)}</text>` : "";
    const role = btn ? `data-lvl="${r.lvl}" tabindex="0" role="button" aria-label="Stempel ${esc(r.name)} – größer ansehen"` : `role="img" aria-label="Stempel ${esc(r.name)}"`;
    return `<svg class="fs-stamp ${cls}" viewBox="0 0 120 120" style="color:${ink}" ${role}>
      <defs><filter id="${id}f" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="7" result="n"/>
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -9 6.1" result="h"/><feComposite in="SourceGraphic" in2="h" operator="in" result="s"/>
        <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="3" result="w"/><feDisplacementMap in="s" in2="w" scale="2.2"/></filter>
        <path id="${id}t" d="M22 60 A38 38 0 0 1 98 60"/><path id="${id}b" d="M14.5 60 A45.5 45.5 0 0 0 105.5 60"/></defs>
      <g filter="url(#${id}f)" transform="rotate(${rot} 60 60)" opacity=".9">${FRAMES[frame]}${MOTIFS[motif]}${band}
        <text font-size="${top.length > 13 ? 9.2 : 10.5}" font-weight="800" letter-spacing="1" fill="currentColor" font-family="system-ui, sans-serif"><textPath href="#${id}t" startOffset="50%" text-anchor="middle">${esc(top)}</textPath></text>
        <text font-size="7.6" font-weight="700" letter-spacing=".6" fill="currentColor" font-family="system-ui, sans-serif"><textPath href="#${id}b" startOffset="50%" text-anchor="middle">★ ab ${r.at} Sternen ★</textPath></text></g></svg>`;
  }
  function rankHtml(n, note) {
    const r = rankAt(n), nx = rankOf(r.lvl + 1), need = nx.at - n;
    return `<div class="fs-rang">${stamp(r)}
      <div><span class="fs-rlab">Dein Rang</span> <b>${esc(r.name)}</b>
        <div class="fs-bar"><i style="width:${Math.round((n - r.at) / (nx.at - r.at) * 100)}%"></i></div>
        <small>Noch ${need} ${word(need)} bis <b>${esc(nx.name)}</b>${note ? ` · ${note}` : ""}</small></div></div>`;
  }
  // Abschluss-Stempel eines Kurses: Heft mit Haken, oben der Name, unten der Kurs (b = { oben, unten, farbe })
  function kursStamp(b, cls = "") {
    const id = "fk" + uid++, top = b.oben.toUpperCase(), bottom = b.unten.toUpperCase();
    return `<svg class="fs-stamp fs-kstamp ${cls}" viewBox="0 0 120 120" style="color:${b.farbe || "#c8372d"}" role="img" aria-label="Stempel ${esc(b.oben)}: ${esc(b.unten)}">
      <defs><filter id="${id}f" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="11" result="n"/>
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -9 6.1" result="h"/><feComposite in="SourceGraphic" in2="h" operator="in" result="s"/>
        <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="5" result="w"/><feDisplacementMap in="s" in2="w" scale="2.2"/></filter>
        <path id="${id}t" d="M22 60 A38 38 0 0 1 98 60"/><path id="${id}b" d="M14.5 60 A45.5 45.5 0 0 0 105.5 60"/></defs>
      <g filter="url(#${id}f)" transform="rotate(-7 60 60)" opacity=".9">${ring(55, 2.5)}${ring(51, 1.4)}${ring(31, 1.6)}${sideStars}
        <rect x="46" y="44" width="28" height="33" rx="2" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M51 44v33" stroke="currentColor" stroke-width="1.6"/>
        <path d="M55 61 l5 5 l11 -14" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <text font-size="${top.length > 13 ? 9.2 : 10.5}" font-weight="800" letter-spacing="1" fill="currentColor" font-family="system-ui, sans-serif"><textPath href="#${id}t" startOffset="50%" text-anchor="middle">${esc(top)}</textPath></text>
        <text font-size="${bottom.length > 26 ? 6.4 : 7.6}" font-weight="700" letter-spacing=".5" fill="currentColor" font-family="system-ui, sans-serif"><textPath href="#${id}b" startOffset="50%" text-anchor="middle">★ ${esc(bottom)} ★</textPath></text></g></svg>`;
  }
  // alle erreichten Abschluss-Stempel unterhalb von prefix
  const kursStamps = (d, prefix) => Object.keys(d.games).filter(p => p.startsWith(prefix) && d.games[p].k && d.games[p].k.fertig).map(p => kursStamp(d.games[p].k.b));

  // Heftseite „Meine Stempel“: erreichte Ränge gestempelt, der nächste als leerer Kreis, spätere bleiben geheim.
  // Dahinter die Abschluss-Stempel der Kurse.
  function heftHtml(n, extra = []) {
    const r = rankAt(n), nx = rankOf(r.lvl + 1), need = nx.at - n;
    return `<div class="fs-heft"><h3>Meine Stempel</h3><div class="fs-heft-row">
      ${Array.from({ length: r.lvl }, (_, i) => stamp(rankOf(i + 1))).join("")}
      <span class="fs-slot"><span><b>?</b>noch ${need} ★</span></span>${extra.join("")}</div></div>`;
  }

  // Große Ansicht: Stempel antippen → er erscheint groß als Münze, die man mit dem Finger / der Maus drehen kann.
  // Zurück mit ✕, „Zurück“, Esc oder der Zurück-Taste des Handys.
  let view = null;
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  function openStamp(lvl, from) {
    if (view) return;
    const r = rankOf(lvl), ink = LOOK[Math.min(lvl, LOOK.length) - 1][0];
    const edge = Array.from({ length: 11 }, (_, i) => `<i style="transform:translateZ(${(i - 5) * .9}px)"></i>`).join("");
    view = document.createElement("div");
    view.className = "fs-view";
    view.setAttribute("role", "dialog");
    view.setAttribute("aria-modal", "true");
    view.setAttribute("aria-label", `Stempel ${r.name}`);
    view.innerHTML = `<div class="fs-vbar"><button type="button" class="fs-vback">← Zurück</button><button type="button" class="fs-vx" aria-label="Schließen">✕</button></div>
      <div class="fs-vstage" tabindex="0" aria-label="Stempel drehen: ziehen oder Pfeiltasten"><div class="fs-spin"><div class="fs-coin" style="--ink:${ink}">${edge}
        <div class="fs-face">${stamp(r, "", false)}</div>
        <div class="fs-face fs-back"><div><small>Rang ${lvl}</small><b>${esc(r.name)}</b><span>★ ab ${r.at} Sternen ★</span><em>Lernspiele</em></div></div></div></div></div>
      <div class="fs-vcap"><b>${esc(r.name)}</b><span>Rang ${lvl} · ab ${r.at} Sternen</span>
        <button type="button" class="fs-vflip">↻ Umdrehen</button><small>Zum Drehen ziehen oder wischen</small></div>`;
    document.body.append(view);
    document.documentElement.classList.add("fs-noscroll");
    const coin = view.querySelector(".fs-coin"), stage = view.querySelector(".fs-vstage");
    let rx = -10, ry = 0, vx = 0, vy = 0, drag = null, tw = null, raf = 0;
    const draw = () => { coin.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`; };
    const tick = () => {
      raf = 0;
      if (tw) {
        const k = Math.min(1, (performance.now() - tw.t0) / 650), e = 1 - Math.pow(1 - k, 3);
        ry = tw.y0 + (tw.y1 - tw.y0) * e; rx = tw.x0 + (tw.x1 - tw.x0) * e;
        if (k === 1) tw = null;
      } else if (!drag) {
        ry += vy; rx += vx; vy *= .95; vx *= .9;
        rx += (-10 - rx) * .04; // kippt langsam zurück
        if (Math.abs(vy) < .02 && Math.abs(vx) < .02 && Math.abs(rx + 10) < .1) { draw(); return; }
      }
      draw();
      raf = requestAnimationFrame(tick);
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
    // flip: zur nächsten Seite (Vorder- ↔ Rückseite), sonst um dy Grad weiter
    const turn = (dy, dx = 0, flip = false) => { vx = vy = 0; tw = { t0: performance.now(), y0: ry, y1: flip ? Math.round(ry / 180) * 180 + 180 : ry + dy, x0: rx, x1: Math.max(-50, Math.min(50, rx + dx)) }; if (calm()) { ry = tw.y1; rx = tw.x1; tw = null; draw(); } else go(); };
    stage.addEventListener("pointerdown", e => { drag = { x: e.clientX, y: e.clientY }; tw = null; vx = vy = 0; stage.setPointerCapture(e.pointerId); stage.classList.add("grab"); });
    stage.addEventListener("pointermove", e => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag = { x: e.clientX, y: e.clientY };
      vy = dx * .6; vx = -dy * .4;
      ry += vy; rx = Math.max(-60, Math.min(60, rx + vx));
      draw();
    });
    const up = () => { if (!drag) return; drag = null; stage.classList.remove("grab"); if (calm()) vx = vy = 0; go(); };
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
    stage.addEventListener("keydown", e => {
      const m = { ArrowLeft: [-30, 0], ArrowRight: [30, 0], ArrowUp: [0, 20], ArrowDown: [0, -20] }[e.key];
      if (m) { e.preventDefault(); turn(m[0], m[1]); }
    });
    view.querySelector(".fs-vflip").onclick = () => turn(0, 0, true);
    view.querySelector(".fs-vx").onclick = view.querySelector(".fs-vback").onclick = () => history.state && history.state.fsStamp ? history.back() : closeStamp();
    view._from = from;
    history.pushState({ fsStamp: 1 }, "");
    draw();
    view.querySelector(".fs-vx").focus();
  }
  function closeStamp() {
    if (!view) return;
    const from = view._from;
    view.remove();
    view = null;
    document.documentElement.classList.remove("fs-noscroll");
    if (from && from.isConnected) from.focus();
  }
  addEventListener("popstate", closeStamp);
  document.addEventListener("keydown", e => {
    if (view && e.key === "Escape") { e.preventDefault(); history.state && history.state.fsStamp ? history.back() : closeStamp(); return; }
    const s = !view && (e.key === "Enter" || e.key === " ") && e.target.closest && e.target.closest(".fs-stamp[data-lvl]");
    if (s) { e.preventDefault(); openStamp(+s.dataset.lvl, s); }
  });
  document.addEventListener("click", e => {
    const s = !view && e.target.closest && e.target.closest(".fs-stamp[data-lvl]");
    if (s) { e.preventDefault(); openStamp(+s.dataset.lvl, s); }
  });

  const sumHtml = (got, max, text, extra = "") => `<div class="fs-sum">
      <span class="fs-big">${star(true)}</span>
      <div><b>${got} von ${max} Sternen</b> ${text}
        <div class="fs-bar"><i style="width:${max ? Math.round(got / max * 100) : 0}%"></i></div>
        <small>${star(true)} ab 50 % · ${star(true)}${star(true)} ab 80 % · ${star(true)}${star(true)}${star(true)} alles richtig</small></div>${extra}</div>`;

  const when = t => {
    const d = new Date(t), now = new Date(), day = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
    const diff = Math.round((day(now) - day(d)) / 864e5), time = d.toLocaleTimeString("de-AT", { hour: "2-digit", minute: "2-digit" });
    return diff === 0 ? `heute<br>${time}` : diff === 1 ? `gestern<br>${time}` : d.toLocaleDateString("de-AT", { weekday: "short", day: "numeric", month: "numeric" }).replace(",", "<br>");
  };
  // Verlauf für alle Lernspiele unterhalb von prefix; mit Links, wenn die Einträge aus anderen Lernspielen kommen
  function recentList(prefix, limit, withGame) {
    const items = load().log.filter(e => e.p.startsWith(prefix)).slice(0, limit);
    return items.length ? `<ul class="fs-rec">${items.map(e => {
      const inner = `<span class="fs-when">${when(e.t)}</span>
        <span class="fs-what">${withGame ? `<b>${esc(e.g)}</b>${esc(e.l)}` : `<b>${esc(e.l)}</b>`}<small>${esc(e.r)}</small></span>${starsHtml(e.s)}`;
      const href = e.p.slice(prefix.length);
      return `<li>${withGame && href ? `<a href="${esc(href)}">${inner}</a>` : `<div>${inner}</div>`}</li>`;
    }).join("")}</ul>` : "";
  }

  // Lernspiel: Sterne aller Übungen speichern, oben die Summe, unten „Zuletzt geübt“
  function home(root, units) {
    const d = load(), g = d.games[here()] || { u: {} }, u = {};
    units.forEach(x => { u[x.id] = Math.max(x.stars || 0, g.u[x.id] || 0); });
    const got = Object.values(u).reduce((a, b) => a + b, 0), max = units.length * 3;
    d.games[here()] = { n: gameName(), u, m: max, t: units.map(x => [x.id, x.label || x.id, x.group || ""]) };
    save(d);
    const sub = root.querySelector(".sub");
    const grade = gradeOf(here()), rang = grade ? rankHtml(gradeStars(d, grade), "Sterne aus allen Lernspielen zählen") : "";
    if (sub) sub.insertAdjacentHTML("afterend", sumHtml(got, max, got === max ? "– alles geschafft!" : "in diesem Lernspiel", rang));
    const rec = recentList(here(), 5, false), foot = root.querySelector("footer");
    const sec = rec && `<section class="fs-verlauf"><h2><span>Zuletzt geübt</span></h2>${rec}</section>`;
    if (sec) foot ? foot.insertAdjacentHTML("beforebegin", sec) : root.insertAdjacentHTML("beforeend", sec);
  }

  let rankUp = null; // neuer Rang aus der letzten Runde → Stempel auf der Ergebnis-Karte
  function log({ unit, label, result, stars: s }) {
    const d = load(), p = here(), g = d.games[p] || (d.games[p] = { n: gameName(), u: {}, m: 0 });
    const grade = gradeOf(p), before = grade ? rankAt(gradeStars(d, grade)) : null;
    g.n = gameName();
    if (s != null) g.u[unit] = Math.max(s, g.u[unit] || 0);
    d.log.unshift({ t: Date.now(), p, g: g.n, l: label, r: result, s: s == null ? null : s });
    d.log = d.log.slice(0, MAX_LOG);
    save(d);
    const after = grade ? rankAt(gradeStars(d, grade)) : null;
    rankUp = after && after.lvl > before.lvl ? after : null;
  }

  const PCT_HINTS = ["Ab 50 % bekommst du den ersten Stern.", "Ab 80 % gibt es 2 Sterne.", "Alles richtig – dann gibt es 3 Sterne."];
  function resultHtml(s, old, hints = PCT_HINTS) {
    const neu = s > (old || 0), up = rankUp;
    rankUp = null;
    return `<div class="fs-res">${starsHtml(s, "pop")}
      <p>${neu ? `<b class="fs-neu">Neuer Rekord: ${s} ${word(s)}!</b> ` : s === 3 ? "<b>3 Sterne – stark!</b> " : ""}${s < 3 ? esc(hints[s]) : ""}</p>
      ${up ? `<div class="fs-up">${stamp(up)}<small>Neuer Rang!</small><b>${esc(up.name)}</b></div>` : ""}</div>`;
  }

  // ---------- Kurs: Teile schaffen → Abschluss-Stempel (keine Sterne, zählt nicht für die Ränge) ----------
  const KURS_PCT = 80;
  const kursOf = () => { const g = load().games[here()]; return g && g.k; };
  const kursCount = k => k.t.filter(([id]) => k.d[id]).length;
  function kursHome(root, kurs) {
    const d = load(), old = (d.games[here()] || {}).k || { d: {}, fertig: 0 };
    const k = { t: kurs.units.map(x => [x.id, x.label || x.id]), d: old.d || {}, b: kurs.stempel, fertig: old.fertig || 0 };
    kurs.units.forEach(x => { if (x.pct >= KURS_PCT) k.d[x.id] = 1; }); // auch Bestwerte von früher zählen
    if (!k.fertig && kursCount(k) === k.t.length) k.fertig = Date.now();
    d.games[here()] = { n: gameName(), u: {}, m: 0, k };
    save(d);
    const got = kursCount(k), all = k.t.length;
    const sub = root.querySelector(".sub");
    if (sub) sub.insertAdjacentHTML("afterend", `<div class="fs-sum fs-kurs${k.fertig ? " fertig" : ""}">${kursStamp(k.b, k.fertig ? "" : "fs-zu")}
      <div><b>${k.fertig ? "Geschafft – der Stempel gehört dir!" : "Hol dir den Abschluss-Stempel!"}</b>
        <span class="fs-kinfo">${k.fertig ? "Du hast alle Teile des Kurses abgeschlossen. Den Stempel findest du auch bei „Meine Stempel“."
          : `Hier gibt es keine Sterne. Schaffe jedes Thema und den Großen Check mit mindestens ${KURS_PCT} %, dann bekommst du diesen Stempel. „Alle Aufgaben gemischt“ zählt nicht dazu.`}</span>
        <div class="fs-bar"><i style="width:${Math.round(got / all * 100)}%"></i></div>
        <small>${got} von ${all} Teilen geschafft</small></div></div>`);
    const rec = recentList(here(), 5, false), foot = root.querySelector("footer");
    const sec = rec && `<section class="fs-verlauf"><h2><span>Zuletzt geübt</span></h2>${rec}</section>`;
    if (sec) foot ? foot.insertAdjacentHTML("beforebegin", sec) : root.insertAdjacentHTML("beforeend", sec);
  }
  let kursUp = false; // Kurs gerade fertig geworden → Stempel auf der Ergebnis-Karte
  function kursLog({ unit, label, result, pct }) {
    const d = load(), p = here(), g = d.games[p] || (d.games[p] = { n: gameName(), u: {}, m: 0 }), k = g.k;
    g.n = gameName();
    const teil = k && k.t.some(([id]) => id === unit);
    if (teil && pct >= KURS_PCT) k.d[unit] = 1;
    kursUp = !!(k && !k.fertig && kursCount(k) === k.t.length);
    if (kursUp) k.fertig = Date.now();
    d.log.unshift({ t: Date.now(), p, g: g.n, l: label, r: result + (teil && pct >= KURS_PCT ? " · geschafft ✓" : ""), s: null });
    d.log = d.log.slice(0, MAX_LOG);
    save(d);
  }
  function kursResultHtml(unit, pct) {
    const k = kursOf(), up = kursUp;
    kursUp = false;
    if (!k) return "";
    const teil = k.t.some(([id]) => id === unit), got = kursCount(k), all = k.t.length;
    if (up) return `<div class="fs-res"><div class="fs-up">${kursStamp(k.b)}<small>Neuer Stempel!</small><b>Kurs abgeschlossen</b></div></div>`;
    const text = !teil ? `Diese Runde zählt nicht für den Abschluss-Stempel.`
      : pct >= KURS_PCT ? `<b>Geschafft ✓</b> Dieser Teil zählt für den Abschluss-Stempel.`
      : `Ab ${KURS_PCT} % ist dieser Teil geschafft.`;
    return `<div class="fs-res"><p>${text}</p><p>${k.fertig ? "Den Abschluss-Stempel hast du schon." : `${got} von ${all} Teilen geschafft – dann gibt es den Abschluss-Stempel.`}</p></div>`;
  }
  const kursDone = id => { const k = kursOf(); return !!(k && k.d[id]); };

  const kursRows = k => `<ul class="fs-rows">${k.t.map(([id, label]) => `<li><span>${esc(label)}</span><span>${k.d[id] ? "✓" : "–"}</span></li>`).join("")}</ul>`;
  const kursCnt = k => `<span class="fs-cnt">${k.fertig ? "Stempel ✓" : `${kursCount(k)}/${k.t.length} ✓`}</span>`;

  // Übungen eines Lernspiels als Liste (mit Zwischenüberschriften, z. B. Thema → Stufen)
  function topicRows(g) {
    let grp = null;
    return `<ul class="fs-rows">${g.t.map(([id, label, group]) => {
      const head = group && group !== grp ? `<li class="fs-grp">${esc(group)}</li>` : "";
      grp = group;
      return `${head}<li class="${group ? "in" : ""}"><span>${esc(label)}</span>${starsHtml(g.u[id] || 0)}</li>`;
    }).join("")}</ul>`;
  }

  // Liste mit Kapiteln oder Lernspielen: Sterne auf jeder Karte, rechts daneben „Mein Fortschritt“ zum Ausklappen
  function list() {
    const listEl = document.querySelector("main .list");
    if (!listEl) return;
    const games = load().games;
    let got = 0, max = 0;
    const parts = [...listEl.querySelectorAll("a[href]")].map(a => {
      const prefix = path(new URL(a.getAttribute("href"), location.href).pathname);
      const name = (a.querySelector(".head") || a).textContent.trim().replace(/^(\d+)\s*/, "$1. ");
      // nur Lernspiele mit gespeicherten Themennamen (t); ältere Einträge ohne Namen werden beim nächsten Öffnen erneuert
      const mine = Object.keys(games).filter(p => p.startsWith(prefix) && games[p].m && Array.isArray(games[p].t)).sort((x, y) => games[x].n.localeCompare(games[y].n, "de"));
      const g = mine.reduce((s, p) => s + sum(games[p]), 0), m = mine.reduce((s, p) => s + games[p].m, 0);
      // Kurs ohne Sterne: Teile mit ✓ und der Abschluss-Stempel
      const kurse = Object.keys(games).filter(p => p.startsWith(prefix) && games[p].k && Array.isArray(games[p].k.t)).sort((x, y) => games[x].n.localeCompare(games[y].n, "de"));
      // Thema mit mehreren Kursen (z. B. „Für Schularbeiten“): Teile aller geöffneten Kurse zusammen, darunter jeder Kurs einzeln
      if (!m && kurse.length && kurse[0] !== prefix) {
        const ks = kurse.map(p => games[p].k), da = ks.reduce((s, k) => s + kursCount(k), 0), n = ks.reduce((s, k) => s + k.t.length, 0), fertig = ks.filter(k => k.fertig).length;
        a.insertAdjacentHTML("beforeend", `<small class="fs-tile"><b>${da} von ${n} Teilen geschafft</b>${fertig ? ` · ${fertig} Abschluss-Stempel` : ""}<span class="fs-bar"><i style="width:${Math.round(da / n * 100)}%"></i></span></small>`);
        return `<details class="fs-ch"><summary><span>${esc(name)}</span><span class="fs-cnt">${da}/${n} ✓</span></summary>
          ${kurse.map(p => `<details class="fs-game"><summary><span>${esc(games[p].n)}</span>${kursCnt(games[p].k)}</summary>${kursRows(games[p].k)}</details>`).join("")}</details>`;
      }
      if (!m && kurse.length) {
        const k = games[kurse[0]].k, got = kursCount(k), n = k.t.length;
        a.insertAdjacentHTML("beforeend", `<small class="fs-tile">${k.fertig ? "<b>✓ Abschluss-Stempel erhalten</b>" : `<b>${got} von ${n} Teilen geschafft</b> – dann gibt es den Abschluss-Stempel`}<span class="fs-bar"><i style="width:${Math.round(got / n * 100)}%"></i></span></small>`);
        return `<details class="fs-ch"><summary><span>${esc(name)}</span>${kursCnt(k)}</summary>${kursRows(k)}</details>`;
      }
      if (!m) return `<div class="fs-ch none"><span>${esc(name)}</span><small>noch nicht geöffnet</small></div>`;
      got += g; max += m;
      a.insertAdjacentHTML("beforeend", `<small class="fs-tile">${star(true)} <b>${g} von ${m} Sternen</b><span class="fs-bar"><i style="width:${Math.round(g / m * 100)}%"></i></span></small>`);
      const body = mine.length === 1 && mine[0] === prefix ? topicRows(games[mine[0]])
        : mine.map(p => `<details class="fs-game"><summary><span>${esc(games[p].n)}</span>${count(sum(games[p]), games[p].m)}</summary>${topicRows(games[p])}</details>`).join("");
      return `<details class="fs-ch"><summary><span>${esc(name)}</span>${count(g, m)}</summary>${body}</details>`;
    });
    const rec = recentList(here(), 6, true), grade = gradeOf(here());
    // auf einer Kapitel-Seite zählt der Rang trotzdem alle Lernspiele der Klasse
    const all = grade ? gradeStars(load(), grade) : 0;
    const rang = grade ? rankHtml(all, grade === here() ? "" : "Sterne aus allen Kapiteln zählen") + heftHtml(all, kursStamps(load(), grade)) : "";
    const wrap = document.createElement("div");
    wrap.className = "fs-wrap";
    listEl.before(wrap);
    wrap.append(listEl);
    wrap.insertAdjacentHTML("beforeend", `<aside class="fs-panel">
      <h2><span>Mein Fortschritt</span></h2>
      ${rang}
      ${"kurse" in listEl.dataset ? `<p class="fs-hint">In den Crashkursen gibt es keine Sterne, sondern Abschluss-Stempel.</p>`
        : `<p class="fs-total">${star(true)} ${max ? `<b>${got} von ${max} Sternen</b> gesammelt` : "Noch keine Sterne – starte ein Lernspiel!"}</p>`}
      ${max ? `<p class="fs-hint">Tippe auf ein Kapitel, dann siehst du jedes Thema.</p>` : ""}
      ${parts.join("")}
      ${rec ? `<details class="fs-ch fs-last" open><summary><span>Zuletzt geübt</span></summary>${rec}</details>` : ""}
    </aside>`);
  }

  document.head.insertAdjacentHTML("beforeend", `<style>
    .fs-st { display: inline-flex; gap: 1px; vertical-align: -3px; white-space: nowrap; }
    .fs-st svg, .fs-sum small svg, .fs-tile svg, .fs-total svg, .fs-cnt svg { width: 1.1em; height: 1.1em; }
    .fs-st svg path, .fs-sum svg:not(.fs-stamp) path, .fs-tile svg path, .fs-total svg path, .fs-cnt svg path { fill: #fff; stroke: #b9b0a0; stroke-width: 1.6; stroke-linejoin: round; }
    .fs-st svg.on path, .fs-sum svg.on:not(.fs-stamp) path, .fs-tile svg.on path, .fs-total svg.on path, .fs-cnt svg.on path { fill: #f5b800; stroke: #2f2a22; stroke-width: 1.4; }
    .topic small > .fs-st { display: flex; margin-top: 4px; }
    .topic small > .fs-st svg { width: 1.3em; height: 1.3em; }
    .fs-sum { display: flex; gap: 12px; align-items: center; background: #fff; border: 1.5px dashed #b9b0a0; border-radius: 6px; padding: 10px 14px; margin: -8px 0 24px; }
    .fs-sum .fs-big svg { width: 2.4em; height: 2.4em; display: block; transform: rotate(-8deg); }
    .fs-sum > div { flex: 1; }
    .fs-sum small { display: block; color: #7c7466; font-size: .82rem; margin-top: 4px; }
    .fs-sum small svg { width: .95em; height: .95em; vertical-align: -2px; }
    .fs-bar { display: block; height: 9px; border: 1.5px solid #2f2a22; border-radius: 99px; background: #fff; overflow: hidden; margin-top: 6px; }
    .fs-bar i { display: block; height: 100%; background: #f5b800; }
    .fs-lv { display: grid; grid-template-columns: repeat(auto-fill, minmax(155px, 1fr)); gap: 2px 24px; margin-top: 6px; }
    .fs-lv > span { display: flex; justify-content: space-between; align-items: center; gap: 6px; white-space: nowrap; }
    .topic small .fs-lv .fs-st { float: none; margin: 0; }
    .lvl small .fs-st { display: flex; justify-content: center; margin: 2px 0; }
    .fs-res { margin: 6px 0 10px; text-align: center; }
    .fs-res .fs-st svg { width: 2.6em; height: 2.6em; margin: 0 2px; }
    .fs-res .fs-st svg:nth-child(2) { transform: translateY(-8px); }
    .fs-res p { margin: 6px 0 0; color: #7c7466; }
    .fs-res b { color: #2f2a22; }
    .fs-neu { background: linear-gradient(transparent 55%, #ffd96a 55%); padding: 0 3px; }
    @media (prefers-reduced-motion: no-preference) {
      .fs-st.pop svg { animation: fs-pop .5s cubic-bezier(.3, 1.6, .5, 1) both; }
      .fs-st.pop svg:nth-child(2) { animation-delay: .25s; } .fs-st.pop svg:nth-child(3) { animation-delay: .5s; }
      @keyframes fs-pop { from { opacity: 0; scale: .2; } }
    }
    /* Ränge */
    .fs-stamp { flex: none; width: 86px; height: 86px; display: block; }
    .fs-slot { flex: none; width: 86px; height: 86px; border: 2px dashed #c9c1b2; border-radius: 50%; display: grid; place-items: center; text-align: center; color: #a69d8d; font-size: .74rem; line-height: 1.2; }
    .fs-slot b { display: block; font-size: 1.5rem; color: #c9c1b2; }
    .fs-heft { margin: 0 0 12px; padding: 8px 8px 10px 30px; border: 1.5px solid #d9d1c2; border-radius: 4px 10px 6px 8px;
      background: linear-gradient(90deg, transparent 20px, #f2a7a0 20px, #f2a7a0 21.5px, transparent 21.5px), repeating-linear-gradient(#fffdf6 0 23px, #cfdcea 23px 24px); }
    .fs-heft h3 { margin: 0 0 4px; font-size: .95rem; }
    .fs-heft-row { display: flex; flex-wrap: wrap; gap: 2px; }
    .fs-heft .fs-stamp, .fs-heft .fs-slot { width: 82px; height: 82px; }
    /* Kurs: Abschluss-Stempel statt Sterne (noch nicht geschafft = blass) */
    .fs-kurs { border-color: #e0a89f; }
    .fs-kurs.fertig { border-style: solid; background: #fff8f6; }
    .fs-kurs > .fs-stamp { width: 92px; height: 92px; }
    .fs-kstamp.fs-zu { opacity: .28; filter: grayscale(1); }
    .fs-kinfo { display: block; font-size: .9rem; color: #5c5448; margin-top: 2px; line-height: 1.35; }
    .fs-rang { display: flex; gap: 12px; align-items: center; }
    .fs-rang > div { flex: 1; min-width: 0; }
    .fs-rang > div > b { font-size: 1.1rem; }
    .fs-rlab { color: #7c7466; font-size: .82rem; font-weight: 600; }
    .fs-sum { flex-wrap: wrap; }
    .fs-sum .fs-rang { flex-basis: 100%; border-top: 1.5px dashed #d9d1c2; padding-top: 10px; }
    .fs-sum .fs-rang small, .fs-panel .fs-rang small { display: block; color: #7c7466; font-size: .82rem; margin-top: 4px; }
    .fs-panel .fs-rang { background: #fdf6d6; border-radius: 6px; padding: 6px 10px 8px 4px; margin: 0 0 10px; }
    .fs-up { margin: 14px 0 0; }
    .fs-up .fs-stamp { width: 160px; height: 160px; margin: 0 auto; }
    .fs-up small { display: block; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; font-size: .78rem; color: #7c7466; }
    .fs-res .fs-up b { display: inline-block; font-size: 1.35rem; color: #2f2a22; background: linear-gradient(transparent 55%, #ffd96a 55%); padding: 0 4px; }
    @media (prefers-reduced-motion: no-preference) {
      .fs-up .fs-stamp { animation: fs-stamp .5s .8s cubic-bezier(.3, 1.5, .5, 1) both; }
      @keyframes fs-stamp { from { opacity: 0; transform: scale(2.3) rotate(-20deg); } }
    }
    /* Stempel antippen → große, drehbare Ansicht */
    .fs-stamp[data-lvl] { cursor: zoom-in; border-radius: 50%; transition: transform .15s; }
    .fs-stamp[data-lvl]:hover { transform: scale(1.06) rotate(-2deg); }
    .fs-stamp[data-lvl]:focus-visible { outline: 3px solid #f5b800; outline-offset: 2px; }
    html.fs-noscroll { overflow: hidden; }
    .fs-view { position: fixed; inset: 0; z-index: 1000; display: flex; flex-direction: column; align-items: center; color: #2f2a22;
      background: linear-gradient(rgba(255, 253, 246, .96), rgba(255, 253, 246, .96)), repeating-linear-gradient(0deg, #cfdcea 0 1px, transparent 1px 22px), repeating-linear-gradient(90deg, #cfdcea 0 1px, transparent 1px 22px);
      background-color: #fffdf6; font-family: inherit; }
    .fs-vbar { width: 100%; max-width: 720px; display: flex; justify-content: space-between; padding: 12px 14px 0; box-sizing: border-box; }
    .fs-vbar button, .fs-vflip { font: inherit; font-weight: 700; color: #2f2a22; background: #fff; border: 1.5px solid #2f2a22; border-radius: 4px 12px 6px 10px; cursor: pointer; }
    .fs-vback { padding: 8px 14px; }
    .fs-vx { width: 44px; height: 44px; font-size: 1.3rem; line-height: 1; }
    .fs-vbar button:hover, .fs-vflip:hover { background: #fdf6d6; }
    .fs-vstage { flex: 1; min-height: 0; width: 100%; display: grid; place-items: center; perspective: 900px; touch-action: none; cursor: grab; user-select: none; -webkit-user-select: none; outline: none; }
    .fs-vstage.grab { cursor: grabbing; }
    .fs-spin { transform-style: preserve-3d; }
    .fs-coin { --s: min(82vw, 52vh, 380px); position: relative; width: var(--s); height: var(--s); transform-style: preserve-3d; }
    .fs-coin > i { position: absolute; inset: 0; border-radius: 50%; background: #e4d9c1; border: 2px solid #c9bb9c; box-sizing: border-box; }
    .fs-face { position: absolute; inset: 0; border-radius: 50%; background: #fffdf6; backface-visibility: hidden; -webkit-backface-visibility: hidden; transform: translateZ(5px);
      box-shadow: inset 0 0 0 2px #d9cfb9, inset 0 0 30px rgba(140, 120, 80, .18); display: grid; place-items: center; }
    .fs-face .fs-stamp { width: 92%; height: 92%; }
    .fs-back { transform: rotateY(180deg) translateZ(5px); background: radial-gradient(circle, #fffdf6 58%, #f6efdc 100%); }
    .fs-back > div { width: 74%; aspect-ratio: 1; border-radius: 50%; border: 3px double var(--ink); color: var(--ink); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; text-align: center; }
    .fs-back small { font-weight: 700; text-transform: uppercase; letter-spacing: .12em; font-size: calc(var(--s) * .045); }
    .fs-back b { font-size: calc(var(--s) * .085); line-height: 1.1; padding: 0 8%; }
    .fs-back span { font-weight: 700; font-size: calc(var(--s) * .05); }
    .fs-back em { font-style: normal; font-size: calc(var(--s) * .04); opacity: .7; margin-top: 4px; }
    .fs-vcap { text-align: center; padding: 0 16px 22px; display: flex; flex-direction: column; align-items: center; gap: 4px; }
    .fs-vcap > b { font-size: 1.5rem; background: linear-gradient(transparent 55%, #ffd96a 55%); padding: 0 4px; }
    .fs-vcap > span { color: #7c7466; font-weight: 600; }
    .fs-vflip { padding: 7px 16px; margin-top: 8px; }
    .fs-vcap small { color: #7c7466; font-size: .82rem; }
    @media (prefers-reduced-motion: no-preference) {
      .fs-spin { animation: fs-spin 1.1s cubic-bezier(.2, .8, .3, 1) both; }
      @keyframes fs-spin { from { opacity: 0; transform: scale(.3) rotateY(-540deg); } 30% { opacity: 1; } }
    }
    /* Verlauf („Zuletzt geübt“) */
    .fs-verlauf { margin-top: 36px; }
    .fs-verlauf h2 { font-size: 1.2rem; margin: 0 0 10px; }
    .fs-verlauf h2 span, .fs-panel h2 span { padding: 0 4px; background: linear-gradient(transparent 55%, #ffd96a 55%); }
    .fs-rec { list-style: none; margin: 0; padding: 0; }
    .fs-verlauf .fs-rec { background: #fff; border: 1.5px solid #2f2a22; border-radius: 4px 12px 6px 10px; }
    .fs-rec li + li { border-top: 1.5px dashed #d9d1c2; }
    .fs-rec li > * { display: flex; align-items: center; gap: 12px; padding: 8px 12px; color: inherit; text-decoration: none; }
    .fs-rec a:hover { background: #fdf6d6; }
    .fs-when { flex: none; width: 4.6em; color: #7c7466; font-size: .8rem; line-height: 1.25; }
    .fs-what { flex: 1; min-width: 0; line-height: 1.3; }
    .fs-what b { display: block; }
    .fs-what small { display: block; color: #7c7466; font-size: .85rem; }
    .fs-tile b { font-weight: 700; color: #2f2a22; }
    .fs-tile svg { vertical-align: -3px; }
    /* „Mein Fortschritt“ neben den Kapiteln (am Handy darunter) */
    .fs-wrap { display: grid; gap: 32px; }
    .fs-panel { position: relative; background: #fff; border: 1.5px solid #2f2a22; padding: 18px 14px 10px; border-radius: 4px 14px 6px 12px / 12px 6px 14px 4px; }
    .fs-panel::before { content: ""; position: absolute; top: -10px; left: 38%; width: 70px; height: 20px; background: rgba(255, 217, 106, .8); transform: rotate(-3deg); }
    .fs-panel h2 { font-size: 1.2rem; margin: 0 0 8px; }
    .fs-total { margin: 0 0 2px; font-weight: 600; }
    .fs-total svg { vertical-align: -3px; }
    .fs-hint { margin: 0 0 8px; color: #7c7466; font-size: .82rem; }
    .fs-ch { border-top: 1.5px dashed #d9d1c2; }
    .fs-ch > summary, .fs-ch.none, .fs-game > summary { display: flex; align-items: center; gap: 8px; padding: 9px 2px; font-weight: 700; cursor: pointer; list-style: none; }
    .fs-ch summary::-webkit-details-marker { display: none; }
    .fs-ch summary::before { content: "▸"; color: #7c7466; transition: transform .15s; }
    .fs-ch details[open] > summary::before, .fs-ch[open] > summary::before { transform: rotate(90deg); }
    .fs-ch summary > span:first-child, .fs-ch.none > span { flex: 1; min-width: 0; }
    .fs-ch > summary:hover, .fs-game > summary:hover { background: #fdf6d6; }
    .fs-ch.none { cursor: default; font-weight: 600; color: #7c7466; flex-wrap: wrap; row-gap: 0; }
    .fs-ch.none small { font-weight: 400; font-size: .8rem; }
    .fs-cnt { flex: none; font-size: .85rem; font-weight: 700; white-space: nowrap; }
    .fs-cnt svg { vertical-align: -3px; }
    .fs-game > summary { font-weight: 600; font-size: .95rem; padding: 6px 2px 6px 14px; }
    .fs-rows { list-style: none; margin: 0 0 10px; padding: 0 2px 0 20px; font-size: .9rem; }
    .fs-game .fs-rows { padding-left: 34px; }
    .fs-rows li { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 3px 0; line-height: 1.3; }
    .fs-rows li.in { padding-left: 10px; }
    .fs-rows .fs-grp { color: #7c7466; font-weight: 700; font-size: .82rem; padding-top: 7px; }
    .fs-panel .fs-rec { margin-bottom: 8px; font-size: .9rem; }
    .fs-panel .fs-rec li > * { gap: 8px; padding: 7px 4px; }
    .fs-panel .fs-when { width: 3.9em; }
    @media (min-width: 1000px) {
      main:has(.fs-wrap) { max-width: 1180px; }
      .fs-wrap { grid-template-columns: minmax(0, 1fr) 330px; align-items: start; }
      .fs-panel { position: sticky; top: 16px; max-height: calc(100vh - 32px); overflow: auto; }
      .fs-panel::before { display: none; }
    }
  </style>`);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", list); else list();

  return { stars, starsHtml, home, log, resultHtml, kursHome, kursLog, kursResultHtml, kursDone, KURS_PCT };
})();
