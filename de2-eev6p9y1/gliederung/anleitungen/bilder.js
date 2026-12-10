// Dieses Lernspiel hat keine Bildaufgaben.
const IMAGES = {};
// Motive pro Thema (viewBox 0 0 48 48, nur Linien)
const TOPIC_ICONS = {
  // Bauplan: Blatt mit Titel und Überschriften
  bauplan: `<rect x="9" y="4" width="30" height="40" rx="2"/><path d="M18 11h12M14 19h8M14 23h16M14 30h8M14 34h18M14 40h10"/>`,
  // Textteile in die Lücken legen
  zuordnen: `<rect x="5" y="6" width="22" height="9" rx="2"/><rect x="5" y="20" width="22" height="9" rx="2" stroke-dasharray="3 3"/><rect x="5" y="34" width="22" height="9" rx="2"/><path d="M32 12h10M37 7l5 5-5 5"/><path d="M42 25h-9M37 20l-5 5 5 5"/>`,
  // Finger tippt auf eine Stelle im Text
  gliedern: `<path d="M5 8h22M5 15h14M5 22h22M5 29h10"/><path d="M22 15v-3h4v3" /><path d="M29 44l-6-11c-1-2 1-4 3-3l3 3V18a2.5 2.5 0 0 1 5 0v9l7 2c2 1 3 3 2 5l-3 10"/>`
};
