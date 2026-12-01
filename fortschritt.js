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
const FS = (() => {
  const KEY = "lernspiele-fortschritt", MAX_LOG = 60;
  const path = p => decodeURI(p).replace(/index\.html$/, "");
  const here = () => path(location.pathname);
  const load = () => { try { const d = JSON.parse(localStorage.getItem(KEY) || "{}"); return { games: d.games || {}, log: d.log || [] }; } catch { return { games: {}, log: [] }; } };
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

  const sumHtml = (got, max, text) => `<div class="fs-sum">
      <span class="fs-big">${star(true)}</span>
      <div><b>${got} von ${max} Sternen</b> ${text}
        <div class="fs-bar"><i style="width:${max ? Math.round(got / max * 100) : 0}%"></i></div>
        <small>${star(true)} ab 50 % · ${star(true)}${star(true)} ab 80 % · ${star(true)}${star(true)}${star(true)} alles richtig</small></div></div>`;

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
    if (sub) sub.insertAdjacentHTML("afterend", sumHtml(got, max, got === max ? "– alles geschafft!" : "in diesem Lernspiel"));
    const rec = recentList(here(), 5, false), foot = root.querySelector("footer");
    const sec = rec && `<section class="fs-verlauf"><h2><span>Zuletzt geübt</span></h2>${rec}</section>`;
    if (sec) foot ? foot.insertAdjacentHTML("beforebegin", sec) : root.insertAdjacentHTML("beforeend", sec);
  }

  function log({ unit, label, result, stars: s }) {
    const d = load(), p = here(), g = d.games[p] || (d.games[p] = { n: gameName(), u: {}, m: 0 });
    g.n = gameName();
    if (s != null) g.u[unit] = Math.max(s, g.u[unit] || 0);
    d.log.unshift({ t: Date.now(), p, g: g.n, l: label, r: result, s: s == null ? null : s });
    d.log = d.log.slice(0, MAX_LOG);
    save(d);
  }

  const PCT_HINTS = ["Ab 50 % bekommst du den ersten Stern.", "Ab 80 % gibt es 2 Sterne.", "Alles richtig – dann gibt es 3 Sterne."];
  function resultHtml(s, old, hints = PCT_HINTS) {
    const neu = s > (old || 0);
    return `<div class="fs-res">${starsHtml(s, "pop")}
      <p>${neu ? `<b class="fs-neu">Neuer Rekord: ${s} ${word(s)}!</b> ` : s === 3 ? "<b>3 Sterne – stark!</b> " : ""}${s < 3 ? esc(hints[s]) : ""}</p></div>`;
  }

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
      if (!m) return `<div class="fs-ch none"><span>${esc(name)}</span><small>noch nicht geöffnet</small></div>`;
      got += g; max += m;
      a.insertAdjacentHTML("beforeend", `<small class="fs-tile">${star(true)} <b>${g} von ${m} Sternen</b><span class="fs-bar"><i style="width:${Math.round(g / m * 100)}%"></i></span></small>`);
      const body = mine.length === 1 && mine[0] === prefix ? topicRows(games[mine[0]])
        : mine.map(p => `<details class="fs-game"><summary><span>${esc(games[p].n)}</span>${count(sum(games[p]), games[p].m)}</summary>${topicRows(games[p])}</details>`).join("");
      return `<details class="fs-ch"><summary><span>${esc(name)}</span>${count(g, m)}</summary>${body}</details>`;
    });
    const rec = recentList(here(), 6, true);
    const wrap = document.createElement("div");
    wrap.className = "fs-wrap";
    listEl.before(wrap);
    wrap.append(listEl);
    wrap.insertAdjacentHTML("beforeend", `<aside class="fs-panel">
      <h2><span>Mein Fortschritt</span></h2>
      <p class="fs-total">${star(true)} ${max ? `<b>${got} von ${max} Sternen</b> gesammelt` : "Noch keine Sterne – starte ein Lernspiel!"}</p>
      ${max ? `<p class="fs-hint">Tippe auf ein Kapitel, dann siehst du jedes Thema.</p>` : ""}
      ${parts.join("")}
      ${rec ? `<details class="fs-ch fs-last" open><summary><span>Zuletzt geübt</span></summary>${rec}</details>` : ""}
    </aside>`);
  }

  document.head.insertAdjacentHTML("beforeend", `<style>
    .fs-st { display: inline-flex; gap: 1px; vertical-align: -3px; white-space: nowrap; }
    .fs-st svg, .fs-sum small svg, .fs-tile svg, .fs-total svg, .fs-cnt svg { width: 1.1em; height: 1.1em; }
    .fs-st svg path, .fs-sum svg path, .fs-tile svg path, .fs-total svg path, .fs-cnt svg path { fill: #fff; stroke: #b9b0a0; stroke-width: 1.6; stroke-linejoin: round; }
    .fs-st svg.on path, .fs-sum svg.on path, .fs-tile svg.on path, .fs-total svg.on path, .fs-cnt svg.on path { fill: #f5b800; stroke: #2f2a22; stroke-width: 1.4; }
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

  return { stars, starsHtml, home, log, resultHtml };
})();
