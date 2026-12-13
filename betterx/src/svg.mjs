import fs from 'node:fs';
const map = JSON.parse(fs.readFileSync(new URL('./data/usmap.json', import.meta.url)));

const s = (p, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${p}</svg>`;

export const icon = {
  arrow: s('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  check: s('<path d="M20 6 9 17l-5-5"/>'),
  minus: s('<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>'),
  checkCircle: s('<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.7 2.7L16.5 9.5"/>'),
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z"/></svg>',
  close: s('<path d="M6 6l12 12M18 6 6 18"/>'),
  external: s('<path d="M14 5h5v5M19 5l-8 8M18 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4"/>'),
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13v6.43h-4v-5.7c0-1.36-.03-3.1-1.89-3.1-1.9 0-2.19 1.48-2.19 3v5.8h-4v-12Z"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.75 3h3.07l-6.71 7.67L22 21h-6.18l-4.84-6.33L5.44 21H2.37l7.18-8.2L2 3h6.33l4.38 5.79L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.58L16.67 19.2Z"/></svg>',
  // feature icons
  footprint: s('<path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5v-7Z"/><path d="M4 8.5 12 13l8-4.5M12 13v7"/>'),
  cartridge: s('<rect x="9" y="3" width="6" height="3" rx="1"/><path d="M10 6h4v11l-2 3-2-3V6Z"/><path d="M10 11h4"/>'),
  layers: s('<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>'),
  tablet: s('<rect x="3" y="7" width="18" height="10" rx="5"/><path d="M12 7v10"/>'),
  paw: s('<circle cx="6" cy="10" r="1.8"/><circle cx="10" cy="6" r="1.8"/><circle cx="14" cy="6" r="1.8"/><circle cx="18" cy="10" r="1.8"/><path d="M12 12c-3 0-5.5 3.2-5.5 5.2 0 1.6 1.4 2.3 2.8 1.9 1-.3 1.8-.6 2.7-.6s1.7.3 2.7.6c1.4.4 2.8-.3 2.8-1.9 0-2-2.5-5.2-5.5-5.2Z"/>'),
  grad: s('<path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6"/>'),
  hardware: s('<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M8 9V4h8v5M12 4v9M10 13h4"/>'),
  flask: s('<path d="M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7.5 15h9"/>'),
  cloud: s('<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.1 9.2 4.5 4.5 0 0 0 7 18Z"/><path d="M12 11v4M10 13h4"/>'),
  shield: s('<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m9 12 2.2 2.2L15.5 10"/>'),
  doc: s('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'),
  route: s('<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>'),
  pill: s('<path d="m10.5 20.5-7-7a4.95 4.95 0 0 1 7-7l7 7a4.95 4.95 0 0 1-7 7Z"/><path d="m8.5 8.5 7 7"/>'),
  users: s('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 20a6.5 6.5 0 0 0-2.5-5.1"/>'),
  clock: s('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  pin: s('<path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>'),
  mail: s('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6 8.5-6"/>'),
  phone: s('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
  trend: s('<path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/>'),
};

/* -------- Step illustrations: consistent isometric set, same light and palette -------- */
const defs = (id) => `<defs>
  <linearGradient id="${id}-plat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E8EEF7"/></linearGradient>
  <linearGradient id="${id}-side" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D5DEEB"/><stop offset="1" stop-color="#C2CDDD"/></linearGradient>
  <linearGradient id="${id}-glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".95"/><stop offset=".5" stop-color="#EEF3FB" stop-opacity=".85"/><stop offset="1" stop-color="#DCE5F2" stop-opacity=".95"/></linearGradient>
  <linearGradient id="${id}-liq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5EEAD4"/><stop offset="1" stop-color="#14B8A6"/></linearGradient>
  <linearGradient id="${id}-blue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B82F6"/><stop offset="1" stop-color="#1D4ED8"/></linearGradient>
  <linearGradient id="${id}-ink" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E293B"/><stop offset="1" stop-color="#0A1024"/></linearGradient>
  <linearGradient id="${id}-paste" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3C7B3"/><stop offset="1" stop-color="#E3A58C"/></linearGradient>
  <filter id="${id}-sh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0A1024" flood-opacity=".14"/></filter>
</defs>`;
const platform = (id) => `<g filter="url(#${id}-sh)"><path d="M200 222 360 152 200 82 40 152Z" fill="url(#${id}-plat)"/><path d="M40 152v14l160 70v-14Z" fill="url(#${id}-side)"/><path d="M360 152v14l-160 70v-14Z" fill="#B7C3D6"/></g><path d="M200 222 360 152 200 82 40 152Z" fill="none" stroke="#fff" stroke-width="1"/>`;

export const stepArt = {
  prepare: (id = 's1') => `<svg viewBox="0 0 400 300" role="img" aria-label="Illustration: API powder and inactive ingredients being mixed in a beaker">${defs(id)}${platform(id)}
    <!-- API dish -->
    <g transform="translate(92 128)"><ellipse cx="34" cy="20" rx="40" ry="16" fill="#C9D4E5"/><ellipse cx="34" cy="14" rx="40" ry="16" fill="#fff" stroke="#D5DEEB"/><ellipse cx="34" cy="12" rx="22" ry="8" fill="#F1F5F9"/><path d="M18 12q16-14 32 0q-16 6-32 0Z" fill="#fff" stroke="#CBD5E1"/></g>
    <text x="126" y="172" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" font-weight="600" fill="#64748B" letter-spacing=".08em">API</text>
    <!-- excipient jar -->
    <g transform="translate(250 86)"><rect x="0" y="18" width="52" height="62" rx="10" fill="url(#${id}-glass)" stroke="#CBD5E1"/><rect x="4" y="44" width="44" height="32" rx="7" fill="#E0E7FF"/><rect x="-2" y="8" width="56" height="14" rx="5" fill="url(#${id}-blue)"/><rect x="10" y="50" width="32" height="14" rx="3" fill="#fff"/><path d="M15 57h22" stroke="#94A3B8" stroke-width="2" stroke-linecap="round"/></g>
    <!-- beaker -->
    <g transform="translate(166 46)"><path d="M6 10h56l-4 6v92a12 12 0 0 1-12 12H22a12 12 0 0 1-12-12V16Z" fill="url(#${id}-glass)" stroke="#B8C6DA" stroke-width="1.5"/>
      <path d="M10 62h48v46a12 12 0 0 1-12 12H22a12 12 0 0 1-12-12Z" fill="url(#${id}-liq)" opacity=".92"/><ellipse cx="34" cy="62" rx="24" ry="4" fill="#99F6E4"/>
      <path d="M44 28v10M44 46v6M44 76v6M44 90v6" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9"/>
      <rect x="40" y="-14" width="5" height="104" rx="2.5" transform="rotate(14 42 40)" fill="#94A3B8"/>
      <circle cx="22" cy="86" r="3" fill="#fff" opacity=".7"/><circle cx="30" cy="100" r="2" fill="#fff" opacity=".6"/></g>
    <!-- flow arrows -->
    <path d="M150 132q14-22 22-26" fill="none" stroke="#2563EB" stroke-width="2" stroke-dasharray="3 5" stroke-linecap="round"/><path d="M262 128q-14-10-26-8" fill="none" stroke="#2563EB" stroke-width="2" stroke-dasharray="3 5" stroke-linecap="round"/>
  </svg>`,

  fill: (id = 's2') => `<svg viewBox="0 0 400 300" role="img" aria-label="Illustration: a BetteRx cartridge being filled and loaded into the AutoCompounder">${defs(id)}${platform(id)}
    <!-- loading port (generic; no product design shown) -->
    <g transform="translate(222 52)"><rect x="0" y="0" width="96" height="132" rx="16" fill="#fff" stroke="#CBD5E1" stroke-width="1.5"/><rect x="96" y="10" width="14" height="112" rx="5" fill="url(#${id}-side)"/>
      <rect x="32" y="26" width="32" height="66" rx="10" fill="url(#${id}-ink)"/><rect x="41" y="36" width="14" height="46" rx="5" fill="#334155"/><circle cx="48" cy="110" r="4.5" fill="#14B8A6"/>
    </g>
    <!-- cartridge (syringe) moving in -->
    <g transform="translate(112 38) rotate(-18 30 70)">
      <rect x="20" y="0" width="22" height="8" rx="3" fill="#E2E8F0" stroke="#94A3B8"/><rect x="28" y="8" width="6" height="24" fill="#CBD5E1"/>
      <rect x="12" y="30" width="38" height="8" rx="3" fill="#F8FAFC" stroke="#94A3B8"/>
      <rect x="16" y="38" width="30" height="92" rx="5" fill="url(#${id}-glass)" stroke="#94A3B8" stroke-width="1.5"/>
      <rect x="18" y="70" width="26" height="58" rx="4" fill="url(#${id}-paste)"/>
      <rect x="19" y="46" width="24" height="18" rx="2" fill="#fff"/><path d="M22 51h18M22 55h12" stroke="#2563EB" stroke-width="1.6"/><path d="M22 59h2M25 59h1M28 59h3M32 59h1M35 59h2M38 59h1" stroke="#0F172A" stroke-width="1.6"/>
      <path d="M24 130h14l-4 10h-6Z" fill="#CBD5E1"/><rect x="29.5" y="140" width="3" height="12" fill="#94A3B8"/>
    </g>
    <path d="M178 128q22 6 40-4" fill="none" stroke="#2563EB" stroke-width="2" stroke-dasharray="3 5" stroke-linecap="round"/><path d="m212 118 8 5-9 4" fill="none" stroke="#2563EB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <!-- source beaker -->
    <g transform="translate(70 120)"><path d="M4 6h36l-3 4v40a8 8 0 0 1-8 8H15a8 8 0 0 1-8-8V10Z" fill="url(#${id}-glass)" stroke="#B8C6DA"/><path d="M7 30h30v20a8 8 0 0 1-8 8H15a8 8 0 0 1-8-8Z" fill="url(#${id}-paste)"/></g>
  </svg>`,

  print: (id = 's3') => `<svg viewBox="0 0 400 300" role="img" aria-label="Illustration: entering drug, strength and quantity on the touchscreen while finished doses appear on a tray">${defs(id)}${platform(id)}
    <!-- touchscreen -->
    <g transform="translate(70 34)"><rect x="0" y="0" width="150" height="104" rx="12" fill="url(#${id}-ink)"/><rect x="7" y="7" width="136" height="90" rx="7" fill="#0F1A3A"/>
      <text x="16" y="24" font-family="Inter,sans-serif" font-size="8" font-weight="600" fill="#93B4FF" letter-spacing=".08em">NEW RUN</text>
      ${[['Drug', 'Select drug'], ['Strength', '5 mg · 10 mg'], ['Quantity', '60']].map(([k, v], j) => `<text x="16" y="${42 + j * 16}" font-family="Inter,sans-serif" font-size="7.5" fill="#8391A9">${k}</text><rect x="58" y="${34 + j * 16}" width="76" height="11" rx="3" fill="#1E2A4D"/><text x="62" y="${42 + j * 16}" font-family="Inter,sans-serif" font-size="7" fill="#E2E8F0">${v}</text>`).join('')}
      <rect x="86" y="82" width="48" height="11" rx="5.5" fill="#2563EB"/><text x="110" y="90" text-anchor="middle" font-family="Inter,sans-serif" font-size="7" font-weight="700" fill="#fff">Start</text>
      <rect x="66" y="104" width="18" height="40" fill="#94A3B8"/><path d="M50 144h50l8 6H42Z" fill="#CBD5E1"/></g>
    <!-- dose tray -->
    <g transform="translate(196 132)"><path d="M0 22 86 -14 164 20 78 56Z" fill="#E879A6"/><path d="M0 22v8l78 34v-8Z" fill="#BE4A7C"/><path d="M164 20v8L78 64v-8Z" fill="#D45C8F"/>
      ${Array.from({ length: 12 }, (_, k) => { const r = Math.floor(k / 4), c = k % 4; const x = 30 + c * 26 + r * 18, y = 14 + c * -9 + r * 11; return `<ellipse cx="${x}" cy="${y + 2}" rx="9" ry="4.5" fill="#B83E72"/><ellipse cx="${x}" cy="${y}" rx="9" ry="4.5" fill="${k < 8 ? '#FDF2F8' : '#FBCFE8'}"/>`; }).join('')}
    </g>
    <circle cx="300" cy="78" r="16" fill="#14B8A6"/><path d="m292 78 5.5 5.5L309 72" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
};

/* -------- US map (Albers USA). Dots are ILLUSTRATIVE placeholders, not real installation data. -------- */
export const usMap = () => `<svg viewBox="0 0 975 610" role="img" aria-labelledby="map-t"><title id="map-t">Map of the United States with 28 illustrative installation markers</title>
  <path class="nation" d="${map.nation}"/><path class="states" d="${map.states}"/>
  ${map.dots.map(([x, y], k) => `<circle class="ring" cx="${x}" cy="${y}" r="6" style="animation-delay:${((k * 0.37) % 3.2).toFixed(2)}s"/><circle class="dot" cx="${x}" cy="${y}" r="4.5"/>`).join('')}
</svg>`;

/* -------- "Made for one": a field of identical mass-produced doses, one made for a person -------- */
export const madeForOne = (id = 'm1') => {
  const HL = [3, 4];
  let caps = '';
  for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) {
    const x = 40 + c * 76, y = 50 + r * 56;
    if (r === HL[0] && c === HL[1]) continue;
    caps += `<g class="one__cap" style="--d:${((r * 6 + c) * 0.045).toFixed(2)}s"><rect x="${x}" y="${y}" width="46" height="20" rx="10" fill="#E2E8F0"/><path d="M${x + 23} ${y}h13a10 10 0 0 1 0 20h-13Z" fill="#CBD5E1"/></g>`;
  }
  const x = 40 + HL[1] * 76 + 3, y = 50 + HL[0] * 56;
  return `<svg viewBox="0 0 520 420" role="img" aria-labelledby="${id}-t"><title id="${id}-t">A grid of identical mass-produced capsules, with one different capsule highlighted: a dose made for one person</title>
  <defs><linearGradient id="${id}-a" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2563EB"/><stop offset="1" stop-color="#1D4ED8"/></linearGradient><linearGradient id="${id}-b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5EEAD4"/><stop offset="1" stop-color="#14B8A6"/></linearGradient>
  <filter id="${id}-g" x="-60%" y="-120%" width="220%" height="340%"><feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#2563EB" flood-opacity=".35"/></filter></defs>
  ${caps}
  <circle class="one__ring" cx="${x + 20}" cy="${y + 10}" r="34" fill="none" stroke="#2563EB" stroke-width="1.5" stroke-dasharray="4 5"/>
  <g filter="url(#${id}-g)"><rect x="${x}" y="${y}" width="40" height="20" rx="10" fill="url(#${id}-a)"/><path d="M${x + 20} ${y}h10a10 10 0 0 1 0 20h-10Z" fill="url(#${id}-b)"/></g>
</svg>`;
};

/* -------- Next-generation AutoCompounder: abstract blueprint, deliberately not a product render -------- */
export const nextGen = (id = 'n1') => {
  const L = '#93B4FF';
  const e = (a, b, o = '.6', dash = '5 6') => `<path d="M${a}L${b}" stroke="${L}" stroke-opacity="${o}" stroke-width="1.4" stroke-dasharray="${dash}" fill="none"/>`;
  const T0 = '280 112', T1 = '404 172', T2 = '280 232', T3 = '156 172', B0 = '280 242', B1 = '404 302', B2 = '280 362', B3 = '156 302';
  const br = (x, y, sx, sy) => `<path d="M${x} ${y + 18 * sy}V${y}H${x + 18 * sx}" stroke="${L}" stroke-opacity=".5" stroke-width="1.4" fill="none"/>`;
  return `<svg viewBox="0 0 560 420" role="img" aria-labelledby="${id}-t"><title id="${id}-t">Blueprint-style illustration of the next-generation AutoCompounder, shown as an outline because it is still in development</title>
  <defs><pattern id="${id}-g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="${L}" stroke-opacity=".07"/></pattern>
  <pattern id="${id}-G" width="100" height="100" patternUnits="userSpaceOnUse"><path d="M100 0H0V100" fill="none" stroke="${L}" stroke-opacity=".12"/></pattern>
  <radialGradient id="${id}-c"><stop offset="0" stop-color="#5EEAD4"/><stop offset=".55" stop-color="#14B8A6" stop-opacity=".55"/><stop offset="1" stop-color="#14B8A6" stop-opacity="0"/></radialGradient>
  <linearGradient id="${id}-f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${L}" stop-opacity=".10"/><stop offset="1" stop-color="${L}" stop-opacity="0"/></linearGradient></defs>
  <rect width="560" height="420" fill="url(#${id}-g)"/><rect width="560" height="420" fill="url(#${id}-G)"/>
  <path d="M${T0}L${T1}L${T2}L${T3}Z" fill="url(#${id}-f)"/>
  ${e(T0, B0, '.25', '2 6')}${e(B3, B0, '.25', '2 6')}${e(B1, B0, '.25', '2 6')}
  ${e(T0, T1)}${e(T1, T2)}${e(T2, T3)}${e(T3, T0)}${e(T3, B3)}${e(T2, B2)}${e(T1, B1)}${e(B3, B2)}${e(B2, B1)}
  <path d="M280 62V150" stroke="${L}" stroke-opacity=".55" stroke-width="1.4" stroke-dasharray="2 5"/>
  <circle cx="280" cy="62" r="7" fill="none" stroke="${L}" stroke-opacity=".7" stroke-width="1.4"/><path d="M268 62h24M280 50v24" stroke="${L}" stroke-opacity=".7" stroke-width="1.2"/>
  <circle cx="280" cy="236" r="46" fill="url(#${id}-c)" opacity=".55"/>
  <circle class="ng__ping" cx="280" cy="236" r="12" fill="none" stroke="#5EEAD4" stroke-width="1.5"/>
  <circle cx="280" cy="236" r="7" fill="#5EEAD4"/>
  <path d="M432 172v130M426 172h12M426 302h12" stroke="${L}" stroke-opacity=".55" stroke-width="1.2"/>
  <text x="446" y="241" font-family="ui-monospace,Menlo,monospace" font-size="12" fill="${L}" fill-opacity=".8">≈ 2 ft</text>
  ${br(16, 16, 1, 1)}${br(544, 16, -1, 1)}${br(16, 404, 1, -1)}${br(544, 404, -1, -1)}
  <text x="34" y="44" font-family="ui-monospace,Menlo,monospace" font-size="12" letter-spacing="1.5" fill="${L}">NEXT-GEN AUTOCOMPOUNDER</text>
  <text x="34" y="62" font-family="ui-monospace,Menlo,monospace" font-size="11" letter-spacing="1.2" fill="#8391A9">BETTERX · REV —</text>
  <circle class="ng__blink" cx="40" cy="383" r="4" fill="#5EEAD4"/>
  <text x="52" y="387" font-family="ui-monospace,Menlo,monospace" font-size="12" letter-spacing="1.5" fill="#5EEAD4">IN DEVELOPMENT</text>
  <text x="526" y="387" text-anchor="end" font-family="ui-monospace,Menlo,monospace" font-size="11" letter-spacing="1.2" fill="#8391A9">DETAILS UNDER WRAPS</text>
</svg>`;
};
