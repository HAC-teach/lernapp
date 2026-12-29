// Dieses Lernspiel hat keine Bildaufgaben.
const IMAGES = {};

// Motive pro Thema (viewBox 0 0 48 48, nur Linien)
const TOPIC_ICONS = {
  // Kochtopf mit Dampf
  rezept: `<path d="M9 21h30v15a6 6 0 0 1-6 6H15a6 6 0 0 1-6-6z"/><path d="M4 21h40"/><path d="M18 15c0-3 3-3 3-6M27 15c0-3 3-3 3-6"/>`,
  // Würfel
  anleitung: `<rect x="8" y="8" width="32" height="32" rx="6"/><circle cx="17" cy="17" r="2.2"/><circle cx="31" cy="17" r="2.2"/><circle cx="24" cy="24" r="2.2"/><circle cx="17" cy="31" r="2.2"/><circle cx="31" cy="31" r="2.2"/>`,
  // Finger tippt auf eine Stelle im Text
  gliedern: `<path d="M5 8h22M5 15h14M5 22h22M5 29h10"/><path d="M22 15v-3h4v3" /><path d="M29 44l-6-11c-1-2 1-4 3-3l3 3V18a2.5 2.5 0 0 1 5 0v9l7 2c2 1 3 3 2 5l-3 10"/>`,
  // vier Kärtchen, ein Satz in vier Formen
  formen: `<rect x="5" y="5" width="16" height="16" rx="2"/><rect x="27" y="5" width="16" height="16" rx="2"/><rect x="5" y="27" width="16" height="16" rx="2"/><rect x="27" y="27" width="16" height="16" rx="2"/><path d="M21 13h6M13 21v6M35 21v6M21 35h6"/>`,
  // Sprechblase mit Rufzeichen
  imperativ: `<path d="M8 7h32a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3H21l-9 8v-8H8a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3z"/><path d="M24 13v10"/><path d="M24 28v.5"/>`,
  // Figur mit Sprechblase „man“: irgendeine Person
  manform: `<circle cx="16" cy="14" r="6"/><path d="M5 42v-8a11 11 0 0 1 22 0v8"/><path d="M27 6h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9l-5 5v-5h-2a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path d="M31 13h10"/>`,
  // Schneebesen in der Schüssel: es wird gerührt
  passiv: `<path d="M5 26h38a19 14 0 0 1-38 0z"/><path d="M30 4l-8 20"/><path d="M22 24c-4-3-3-9 1-10s6 4 3 10"/><path d="M36 10a8 8 0 0 1 4 6"/><path d="M40 16l0-5M40 16l-4-2"/>`,
  // Pfeil in die Schüssel
  praep: `<path d="M6 24h36l-5 18H11z"/><path d="M24 3v15"/><path d="M18 12l6 6 6-6"/>`
};
