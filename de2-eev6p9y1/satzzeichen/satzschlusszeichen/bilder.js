// Dieses Lernspiel hat keine Beschriftungsaufgaben, darum ist IMAGES leer.
const IMAGES = {};

// Motive pro Thema (viewBox 0 0 48 48, nur Linien)
const TOPIC_ICONS = {
  // . ? !
  ende: `<circle cx="8" cy="38" r="2.6"/><path d="M17 15a6.5 6.5 0 1 1 7.5 6.4c-1 .2-1.5 1-1.5 2V29"/><circle cx="23" cy="38" r="2.6"/><path d="M38 9v21"/><circle cx="38" cy="38" r="2.6"/>`,
  // Textzeilen mit Punkten dazwischen
  grenzen: `<path d="M5 12h25M5 24h16M27 24h12M5 36h29"/><circle cx="35" cy="13.5" r="2.4"/><circle cx="24.5" cy="25.5" r="2.4"/><circle cx="39" cy="37.5" r="2.4"/>`
};
