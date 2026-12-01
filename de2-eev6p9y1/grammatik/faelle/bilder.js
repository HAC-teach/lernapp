// Dieses Lernspiel hat keine Beschriftungsaufgaben, darum ist IMAGES leer.
const IMAGES = {};

// Motive pro Thema (viewBox 0 0 48 48, nur Linien)
const TOPIC_ICONS = {
  // vier Kärtchen: die vier Fälle
  grundlagen: `<rect x="6" y="6" width="16" height="16" rx="2"/><rect x="26" y="6" width="16" height="16" rx="2"/><rect x="6" y="26" width="16" height="16" rx="2"/><rect x="26" y="26" width="16" height="16" rx="2"/><path d="M12 14h4M32 12v6M10 34h8M30 34h8M34 30v8"/>`,
  // Lupe über einer Satzzeile
  bestimmen: `<path d="M4 38h14M4 44h26"/><circle cx="28" cy="18" r="10"/><path d="M35 25l8 8"/><path d="M24 18h8"/>`,
  // Stift schreibt eine Endung
  verwenden: `<path d="M8 40l4-12 22-22 8 8-22 22z"/><path d="M12 28l8 8"/><path d="M30 10l8 8"/><path d="M26 44h16"/>`
};
