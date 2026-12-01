// Dieses Lernspiel hat keine Beschriftungsaufgaben, darum ist IMAGES leer.
const IMAGES = {};

// Motive pro Thema (viewBox 0 0 48 48, nur Linien)
const TOPIC_ICONS = {
  // ü mit zwei Punkten
  uml: `<path d="M14 20v11a10 10 0 0 0 20 0V20M34 31v11"/><circle cx="18" cy="10" r="2.6"/><circle cx="30" cy="10" r="2.6"/>`,
  // e → ä
  aeu: `<path d="M5 30h11a6 6 0 1 0-1.8 4.3"/><path d="M21 31h6m-3-3 3 3-3 3"/><circle cx="38" cy="32" r="6"/><path d="M44 26v12"/><circle cx="35" cy="19" r="1.8"/><circle cx="42" cy="19" r="1.8"/>`
};
