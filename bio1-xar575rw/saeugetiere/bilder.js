// Bilder für die Beschriftungsaufgaben (Fragetyp "label")
// Alle Bilder sind selbst gezeichnete SVGs mit viewBox 0 0 400 260.
// Die Marker-Koordinaten in questions.js beziehen sich auf diese 400 × 260 Einheiten.

const IMAGES = {
  // Raubtiergebiss: Schädel eines Hundes von der Seite (Schnauze rechts)
  gebiss: (() => {
    const tooth = (x, w, y0, y1, bend = 0) => `<path d="M${x - w / 2} ${y0}C${x - w / 2} ${(y0 + y1) / 2} ${x + bend - w / 6} ${y1} ${x + bend} ${y1}C${x + bend + w / 6} ${y1} ${x + w / 2} ${(y0 + y1) / 2} ${x + w / 2} ${y0}Z" fill="#fffdf4" stroke="#7a6a4a" stroke-width="1.6"/>`;
    const upper = tooth(346, 6, 128, 140) + tooth(339, 6, 129, 141) + tooth(318, 11, 129, 162, 4) +
      tooth(298, 9, 130, 140) + tooth(282, 10, 130, 141) + tooth(265, 11, 131, 143) +
      `<path d="M230 131L236 150L244 140L252 152L258 131Z" fill="#fffdf4" stroke="#7a6a4a" stroke-width="1.6"/>` +
      tooth(216, 12, 132, 142) + tooth(201, 10, 133, 141);
    const lower = tooth(338, 6, 150, 138) + tooth(331, 6, 151, 139) + tooth(306, 10, 152, 122, -3) +
      tooth(288, 9, 154, 145) + tooth(272, 10, 156, 146) +
      `<path d="M236 158L242 136L250 148L258 132L262 156Z" fill="#fffdf4" stroke="#7a6a4a" stroke-width="1.6"/>` +
      tooth(220, 11, 160, 150);
    return `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schädel eines Hundes mit Raubtiergebiss">
    <rect width="400" height="260" fill="#f8f5ee"/>
    <path d="M126 160C160 168 200 166 240 158C280 150 320 148 344 146C352 147 352 156 344 158C300 168 250 184 200 192C160 198 120 196 102 186C94 176 106 158 126 160Z" fill="#f3ead2" stroke="#8a7a5a" stroke-width="2.2"/>
    ${lower}
    <path d="M64 128C56 84 100 46 168 44C214 44 252 62 292 84C318 98 344 104 356 112C360 118 356 126 348 128L196 132C170 136 150 150 120 152C92 152 70 146 64 128Z" fill="#f3ead2" stroke="#8a7a5a" stroke-width="2.2"/>
    ${upper}
    <ellipse cx="206" cy="88" rx="24" ry="18" fill="#6a5a40" opacity=".85"/>
    <path d="M132 120C170 108 216 106 246 112" stroke="#8a7a5a" stroke-width="2" fill="none"/>
    <circle cx="112" cy="128" r="9" fill="#6a5a40" opacity=".7"/>
    <path d="M340 110c4 2 6 4 8 8" stroke="#8a7a5a" stroke-width="2" fill="none"/>
  </svg>`;
  })()
};

// Motive pro Thema (viewBox 0 0 48 48, nur Linien)
const TOPIC_ICONS = {
  // Mutter mit Jungem (Milchtropfen)
  merkmale: `<path d="M24 6c-3 5-6 8-6 12a6 6 0 0 0 12 0c0-4-3-7-6-12z" /><path d="M8 42c0-10 7-16 16-16s16 6 16 16" />`,
  // Nest mit Jungtier
  brutpflege: `<path d="M6 30c4 10 32 10 36 0" /><path d="M8 30h32" /><circle cx="24" cy="22" r="7" /><path d="M20 15l-2-5M28 15l2-5" />`,
  // Stufen-Pyramide
  systematik: `<rect x="4" y="36" width="40" height="8" /><rect x="10" y="26" width="28" height="8" /><rect x="16" y="16" width="16" height="8" /><rect x="21" y="6" width="6" height="8" />`,
  // Gebiss mit Eckzahn
  gebisse: `<path d="M6 18c6-6 30-6 36 0" /><path d="M10 18l2 6 2-6M16 18l2 12 2-12M22 18l2 5 2-5M28 18l2 5 2-5M34 18l2 6 2-6" /><path d="M6 32c6 6 30 6 36 0" />`,
  // Kuh-Kopf mit Hörnern
  haustiere: `<path d="M14 14c-6-2-8-6-8-10M34 14c6-2 8-6 8-10" /><path d="M14 12h20l-2 22c-1 6-15 6-16 0z" /><circle cx="20" cy="38" r="1.5" /><circle cx="28" cy="38" r="1.5" /><path d="M10 16l-6 2M38 16l6 2" />`,
  // Katzenkopf
  katze: `<path d="M10 8l4 12M38 8l-4 12" /><path d="M10 8l10 8h8l10-8" /><path d="M10 20c0 14 6 20 14 20s14-6 14-20" /><path d="M18 26h2M28 26h2M24 32v2M14 32l-8-2M14 34l-8 2M34 32l8-2M34 34l8 2" />`,
  // Pfote
  hund: `<path d="M16 32c0-6 4-10 8-10s8 4 8 10-4 8-8 8-8-2-8-8z" /><ellipse cx="12" cy="20" rx="3" ry="4" /><ellipse cx="20" cy="13" rx="3" ry="4" /><ellipse cx="28" cy="13" rx="3" ry="4" /><ellipse cx="36" cy="20" rx="3" ry="4" />`,
  // Igel
  insektenfresser: `<path d="M8 34c0-12 8-20 20-20s14 10 14 20" /><path d="M8 34h34" /><path d="M14 22l-4-6M20 17l-2-7M27 14v-7M34 16l3-6M40 22l5-4" /><path d="M8 34l-5-2" /><circle cx="12" cy="30" r="1" />`,
  // Huf
  huftiere: `<path d="M14 6v18M34 6v18" /><path d="M14 24c-4 4-6 10-6 16h14l2-6 2 6h14c0-6-2-12-6-16z" /><path d="M24 34v-8" />`
};
