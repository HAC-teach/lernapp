// ---------- Animationen am Ende (ohne Ton), passend zum Thema ----------
// fxEnd(art, thema): art = "done" (Quiz fertig) oder "perfect" (alles richtig), thema = TOPICS-id oder "all"
// „Körperwelt“, gleich für alle Themen:
// fertig = Fußspuren laufen über den Bildschirm, rote Blutkörperchen fließen vorbei /
// alles richtig = eine Herzschlag-Kurve (EKG) läuft durch, ein Strichmännchen macht Hampelmänner, Stempel „Starke Leistung!“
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

// Fußspur (Sohlengänger), Spitze zeigt nach rechts
function foot(L, p) {
  const g = L.el(p, "g", {});
  L.el(g, "path", { d: "M-14 0C-14-7-6-9 4-8C12-7 14-2 14 0C14 2 12 7 4 8C-6 9-14 7-14 0Z", fill: "#c9a07a" });
  [[18, -6, 2.6], [20, -1.5, 2.3], [19.5, 3, 2], [18, 6.5, 1.8]].forEach(([x, y, r]) => L.el(g, "circle", { cx: x, cy: y, r, fill: "#c9a07a" }));
  return g;
}
function walk(L, rows) {
  for (let r = 0; r < rows; r++) {
    const y = L.H * (.62 + r * .14), flip = r % 2 === 1, steps = Math.ceil(L.W / (44 * L.k)) + 2, s = L.k;
    for (let i = 0; i < steps; i++) {
      const x = flip ? L.W + 20 - i * 44 * L.k : -20 + i * 44 * L.k, side = i % 2 ? -1 : 1, g = foot(L, L.svg);
      g.setAttribute("transform", `translate(${x} ${y + side * 12 * s}) scale(${flip ? -s : s} ${s})`);
      g.animate([{ opacity: 0 }, { opacity: .9, offset: .1 }, { opacity: .9, offset: .6 }, { opacity: 0 }], { duration: 2600, delay: r * 500 + i * 160, fill: "both" });
    }
  }
}
function bloodCells(L, n) {
  const y0 = L.H * .3;
  for (let i = 0; i < n; i++) {
    const s = rnd(.8, 1.3) * L.k, g = L.el(L.svg, "g", {});
    L.el(g, "ellipse", { rx: 11, ry: 8, fill: "#d8504a", stroke: "#9a2a2a", "stroke-width": 1.5 });
    L.el(g, "ellipse", { rx: 5, ry: 3.5, fill: "#b83a3a" });
    const kf = [], off = rnd(-50, 50);
    for (let t = 0; t <= 1.001; t += .125) kf.push({ transform: T(-40 + t * (L.W + 80), y0 + off + Math.sin(t * 6.3 + i) * 30, t * 360, s) });
    g.animate(kf, { duration: rnd(2600, 3600), delay: rnd(0, 2000), fill: "both" });
  }
}

// alles richtig: EKG-Kurve und Strichmännchen mit Hampelmännern
function heroPulse(L, ms) {
  const cy = L.H * .3, amp = Math.min(70, L.H * .1);
  let d = `M0 ${cy}`;
  for (let x = 0; x < L.W; x += 120) d += ` h40 l8 ${-amp * .25} l8 ${amp * .25} l6 0 l6 ${amp * .3} l8 ${-amp * 1.3} l8 ${amp * 1.5} l6 ${-amp * .5} l30 0`;
  const line = L.el(L.svg, "path", { d, stroke: "#c84a3a", "stroke-width": 4, fill: "none", "stroke-linejoin": "round", "stroke-linecap": "round", pathLength: 1000, "stroke-dasharray": 1000 });
  line.animate([{ strokeDashoffset: 1000 }, { strokeDashoffset: 0 }], { duration: 2600, easing: "linear", fill: "both" });
  // Strichmännchen: Arme und Beine gehen auf und zu (Drehung um Schulter bzw. Hüfte)
  const s = Math.min(1.8, Math.min(L.W, L.H) / 300), outer = L.el(L.svg, "g", { transform: `translate(${L.W / 2} ${L.H * .76}) scale(${s})` });
  const popper = L.el(outer, "g", {}), man = L.el(popper, "g", {});
  const st = { stroke: "#2f2a22", "stroke-width": 4, "stroke-linecap": "round", fill: "none" };
  L.el(man, "circle", { cx: 0, cy: -52, r: 10, fill: "#f6dcc6", stroke: "#2f2a22", "stroke-width": 3 });
  L.el(man, "path", { d: "M0-42V0", ...st });
  const limb = (x, y, len, a0, a1) => { // Glied mit Drehpunkt x,y; Winkel 0 = nach unten
    const r = L.el(L.el(man, "g", { transform: `translate(${x} ${y})` }), "g", {});
    L.el(r, "path", { d: `M0 0V${len}`, ...st });
    r.animate([{ transform: `rotate(${a0}deg)` }, { transform: `rotate(${a1}deg)` }, { transform: `rotate(${a0}deg)` }], { duration: 600, iterations: 7, delay: 400, fill: "both" });
  };
  limb(0, -36, 28, 50, 150); limb(0, -36, 28, -50, -150); limb(0, 0, 35, 16, 40); limb(0, 0, 35, -16, -40);
  man.animate([{ transform: "translateY(0)" }, { transform: "translateY(-10px)" }, { transform: "translateY(0)" }], { duration: 300, iterations: 14, delay: 400 });
  pop(popper, 0, 400);
  const stp = stamp(L, L.W / 2, L.H * .4, "Starke Leistung!", 4300, "#c84a3a");
  burst(L, L.W / 2, L.H * .4, 34, 4400, ["#c84a3a", "#d0703a", "#4a7ac0", "#c9932a"]);
  [line, outer, stp].forEach(n => fadeOut(n, ms));
}

const FX = {
  done: L => { walk(L, 2); bloodCells(L, 14); },
  perfect: heroPulse
};

function fxEnd(kind, topic) {
  const ms = kind === "perfect" ? 6500 : 5200, L = fxLayer(ms);
  if (L) FX[kind](L, ms);
}
