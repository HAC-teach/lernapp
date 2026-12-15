// ---------- Animationen am Ende (ohne Ton), passend zum Thema ----------
// fxEnd(art, thema): art = "done" (Quiz fertig) oder "perfect" (alles richtig), thema = TOPICS-id oder "all"
// „Forscherlupe“, gleich für alle Themen:
// fertig = Lebewesen (Blatt, Fisch, Vogel, Pilz, Zelle, Schnecke) steigen auf /
// alles richtig = eine große Lupe wandert über den Bildschirm, darunter erscheinen die Kennzeichen des Lebens, Stempel „Lebendig!“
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

// ---- Formen (Mittelpunkt bei 0,0; ca. 40 Einheiten breit) ----
const SHAPES = {
  leaf(L, g) {
    L.el(g, "path", { d: "M-16 14C-16-6 0-18 18-16C18 4 4 16-16 14z", fill: "#7cb342", stroke: "#3b6324", "stroke-width": 2 });
    L.el(g, "path", { d: "M-16 14L10-8", stroke: "#3b6324", "stroke-width": 1.8, fill: "none" });
  },
  fish(L, g) {
    L.el(g, "path", { d: "M-14 0l-10-9v18z", fill: "#e08a2a", stroke: "#8a4a10", "stroke-width": 1.6, "stroke-linejoin": "round" });
    L.el(g, "path", { d: "M-16 0c10-14 30-14 36 0-6 14-26 14-36 0z", fill: "#f2a541", stroke: "#8a4a10", "stroke-width": 1.8 });
    L.el(g, "circle", { cx: 12, cy: -2, r: 2.2, fill: "#2f2a22" });
  },
  bird(L, g) {
    L.el(g, "ellipse", { rx: 14, ry: 9, fill: "#3a86b0", stroke: "#1f4f6a", "stroke-width": 1.8 });
    L.el(g, "circle", { cx: 12, cy: -6, r: 6, fill: "#3a86b0", stroke: "#1f4f6a", "stroke-width": 1.8 });
    L.el(g, "path", { d: "M17-6l6 2-6 2z", fill: "#e0a020" });
    L.el(g, "circle", { cx: 13, cy: -7, r: 1.3, fill: "#1f1a14" });
    L.el(g, "path", { d: "M-6-2C-4-14 6-16 8-12C6-6 2-2-6-2z", fill: "#5aa0cc", stroke: "#1f4f6a", "stroke-width": 1.5 });
  },
  mushroom(L, g) {
    L.el(g, "path", { d: "M-6 0h12l2 15h-16z", fill: "#f4ead8", stroke: "#8a7a5a", "stroke-width": 1.8, "stroke-linejoin": "round" });
    L.el(g, "path", { d: "M-18 1C-18-16 18-16 18 1z", fill: "#c84a3a", stroke: "#7a2a1a", "stroke-width": 2 });
    [[-8, -6, 2.6], [3, -10, 2.2], [10, -3, 2]].forEach(([x, y, r]) => L.el(g, "circle", { cx: x, cy: y, r, fill: "#ffffff" }));
  },
  cell(L, g) {
    L.el(g, "ellipse", { rx: 18, ry: 14, fill: "rgba(194,87,122,.16)", stroke: "#c2577a", "stroke-width": 2 });
    L.el(g, "circle", { cx: 4, cy: -2, r: 5, fill: "#c2577a" });
    [[-9, 5], [-6, -6], [10, 7]].forEach(([x, y]) => L.el(g, "circle", { cx: x, cy: y, r: 1.6, fill: "#c2577a" }));
  },
  snail(L, g) {
    L.el(g, "path", { d: "M-20 10h34c4 0 8-4 8-10", fill: "none", stroke: "#a07a50", "stroke-width": 5, "stroke-linecap": "round" });
    L.el(g, "circle", { cx: -4, cy: -2, r: 12, fill: "#e0b060", stroke: "#8a5a20", "stroke-width": 2 });
    L.el(g, "path", { d: "M-4-2m0 0a4 4 0 1 1 4 4a8 8 0 1 1-8-8", fill: "none", stroke: "#8a5a20", "stroke-width": 1.8 });
    L.el(g, "path", { d: "M20 2l2-10M17 3l-2-9", stroke: "#a07a50", "stroke-width": 2, "stroke-linecap": "round" });
  }
};
function shape(L, name, p = L.svg) { const g = L.el(p, "g", {}); SHAPES[name](L, g); return g; }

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

// fertig: Lebewesen steigen auf und schaukeln leicht
function rise(L, n) {
  const names = Object.keys(SHAPES);
  for (let i = 0; i < n; i++) {
    const x = rnd(20, L.W - 20), s = rnd(.9, 1.5) * L.k, r0 = rnd(-20, 20);
    shape(L, names[i % names.length]).animate([{ transform: T(x, L.H + 40, r0, s), opacity: 0 }, { opacity: 1, offset: .1 },
      { transform: T(x + rnd(-40, 40), L.H * .5, -r0, s), offset: .5 }, { transform: T(x + rnd(-60, 60), -50, r0, s), opacity: 0 }],
    { duration: rnd(3000, 4200), delay: rnd(0, 1600), easing: "ease-in-out", fill: "both" });
  }
}

// alles richtig: Lupe wandert, darunter erscheinen die Kennzeichen des Lebens im Kreis
function heroLens(L, ms) {
  const cx = L.W / 2, cy = L.H / 2, R = Math.min(L.W * .36, L.H * .3), s = Math.min(1.8, Math.min(L.W, L.H) / 340);
  const marks = [["Fortpflanzung", "cell"], ["Stoffwechsel", "fish"], ["Wachstum", "leaf"], ["Reizbarkeit", "snail"], ["Bewegung", "bird"]];
  const all = L.el(L.svg, "g", {});
  marks.forEach(([name, sh], i) => {
    const a = -Math.PI / 2 + i / marks.length * Math.PI * 2, x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R;
    const holder = L.el(L.el(all, "g", { transform: `translate(${x} ${y})` }), "g", {});
    L.el(holder, "circle", { r: 30 * s, fill: "#ffffff", stroke: "#3f9a6f", "stroke-width": 2.5, opacity: .95 });
    shape(L, sh, holder).setAttribute("transform", `scale(${s})`);
    word(L, holder, 0, 30 * s + 14, name);
    pop(holder, 500 + i * 550, 500);
  });
  // Lupe: kreist einmal über alle Kennzeichen
  const lens = L.el(L.svg, "g", {}), r = 46 * s;
  L.el(lens, "path", { d: `M${r * .7} ${r * .7}L${r * 1.7} ${r * 1.7}`, stroke: "#6a4a2a", "stroke-width": 12 * s, "stroke-linecap": "round" });
  L.el(lens, "circle", { r, fill: "rgba(200,235,255,.35)", stroke: "#2f2a22", "stroke-width": 7 * s });
  L.el(lens, "path", { d: `M${-r * .55} ${-r * .2}A${r * .6} ${r * .6} 0 0 1 ${-r * .1} ${-r * .6}`, stroke: "#ffffff", "stroke-width": 4 * s, fill: "none", "stroke-linecap": "round" });
  const kf = [];
  for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + i / 10 * Math.PI * 2; kf.push({ transform: T(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 0, 1) }); }
  lens.animate([{ transform: T(-120, cy, 0, 1) }, ...kf, { transform: T(cx, cy, 0, 1.15) }], { duration: 3600, delay: 200, easing: "ease-in-out", fill: "both" });
  lens.animate([{ opacity: 1 }, { opacity: 1, offset: .8 }, { opacity: 0 }], { duration: 4200, fill: "both" });
  const st = stamp(L, cx, cy, "Lebendig!", 4000, "#3f9a6f");
  burst(L, cx, cy, 34, 4100, ["#3f9a6f", "#c2577a", "#3a86b0", "#c9932a"]);
  fadeOut(all, ms); fadeOut(st, ms);
}

const FX = {
  done: L => rise(L, 18),
  perfect: heroLens
};

function fxEnd(kind, topic) {
  const ms = kind === "perfect" ? 6500 : 5200, L = fxLayer(ms);
  if (L) FX[kind](L, ms);
}
