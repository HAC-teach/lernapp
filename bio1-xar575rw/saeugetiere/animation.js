// ---------- Animationen am Ende (ohne Ton), passend zum Thema ----------
// fxEnd(art, thema): art = "done" (Quiz fertig) oder "perfect" (alles richtig), thema = TOPICS-id oder "all"
// „Pfotenspur“, gleich für alle Themen:
// fertig = Pfotenabdrücke laufen über den Bildschirm, Feldhasen hoppeln vorbei /
// alles richtig = eine Pfotenspur läuft spiralförmig in die Mitte, ein Igel rollt als Stachelkugel durch, Stempel „Säugetier-Profi!“
const NS = "http://www.w3.org/2000/svg";
const rnd = (a, b) => a + Math.random() * (b - a);
const pickOf = a => a[Math.floor(Math.random() * a.length)];
const T = (x, y, r = 0, s = 1) => `translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`;

function fxLayer(ms) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  document.querySelectorAll(".fx").forEach(e => e.remove());
  const W = innerWidth, H = innerHeight;
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", "fx"); svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("aria-hidden", "true");
  document.body.appendChild(svg);
  setTimeout(() => svg.remove(), ms);
  const el = (parent, tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; };
  return { svg, W, H, k: Math.min(2, Math.max(1, W / 420)), el };
}

// ---- Hilfen ----
function word(L, p, x, y, text, size = 1) {
  const t = L.el(p, "text", { x, y, "text-anchor": "middle", "font-size": Math.round((13 + 2 * L.k) * size), "font-weight": 800, fill: "#2f2a22",
    "font-family": "system-ui, sans-serif", stroke: "#ffffff", "stroke-width": 4, "paint-order": "stroke", "dominant-baseline": "middle" });
  t.textContent = text;
  return t;
}
const pop = (node, delay, dur = 500) => node.animate([{ transform: "scale(0)" }, { transform: "scale(1.12)", offset: .7 }, { transform: "scale(1)" }],
  { duration: dur, delay, easing: "ease-out", fill: "both" });
function fadeOut(node, ms) { node.animate([{ opacity: 1 }, { opacity: 1, offset: .85 }, { opacity: 0 }], { duration: ms, fill: "both" }); }
function burst(L, x, y, n, delay, colors) {
  for (let i = 0; i < n; i++) {
    const a = rnd(0, Math.PI * 2), d = rnd(80, 260) * L.k;
    L.el(L.svg, "circle", { r: rnd(2.5, 5) * L.k, fill: pickOf(colors) }).animate([{ transform: T(x, y), opacity: 0 }, { opacity: 1, offset: .1 },
      { transform: T(x + Math.cos(a) * d, y + Math.sin(a) * d), opacity: 0 }], { duration: rnd(1100, 1800), delay: delay + rnd(0, 250), easing: "ease-out", fill: "both" });
  }
}
function stamp(L, x, y, text, delay, color) {
  const outer = L.el(L.svg, "g", { transform: `translate(${x} ${y}) rotate(-8)` }), g = L.el(outer, "g", {}), s = Math.min(1.6, L.k);
  const w = (text.length * 15 + 40) * s, h = 64 * s;
  L.el(g, "rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 12 * s, fill: "rgba(255,255,255,.92)", stroke: color, "stroke-width": 5 });
  L.el(g, "rect", { x: -w / 2 + 7 * s, y: -h / 2 + 7 * s, width: w - 14 * s, height: h - 14 * s, rx: 8 * s, fill: "none", stroke: color, "stroke-width": 2 });
  const t = word(L, g, 0, 2, text, 1.5 * s); t.setAttribute("fill", color);
  g.animate([{ transform: "scale(2.6)", opacity: 0 }, { transform: "scale(.94)", opacity: 1, offset: .7 }, { transform: "scale(1)", opacity: 1 }],
    { duration: 450, delay, easing: "ease-in", fill: "both" });
  return outer; // äußere Gruppe: fadeOut darf die Deckkraft der Stempel-Animation nicht überschreiben
}

// Pfotenabdruck (Zehengänger), Zehen zeigen nach oben
function paw(L, p, color = "#8a5a3a") {
  const g = L.el(p, "g", {});
  L.el(g, "path", { d: "M-8 6C-8 0-4-3 0-3S8 0 8 6 4 11 0 11-8 10-8 6Z", fill: color });
  [[-10, -4], [-4, -10], [4, -10], [10, -4]].forEach(([x, y]) => L.el(g, "ellipse", { cx: x, cy: y, rx: 3, ry: 4, fill: color }));
  return g;
}
function trail(L, rows) {
  for (let r = 0; r < rows; r++) {
    const y = L.H * (.25 + r * .45), flip = r % 2 === 1, step = 46 * L.k, n = Math.ceil(L.W / step) + 2;
    for (let i = 0; i < n; i++) {
      const x = flip ? L.W + 20 - i * step : -20 + i * step, side = i % 2 ? -1 : 1, g = paw(L, L.svg);
      g.setAttribute("transform", `translate(${x} ${y + side * 12 * L.k}) rotate(${flip ? -90 : 90}) scale(${L.k})`);
      g.animate([{ opacity: 0 }, { opacity: .85, offset: .1 }, { opacity: .85, offset: .6 }, { opacity: 0 }], { duration: 2600, delay: r * 600 + i * 150, fill: "both" });
    }
  }
}
// Feldhase, schaut nach rechts, Fuß bei 0,0
function hare(L, p) {
  const g = L.el(p, "g", {});
  L.el(g, "ellipse", { cx: -4, cy: -14, rx: 16, ry: 11, fill: "#a87a50", stroke: "#6a4a2a", "stroke-width": 1.8 });
  L.el(g, "circle", { cx: -20, cy: -16, r: 4, fill: "#f4efe6" });
  L.el(g, "path", { d: "M-12-4l-6 4h8M6-6l4 6", stroke: "#6a4a2a", "stroke-width": 2.4, fill: "none", "stroke-linecap": "round" });
  L.el(g, "ellipse", { cx: 12, cy: -24, rx: 8, ry: 7, fill: "#a87a50", stroke: "#6a4a2a", "stroke-width": 1.8 });
  L.el(g, "path", { d: "M8-30C4-46 8-50 10-44L12-30M12-30C14-46 20-48 18-40L15-29", fill: "#a87a50", stroke: "#6a4a2a", "stroke-width": 1.6, "stroke-linejoin": "round" });
  L.el(g, "circle", { cx: 15, cy: -26, r: 1.5, fill: "#1f1a14" });
  return g;
}
function hop(L, n) {
  for (let i = 0; i < n; i++) {
    const flip = Math.random() < .5, s = rnd(1, 1.4) * L.k, y = L.H - rnd(20, 60) * L.k, hops = 5, kf = [];
    for (let j = 0; j <= hops * 2; j++) {
      const t = j / (hops * 2), x = flip ? L.W + 60 - t * (L.W + 120) : -60 + t * (L.W + 120);
      kf.push({ transform: `translate(${x}px,${j % 2 ? y - rnd(50, 90) * L.k : y}px) scale(${flip ? -s : s},${s})`, easing: j % 2 ? "ease-in" : "ease-out" });
    }
    hare(L, L.svg).animate(kf, { duration: rnd(2600, 3400), delay: rnd(0, 2200), fill: "both" });
  }
}
// Igel als Stachelkugel
function hedgehogBall(L, p, r) {
  const g = L.el(p, "g", {});
  let d = "";
  for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, b = a + Math.PI / 28; d += `${i ? "L" : "M"}${Math.cos(a) * r} ${Math.sin(a) * r}L${Math.cos(b) * r * 1.3} ${Math.sin(b) * r * 1.3}`; }
  L.el(g, "path", { d: d + "Z", fill: "#7a5a3a", stroke: "#4a3420", "stroke-width": 2, "stroke-linejoin": "round" });
  L.el(g, "circle", { r: r * .9, fill: "#8a6a48" });
  L.el(g, "path", { d: `M${-r * .5} ${-r * .3}l${r * .2} ${-r * .1}M${r * .1} ${-r * .5}l${r * .15} ${r * .1}M${r * .3} ${r * .2}l${r * .2} 0M${-r * .3} ${r * .4}l${r * .15} ${-r * .15}`, stroke: "#4a3420", "stroke-width": 2, "stroke-linecap": "round" });
  return g;
}

// alles richtig: Pfotenspur zur Mitte, Igel rollt durch, Stempel
function heroTrail(L, ms) {
  const cx = L.W / 2, cy = L.H * .42, R = Math.min(L.W, L.H) * .42, all = L.el(L.svg, "g", {}), n = 18;
  for (let i = 0; i < n; i++) {
    const t = i / n, a = t * Math.PI * 3.2 + Math.PI, r = R * (1 - t * .85), x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * .8;
    const dir = Math.atan2(Math.cos(a) * .8, -Math.sin(a)) * 180 / Math.PI + 180;
    const g = paw(L, all, i % 2 ? "#a0703a" : "#7a5a3a");
    g.setAttribute("transform", `translate(${x} ${y}) rotate(${dir}) scale(${L.k * 1.1})`);
    g.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 200 + i * 170, fill: "both" });
  }
  const s = Math.min(1.6, L.k), r = 26 * s, y = L.H - r * 1.6, ball = hedgehogBall(L, L.svg, r);
  ball.animate([{ transform: `translate(${-r * 2}px,${y}px) rotate(0deg)` }, { transform: `translate(${L.W + r * 2}px,${y}px) rotate(${(L.W + r * 4) / (r * 2 * Math.PI) * 360}deg)` }],
    { duration: 3200, delay: 1200, easing: "ease-in-out", fill: "both" });
  const st = stamp(L, cx, cy, "Säugetier-Profi!", 3600, "#a0703a");
  burst(L, cx, cy, 34, 3700, ["#a0703a", "#c2577a", "#5f9a3a", "#c9932a"]);
  fadeOut(all, ms); fadeOut(st, ms);
}

const FX = {
  done: L => { trail(L, 2); hop(L, 5); },
  perfect: heroTrail
};

function fxEnd(kind, topic) {
  const ms = kind === "perfect" ? 6500 : 5200, L = fxLayer(ms);
  if (L) FX[kind](L, ms);
}
