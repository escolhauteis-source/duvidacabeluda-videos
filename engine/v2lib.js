// ---- biblioteca v2 do lote de 5 (pipoca, abacaxi, coruja, vaga-lume, elefante) ----
const rg = (id, a, b, c, cx = .38, cy = .3, r = .8) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}"><stop offset="0" stop-color="${a}"/><stop offset=".6" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
const lg = (id, a, b, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const DEFS3 = `<defs>
 ${rg('kernel', '#ffe9a0', '#f5b324', '#b86d00')}${rg('popW', '#ffffff', '#fff3d6', '#e8cf9a')}${rg('panG', '#8a93a8', '#4c5468', '#23283a')}
 ${rg('flameO', '#fff6a8', '#ffb02e', '#ff4d1c', .5, .7, .7)}${rg('steamG', '#ffffff', '#e8f4ff', '#b9d6ee')}
 ${rg('pineB', '#ffe27a', '#f2a91c', '#b56a00')}${lg('leafG', '#7be07b', '#1f8a3a')}${rg('tongueG', '#ff9fb0', '#e8607a', '#a8324a')}
 ${rg('owlB', '#c99a6a', '#8a5a34', '#4a2c14')}${rg('owlF', '#fff2dc', '#efd3a8', '#c9a070')}${rg('owlEye', '#fff7a0', '#ffc93c', '#c47c00', .5, .5, .55)}
 ${rg('ffBody', '#5a4a3a', '#2e241a', '#140e08')}${rg('ffGlow', '#fbff9a', '#c8ff3c', '#3c9a00', .5, .45, .6)}${rg('glowHalo', '#eaff8a', '#b6ff3c', '#b6ff3c', .5, .5, .5)}
 ${rg('eleB', '#b7bfcc', '#8a93a3', '#555e70')}${rg('eleEar', '#c4a3b8', '#a07a92', '#6a4a60')}
 ${rg('goldB', '#ffe9a3', '#ffc93c', '#c98a00')}${rg('redB', '#ff8a8a', '#e83a3a', '#8a0f18')}${rg('blueB', '#a8dcff', '#3aa0ff', '#0f4f9a')}
 ${rg('moonG', '#fffbe0', '#ffe68a', '#d9b23c')}
</defs>`;
const OLD = '#2a1606';
const shadow = (w = 160, y = 200) => `<ellipse cx="0" cy="${y}" rx="${w}" ry="${w * 0.15}" fill="url(#shadowG)"/>`;
const shine = (x, y, rx, ry, rot = -20, o = .45) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${o}" transform="rotate(${rot} ${x} ${y})"/>`;
const blush = (x, y, s = 1) => `<ellipse cx="${-x}" cy="${y}" rx="${20 * s}" ry="${11 * s}" fill="#ff8f9f" opacity=".5"/><ellipse cx="${x}" cy="${y}" rx="${20 * s}" ry="${11 * s}" fill="#ff8f9f" opacity=".5"/>`;
const smile = (y, w = 22, col = OLD) => `<path d="M${-w} ${y} Q0 ${y + w} ${w} ${y}" stroke="${col}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
const numBadge = (n, col = 'goldB') => `<g><circle r="70" fill="url(#${col})" stroke="#5a3a00" stroke-width="8" filter="url(#sh)"/>${shine(-20, -30, 22, 11)}<text y="30" text-anchor="middle" font-family="Archivo Black" font-size="84" fill="#14213D">${n}</text></g>`;
const bigX = (s = 1) => `<g><path d="M${-90 * s} ${-90 * s} L${90 * s} ${90 * s} M${90 * s} ${-90 * s} L${-90 * s} ${90 * s}" stroke="#5a0610" stroke-width="${38 * s}" stroke-linecap="round"/><path d="M${-90 * s} ${-90 * s} L${90 * s} ${90 * s} M${90 * s} ${-90 * s} L${-90 * s} ${90 * s}" stroke="#FF3B3B" stroke-width="${24 * s}" stroke-linecap="round"/></g>`;
const ctaBubble = `<g><path d="M-260 -140 Q-260 -200 -200 -200 L200 -200 Q260 -200 260 -140 L260 40 Q260 100 200 100 L-60 100 L-150 180 L-130 100 L-200 100 Q-260 100 -260 40Z" fill="#fff" stroke="#14213D" stroke-width="10" filter="url(#sh)"/>${shine(-150, -160, 60, 16, 0, .9)}
 <circle class="dot" cx="-90" cy="-50" r="28" fill="#14213D"/><circle class="dot" cx="0" cy="-50" r="28" fill="#14213D"/><circle class="dot" cx="90" cy="-50" r="28" fill="#14213D"/></g>`;
const dotsUpd = (lt, r) => qa(r, '.dot').forEach((d, i) => d.setAttribute('cy', -50 - 22 * Math.max(0, Math.sin(lt * 7 - i * 0.9))));
function thermo2(fillCls = 'merc2') {
  return `<g><rect x="-34" y="-190" width="68" height="290" rx="34" fill="#fff" stroke="${OLD}" stroke-width="8"/><circle cx="0" cy="120" r="62" fill="#fff" stroke="${OLD}" stroke-width="8"/>
   <rect class="${fillCls}" x="-16" y="-160" width="32" height="270" rx="16" fill="url(#redB)"/><circle cx="0" cy="120" r="46" fill="url(#redB)"/>${shine(-14, 100, 12, 20, 0, .6)}
   ${[-140, -100, -60, -20, 20].map(y => `<line x1="18" y1="${y}" x2="34" y2="${y}" stroke="${OLD}" stroke-width="5"/>`).join('')}</g>`;
}
// ---- pipoca ----
function kernel(face = true) {
  return `<g>${shadow(90, 120)}<path d="M0 -120 C70 -110 100 -20 90 40 C80 100 40 125 0 125 C-40 125 -80 100 -90 40 C-100 -20 -70 -110 0 -120Z" fill="url(#kernel)" stroke="${OLD}" stroke-width="8"/>
   <path d="M-30 70 C-20 110 20 110 30 70 C20 85 -20 85 -30 70Z" fill="#fff6d0" opacity=".85"/>${shine(-35, -60, 16, 34)}
   ${face ? `${cuteEye(-30, 0, 18)}${cuteEye(30, 0, 18)}${smile(40, 16)}${blush(55, 30, .7)}` : ''}</g>`;
}
function popcorn() {
  const puffs = [[-60, -20, 60], [0, -60, 66], [60, -20, 60], [-40, 40, 56], [40, 40, 56], [0, 10, 62]];
  return `<g>${shadow(120, 140)}${puffs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#popW)" stroke="${OLD}" stroke-width="7"/>`).join('')}
   ${puffs.map(([x, y, r]) => shine(x - r * .3, y - r * .4, r * .25, r * .14, -20, .8)).join('')}
   <path d="M-25 95 C-15 125 15 125 25 95Z" fill="url(#kernel)" stroke="${OLD}" stroke-width="6"/>
   ${cuteEye(-28, 0, 17)}${cuteEye(28, 0, 17)}<path d="M-18 34 Q0 58 18 34Z" fill="#7a1a1a" stroke="${OLD}" stroke-width="5"/>${blush(52, 28, .7)}</g>`;
}
function pan() {
  return `<g>${shadow(260, 120)}<rect x="230" y="20" width="200" height="34" rx="17" fill="#3a2a1a" stroke="${OLD}" stroke-width="7"/>
   <path d="M-240 0 L240 0 L210 100 C200 120 180 130 160 130 L-160 130 C-180 130 -200 120 -210 100Z" fill="url(#panG)" stroke="#12141c" stroke-width="9"/>
   <ellipse cx="0" cy="0" rx="240" ry="34" fill="#2b3040" stroke="#12141c" stroke-width="9"/>${shine(-120, 60, 60, 10, 0, .25)}</g>`;
}
function flame(cls = 'fl') {
  return `<g class="${cls}"><path d="M0 -110 C40 -60 70 -30 60 20 C55 60 25 80 0 80 C-25 80 -55 60 -60 20 C-70 -30 -40 -60 0 -110Z" fill="url(#flameO)" stroke="#a82a00" stroke-width="6"/><path d="M0 -40 C20 -10 30 10 25 35 C20 55 -20 55 -25 35 C-30 10 -20 -10 0 -40Z" fill="#fff6a8"/></g>`;
}
// ---- abacaxi ----
function pineapple(face = true) {
  let leaves = ''; [[-50, -150, -35], [-20, -175, -12], [15, -180, 10], [45, -160, 32], [0, -200, 0]].forEach(([x, y, a]) => leaves += `<path d="M0 -110 C${x - 20} ${y + 40} ${x - 10} ${y} ${x} ${y - 60} C${x + 25} ${y} ${x + 20} ${y + 40} 0 -110Z" fill="url(#leafG)" stroke="#0f4a1f" stroke-width="6"/>`);
  let grid = ''; for (let i = -4; i <= 4; i++) grid += `<path d="M${-140 + i * 40} -120 L${100 + i * 40} 160" stroke="#a86400" stroke-width="5" opacity=".55"/><path d="M${140 + i * 40} -120 L${-100 + i * 40} 160" stroke="#a86400" stroke-width="5" opacity=".55"/>`;
  return `<g>${shadow(140, 190)}${leaves}<clipPath id="pineClip"><ellipse cx="0" cy="30" rx="125" ry="160"/></clipPath>
   <ellipse cx="0" cy="30" rx="125" ry="160" fill="url(#pineB)"/><g clip-path="url(#pineClip)">${grid}</g><ellipse cx="0" cy="30" rx="125" ry="160" fill="none" stroke="${OLD}" stroke-width="9"/>${shine(-55, -40, 22, 50)}
   ${face ? `${cuteEye(-40, 30, 22)}${cuteEye(40, 30, 22)}${smile(80, 20)}${blush(70, 70, .8)}` : ''}</g>`;
}
function tongue() {
  return `<g>${shadow(170, 160)}<path d="M-170 -40 C-170 -120 170 -120 170 -40 L160 60 C150 160 60 190 0 190 C-60 190 -150 160 -160 60Z" fill="url(#tongueG)" stroke="#6a1a2a" stroke-width="9"/>
   <path d="M0 -80 L0 120" stroke="#b8405a" stroke-width="8" stroke-linecap="round" opacity=".7"/>${shine(-90, -40, 26, 50)}
   ${[[-80, 0], [-40, 50], [60, -10], [90, 60], [-90, 90], [30, 110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#ffc2cd" opacity=".8"/>`).join('')}</g>`;
}
function scissors() {
  return `<g><circle cx="-40" cy="60" r="34" fill="none" stroke="#3aa0ff" stroke-width="16"/><circle cx="40" cy="60" r="34" fill="none" stroke="#3aa0ff" stroke-width="16"/>
   <path class="bladeA" d="M-20 30 L60 -110 L70 -100 Z" fill="#dfe6ee" stroke="${OLD}" stroke-width="6"/><path class="bladeB" d="M20 30 L-60 -110 L-70 -100 Z" fill="#dfe6ee" stroke="${OLD}" stroke-width="6"/>
   <circle r="10" cy="0" fill="#555"/></g>`;
}
// ---- coruja ----
function owl(headRot = 0) {
  return `<g>${shadow(170, 240)}
   <path d="M-150 60 C-170 -40 -110 -100 0 -100 C110 -100 170 -40 150 60 C140 180 70 230 0 230 C-70 230 -140 180 -150 60Z" fill="url(#owlB)" stroke="${OLD}" stroke-width="9"/>
   <path d="M-80 60 C-90 150 -40 200 0 200 C40 200 90 150 80 60 C70 20 -70 20 -80 60Z" fill="url(#owlF)"/>
   ${[[-40, 90], [0, 110], [40, 90], [-20, 150], [20, 150]].map(([x, y]) => `<path d="M${x - 14} ${y} q14 16 28 0" stroke="#a07a50" stroke-width="5" fill="none"/>`).join('')}
   <path d="M-150 40 C-200 80 -190 170 -130 190 M150 40 C200 80 190 170 130 190" stroke="${OLD}" stroke-width="9" fill="url(#owlB)"/>
   <path d="M-40 230 L-50 260 M-20 230 L-20 262 M20 230 L20 262 M40 230 L50 260" stroke="#e8a020" stroke-width="10" stroke-linecap="round"/>
   <g class="owlHead" transform="rotate(${headRot} 0 -60)">
    <path d="M-170 -60 C-180 -200 -60 -230 0 -230 C60 -230 180 -200 170 -60 C160 10 90 40 0 40 C-90 40 -160 10 -170 -60Z" fill="url(#owlB)" stroke="${OLD}" stroke-width="9"/>
    <path d="M-150 -170 L-175 -260 L-95 -205Z M150 -170 L175 -260 L95 -205Z" fill="url(#owlB)" stroke="${OLD}" stroke-width="8" stroke-linejoin="round"/>
    <circle cx="-72" cy="-95" r="70" fill="url(#owlF)" stroke="${OLD}" stroke-width="6"/><circle cx="72" cy="-95" r="70" fill="url(#owlF)" stroke="${OLD}" stroke-width="6"/>
    <circle cx="-72" cy="-95" r="46" fill="url(#owlEye)" stroke="${OLD}" stroke-width="6"/><circle cx="72" cy="-95" r="46" fill="url(#owlEye)" stroke="${OLD}" stroke-width="6"/>
    <circle cx="-68" cy="-90" r="26" fill="#140a02"/><circle cx="76" cy="-90" r="26" fill="#140a02"/><circle cx="-58" cy="-104" r="10" fill="#fff"/><circle cx="86" cy="-104" r="10" fill="#fff"/>
    <path d="M-18 -50 L18 -50 L0 -10Z" fill="#ffb02e" stroke="${OLD}" stroke-width="6" stroke-linejoin="round"/>${shine(-90, -180, 30, 12, -15, .3)}</g></g>`;
}
// ---- vaga-lume ----
function firefly() {
  return `<g><circle class="halo" cx="-90" cy="40" r="120" fill="url(#glowHalo)" opacity=".5"/>
   <ellipse class="wingA" cx="10" cy="-70" rx="60" ry="100" fill="#e8f6ff" opacity=".7" stroke="#8ab" stroke-width="4" transform="rotate(-25 10 -70)"/><ellipse class="wingB" cx="50" cy="-60" rx="50" ry="90" fill="#e8f6ff" opacity=".7" stroke="#8ab" stroke-width="4" transform="rotate(15 50 -60)"/>
   <ellipse cx="-90" cy="40" rx="80" ry="62" fill="url(#ffGlow)" stroke="#2a5a00" stroke-width="7"/><ellipse class="glowCore" cx="-90" cy="40" rx="50" ry="36" fill="#fbffc0" opacity=".9"/>
   <ellipse cx="30" cy="10" rx="90" ry="64" fill="url(#ffBody)" stroke="#0a0604" stroke-width="7"/>${shine(10, -20, 30, 12, -10, .3)}
   <circle cx="140" cy="-10" r="62" fill="#ff7a3c" stroke="#6a2a00" stroke-width="7"/>${cuteEye(130, -18, 18)}${cuteEye(170, -18, 15)}${smile(18, 14)}
   <path d="M150 -65 C160 -120 200 -140 220 -130 M120 -65 C110 -120 140 -160 160 -160" stroke="#140e08" stroke-width="7" fill="none" stroke-linecap="round"/>
   <path d="M0 70 L-10 110 M40 70 L50 110 M80 60 L95 100" stroke="#140e08" stroke-width="8" stroke-linecap="round"/></g>`;
}
// ---- elefante ----
function elephant(earCls = 'ear') {
  const ear = s => `<g class="${earCls}" data-s="${s}"><path d="M${s * 90} -120 C${s * 280} -210 ${s * 330} 40 ${s * 230} 150 C${s * 180} 200 ${s * 110} 170 ${s * 90} 100Z" fill="url(#eleEar)" stroke="#3a2a40" stroke-width="9"/>
     <path class="veins" d="M${s * 110} -60 C${s * 170} -80 ${s * 230} -40 ${s * 250} 20 M${s * 110} 0 C${s * 160} 0 ${s * 210} 40 ${s * 220} 100 M${s * 160} -30 L${s * 200} 40" stroke="#e03e52" stroke-width="6" fill="none" opacity=".75"/></g>`;
  return `<g>${shadow(200, 260)}${ear(-1)}${ear(1)}
   <path d="M-120 -60 C-130 -170 130 -170 120 -60 C115 30 70 70 40 80 C40 140 50 200 30 240 C20 260 -20 250 -10 220 C0 180 -20 120 -40 80 C-80 60 -115 20 -120 -60Z" fill="url(#eleB)" stroke="#2a2f3c" stroke-width="9"/>
   <path d="M-5 120 q15 8 30 0 M-10 170 q15 8 30 0" stroke="#5a6272" stroke-width="5" fill="none"/>${shine(-60, -110, 34, 14, -15, .35)}
   ${cuteEye(-50, -40, 22)}${cuteEye(50, -40, 22)}${blush(75, 10, .8)}
   <path d="M-55 50 Q-75 90 -60 120 L-45 110 Q-55 85 -40 60Z M55 50 Q75 90 60 120 L45 110 Q55 85 40 60Z" fill="#fffaf0" stroke="#2a2f3c" stroke-width="5"/></g>`;
}
function windLines() { return `<g class="wind" stroke="#bfe9ff" stroke-width="10" stroke-linecap="round" fill="none">${[-80, 0, 80].map((y, i) => `<path data-i="${i}" d="M-60 ${y} Q-20 ${y - 20} 20 ${y} T100 ${y}"/>`).join('')}</g>`; }
const checkG = (s = 1) => `<g transform="scale(${s})"><circle r="62" fill="#2fbf5a" stroke="#0d4a20" stroke-width="8" filter="url(#sh)"/><path d="M-30 2 L-8 26 L32 -24" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const vsG = `<g><circle r="58" fill="url(#redB)" stroke="#5a0610" stroke-width="7" filter="url(#sh)"/><text y="22" text-anchor="middle" font-family="Archivo Black" font-size="60" fill="#fff">VS</text></g>`;
const atG = `<g class="at"><circle r="150" fill="url(#goldB)" stroke="#5a3a00" stroke-width="10" filter="url(#sh)"/>${shine(-50, -80, 40, 16)}<text y="62" text-anchor="middle" font-family="Archivo Black" font-size="190" fill="#14213D">@</text></g>`;
const burst = (r = 200, col = '#FFC93C') => { let d = ''; for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, rr = i % 2 ? r * .62 : r; d += (i ? 'L' : 'M') + (Math.cos(a) * rr).toFixed(1) + ' ' + (Math.sin(a) * rr).toFixed(1); } return `<path d="${d}Z" fill="${col}" stroke="#7a2a00" stroke-width="9" stroke-linejoin="round"/>`; };
const pacPath = (m, R = 60) => `M0 0 L${(R * Math.cos(m)).toFixed(1)} ${(-R * Math.sin(m)).toFixed(1)} A${R} ${R} 0 1 0 ${(R * Math.cos(m)).toFixed(1)} ${(R * Math.sin(m)).toFixed(1)}Z`;
const enzyme = () => `<g><path class="pacm" d="${pacPath(.5)}" fill="url(#leafG)" stroke="#0f4a1f" stroke-width="6"/><circle cx="8" cy="-30" r="9" fill="#14213D"/><circle cx="11" cy="-33" r="3" fill="#fff"/></g>`;
const pacUpd = (lt, r, sp = 9) => qa(r, '.pacm').forEach((p, i) => p.setAttribute('d', pacPath(0.08 + 0.55 * Math.abs(Math.sin(lt * sp + i)))));
const sparkles = n => { const R = rnd(n * 7); let s = ''; for (let i = 0; i < n; i++) s += `<circle class="spk" data-i="${i}" cx="${(R() * 860 - 430).toFixed(0)}" cy="${(R() * 760 - 380).toFixed(0)}" r="${(5 + R() * 7).toFixed(0)}" fill="#e9ff7a"/>`; return `<g>${s}</g>`; };
const spkUpd = (lt, r) => qa(r, '.spk').forEach(e => { const i = +e.dataset.i; e.setAttribute('opacity', Math.max(0, Math.sin(lt * (1.5 + i % 3) + i * 1.7)) * .9); });
