const DEFS4 = `<defs>
 ${rg('skinF', '#ffe0c8', '#f5b48c', '#c47a52')}${rg('nailG', '#fff6f2', '#ffd6cf', '#e0a49a')}${rg('waterG', '#9be8ff', '#3ab8f0', '#0b6aa8', .5, .2, .9)}
 ${rg('duckG', '#fff6a0', '#ffd23c', '#d99a00')}${rg('vesG', '#ff8a8a', '#e83a3a', '#8a0f18')}${lg('tissueG', '#ffd9c2', '#e8a080')}
</defs>`;
const OF = '#5a2a14';
// dedo fofo: wr = rugas (0..1 controlado por classe .wr), face opcional
function finger(face = true, sad = false) {
  const wr = [-150, -120, -90, -60].map((y, i) => `<path class="wr" d="M-62 ${y} Q-30 ${y - 14} 0 ${y} T62 ${y}" stroke="#b0663e" stroke-width="7" fill="none" stroke-linecap="round" opacity="0"/>`).join('');
  return `<g>${shadow(110, 230)}
   <g class="pulp"><path d="M-90 220 L-90 -140 C-90 -250 90 -250 90 -140 L90 220Z" fill="url(#skinF)" stroke="${OF}" stroke-width="9"/>
   ${shine(-45, -150, 16, 46, 0, .45)}${wr}</g>
   <path d="M-60 140 Q0 160 60 140 M-55 175 Q0 192 55 175" stroke="#c47a52" stroke-width="6" fill="none" stroke-linecap="round"/>
   ${face ? `${cuteEye(-35, -10, 22)}${cuteEye(35, -10, 22)}${sad ? `<path d="M-18 48 Q0 34 18 48" stroke="${OF}" stroke-width="7" fill="none" stroke-linecap="round"/>` : smile(36, 18, OF)}${blush(58, 30, .8)}` : ''}</g>`;
}
const wrUpd = (r, k) => qa(r, '.wr').forEach(e => e.setAttribute('opacity', k.toFixed(2)));
const waterBand = (w = 900, y = 0) => `<g class="water"><path class="wv" d="" fill="url(#waterG)" opacity=".85"/></g>`;
const waveUpd = (lt, r, y = 120, w = 470) => { const e = q(r, '.wv'); if (!e) return; let d = `M${-w} 460 L${-w} ${y}`; for (let i = 0; i <= 40; i++) { const x = -w + i * (2 * w / 40); d += ` L${x.toFixed(0)} ${(y + Math.sin(i * .6 + lt * 3) * 10).toFixed(1)}`; } e.setAttribute('d', d + ` L${w} 460Z`); };
const bubbles = n => Array.from({ length: n }, (_, i) => `<circle class="bub" data-i="${i}" r="${10 + (i % 3) * 6}" fill="#e8fbff" opacity=".7" stroke="#7fd3ff" stroke-width="3"/>`).join('');
const bubUpd = (lt, r) => qa(r, '.bub').forEach(b => { const i = +b.dataset.i, p = (lt * .35 + i * .23) % 1; b.setAttribute('cx', (-380 + i * 110 + Math.sin(lt * 2 + i) * 14).toFixed(0)); b.setAttribute('cy', (420 - p * 280).toFixed(0)); });
function duck() {
  return `<g>${shadow(140, 120)}<path d="M-140 30 C-150 120 120 130 150 40 C160 0 120 -10 80 10 C60 -10 -100 -20 -140 30Z" fill="url(#duckG)" stroke="#7a4a00" stroke-width="8"/>
   <circle cx="60" cy="-70" r="80" fill="url(#duckG)" stroke="#7a4a00" stroke-width="8"/><path d="M120 -70 Q190 -80 180 -40 Q150 -30 120 -45Z" fill="#ff8a2a" stroke="#7a3a00" stroke-width="6"/>
   ${cuteEye(70, -90, 20)}${blush(0, -40, .7).replace('cx="-0"', 'cx="40"').replace('cx="0"', 'cx="100"')}${shine(30, -120, 22, 10)}<path d="M-60 40 Q-10 10 30 50" stroke="#d99a00" stroke-width="8" fill="none" stroke-linecap="round"/></g>`;
}
SCENES.dedos = [
 { build() { return `${W(0, 40, 'pop', null, `<g transform="scale(1.05)">${finger(true)}</g>`)}${waterBand()}<g>${bubbles(8)}</g>
   ${qmark(-290, -260, 'enrugados', '#FFC93C', 180, -14)}${L(0, -360, 'ENRUGOU!', 'enrugados', '#FFC93C', 56)}`; },
   update(lt, r, cue) { waveUpd(lt, r, 170); bubUpd(lt, r); wrUpd(r, clamp((lt - cue('enrugados')) / .6)); } },
 { build() { return `${W(-210, -60, 'pop', 'pele', `<g transform="scale(1.6)">${dropP('#3ab8f0')}</g>`)}${W(-210, -60, 'pop', 'inchando', bigX(.9))}${L(-210, 120, 'INCHAR?', 'inchando', '#7fd3ff', 44)}
   ${W(210, -80, 'pop', 'sistema', `<g transform="scale(.8)">${brain()}</g>`)}${W(330, 30, 'pop', 'ordem', checkG(.8))}${L(210, 120, 'NERVOS!', 'nervoso', '#FFC93C', 48)}
   ${L(0, 330, 'O SISTEMA NERVOSO', 'sistema', '#FF5A5F', 46, '#fff')}`; },
   update(lt, r) {} },
 { build() { return `${W(0, 0, 'fade', null, `<rect x="-420" y="-200" width="840" height="400" rx="60" fill="url(#tissueG)" stroke="${OF}" stroke-width="9"/>${shine(-280, -160, 90, 14, 0, .5)}
     <path d="M-420 -120 L420 -120" stroke="#f7c7a8" stroke-width="10"/><path class="ves" d="M-380 0 C-200 -60 -60 60 100 0 S300 -40 380 10" stroke="url(#vesG)" stroke-width="70" fill="none" stroke-linecap="round"/>
     <path class="ves" d="M-380 120 C-220 80 -40 160 120 110 S320 90 380 130" stroke="url(#vesG)" stroke-width="56" fill="none" stroke-linecap="round"/>
     <path d="M-380 -70 C-100 -110 100 -40 380 -80" stroke="#ffd166" stroke-width="12" fill="none" stroke-dasharray="20 14" class="nrv"/>`)}
   ${L(0, -330, 'NERVOS MANDAM', 'nervos', '#ffd166', 48)}${L(0, 330, 'VASINHOS SE APERTAM', 'apertarem', '#FF5A5F', 44, '#fff')}`; },
   update(lt, r, cue) { const k = eio(clamp((lt - cue('apertarem') + .3) / 1)); qa(r, '.ves').forEach((v, i) => v.setAttribute('stroke-width', (i ? 56 : 70) * (1 - .6 * k))); q(r, '.nrv').setAttribute('stroke-dashoffset', -lt * 120); } },
 { build() { return `${W(-200, 40, 'pop', null, `<g transform="scale(.8)">${finger(true)}</g>`)}${W(200, 40, 'pop', 'volume', `<g class="f2" transform="scale(.8)">${finger(true)}</g>`)}
   ${W(0, -30, 'pop', 'volume', arrowR(-60, 0, 60, 0, '#fff'))}${L(0, -330, 'MENOS VOLUME', 'volume', '#7fd3ff', 48)}${L(0, 350, 'A PELE DOBRA EM RUGAS', 'dobra', '#FFC93C', 40)}`; },
   update(lt, r, cue) { const k = clamp((lt - cue('dobra') + .2) / .6); const f = q(r, '.f2'); f.setAttribute('transform', `scale(${.8 - .06 * clamp((lt - cue('volume')) / .6)} .8)`); qa(r, '.f2 .wr').forEach(e => e.setAttribute('opacity', k.toFixed(2))); } },
 { build() { return `${big(0, -320, 'A PROVA:', 'prova', '#FFC93C', 90)}${W(-200, 30, 'pop', 'nervo', `<g class="fa" transform="scale(.75)">${finger(true, true)}</g>`)}${W(200, 30, 'pop', 'prova', `<g class="fb" transform="scale(.75)">${finger(true)}</g>`)}
   ${W(-200, -170, 'pop', 'machucado', `<g transform="scale(.9)"><path d="M-40 -30 L10 -10 L-10 10 L40 30" stroke="#ffd166" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`)}
   ${L(-200, 290, 'NERVO MACHUCADO', 'machucado', '#FF5A5F', 34, '#fff')}${L(200, 290, 'NERVO OK', 'prova', '#2fbf5a', 34, '#fff')}${L(-200, 380, 'SEM RUGAS!', 'não', '#FFC93C', 50)}`; },
   update(lt, r) { qa(r, '.fb .wr').forEach(e => e.setAttribute('opacity', 1)); } },
 { build() { return `${W(-40, -120, 'pop', null, planeIcon)}${W(290, -280, 'pop', 'banho', `<g class="dk" transform="scale(.5)">${duck()}</g>`)}${L(0, 140, 'MANDA PRA QUEM', 'manda', '#FFC93C', 50)}${L(0, 250, 'DEMORA NO BANHO!', 'demora', '#7fd3ff', 50)}${follow(0.7)}`; },
   update(lt, r) { shareUpd(lt, r); } },
];
