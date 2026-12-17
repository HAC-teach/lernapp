// Dieses Lernspiel hat keine Beschriftungsaufgaben, darum ist IMAGES leer.
const IMAGES = {};

// Motive pro Thema (viewBox 0 0 48 48, nur Linien)
const TOPIC_ICONS = {
  // dass: zwei Sätze, mit einem Glied verbunden (Bindewort)
  dass: `<rect x="3" y="15" width="15" height="18" rx="3"/><rect x="30" y="15" width="15" height="18" rx="3"/><rect x="14" y="20" width="20" height="8" rx="4"/>`,
  // das: drei Wege – Artikel, Hinweis, Bezug
  das: `<circle cx="24" cy="10" r="5"/><path d="M24 15v8M24 23L10 36M24 23v15M24 23l14 13"/><circle cx="10" cy="39" r="3"/><circle cx="24" cy="41" r="3"/><circle cx="38" cy="39" r="3"/>`,
  // das oder dass: Lupe mit Fragezeichen (Ersatzprobe)
  probe: `<circle cx="20" cy="20" r="14"/><path d="M30 30l13 13"/><path d="M15 16c0-6 11-6 11 0 0 4-6 4-6 8"/><path d="M20 28.5v.5"/>`
};
