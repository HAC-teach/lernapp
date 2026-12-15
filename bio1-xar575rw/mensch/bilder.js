// Bilder für die Beschriftungsaufgaben (Fragetyp "label")
// Alle Bilder sind selbst gezeichnete SVGs mit viewBox 0 0 400 260.
// Die Marker-Koordinaten in questions.js beziehen sich auf diese 400 × 260 Einheiten.

// Knochen als doppelte Linie (Rand + helle Füllung)
const BONE = (d, w = 7) => `<path d="${d}" stroke="#8a7a5a" stroke-width="${w}" stroke-linecap="round" fill="none"/><path d="${d}" stroke="#f6f1e4" stroke-width="${w - 3}" stroke-linecap="round" fill="none"/>`;
const MIRROR = s => `<g transform="translate(400 0) scale(-1 1)">${s}</g>`;

const IMAGES = {
  // Menschliches Skelett von vorne
  skelett: (() => {
    const arm = BONE("M171 67L160 124") + BONE("M157 129L149 176", 6) + BONE("M164 129L157 177", 6) +
      `<path d="M146 180l-3 12M150 181l-1 13M154 181l1 13M158 180l3 11M144 179l-6 6" stroke="#8a7a5a" stroke-width="2.4" stroke-linecap="round"/>`;
    const leg = BONE("M189 167L184 209", 8) + `<circle cx="184" cy="213" r="4.5" fill="#f6f1e4" stroke="#8a7a5a" stroke-width="2"/>` +
      BONE("M181 218L180 246", 6) + BONE("M188 218L186 246", 5) + `<path d="M186 250h-12" stroke="#8a7a5a" stroke-width="5" stroke-linecap="round"/>`;
    let ribs = "";
    for (let i = 0; i < 7; i++) { const y = 74 + i * 7; ribs += `<path d="M197 ${y}C178 ${y - 2} 170 ${y + 4} ${173 + i * .6} ${y + 12}" stroke="#8a7a5a" stroke-width="2.6" fill="none" stroke-linecap="round"/>`; }
    let spine = "";
    for (let y = 47; y < 152; y += 6) spine += `<rect x="196.5" y="${y}" width="7" height="4.6" rx="1.4" fill="#f6f1e4" stroke="#8a7a5a" stroke-width="1.4"/>`;
    return `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Skelett des Menschen von vorne">
    <rect width="400" height="260" fill="#f8f5ee"/>
    ${spine}
    ${arm}${MIRROR(arm)}${leg}${MIRROR(leg)}
    ${ribs}${MIRROR(ribs)}
    <rect x="196" y="70" width="8" height="40" rx="3" fill="#f6f1e4" stroke="#8a7a5a" stroke-width="1.8"/>
    ${BONE("M199 66L172 64", 5)}${MIRROR(BONE("M199 66L172 64", 5))}
    <path d="M176 147C168 160 178 173 190 170L200 162L210 170C222 173 232 160 224 147C214 153 186 153 176 147Z" fill="#f6f1e4" stroke="#8a7a5a" stroke-width="2"/>
    <circle cx="189" cy="162" r="3.5" fill="#f8f5ee" stroke="#8a7a5a" stroke-width="1.4"/><circle cx="211" cy="162" r="3.5" fill="#f8f5ee" stroke="#8a7a5a" stroke-width="1.4"/>
    <ellipse cx="200" cy="25" rx="17" ry="19" fill="#f6f1e4" stroke="#8a7a5a" stroke-width="2"/>
    <circle cx="193.5" cy="25" r="4" fill="#8a7a5a"/><circle cx="206.5" cy="25" r="4" fill="#8a7a5a"/>
    <path d="M200 30l-2.5 5h5z" fill="#8a7a5a"/>
    <path d="M189 37C192 49 208 49 211 37" fill="#f6f1e4" stroke="#8a7a5a" stroke-width="2"/>
    <path d="M194 40v4M198 41v4M202 41v4M206 40v4" stroke="#8a7a5a" stroke-width="1.2"/>
  </svg>`;
  })(),

  // Bau eines Gelenks (Längsschnitt)
  gelenk: `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bau eines Gelenks">
    <rect width="400" height="260" fill="#f8f5ee"/>
    <path d="M170 58C126 80 124 156 168 186L232 186C276 156 274 80 230 58Z" fill="#fff1a8" stroke="#c97a9a" stroke-width="5"/>
    <path d="M176 0V62C150 72 146 100 150 108A52 26 0 0 0 250 108C254 100 250 72 224 62V0Z" fill="#f2dfb4" stroke="#9a7a4a" stroke-width="2"/>
    <path d="M142 124A60 34 0 0 0 258 124L258 160C236 168 228 176 226 188V260H174V188C172 176 164 168 142 160Z" fill="#f2dfb4" stroke="#9a7a4a" stroke-width="2"/>
    <g fill="#d9bf86">${[[190, 20], [210, 34], [196, 52], [214, 80], [184, 86], [200, 98], [226, 96], [170, 96], [190, 190], [208, 206], [196, 232], [212, 248], [182, 182], [220, 180], [200, 172]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join("")}</g>
    <path d="M150 108A52 26 0 0 0 250 108" stroke="#8fc6e6" stroke-width="8" fill="none"/>
    <path d="M142 124A60 34 0 0 0 258 124" stroke="#8fc6e6" stroke-width="8" fill="none"/>
    <path d="M173 0V60M227 0V60M171 190V260M229 190V260" stroke="#c0603a" stroke-width="3"/>
  </svg>`,

  // Oberarm mit Beuger (Bizeps) und Strecker (Trizeps), Arm gebeugt
  arm: `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arm mit Bizeps und Trizeps">
    <rect width="400" height="260" fill="#f8f5ee"/>
    <path d="M96 22C110 8 150 8 164 24C150 38 112 38 96 22Z" fill="#f6f1e4" stroke="#8a7a5a" stroke-width="2"/>
    ${BONE("M130 34L130 174", 12)}
    ${BONE("M140 180L292 178", 7)}${BONE("M138 192L290 190", 7)}
    <path d="M286 172c14-6 30-2 32 10 2 12-12 20-28 16z" fill="#f6f1e4" stroke="#8a7a5a" stroke-width="2"/>
    <path d="M120 182c-6 6-4 14 6 14" stroke="#8a7a5a" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M141 34C186 52 194 132 168 166L160 166C150 130 146 70 139 40Z" fill="#d86a62" stroke="#8a3a34" stroke-width="2"/>
    <path d="M150 70C160 90 164 120 162 150M158 64C172 90 176 124 170 156" stroke="#b04a44" stroke-width="1.4" fill="none"/>
    <path d="M164 164L170 182" stroke="#e8dcc0" stroke-width="5" stroke-linecap="round"/>
    <path d="M139 30L140 38" stroke="#e8dcc0" stroke-width="5" stroke-linecap="round"/>
    <path d="M121 36C102 62 102 140 116 178L122 178C122 140 122 70 123 40Z" fill="#e0908a" stroke="#8a3a34" stroke-width="2"/>
    <path d="M119 178L121 192" stroke="#e8dcc0" stroke-width="5" stroke-linecap="round"/>
  </svg>`,

  // Backenzahn im Längsschnitt mit Zahnfleisch und Kieferknochen
  zahn: `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bau eines Backenzahns">
    <rect width="400" height="260" fill="#f8f5ee"/>
    <defs><clipPath id="zahn-wurzel"><rect x="100" y="118" width="200" height="142"/></clipPath></defs>
    <rect x="100" y="132" width="200" height="128" fill="#ead6a6"/>
    <g fill="#d6bc80">${[[112, 150], [126, 200], [118, 240], [280, 150], [288, 196], [270, 244], [138, 236], [262, 230], [200, 200], [196, 240], [208, 176]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5"/>`).join("")}</g>
    <g clip-path="url(#zahn-wurzel)">
      <path d="M140 112C134 70 140 40 160 34C172 30 182 40 200 42C218 40 228 30 240 34C260 40 266 70 260 112L256 140C254 180 248 210 236 228C228 232 222 226 220 214L212 160C208 150 192 150 188 160L180 214C178 226 172 232 164 228C152 210 146 180 144 140Z" fill="none" stroke="#a8645e" stroke-width="11" stroke-linejoin="round"/>
      <path d="M140 112C134 70 140 40 160 34C172 30 182 40 200 42C218 40 228 30 240 34C260 40 266 70 260 112L256 140C254 180 248 210 236 228C228 232 222 226 220 214L212 160C208 150 192 150 188 160L180 214C178 226 172 232 164 228C152 210 146 180 144 140Z" fill="none" stroke="#f4ecd0" stroke-width="5" stroke-linejoin="round"/>
    </g>
    <path d="M140 112C134 70 140 40 160 34C172 30 182 40 200 42C218 40 228 30 240 34C260 40 266 70 260 112L256 140C254 180 248 210 236 228C228 232 222 226 220 214L212 160C208 150 192 150 188 160L180 214C178 226 172 232 164 228C152 210 146 180 144 140Z" fill="#f0d898"/>
    <path d="M140 112C134 70 140 40 160 34C172 30 182 40 200 42C218 40 228 30 240 34C260 40 266 70 260 112L254 112C250 80 244 60 236 56C226 54 218 62 200 64C182 62 174 54 164 56C156 60 150 80 146 112Z" fill="#ffffff" stroke="#9a9080" stroke-width="1.6"/>
    <path d="M176 118C176 92 186 84 200 84C214 84 224 92 224 118C224 130 222 140 230 205C231 212 225 213 224 206L212 152C208 140 192 140 188 152L176 206C175 213 169 212 170 205C178 140 176 130 176 118Z" fill="#ec8e8e" stroke="#b05050" stroke-width="1.6"/>
    <path d="M196 98C192 130 182 160 173 204M204 98C208 130 218 160 227 204" stroke="#c03030" stroke-width="1.6" fill="none"/>
    <path d="M200 96C196 130 186 160 176 204M200 96C206 130 214 160 224 204" stroke="#4a6ac0" stroke-width="1.6" fill="none"/>
    <path d="M100 150V116C118 104 132 100 144 104C146 120 146 136 148 150Z" fill="#ee9aaa" stroke="#b8607a" stroke-width="1.6"/>
    <path d="M300 150V116C282 104 268 100 256 104C254 120 254 136 252 150Z" fill="#ee9aaa" stroke="#b8607a" stroke-width="1.6"/>
  </svg>`,

  // Haut im Querschnitt: Oberhaut, Lederhaut, Unterhaut
  haut: `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Haut im Querschnitt">
    <rect width="400" height="260" fill="#f8f5ee"/>
    <path d="M60 158C120 150 160 166 220 158S320 152 340 160V240H60Z" fill="#fff1b8" stroke="#c8a850" stroke-width="1.6"/>
    <g fill="#ffe48a" stroke="#d8b850" stroke-width="1.4">${[[82, 186], [110, 200], [140, 184], [170, 206], [200, 188], [232, 204], [262, 186], [292, 202], [320, 184], [96, 224], [130, 226], [184, 228], [246, 228], [300, 226]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="12"/>`).join("")}</g>
    <path d="M60 72C110 66 150 78 200 72S300 66 340 74V160C320 152 280 154 220 158S120 150 60 158Z" fill="#f7d6c4" stroke="#c88a70" stroke-width="1.6"/>
    <path d="M70 140C110 120 140 146 180 128S250 120 290 136 330 126 336 132" stroke="#d04a4a" stroke-width="3" fill="none"/>
    <path d="M70 148C110 130 140 154 180 138S250 130 290 146 330 136 336 142" stroke="#4a6ac0" stroke-width="3" fill="none"/>
    <path d="M280 152c-10-6 0-12 8-8s4 14-6 10-6-12 4-12" stroke="#7aa0c8" stroke-width="2" fill="none"/>
    <path d="M286 146C286 120 282 96 278 60" stroke="#7aa0c8" stroke-width="2" fill="none"/>
    <path d="M60 48C110 42 150 54 200 48S300 42 340 50V74C300 66 250 66 200 72S110 66 60 72Z" fill="#e6b08a" stroke="#a8704a" stroke-width="1.6"/>
    <path d="M60 48C110 42 150 54 200 48S300 42 340 50V54C300 46 250 46 200 52S110 46 60 52Z" fill="#c88a60"/>
    <path d="M134 140C130 110 128 80 126 50L128 8" stroke="#5a3a20" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="134" cy="144" rx="6" ry="8" fill="#a8704a"/>
    <ellipse cx="146" cy="104" rx="7" ry="5" fill="#f0e0a0" stroke="#b8a050" stroke-width="1.4"/>
    <path d="M60 48V240M340 50V240" stroke="#a89880" stroke-width="1.4"/>
  </svg>`,

  // Herz im Längsschnitt, von vorne gesehen (rechte Herzhälfte im Bild links)
  herz: `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Herz im Längsschnitt mit Vorhöfen und Kammern">
    <rect width="400" height="260" fill="#f8f5ee"/>
    <path d="M140 86V10" stroke="#5a7ac8" stroke-width="20"/>
    <path d="M140 86V10" stroke="#8aa6e0" stroke-width="13"/>
    <path d="M196 76C192 40 170 30 156 22" stroke="#5a7ac8" stroke-width="16" fill="none"/>
    <path d="M196 76C192 40 170 30 156 22" stroke="#8aa6e0" stroke-width="10" fill="none"/>
    <path d="M222 72C220 30 236 18 258 18C282 18 292 34 290 70" stroke="#a83a3a" stroke-width="20" fill="none"/>
    <path d="M222 72C220 30 236 18 258 18C282 18 292 34 290 70" stroke="#e07070" stroke-width="13" fill="none"/>
    <path d="M148 72C118 82 104 120 116 158C128 196 190 234 262 246C286 226 304 184 302 140C300 104 288 74 262 66C230 58 180 62 148 72Z" fill="#b84a4a" stroke="#7a2a2a" stroke-width="2.4"/>
    <path d="M135 88C125 100 124 118 130 124L192 120C194 104 190 90 180 84C166 80 148 80 135 88Z" fill="#a8bfe8"/>
    <path d="M132 134L192 130C196 170 204 200 216 226C190 222 150 196 136 168C130 156 130 144 132 134Z" fill="#a8bfe8"/>
    <path d="M214 86C226 76 260 72 278 84C290 96 292 108 290 116L216 118C212 106 210 94 214 86Z" fill="#f2a6a6"/>
    <path d="M226 128L284 126C284 162 274 200 252 232C238 212 228 180 224 150Z" fill="#f2a6a6"/>
    <path d="M148 122l10 14M172 120l-8 15M238 118l8 14M262 118l-8 14" stroke="#ffffff" stroke-width="3.4" stroke-linecap="round"/>
  </svg>`,

  // Atemwege: Kopf im Profil, Luftröhre, Bronchien, Lunge, Zwerchfell, Lungenbläschen (vergrößert)
  atmung: `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Atemwege des Menschen">
    <rect width="400" height="260" fill="#f8f5ee"/>
    <path d="M240 18C230 4 196 2 180 12C172 20 172 30 166 40C162 46 168 48 170 50C168 56 176 58 174 62C172 68 178 72 182 74L188 82V112H216V92C232 86 244 70 244 50C246 36 244 26 240 18Z" fill="#f6dcc6" stroke="#b88a6a" stroke-width="2"/>
    <path d="M172 37C180 30 196 30 206 38C206 44 198 48 180 46Z" fill="#f0a0a8" stroke="#c06070" stroke-width="1.4"/>
    <path d="M205 40C212 52 210 72 202 88" stroke="#f0a0a8" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M190 128C160 124 126 158 122 204C120 226 140 232 170 228L192 222C196 190 196 158 190 128Z" fill="#f4b6ba" stroke="#b86a70" stroke-width="2"/>
    <path d="M210 128C240 124 274 158 278 204C280 226 260 232 230 228L208 222C204 190 204 158 210 128Z" fill="#f4b6ba" stroke="#b86a70" stroke-width="2"/>
    <path d="M201 86V128" stroke="#d8b890" stroke-width="13"/>
    <path d="M195 94h12M195 101h12M195 108h12M195 115h12M195 122h12" stroke="#a88a60" stroke-width="1.6"/>
    <path d="M201 128L184 144L170 162M184 144L176 186M170 162L156 184M184 144L188 200M201 128L216 144L230 162M216 144L224 186M230 162L244 184M216 144L212 200" stroke="#d8b890" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M244 184L300 138" stroke="#9a8a70" stroke-width="1.4" stroke-dasharray="4 4"/>
    <circle cx="330" cy="112" r="36" fill="#ffffff" stroke="#9a8a70" stroke-width="2"/>
    <path d="M330 150V124" stroke="#d8b890" stroke-width="5"/>
    <g fill="#f4b6ba" stroke="#b86a70" stroke-width="1.6">${[[330, 112], [318, 104], [342, 104], [312, 118], [348, 118], [324, 92], [336, 92], [330, 126]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7.5"/>`).join("")}</g>
    <path d="M108 238C150 214 250 214 292 238" stroke="#c0504a" stroke-width="7" fill="none" stroke-linecap="round"/>
  </svg>`
};

// Motive pro Thema (viewBox 0 0 48 48, nur Linien)
const TOPIC_ICONS = {
  skelett: `<circle cx="24" cy="10" r="6" /><path d="M24 16v20" /><path d="M16 21c4 2 12 2 16 0M16 26c4 2 12 2 16 0" /><path d="M24 36l-6 9M24 36l6 9" /><path d="M14 18l-6 12M34 18l6 12" />`,
  gelenke: `<path d="M18 4v12c-6 3-6 11 6 11s12-8 6-11V4" /><path d="M14 34c4-4 16-4 20 0" /><path d="M16 34v10M32 34v10" />`,
  muskeln: `<path d="M8 40c0-10 4-18 10-22l6-10" /><path d="M24 8c6 0 10 4 8 10-2 5-8 6-12 4" /><path d="M18 18c4 4 12 6 18 4 5-2 6 6 2 10-6 6-18 8-30 8" />`,
  haut: `<path d="M4 14c7-3 13 3 20 0s13-3 20 0" /><path d="M4 22c7-3 13 3 20 0s13-3 20 0" /><path d="M4 36c7-3 13 3 20 0s13-3 20 0" /><path d="M16 14l-2-10M30 14l2-9" />`,
  zaehne: `<path d="M12 10c4-4 8 0 12 0s8-4 12 0c4 6 2 14 0 18l-3 14c-1 3-4 3-5 0l-2-10c-1-3-3-3-4 0l-2 10c-1 3-4 3-5 0l-3-14c-2-4-4-12 0-18z" />`,
  verdauung: `<path d="M24 4v8" /><path d="M24 12c8 0 12 4 10 10-2 4-8 4-12 2" /><path d="M12 28h24c3 0 3 4 0 4H14c-3 0-3 4 0 4h20c3 0 3 4 0 4H18" /><path d="M18 40v4" />`,
  herz: `<path d="M6 26h8l4-10 6 20 5-14 3 4h10" />`,
  atmung: `<path d="M24 4v14" /><path d="M24 18l-6 5M24 18l6 5" /><path d="M18 14c-8 2-12 12-12 22 0 6 4 6 10 4l4-2V22" /><path d="M30 14c8 2 12 12 12 22 0 6-4 6-10 4l-4-2V22" />`,
  sinne: `<path d="M4 24c6-8 12-12 20-12s14 4 20 12c-6 8-12 12-20 12S10 32 4 24z" /><circle cx="24" cy="24" r="6" /><circle cx="24" cy="24" r="2" />`
};
