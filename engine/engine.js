// ---------- helpers ----------
const clamp = x => Math.max(0, Math.min(1, x));
const eo = x => { x = clamp(x); return 1 - Math.pow(1 - x, 3); };
const eio = x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const eb = x => { x = clamp(x); const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const lerp = (a, b, p) => a + (b - a) * p;
function rnd(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
function fur(cx, cy, r, n, len, seed, jit = 0.35) {
  const R = rnd(seed); let d = '';
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2;
    const rr = i % 2 ? r + len * (1 - jit + jit * R()) : r;
    const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr;
    d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
  }
  return d + 'Z';
}
const DEFS = `
<defs>
 <filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#000" flood-opacity=".35"/></filter>
 <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6c39f"/><stop offset="1" stop-color="#d98d68"/></linearGradient>
 <linearGradient id="honey" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd25a"/><stop offset=".6" stop-color="#f29a12"/><stop offset="1" stop-color="#c56a00"/></linearGradient>
 <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".25" stop-color="#fff" stop-opacity=".05"/><stop offset=".8" stop-color="#fff" stop-opacity=".0"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></linearGradient>
 <linearGradient id="card" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".16"/><stop offset="1" stop-color="#ffffff" stop-opacity=".06"/></linearGradient>
 <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5b96b"/><stop offset="1" stop-color="#c27a35"/></linearGradient>
 <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1b5e"/><stop offset=".55" stop-color="#c2507a"/><stop offset="1" stop-color="#ffb36b"/></linearGradient>
 <linearGradient id="ph" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff3b3b"/><stop offset=".3" stop-color="#ffb02e"/><stop offset=".5" stop-color="#5bd65b"/><stop offset=".75" stop-color="#2fa4ff"/><stop offset="1" stop-color="#6b3bff"/></linearGradient>
 <radialGradient id="sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3c4"/><stop offset=".5" stop-color="#ffd36b" stop-opacity=".9"/><stop offset="1" stop-color="#ff9e45" stop-opacity="0"/></radialGradient>
</defs>`;
const card = (x, y, w, h, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="40" fill="url(#card)" stroke="rgba(255,255,255,.28)" stroke-width="3" ${extra}/>`;
const label = (x, y, txt, col = '#FFC93C', fs = 44, tc = '#14213D') => {
  const w = [...txt].reduce((a, c) => a + (c === ' ' ? .3 : /[A-ZÀ-Ý0-9@%°?!]/.test(c) ? .74 : .58), 0) * fs + 56;
  return `<g data-a="pop"><rect x="${x - w / 2}" y="${y - fs * 0.9}" width="${w}" height="${fs * 1.8}" rx="${fs * 0.9}" fill="${col}" filter="url(#sh)"/><text x="${x}" y="${y + fs * 0.35}" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="${fs}" fill="${tc}">${txt}</text></g>`;
};
function bacterium(x, y, s, col, id) {
  let cil = ''; for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; cil += `<line x1="${Math.cos(a) * 44}" y1="${Math.sin(a) * 30}" x2="${Math.cos(a) * 64}" y2="${Math.sin(a) * 48}" stroke="${col}" stroke-width="6" stroke-linecap="round"/>`; }
  return `<g id="${id}" transform="translate(${x} ${y}) scale(${s})"><g class="wob">${cil}<ellipse rx="52" ry="36" fill="${col}"/><ellipse rx="52" ry="36" fill="none" stroke="rgba(0,0,0,.2)" stroke-width="5"/><circle cx="-16" cy="-6" r="9" fill="#fff"/><circle cx="16" cy="-6" r="9" fill="#fff"/><circle cx="-14" cy="-4" r="4.5" fill="#123"/><circle cx="18" cy="-4" r="4.5" fill="#123"/><path class="mouth" d="M-14 16 Q0 26 14 16" stroke="#123" stroke-width="5" fill="none" stroke-linecap="round"/></g></g>`;
}
function jar(x, y, s, extra = '') {
  return `<g transform="translate(${x} ${y}) scale(${s})" ${extra}>
   <rect x="-150" y="-150" width="300" height="330" rx="70" fill="url(#honey)" filter="url(#sh)"/>
   <rect x="-150" y="-150" width="300" height="330" rx="70" fill="url(#glass)"/>
   <rect x="-112" y="-232" width="224" height="80" rx="22" fill="#7a4a1d"/><rect x="-112" y="-232" width="224" height="24" rx="12" fill="#9b6431"/>
   <rect x="-96" y="-30" width="192" height="110" rx="22" fill="#fff7e2"/>
   <text x="0" y="44" text-anchor="middle" font-family="Montserrat" font-weight="900" font-size="64" fill="#7a4a1d">MEL</text>
   <ellipse cx="-92" cy="-60" rx="18" ry="70" fill="#fff" opacity=".35"/>
  </g>`;
}
function bee(id) {
  return `<g id="${id}"><ellipse class="wing1" cx="-8" cy="-48" rx="34" ry="52" fill="#dff4ff" opacity=".85" stroke="#9ad" stroke-width="3"/><ellipse class="wing2" cx="26" cy="-44" rx="28" ry="44" fill="#dff4ff" opacity=".85" stroke="#9ad" stroke-width="3"/>
   <ellipse cx="0" cy="0" rx="80" ry="54" fill="#ffc93c" stroke="#3a2a10" stroke-width="5"/>
   <path d="M-30 -50 Q-40 0 -30 50 M5 -54 Q-5 0 5 54 M40 -46 Q32 0 40 46" stroke="#2b1d08" stroke-width="18" fill="none"/>
   <circle cx="82" cy="-4" r="34" fill="#2b1d08"/><circle cx="92" cy="-12" r="9" fill="#fff"/><circle cx="94" cy="-12" r="4" fill="#000"/>
   <path d="M-80 0 L-108 6 L-80 12Z" fill="#2b1d08"/></g>`;
}
function catFace(id) {
  return `<g id="${id}">
   <path class="catfur" d="" fill="#3b3f52"/>
   <path d="M-170 -110 L-120 -280 L-50 -170Z M170 -110 L120 -280 L50 -170Z" fill="#4a4f66" stroke="#2a2d3c" stroke-width="8" stroke-linejoin="round"/>
   <path d="M-140 -140 L-118 -236 L-80 -170Z M140 -140 L118 -236 L80 -170Z" fill="#ff9fb4"/>
   <circle r="190" fill="#4a4f66"/>
   <ellipse cx="-70" cy="-20" rx="48" ry="56" fill="#d8ff6b"/><ellipse cx="70" cy="-20" rx="48" ry="56" fill="#d8ff6b"/>
   <ellipse class="pupil" cx="-70" cy="-20" rx="10" ry="46" fill="#111"/><ellipse class="pupil" cx="70" cy="-20" rx="10" ry="46" fill="#111"/>
   <circle cx="-56" cy="-44" r="10" fill="#fff"/><circle cx="84" cy="-44" r="10" fill="#fff"/>
   <path d="M-22 50 L22 50 L0 74Z" fill="#ff8aa5"/>
   <path d="M0 74 Q-30 110 -60 92 M0 74 Q30 110 60 92" stroke="#222" stroke-width="7" fill="none" stroke-linecap="round"/>
   <path d="M-40 120 L-28 140 L-16 120 M16 120 L28 140 L40 120" fill="#fff"/>
   <path d="M-90 70 L-250 40 M-90 86 L-250 96 M90 70 L250 40 M90 86 L250 96" stroke="#ddd" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}
function face(furry, id) {
  const f = furry ? `<path d="${fur(0, 0, 200, 46, 46, 7)}" fill="#6b4226"/><path d="${fur(0, 0, 186, 60, 26, 11)}" fill="#7d5030"/>` : '';
  const head = furry ? '#7d5030' : 'url(#skin)';
  return `<g id="${id}">${f}<circle r="180" fill="${head}" filter="url(#sh)"/>
   <ellipse cx="0" cy="40" rx="${furry ? 130 : 0}" ry="${furry ? 120 : 0}" fill="#d9a479"/>
   <circle cx="-62" cy="-20" r="22" fill="#1b1b1b"/><circle cx="62" cy="-20" r="22" fill="#1b1b1b"/><circle cx="-54" cy="-28" r="7" fill="#fff"/><circle cx="70" cy="-28" r="7" fill="#fff"/>
   <path d="M-90 -66 Q-60 -86 -30 -70 M30 -70 Q60 -86 90 -66" stroke="#3b2414" stroke-width="12" fill="none" stroke-linecap="round"/>
   <ellipse cx="0" cy="40" rx="${furry ? 34 : 18}" ry="${furry ? 20 : 14}" fill="${furry ? '#3b2414' : '#c47a58'}"/>
   <path d="M-50 100 Q0 ${furry ? 130 : 130} 50 100" stroke="#3b2414" stroke-width="10" fill="none" stroke-linecap="round"/>
   ${furry ? '' : '<path d="M-150 -90 Q-100 -200 0 -186 Q100 -200 150 -90 Q120 -150 0 -150 Q-120 -150 -150 -90Z" fill="#2b1d12"/>'}
  </g>`;
}
function skinSection(id) {
  // cross-section 800 x 600
  return `<g id="${id}">
   <rect x="-400" y="-120" width="800" height="420" rx="30" fill="#f7d79c"/>
   <path d="M-400 -120 L400 -120 L400 120 L-400 120Z" fill="#ee9f8a"/>
   <path class="epi" d="M-400 -170 Q-200 -190 0 -170 Q200 -150 400 -170 L400 -120 L-400 -120Z" fill="#f6c3a2"/>
   <ellipse class="bump" cx="0" cy="-168" rx="90" ry="0" fill="#f6c3a2"/>
   <g opacity=".5"><circle cx="-280" cy="200" r="34" fill="#fbe7b8"/><circle cx="-200" cy="230" r="28" fill="#fbe7b8"/><circle cx="240" cy="210" r="36" fill="#fbe7b8"/><circle cx="310" cy="250" r="26" fill="#fbe7b8"/></g>
   <path d="M-300 20 Q-250 -40 -180 0 Q-120 40 -60 -10" stroke="#d24a4a" stroke-width="8" fill="none" opacity=".6"/>
   <path d="M150 60 Q220 0 300 40" stroke="#4a6fd2" stroke-width="8" fill="none" opacity=".6"/>
   <g class="hairg"><path d="M-14 120 Q-30 0 -6 -170 L6 -170 Q-10 0 14 120Z" fill="#6b3d1f"/><path class="hair" d="M0 -168 L0 -420" stroke="#3b2414" stroke-width="12" stroke-linecap="round"/></g>
   <ellipse cx="0" cy="118" rx="34" ry="28" fill="#8a5232"/>
   <g class="muscle"><path d="M10 40 Q90 10 170 -40 L184 -18 Q100 40 18 70Z" fill="#e03e52" stroke="#9e1f30" stroke-width="5"/></g>
  </g>`;
}
function snowflake(x, y, s) {
  let l = ''; for (let i = 0; i < 6; i++) { l += `<g transform="rotate(${i * 60})"><line x1="0" y1="0" x2="0" y2="-80" /><line x1="0" y1="-50" x2="-20" y2="-70"/><line x1="0" y1="-50" x2="20" y2="-70"/></g>`; }
  return `<g transform="translate(${x} ${y}) scale(${s})" stroke="#bfe9ff" stroke-width="10" stroke-linecap="round" filter="url(#glow)">${l}</g>`;
}
function ghost(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 60 L-70 -20 Q-70 -90 0 -90 Q70 -90 70 -20 L70 60 L45 40 L22 62 L0 40 L-22 62 L-45 40Z" fill="#f4f4ff" filter="url(#sh)"/><ellipse cx="-24" cy="-22" rx="12" ry="18" fill="#222"/><ellipse cx="24" cy="-22" rx="12" ry="18" fill="#222"/><ellipse cx="0" cy="22" rx="14" ry="18" fill="#222"/></g>`;
}
function thermo(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-26" y="-130" width="52" height="210" rx="26" fill="#fff"/><circle cx="0" cy="96" r="50" fill="#fff"/><rect class="merc" x="-12" y="-100" width="24" height="190" rx="12" fill="#ff4d4d"/><circle cx="0" cy="96" r="36" fill="#ff4d4d"/></g>`;
}
function bubble(x, y, s) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-260 -140 Q-260 -200 -200 -200 L200 -200 Q260 -200 260 -140 L260 40 Q260 100 200 100 L-60 100 L-150 180 L-130 100 L-200 100 Q-260 100 -260 40Z" fill="#fff" filter="url(#sh)"/>
   <circle class="dot" cx="-90" cy="-50" r="28" fill="#14213D"/><circle class="dot" cx="0" cy="-50" r="28" fill="#14213D"/><circle class="dot" cx="90" cy="-50" r="28" fill="#14213D"/></g>`;
}
function badge(x, y, n, col = '#FFC93C') {
  return `<g transform="translate(${x} ${y})"><g data-a="pop"><circle r="78" fill="${col}" filter="url(#sh)"/><text y="34" text-anchor="middle" font-family="Archivo Black" font-size="96" fill="#14213D">${n}</text></g></g>`;
}

// ---- helpers ----
// ---------- shared helpers for the 10 new videos ----------
const cueA = c => c === undefined || c === null ? '' : (typeof c === 'number' ? `data-d="${c}"` : `data-w="${c}"`);
const W = (x, y, a, c, inner) => `<g transform="translate(${x} ${y})"><g data-a="${a}" ${cueA(c)}>${inner}</g></g>`;
const L = (x, y, t, c, col = '#FFC93C', fs = 50, tc = '#14213D') => label(x, y, t, col, fs, tc).replace('data-a="pop"', `data-a="pop" ${cueA(c)}`);
const heart = (col = '#ff4d6d') => `<path d="M0 40 C-70 -10 -55 -80 0 -45 C55 -80 70 -10 0 40Z" fill="${col}" stroke="rgba(0,0,0,.25)" stroke-width="4"/>`;
const dropP = col => `<path d="M0 -70 C40 -20 55 5 55 30 A55 55 0 0 1 -55 30 C-55 5 -40 -20 0 -70Z" fill="${col}"/><ellipse cx="-20" cy="10" rx="10" ry="22" fill="#fff" opacity=".45"/>`;
const cloudP = (col = '#fff') => `<g fill="${col}"><circle cx="-60" cy="10" r="50"/><circle cx="0" cy="-20" r="70"/><circle cx="70" cy="10" r="50"/><rect x="-110" y="10" width="230" height="50" rx="25"/></g>`;
const qmark = (x, y, c, col = '#FFC93C', fs = 200, rot = -12) => W(x, y, 'pop', c, `<text font-family="Archivo Black" font-size="${fs}" fill="${col}" filter="url(#glow)" text-anchor="middle" transform="rotate(${rot})">?</text>`);
const big = (x, y, t, c, col = '#fff', fs = 110) => W(x, y, 'pop', c, `<text text-anchor="middle" font-family="Archivo Black" font-size="${fs}" fill="${col}" stroke="#0b1230" stroke-width="10" paint-order="stroke" filter="url(#sh)">${t}</text>`);
const follow = d => label(0, 370, 'SIGA @DUVIDACABELUDA', '#FF5A5F', 42, '#fff').replace('data-a="pop"', `data-a="pop" data-d="${d}"`);
const arrowR = (x1, y1, x2, y2, col = '#fff') => { const a = Math.atan2(y2 - y1, x2 - x1); const hx = x2 - Math.cos(a) * 30, hy = y2 - Math.sin(a) * 30; return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${col}" stroke-width="12" stroke-linecap="round"/><path d="M${x2} ${y2} L${hx + Math.cos(a + 1.57) * 22} ${hy + Math.sin(a + 1.57) * 22} L${hx - Math.cos(a + 1.57) * 22} ${hy - Math.sin(a + 1.57) * 22}Z" fill="${col}"/>`; };
function simpleFace(id, opts = {}) {
  const skin = opts.skin || 'url(#skin)';
  return `<g id="${id}"><circle r="150" fill="${skin}" filter="url(#sh)"/>
   <path d="M-120 -70 Q-90 -170 0 -160 Q90 -170 120 -70 Q100 -120 0 -122 Q-100 -120 -120 -70Z" fill="#2b1d12"/>
   <g class="eyes">${opts.closed ? '<path d="M-75 -20 Q-50 -5 -25 -20 M25 -20 Q50 -5 75 -20" stroke="#222" stroke-width="9" fill="none" stroke-linecap="round"/>' : '<circle cx="-50" cy="-20" r="16" fill="#222"/><circle cx="50" cy="-20" r="16" fill="#222"/><circle cx="-44" cy="-26" r="5" fill="#fff"/><circle cx="56" cy="-26" r="5" fill="#fff"/>'}</g>
   <ellipse class="mouth" cx="0" cy="70" rx="34" ry="${opts.mouth || 8}" fill="#5a1a1a"/></g>`;
}
function ctaScene(text, word, icon, upd) {
  return { build() { return `${W(0, -90, 'pop', null, icon)}${L(0, 220, text, word, '#FFC93C', 60)}${follow(0.7)}`; }, update: upd || ((lt, r) => { qa(r, '.dot').forEach((d, i) => d.setAttribute('cy', -50 - 22 * Math.max(0, Math.sin(lt * 7 - i * 0.9)))); }) };
}
const bubbleIcon = `<g transform="scale(1.1)">${bubble(0, 0, 1).replace('transform="translate(0 0) scale(1)"', '')}</g>`;
const planeIcon = `<g class="plane"><path d="M-170 10 L170 -120 L60 140 L10 50Z" fill="#fff" filter="url(#sh)"/><path d="M10 50 L170 -120 L-20 30Z" fill="#c9d6ff"/><path d="M10 50 L30 130 L60 140Z" fill="#9fb2ff"/></g>`;
const bookmarkIcon = `<g><path d="M-120 -170 L120 -170 L120 170 L0 80 L-120 170Z" fill="#FFC93C" filter="url(#sh)"/><path d="M-60 -60 L-10 -10 L70 -110" stroke="#14213D" stroke-width="26" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const shareUpd = (lt, r) => { const p = q(r, '.plane'); if (p) p.setAttribute('transform', `translate(${Math.sin(lt * 2) * 20} ${Math.cos(lt * 3) * 14}) rotate(${Math.sin(lt * 2) * 4})`); };
function brain(col = '#ff9fb8') {
  return `<g><path d="M-170 0 C-200 -110 -110 -180 -30 -160 C10 -200 110 -190 140 -130 C210 -110 220 -10 180 30 C200 110 120 160 60 140 C20 180 -80 180 -110 130 C-190 130 -220 60 -170 0Z" fill="${col}" stroke="#c0567a" stroke-width="8" filter="url(#sh)"/>
   <path d="M-120 -60 Q-70 -100 -30 -60 Q10 -20 60 -70 Q110 -110 150 -50 M-140 40 Q-80 0 -30 40 Q20 80 70 30 Q120 -10 160 50 M0 -150 Q-20 -60 10 0 Q40 70 0 160" stroke="#c0567a" stroke-width="8" fill="none" stroke-linecap="round"/></g>`;
}
function stomach(fill = '#ff8fa3') { return `<path d="M-60 -200 C-40 -150 -10 -120 60 -130 C190 -150 230 0 160 90 C90 180 -90 190 -150 110 C-200 40 -150 -30 -90 -60 C-70 -80 -80 -150 -110 -200Z" fill="${fill}" stroke="#c94f6d" stroke-width="10" filter="url(#sh)"/>`; }
function lungs() { return `<g><path d="M-30 -230 L-30 -120 M30 -230 L30 -120" stroke="#e8c9c0" stroke-width="30" stroke-linecap="round"/>
  <path d="M-40 -130 C-90 -170 -230 -120 -240 30 C-245 110 -180 150 -60 120 C-30 40 -30 -60 -40 -130Z" fill="#ff8fa3" stroke="#c94f6d" stroke-width="8"/>
  <path d="M40 -130 C90 -170 230 -120 240 30 C245 110 180 150 60 120 C30 40 30 -60 40 -130Z" fill="#ff8fa3" stroke="#c94f6d" stroke-width="8"/></g>`; }
function octopus(col = '#b06bff') {
  let t = ''; for (let i = 0; i < 8; i++) t += `<path class="tent" data-i="${i}" d="" stroke="${col}" stroke-width="34" fill="none" stroke-linecap="round"/>`;
  return `<g>${t}<ellipse cx="0" cy="-60" rx="150" ry="170" fill="${col}" filter="url(#sh)"/><ellipse cx="-50" cy="-110" rx="40" ry="60" fill="#fff" opacity=".18"/>
   <circle cx="-55" cy="0" r="30" fill="#fff"/><circle cx="55" cy="0" r="30" fill="#fff"/><circle cx="-50" cy="6" r="15" fill="#111"/><circle cx="60" cy="6" r="15" fill="#111"/>
   <path d="M-30 60 Q0 80 30 60" stroke="#4a1f7a" stroke-width="8" fill="none" stroke-linecap="round"/></g>`;
}
function tentUpd(r, lt, amp = 1) {
  qa(r, '.tent').forEach(p => {
    const i = +p.dataset.i, bx = -130 + i * 37; let d = `M${bx} 60`;
    for (let k = 1; k <= 6; k++) { const y = 60 + k * 40, x = bx + (i - 3.5) * k * 9 + Math.sin(lt * 3 + i + k * 0.7) * 16 * amp * k / 3; d += ` L${x.toFixed(1)} ${y}`; }
    p.setAttribute('d', d);
  });
}
function onion() {
  return `<g><path d="M0 -200 C20 -150 40 -130 60 -120 C200 -60 200 140 0 170 C-200 140 -200 -60 -60 -120 C-40 -130 -20 -150 0 -200Z" fill="#b34a8a" stroke="#7a2558" stroke-width="8" filter="url(#sh)"/>
   <path d="M0 -190 C-60 -60 -60 80 0 165 M0 -190 C60 -60 60 80 0 165 M0 -190 C-130 -60 -130 90 -40 160 M0 -190 C130 -60 130 90 40 160" stroke="#e08ac0" stroke-width="5" fill="none" opacity=".7"/>
   <path d="M-6 -200 Q-30 -260 -10 -300 M6 -200 Q30 -260 20 -300" stroke="#6bbf59" stroke-width="12" fill="none" stroke-linecap="round"/>
   <ellipse cx="-70" cy="-30" rx="22" ry="60" fill="#fff" opacity=".25"/></g>`;
}
function eye(id) {
  return `<g id="${id}"><path d="M-200 0 Q0 -150 200 0 Q0 150 -200 0Z" fill="#fff" stroke="#14213D" stroke-width="10" filter="url(#sh)"/>
   <g class="veins" opacity="0" stroke="#e03e52" stroke-width="5" fill="none"><path d="M-170 0 Q-140 -20 -110 -10 M-160 20 Q-130 30 -100 20 M170 -5 Q140 -25 110 -10 M160 20 Q130 30 105 18"/></g>
   <circle r="70" fill="#4a90e2"/><circle r="34" fill="#111"/><circle cx="-18" cy="-20" r="12" fill="#fff"/></g>`;
}
function flamingo(id) {
  return `<g id="${id}"><path class="fl-leg" d="M10 120 L10 330 M-20 120 L-40 220 L20 240" stroke="#e86a8a" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
   <ellipse class="fl" cx="0" cy="60" rx="150" ry="95" fill="#ff7aa8" filter="url(#sh)"/><path class="fl" d="M-40 60 Q-150 20 -120 120 Q-60 110 -40 60Z" fill="#ff7aa8"/>
   <path class="fl-neck" d="M110 20 C190 -40 120 -130 60 -170 C10 -210 60 -290 120 -270" stroke="#ff7aa8" stroke-width="34" fill="none" stroke-linecap="round"/>
   <circle class="fl" cx="130" cy="-270" r="42" fill="#ff7aa8"/><circle cx="140" cy="-282" r="8" fill="#111"/>
   <path d="M160 -270 Q230 -260 220 -200 Q200 -230 165 -245Z" fill="#fff4e0"/><path d="M215 -215 Q222 -200 220 -190 Q205 -205 200 -220Z" fill="#111"/></g>`;
}
function chameleon(id) {
  return `<g id="${id}"><path class="cm-tail" d="M-150 40 C-260 60 -280 180 -200 200 C-140 210 -140 140 -190 140" stroke="#5bd65b" stroke-width="40" fill="none" stroke-linecap="round"/>
   <path class="cm" d="M-170 30 C-160 -80 60 -140 160 -60 C230 -10 220 80 140 100 C40 120 -120 120 -170 30Z" fill="#5bd65b" filter="url(#sh)"/>
   <path class="cm" d="M-120 -60 L-90 -110 L-60 -70 L-30 -120 L0 -78 L30 -120 L60 -80 L90 -110 L110 -60Z" fill="#5bd65b"/>
   <path d="M-120 100 L-140 190 M-40 110 L-40 200 M60 110 L80 200 M130 95 L150 180" stroke="#3f9e3f" stroke-width="22" stroke-linecap="round"/>
   <circle cx="130" cy="-10" r="48" fill="#3f9e3f"/><circle cx="135" cy="-10" r="26" fill="#fff"/><circle class="cm-eye" cx="140" cy="-10" r="12" fill="#111"/>
   <path d="M175 40 Q200 50 225 35" stroke="#2a6b2a" stroke-width="6" fill="none"/>
   <g fill="#fff" opacity=".25"><circle cx="-60" cy="0" r="10"/><circle cx="-10" cy="30" r="8"/><circle cx="40" cy="-10" r="12"/><circle cx="70" cy="50" r="9"/></g></g>`;
}
const hsl = (h, s = 70, l = 55) => `hsl(${h} ${s}% ${l}%)`;
function lattice(id, nx = 7, ny = 5) { let s = ''; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) s += `<rect class="cr" data-i="${i}" data-j="${j}" width="34" height="34" rx="6" transform="" fill="#aef" stroke="#fff" stroke-width="3"/>`; return `<g id="${id}">${s}</g>`; }
function latUpd(r, sp, col) { qa(r, '.cr').forEach(e => { const i = +e.dataset.i, j = +e.dataset.j; e.setAttribute('transform', `translate(${(i - 3) * sp - 17} ${(j - 2) * sp - 17}) rotate(45 17 17)`); if (col) e.setAttribute('fill', col); }); }


const q = (r, s) => r.querySelector(s);
const qa = (r, s) => r.querySelectorAll(s);
// ---- arte v2: personagens com volume, sombra, brilho e contorno ----
const DEFS2 = `<defs>
 <radialGradient id="fleaBody" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#e0844a"/><stop offset=".45" stop-color="#a8431c"/><stop offset="1" stop-color="#4a1507"/></radialGradient>
 <linearGradient id="fleaLeg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9572a"/><stop offset="1" stop-color="#5a1f0c"/></linearGradient>
 <radialGradient id="louseBody" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#fff6dc"/><stop offset=".55" stop-color="#e3c99a"/><stop offset="1" stop-color="#a88a5c"/></radialGradient>
 <radialGradient id="gut" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#c0392b"/><stop offset="1" stop-color="#6e1a12" stop-opacity=".7"/></radialGradient>
 <radialGradient id="catFur" cx=".45" cy=".35" r=".75"><stop offset="0" stop-color="#8a90a8"/><stop offset=".6" stop-color="#5a6078"/><stop offset="1" stop-color="#363a4c"/></radialGradient>
 <radialGradient id="catMuzzle" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9dbe6"/></radialGradient>
 <radialGradient id="iris" cx=".5" cy=".55" r=".55"><stop offset="0" stop-color="#f4ff9a"/><stop offset=".6" stop-color="#b6e23a"/><stop offset="1" stop-color="#4d7a12"/></radialGradient>
 <radialGradient id="earIn" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="#ffc2cf"/><stop offset="1" stop-color="#e07a92"/></radialGradient>
 <radialGradient id="shadowG" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
 <filter id="soft"><feGaussianBlur stdDeviation="3"/></filter>
</defs>`;
const OL = '#2a0e05';
function cuteEye(x, y, r, look = 0) {
  return `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#fff" stroke="${OL}" stroke-width="${r * 0.18}"/><circle cx="${r * 0.18 + look}" cy="${r * 0.1}" r="${r * 0.62}" fill="#1a0c06"/><circle cx="${r * 0.38 + look}" cy="${-r * 0.18}" r="${r * 0.24}" fill="#fff"/><circle cx="${r * 0.02 + look}" cy="${r * 0.34}" r="${r * 0.1}" fill="#fff" opacity=".8"/></g>`;
}
function flea2() {
  const bristle = (x, y, a) => `<path d="M${x} ${y} q${Math.cos(a) * 14} ${Math.sin(a) * 14} ${Math.cos(a) * 30} ${Math.sin(a) * 26}" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  let br = ''; for (let i = 0; i < 9; i++) { const a = -2.6 + i * 0.32; br += bristle(Math.cos(a) * 120, Math.sin(a) * 135 + 10, a); }
  return `<g>
   <ellipse cx="0" cy="210" rx="170" ry="26" fill="url(#shadowG)"/>
   <path d="M-40 60 C-120 70 -170 120 -170 190 L-140 196 C-128 140 -90 110 -30 100Z" fill="url(#fleaLeg)" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/>
   <path class="fleg" d="M20 70 C-40 110 -60 150 -30 175 L60 196" stroke="${OL}" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
   <path d="M20 70 C-40 110 -60 150 -30 175 L60 196" stroke="url(#fleaLeg)" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
   <path d="M80 50 L105 120 L85 170 M55 60 L65 140 L35 178" stroke="${OL}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
   <path d="M80 50 L105 120 L85 170 M55 60 L65 140 L35 178" stroke="#a8431c" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
   ${br}
   <path d="M-120 20 C-130 -90 -40 -150 40 -140 C130 -128 150 -40 135 40 C120 120 40 150 -30 140 C-100 130 -115 80 -120 20Z" fill="url(#fleaBody)" stroke="${OL}" stroke-width="8"/>
   <path d="M-112 -30 C-40 -10 50 -20 132 -50 M-118 30 C-40 50 60 40 136 10 M-100 90 C-30 105 60 100 115 75" stroke="${OL}" stroke-width="5" fill="none" opacity=".55"/>
   <path d="M-70 -110 C-30 -135 30 -132 60 -118 C20 -112 -30 -100 -70 -110Z" fill="#fff" opacity=".35"/>
   <ellipse cx="-60" cy="-40" rx="16" ry="38" fill="#fff" opacity=".28" transform="rotate(20 -60 -40)"/>
   <path d="M60 -150 C110 -190 190 -170 200 -120 C210 -80 170 -60 130 -70 C95 -78 70 -110 60 -150Z" fill="url(#fleaBody)" stroke="${OL}" stroke-width="8"/>
   ${cuteEye(150, -125, 26, 4)}
   <path d="M195 -100 L240 -40" stroke="${OL}" stroke-width="12" stroke-linecap="round"/><path d="M195 -100 L240 -40" stroke="#a8431c" stroke-width="5" stroke-linecap="round"/>
   <path d="M120 -165 q-10 -40 -40 -60 M150 -170 q10 -45 40 -60" stroke="${OL}" stroke-width="6" fill="none" stroke-linecap="round"/>
   <path d="M150 -85 q14 10 30 2" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
}
function louse2() {
  let legs = ''; [[-1, -50], [-1, -5], [-1, 40], [1, -50], [1, -5], [1, 40]].forEach(([s, y]) => {
    const d = `M${s * 55} ${y} C${s * 100} ${y - 40} ${s * 140} ${y - 20} ${s * 150} ${y + 25}`;
    legs += `<path d="${d}" stroke="${OL}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#c9a878" stroke-width="12" fill="none" stroke-linecap="round"/>
     <path d="M${s * 150} ${y + 25} c${s * 18} 6 ${s * 18} 30 ${s * -8} 34" stroke="${OL}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  });
  return `<g><ellipse cx="0" cy="250" rx="160" ry="24" fill="url(#shadowG)"/>${legs}
   <path d="M-30 -150 C-60 -200 -70 -230 -90 -250 M30 -150 C60 -200 70 -230 90 -250" stroke="${OL}" stroke-width="12" fill="none" stroke-linecap="round"/>
   <path d="M-30 -150 C-60 -200 -70 -230 -90 -250 M30 -150 C60 -200 70 -230 90 -250" stroke="#c9a878" stroke-width="5" fill="none" stroke-linecap="round"/>
   <path d="M-95 40 C-110 160 -60 235 0 238 C60 235 110 160 95 40 C85 -10 -85 -10 -95 40Z" fill="url(#louseBody)" stroke="${OL}" stroke-width="8"/>
   <ellipse cx="0" cy="110" rx="38" ry="70" fill="url(#gut)"/>
   <path d="M-100 80 Q0 100 100 80 M-98 130 Q0 150 98 130 M-80 180 Q0 196 80 180" stroke="#9c7d4e" stroke-width="5" fill="none"/>
   <path d="M-70 -60 C-80 -10 -60 20 0 22 C60 20 80 -10 70 -60 C60 -95 -60 -95 -70 -60Z" fill="url(#louseBody)" stroke="${OL}" stroke-width="8"/>
   <path d="M-55 -120 C-60 -175 60 -175 55 -120 C50 -90 -50 -90 -55 -120Z" fill="url(#louseBody)" stroke="${OL}" stroke-width="8"/>
   ${cuteEye(-24, -128, 18)}${cuteEye(24, -128, 18)}
   <path d="M-12 -100 q12 8 24 0" stroke="${OL}" stroke-width="5" fill="none" stroke-linecap="round"/>
   <ellipse cx="-40" cy="70" rx="14" ry="46" fill="#fff" opacity=".45"/><ellipse cx="-30" cy="-50" rx="12" ry="20" fill="#fff" opacity=".45"/></g>`;
}
function cat2() {
  const tuft = (s) => `<path d="M${s * 150} 40 L${s * 215} 60 L${s * 165} 85 L${s * 210} 110 L${s * 145} 115Z" fill="url(#catFur)" stroke="#1f2230" stroke-width="7" stroke-linejoin="round"/>`;
  return `<g><ellipse cx="0" cy="230" rx="200" ry="26" fill="url(#shadowG)"/>
   <path d="M-175 -60 L-150 -270 L-40 -175Z" fill="url(#catFur)" stroke="#1f2230" stroke-width="9" stroke-linejoin="round"/><path d="M-150 -95 L-140 -225 L-75 -170Z" fill="url(#earIn)"/>
   <path d="M175 -60 L150 -270 L40 -175Z" fill="url(#catFur)" stroke="#1f2230" stroke-width="9" stroke-linejoin="round"/><path d="M150 -95 L140 -225 L75 -170Z" fill="url(#earIn)"/>
   ${tuft(-1)}${tuft(1)}
   <path d="M-190 0 C-195 -140 -100 -200 0 -200 C100 -200 195 -140 190 0 C185 130 100 190 0 190 C-100 190 -185 130 -190 0Z" fill="url(#catFur)" stroke="#1f2230" stroke-width="9"/>
   <path d="M-40 -195 q-6 40 6 70 M0 -200 q0 45 0 75 M40 -195 q6 40 -6 70" stroke="#3a3f55" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/>
   <ellipse cx="0" cy="75" rx="110" ry="80" fill="url(#catMuzzle)"/>
   <g transform="translate(-72 -20)"><ellipse rx="52" ry="58" fill="url(#iris)" stroke="#1f2230" stroke-width="7"/><ellipse class="pupil" rx="12" ry="46" fill="#0d0d12"/><ellipse cx="18" cy="-24" rx="14" ry="11" fill="#fff"/><circle cx="-14" cy="22" r="6" fill="#fff" opacity=".7"/></g>
   <g transform="translate(72 -20)"><ellipse rx="52" ry="58" fill="url(#iris)" stroke="#1f2230" stroke-width="7"/><ellipse class="pupil" rx="12" ry="46" fill="#0d0d12"/><ellipse cx="18" cy="-24" rx="14" ry="11" fill="#fff"/><circle cx="-14" cy="22" r="6" fill="#fff" opacity=".7"/></g>
   <path d="M-24 40 C-24 30 24 30 24 40 C24 55 6 66 0 68 C-6 66 -24 55 -24 40Z" fill="#ff8aa5" stroke="#1f2230" stroke-width="5"/><ellipse cx="-8" cy="40" rx="7" ry="4" fill="#fff" opacity=".7"/>
   <path d="M0 68 L0 88 M0 88 C-14 108 -42 108 -52 92 M0 88 C14 108 42 108 52 92" stroke="#1f2230" stroke-width="7" fill="none" stroke-linecap="round"/>
   <g stroke="#f4f6ff" stroke-width="4.5" stroke-linecap="round" opacity=".9"><path d="M-80 70 Q-170 50 -250 40"/><path d="M-80 85 Q-170 90 -250 100"/><path d="M80 70 Q170 50 250 40"/><path d="M80 85 Q170 90 250 100"/></g>
   <ellipse cx="-110" cy="55" rx="26" ry="14" fill="#ff9fb4" opacity=".45"/><ellipse cx="110" cy="55" rx="26" ry="14" fill="#ff9fb4" opacity=".45"/></g>`;
}
