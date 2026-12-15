// Bilder für die Beschriftungsaufgaben (Fragetyp "label") – in diesem Kapitel gibt es keine.
// TOPIC_ICONS[topicId] = Strich-Motiv pro Thema (viewBox 0 0 48 48, nur Linien) für Themenkarten und Überschriften.

const IMAGES = {};

const TOPIC_ICONS = {
  // Lupe über einem Blatt
  bereiche: `<circle cx="20" cy="20" r="12" /><path d="M29 29l12 12" /><path d="M14 25c0-7 5-11 12-11 0 7-5 11-12 11z" /><path d="M14 25l7-6" />`,
  // Keimling mit zwei Blättern
  leben: `<path d="M24 42V22" /><path d="M24 26C24 16 16 12 8 14c0 8 8 12 16 12z" /><path d="M24 22c0-8 7-12 16-10 0 8-8 11-16 10z" /><path d="M14 42h20" />`,
  // Stammbaum mit Ästen
  ordnen: `<path d="M24 44V30" /><path d="M24 30L12 20M24 30l12-10M12 20L6 10M12 20l6-10M36 20l-6-10M36 20l6-10" /><circle cx="6" cy="8" r="2.5" /><circle cx="18" cy="8" r="2.5" /><circle cx="30" cy="8" r="2.5" /><circle cx="42" cy="8" r="2.5" />`,
  // Fischskelett mit Wirbelsäule
  wirbeltiere: `<circle cx="9" cy="24" r="5" /><path d="M14 24h24" /><path d="M38 24l7-7v14z" /><path d="M19 24l-3-8M19 24l-3 8M25 24l-3-9M25 24l-3 9M31 24l-3-8M31 24l-3 8" />`
};
