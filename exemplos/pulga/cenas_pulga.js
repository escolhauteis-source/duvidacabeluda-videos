// ---- personagens extras no estilo v2 ----
const DEFS3 = `<defs>
 <radialGradient id="dogFur" cx=".42" cy=".32" r=".8"><stop offset="0" stop-color="#e8b27a"/><stop offset=".6" stop-color="#c4834a"/><stop offset="1" stop-color="#8a5226"/></radialGradient>
 <radialGradient id="dogEar" cx=".4" cy=".3" r=".9"><stop offset="0" stop-color="#9a6234"/><stop offset="1" stop-color="#5a3216"/></radialGradient>
 <radialGradient id="muzzle" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#fff8ec"/><stop offset="1" stop-color="#eed3ad"/></radialGradient>
 <radialGradient id="skin2" cx=".42" cy=".35" r=".75"><stop offset="0" stop-color="#ffd9bd"/><stop offset=".65" stop-color="#f0ab83"/><stop offset="1" stop-color="#c97a55"/></radialGradient>
 <linearGradient id="hairG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a3a24"/><stop offset="1" stop-color="#2a170b"/></linearGradient>
 <radialGradient id="nitG" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#efe6cc"/><stop offset="1" stop-color="#bfae84"/></radialGradient>
 <radialGradient id="blood" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff7a85"/><stop offset=".6" stop-color="#d81e36"/><stop offset="1" stop-color="#7a0a18"/></radialGradient>
 <radialGradient id="gold" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#ffe9a3"/><stop offset=".6" stop-color="#ffc93c"/><stop offset="1" stop-color="#c98a00"/></radialGradient>
</defs>`;
const DOL = '#3a1d0a';
function dog2() {
  return `<g><ellipse cx="0" cy="185" rx="170" ry="24" fill="url(#shadowG)"/>
   <path d="M-120 -110 C-220 -120 -250 30 -200 110 C-170 150 -130 120 -125 60 C-122 0 -110 -60 -120 -110Z" fill="url(#dogEar)" stroke="${DOL}" stroke-width="8"/>
   <path d="M120 -110 C220 -120 250 30 200 110 C170 150 130 120 125 60 C122 0 110 -60 120 -110Z" fill="url(#dogEar)" stroke="${DOL}" stroke-width="8"/>
   <path d="M-155 0 C-160 -120 -80 -165 0 -165 C80 -165 160 -120 155 0 C150 110 80 160 0 160 C-80 160 -150 110 -155 0Z" fill="url(#dogFur)" stroke="${DOL}" stroke-width="8"/>
   <ellipse cx="-50" cy="-110" rx="40" ry="18" fill="#fff" opacity=".28" transform="rotate(-15 -50 -110)"/>
   <ellipse cx="0" cy="70" rx="100" ry="78" fill="url(#muzzle)" stroke="${DOL}" stroke-width="5" stroke-opacity=".35"/>
   ${cuteEye(-55, -25, 24)}${cuteEye(55, -25, 24)}
   <path d="M-80 -70 q22 -16 44 -4 M36 -74 q22 -12 44 4" stroke="${DOL}" stroke-width="7" fill="none" stroke-linecap="round"/>
   <path d="M-32 28 C-32 10 32 10 32 28 C32 46 10 56 0 58 C-10 56 -32 46 -32 28Z" fill="#2a1a12" stroke="${DOL}" stroke-width="4"/><ellipse cx="-10" cy="24" rx="9" ry="5" fill="#fff" opacity=".7"/>
   <path d="M0 58 L0 78 M0 78 C-16 96 -40 96 -48 82 M0 78 C16 96 40 96 48 82" stroke="${DOL}" stroke-width="6" fill="none" stroke-linecap="round"/>
   <path d="M-16 92 C-16 128 16 128 16 92Z" fill="#ff7a90" stroke="${DOL}" stroke-width="4"/>
   <ellipse cx="-90" cy="40" rx="20" ry="11" fill="#ff9fb4" opacity=".45"/><ellipse cx="90" cy="40" rx="20" ry="11" fill="#ff9fb4" opacity=".45"/></g>`;
}
function person2() {
  return `<g><ellipse cx="0" cy="185" rx="160" ry="22" fill="url(#shadowG)"/>
   <ellipse cx="-150" cy="10" rx="26" ry="38" fill="url(#skin2)" stroke="${DOL}" stroke-width="6"/><ellipse cx="150" cy="10" rx="26" ry="38" fill="url(#skin2)" stroke="${DOL}" stroke-width="6"/>
   <path d="M-150 0 C-155 -120 -80 -160 0 -160 C80 -160 155 -120 150 0 C145 110 80 160 0 160 C-80 160 -145 110 -150 0Z" fill="url(#skin2)" stroke="${DOL}" stroke-width="8"/>
   <path d="M-158 -10 C-175 -150 -60 -215 30 -195 C120 -180 175 -110 158 -10 C140 -80 90 -110 40 -105 C20 -140 -40 -130 -60 -100 C-100 -110 -140 -70 -158 -10Z" fill="url(#hairG)" stroke="${DOL}" stroke-width="7"/>
   <path d="M-40 -175 q30 -20 70 -10" stroke="#fff" stroke-width="8" fill="none" opacity=".25" stroke-linecap="round"/>
   ${cuteEye(-50, -15, 22)}${cuteEye(50, -15, 22)}
   <path d="M-75 -55 q20 -12 42 -4 M33 -59 q22 -8 42 4" stroke="${DOL}" stroke-width="7" fill="none" stroke-linecap="round"/>
   <path d="M-8 20 q10 18 20 0" stroke="#b8603e" stroke-width="6" fill="none" stroke-linecap="round"/>
   <path d="M-45 70 Q0 110 45 70" stroke="${DOL}" stroke-width="8" fill="none" stroke-linecap="round"/>
   <ellipse cx="-85" cy="45" rx="22" ry="12" fill="#ff8f9f" opacity=".45"/><ellipse cx="85" cy="45" rx="22" ry="12" fill="#ff8f9f" opacity=".45"/></g>`;
}
const bloodDrop = `<g><path d="M0 -70 C40 -20 55 5 55 30 A55 55 0 0 1 -55 30 C-55 5 -40 -20 0 -70Z" fill="url(#blood)" stroke="#5a0610" stroke-width="6"/><ellipse cx="-20" cy="10" rx="10" ry="22" fill="#fff" opacity=".5"/></g>`;
const xMark = (s = 1) => `<g><path d="M${-90 * s} ${-90 * s} L${90 * s} ${90 * s} M${90 * s} ${-90 * s} L${-90 * s} ${90 * s}" stroke="#5a0610" stroke-width="${38 * s}" stroke-linecap="round"/><path d="M${-90 * s} ${-90 * s} L${90 * s} ${90 * s} M${90 * s} ${-90 * s} L${-90 * s} ${90 * s}" stroke="#FF3B3B" stroke-width="${24 * s}" stroke-linecap="round"/></g>`;
const check = `<g><path d="M-60 0 L-15 45 L70 -50" stroke="#1e5a1e" stroke-width="44" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-60 0 L-15 45 L70 -50" stroke="#5bd65b" stroke-width="28" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const vsBadge = `<g><circle r="76" fill="url(#gold)" stroke="#7a5200" stroke-width="8" filter="url(#sh)"/><ellipse cx="-24" cy="-36" rx="26" ry="12" fill="#fff" opacity=".5"/><text y="26" text-anchor="middle" font-family="Archivo Black" font-size="70" fill="#14213D">VS</text></g>`;
const atBadge = `<g><circle r="190" fill="url(#gold)" stroke="#7a5200" stroke-width="10" filter="url(#sh)"/><ellipse cx="-60" cy="-100" rx="70" ry="30" fill="#fff" opacity=".45" transform="rotate(-20 -60 -100)"/><text y="78" text-anchor="middle" font-family="Archivo Black" font-size="250" fill="#14213D">@</text></g>`;
const wingIcon = `<path d="M-70 10 C-60 -70 -10 -60 0 0 C10 -60 60 -70 70 10 C40 0 20 10 0 20 C-20 10 -40 0 -70 10Z" fill="#e8f4ff" stroke="#1f2230" stroke-width="7"/>`;
const jumpIcon = `<path d="M-70 50 Q0 -110 70 50" stroke="#1f2230" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M-70 50 Q0 -110 70 50" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M70 50 L42 26 M70 50 L76 16" stroke="#1f2230" stroke-width="10" stroke-linecap="round"/>`;

SCENES.pulga = [
 { build() { return `${W(-215, -20, 'left', null, `<g class="fa" transform="scale(.82)">${flea2()}</g>`)}${W(230, -20, 'right', 0.2, `<g class="la" transform="scale(.72)">${louse2()}</g>`)}
   ${W(0, -60, 'pop', 0.4, vsBadge)}
   ${L(-215, 250, 'PULGA', 'pulga', '#ff9f1c', 50)}${L(230, 250, 'PIOLHO', 'piolho', '#e3c99a', 50)}${big(0, -320, 'NADA A VER!', 'nada', '#FF5A5F', 96)}`; },
   update(lt, r) { q(r, '.fa').setAttribute('transform', `translate(0 ${-Math.abs(Math.sin(lt * 4)) * 30}) scale(.82)`); q(r, '.la').setAttribute('transform', `rotate(${Math.sin(lt * 3) * 5}) scale(.72)`); } },
 { build() { return `<path d="M-380 300 L380 300" stroke="rgba(255,255,255,.4)" stroke-width="6"/><path class="trail" d="" stroke="#FFC93C" stroke-width="8" fill="none" stroke-dasharray="18 16"/>
   <g class="fj"><g transform="scale(.36)">${flea2()}</g></g>${big(0, -280, '100X', 'cem', '#FFC93C', 170)}${L(0, -130, 'O PRÓPRIO TAMANHO', 'tamanho', '#fff', 44)}${L(-250, 380, 'ATLETA!', 'atleta', '#ff9f1c', 48)}`; },
   update(lt, r) { const p = (lt % 1.6) / 1.6, x = lerp(-330, 330, p), y = 250 - Math.sin(p * Math.PI) * 420; q(r, '.fj').setAttribute('transform', `translate(${x} ${y}) rotate(${lerp(-25, 25, p)})`);
    let d = ''; for (let k = 0; k <= 20; k++) { const pp = p * k / 20; d += (k ? 'L' : 'M') + lerp(-330, 330, pp).toFixed(0) + ' ' + (250 - Math.sin(pp * Math.PI) * 420 + 50).toFixed(0); } q(r, '.trail').setAttribute('d', d); } },
 { build() { return `${W(-215, -120, 'left', 'cachorro', `<g transform="scale(.78)">${dog2()}</g>`)}${W(220, -120, 'right', 'gato', `<g transform="scale(.62)">${cat2()}</g>`)}
   <g class="fp"><g transform="scale(.26)">${flea2()}</g></g>${W(-120, 150, 'pop', 'sangue', `<g transform="scale(1.1)">${bloodDrop}</g>`)}${L(-120, 300, 'PICA', 'pica', '#FF5A5F', 50, '#fff')}${L(200, 300, 'E PULA FORA', 'fora', '#FFC93C', 48)}`; },
   update(lt, r, cue) { const j = clamp((lt - cue('pula')) / 0.8); const x = lerp(-150, 420, j), y = -40 - Math.sin(j * Math.PI) * 300 + j * 200; q(r, '.fp').setAttribute('transform', `translate(${x} ${y})`); q(r, '.fp').setAttribute('opacity', clamp((lt - cue('cachorro')) / 0.3)); } },
 { build() { return `<path id="hairp" d="M-420 260 C-200 120 -100 320 80 160 C220 40 300 120 420 -40" stroke="#1a0d05" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M-420 260 C-200 120 -100 320 80 160 C220 40 300 120 420 -40" stroke="url(#hairG)" stroke-width="18" fill="none" stroke-linecap="round"/>
   <g class="lw"><g transform="scale(.42)">${louse2()}</g></g>
   ${W(-240, -250, 'pop', 'pula', `${jumpIcon}${xMark(.75)}`)}${W(0, -250, 'pop', 'voa', `${wingIcon}${xMark(.75)}`)}${L(240, -250, 'SÓ ANDA', 'anda', '#5bd65b', 52)}${L(0, 380, 'AGARRADO NO CABELO', 'cabelo', '#e3c99a', 46)}`; },
   update(lt, r) { const h = q(r, '#hairp'), Lh = h.getTotalLength(), s = clamp(lt / 5) * Lh * 0.8 + 40, p = h.getPointAtLength(s), p2 = h.getPointAtLength(s + 4); const a = Math.atan2(p2.y - p.y, p2.x - p.x) * 180 / Math.PI + 90; q(r, '.lw').setAttribute('transform', `translate(${p.x} ${p.y - 20}) rotate(${a + Math.sin(lt * 10) * 4})`); } },
 { build() { let hair = '', nits = ''; for (let i = 0; i < 7; i++) { const x = -330 + i * 110, d = `M${x} -380 C${x + 40} -150 ${x - 40} 100 ${x + 10} 400`; hair += `<path d="${d}" stroke="#1a0d05" stroke-width="22" fill="none"/><path d="${d}" stroke="url(#hairG)" stroke-width="12" fill="none"/>`; }
   for (let i = 0; i < 10; i++) { const x = -330 + (i % 7) * 110 + (i % 2 ? 6 : -4), y = -200 + (i * 97) % 420; nits += `<g class="nit" data-i="${i}" transform="rotate(-10 ${x} ${y})"><ellipse cx="${x + 12}" cy="${y}" rx="16" ry="26" fill="url(#nitG)" stroke="#6b5a36" stroke-width="4"/><ellipse cx="${x + 7}" cy="${y - 9}" rx="4" ry="8" fill="#fff" opacity=".9"/></g>`; }
   return `<g>${hair}</g><g>${nits}</g>${W(0, 110, 'pop', null, `<g transform="scale(.42)">${louse2()}</g>`)}${L(0, -330, 'LÊNDEAS = OVOS', 'lêndeas', '#fff', 54)}${L(0, 330, 'COLADAS NO FIO', 'fio', '#FFC93C', 50)}`; },
   update(lt, r, cue) { qa(r, '.nit').forEach(e => { const i = +e.dataset.i; e.setAttribute('opacity', clamp((lt - cue('ovos') - i * 0.08) / 0.2)); }); } },
 { build() { return `${W(-220, -110, 'left', 'gente', `<g transform="scale(.72)">${person2()}</g>`)}${W(-220, 110, 'pop', 'gente', check)}${W(220, -110, 'right', 'então', `<g transform="scale(.72)">${dog2()}</g>`)}${W(220, -110, 'pop', 'cachorro', xMark(1.25))}
   ${L(-220, 260, 'SÓ EM GENTE', 'gente', '#5bd65b', 40)}${L(220, 260, 'NÃO PEGA DO CÃO', 'cachorro', '#FF5A5F', 38, '#fff')}`; } },
 { build() { return `${W(0, -90, 'pop', null, `<g class="at">${atBadge}</g>`)}${L(0, 220, 'MARCA O AMIGO!', 'marca', '#FFC93C', 60)}${follow(0.7)}`; },
   update(lt, r) { q(r, '.at').setAttribute('transform', `rotate(${Math.sin(lt * 3) * 6}) scale(${1 + 0.04 * Math.sin(lt * 5)})`); } },
];
