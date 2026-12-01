// Dieses Lernspiel hat keine Beschriftungsaufgaben, darum ist IMAGES leer.
const IMAGES = {};

// Motive pro Thema (viewBox 0 0 48 48, nur Linien)
const TOPIC_ICONS = {
  // Doppelpunkt, dann Sprechblase
  vorne: `<circle cx="7" cy="19" r="2.2"/><circle cx="7" cy="31" r="2.2"/><path d="M15 9h28v21H29l-7 8v-8h-7z"/><path d="M21 17h16M21 23h10"/>`,
  // Sprechblase, dann Komma
  hinten: `<path d="M4 9h28v21H18l-7 8v-8H4z"/><path d="M10 17h16M10 23h10"/><path d="M41 31c2.5 0 2.5 4-1 8"/><circle cx="40.5" cy="31.5" r="1.6"/>`
};
