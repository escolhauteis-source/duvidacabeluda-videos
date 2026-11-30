const DEFS4 = `<defs>
 ${rg('appleR', '#ff9a8a', '#e8323a', '#8a0f18')}${rg('fleshG', '#fffbe6', '#fff1c2', '#e8d08a')}${rg('brownG', '#d9a066', '#a8662e', '#6a3a12')}
 ${rg('lemonG', '#fffbb0', '#ffe23c', '#c9a400')}${rg('knifeG', '#ffffff', '#dfe6ee', '#9aa6b4')}${rg('o2G', '#ffb3b3', '#ff4d4d', '#a81a1a')}${rg('bookG', '#ffe08a', '#ffc93c', '#c98a00')}
</defs>`;
const OA = '#4a0a10';
function apple(face = true) {
  return `<g>${shadow(170, 200)}<path d="M0 -130 C80 -190 200 -120 190 10 C185 130 100 200 40 190 C20 186 -20 186 -40 190 C-100 200 -185 130 -190 10 C-200 -120 -80 -190 0 -130Z" fill="url(#appleR)" stroke="${OA}" stroke-width="9"/>
   <path d="M0 -130 C-5 -170 5 -200 20 -220" stroke="#5a3a1a" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M15 -190 C60 -240 120 -220 130 -190 C90 -170 50 -170 15 -190Z" fill="url(#leafG)" stroke="#0f4a1f" stroke-width="6"/>
   ${shine(-100, -70, 26, 52, 20, .45)}${face ? `${cuteEye(-55, 10, 24)}${cuteEye(55, 10, 24)}${smile(60, 20, OA)}${blush(90, 50, .9)}` : ''}</g>`;
}
// meia maçã cortada; .brownL escurece
function slice(face = true, worried = false) {
  const seeds = [0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-30" rx="8" ry="16" fill="#3a1a06" transform="rotate(${a})"/>`).join('');
  return `<g>${shadow(170, 190)}<path d="M0 -150 C90 -200 200 -120 190 10 C185 130 100 200 40 185 C20 180 -20 180 -40 185 C-100 200 -185 130 -190 10 C-200 -120 -90 -200 0 -150Z" fill="url(#appleR)" stroke="${OA}" stroke-width="9"/>
   <path d="M0 -128 C80 -172 172 -104 164 8 C160 112 86 168 36 158 C18 155 -18 155 -36 158 C-86 168 -160 112 -164 8 C-172 -104 -80 -172 0 -128Z" fill="url(#fleshG)"/>
   <path class="brownL" d="M0 -128 C80 -172 172 -104 164 8 C160 112 86 168 36 158 C18 155 -18 155 -36 158 C-86 168 -160 112 -164 8 C-172 -104 -80 -172 0 -128Z" fill="url(#brownG)" opacity="0"/>
   <g transform="translate(0 -10)">${seeds}</g>${shine(-90, -60, 20, 44, 20, .5)}
   ${face ? `${cuteEye(-60, 40, 20)}${cuteEye(60, 40, 20)}${worried ? `<path d="M-16 100 Q0 88 16 100" stroke="${OA}" stroke-width="6" fill="none" stroke-linecap="round"/>` : smile(86, 16, OA)}${blush(95, 80, .8)}` : ''}</g>`;
}
const brownUpd = (r, k) => qa(r, '.brownL').forEach(e => e.setAttribute('opacity', (k * .92).toFixed(2)));
const o2 = (s = 1) => `<g transform="scale(${s})"><circle cx="-30" r="40" fill="url(#o2G)" stroke="#5a0610" stroke-width="6"/><circle cx="30" r="40" fill="url(#o2G)" stroke="#5a0610" stroke-width="6"/>${shine(-42, -14, 10, 6)}${shine(18, -14, 10, 6)}<text y="14" x="0" text-anchor="middle" font-family="Archivo Black" font-size="34" fill="#fff" stroke="#5a0610" stroke-width="5" paint-order="stroke">O₂</text></g>`;
const o2s = n => Array.from({ length: n }, (_, i) => `<g class="ox" data-i="${i}">${o2(.8)}</g>`).join('');
const oxUpd = (lt, r) => qa(r, '.ox').forEach(e => { const i = +e.dataset.i; e.setAttribute('transform', `translate(${(Math.sin(lt * .8 + i * 2.1) * 330).toFixed(0)} ${(-300 + (i % 3) * 70 + Math.cos(lt * 1.1 + i) * 30).toFixed(0)})`); });
const knife = `<g class="knife"><rect x="-30" y="-330" width="60" height="150" rx="18" fill="#6a3a1a" stroke="#2a1606" stroke-width="7"/><path d="M-26 -180 L26 -180 L26 120 Q0 170 -26 120Z" fill="url(#knifeG)" stroke="#4a5262" stroke-width="7"/>${shine(-8, -60, 6, 80, 0, .7)}</g>`;
const cellG = (x, y) => `<g class="cell" transform="translate(${x} ${y})"><path class="cw" d="M-50 -30 L0 -58 L50 -30 L50 30 L0 58 L-50 30Z" fill="#fff3c8" stroke="#c9a400" stroke-width="7"/><circle class="cdot" r="12" fill="#7be07b" stroke="#1f8a3a" stroke-width="4"/></g>`;
function lemon() {
  return `<g>${shadow(120, 110)}<path d="M-150 0 C-150 -90 -60 -110 0 -110 C60 -110 150 -90 150 0 C150 90 60 110 0 110 C-60 110 -150 90 -150 0Z" fill="url(#lemonG)" stroke="#7a6000" stroke-width="8"/>
   <path d="M-150 0 L-180 -10 L-178 12Z M150 0 L180 -10 L178 12Z" fill="url(#lemonG)" stroke="#7a6000" stroke-width="6"/>${shine(-70, -60, 40, 14, -10, .5)}
   ${cuteEye(-40, -10, 18)}${cuteEye(40, -10, 18)}${smile(30, 14, '#5a4600')}${blush(65, 25, .7)}</g>`;
}
const bookmark = `<g><path d="M-110 -170 L110 -170 L110 170 L0 90 L-110 170Z" fill="url(#bookG)" stroke="#5a3a00" stroke-width="10" stroke-linejoin="round" filter="url(#sh)"/>${shine(-55, -120, 30, 12)}</g>`;
SCENES.maca = [
 { build() { return `${W(-150, 70, 'pop', null, `<g transform="scale(.8)">${apple(true)}</g>`)}${W(170, 90, 'pop', 'cortada', `<g transform="scale(.75)">${slice(true, true)}</g>`)}
   ${qmark(-300, -270, 'marrom', '#FFC93C', 180, -14)}${L(80, -330, 'FICOU MARROM?', 'marrom', '#c9874a', 50, '#fff')}`; },
   update(lt, r, cue) { brownUpd(r, eo(clamp((lt - cue('cortada')) / 1.2))); } },
 { build() { return `<g>${o2s(5)}</g>${W(0, 110, 'pop', null, `<g transform="scale(.85)">${slice(true)}</g>`)}${L(0, 370, 'OXIGÊNIO DO AR!', 'oxigênio', '#FF5A5F', 52, '#fff')}${L(0, -390, 'REAÇÃO QUÍMICA', 'reação', '#FFC93C', 44)}`; },
   update(lt, r, cue) { oxUpd(lt, r); brownUpd(r, .5 * eo(clamp((lt - cue('oxigênio')) / 1.5))); } },
 { build() { let c = ''; [[-210, -40], [-105, 18], [0, -40], [105, 18], [210, -40], [-210, 76], [0, 76], [210, 76], [-105, 134], [105, 134]].forEach(([x, y]) => c += cellG(x, y));
   return `<g>${c}</g>${W(0, 0, 'fade', null, knife)}${W(-330, -300, 'pop', 'enzima', `<g transform="scale(1.1)">${enzyme()}</g>`)}${W(320, -300, 'pop', 'encontra', o2(1))}
   ${L(0, -380, 'CÉLULAS SE ABREM', 'células', '#FFC93C', 44)}${L(0, 330, 'ENZIMA + OXIGÊNIO', 'enzima', '#7be07b', 46)}`; },
   update(lt, r, cue) { const p = clamp((lt - cue('faca')) / .8); q(r, '.knife').setAttribute('transform', `translate(${-300 + 600 * eio(p)} ${-40 + Math.sin(p * Math.PI) * 60})`);
     const k = clamp((lt - cue('abrem')) / .5); qa(r, '.cw').forEach(e => e.setAttribute('transform', `scale(${1 + .15 * k}) rotate(${k * 8})`)); qa(r, '.cdot').forEach(e => e.setAttribute('opacity', (1 - k * .3).toFixed(2))); pacUpd(lt, r); } },
 { build() { return `${W(0, -20, 'pop', null, `<g transform="scale(.95)">${slice(true, true)}</g>`)}${W(-320, -150, 'pop', 'transforma', `<g transform="scale(.8)">${enzyme()}</g>`)}
   ${L(0, -340, 'MELANINAS', 'melaninas', '#c9874a', 60, '#fff')}${L(0, 270, 'O MESMO NOME DO', 'mesmo', '#FFC93C', 42)}${L(0, 360, 'PIGMENTO DA PELE!', 'pele', '#FF6BCB', 42, '#fff')}`; },
   update(lt, r, cue) { pacUpd(lt, r); brownUpd(r, eo(clamp((lt - cue('pigmentos')) / 1.5))); } },
 { build() { return `${W(-180, 0, 'pop', null, `<g class="sl" transform="scale(.75)">${slice(true)}</g>`)}${W(-60, -230, 'pop', 'estragada', checkG(.9))}${W(220, 40, 'pop', 'limão', `<g transform="scale(.8)">${lemon()}</g>`)}
   <g class="drops">${[0, 1, 2].map(i => `<g class="dp" data-i="${i}"><g transform="scale(.35)">${dropP('#ffe23c')}</g></g>`).join('')}</g>
   ${L(-180, -340, 'NÃO ESTRAGOU', 'estragada', '#2fbf5a', 42, '#fff')}${L(0, 330, 'LIMÃO DEIXA MAIS LENTO', 'lenta', '#FFC93C', 40)}`; },
   update(lt, r, cue) { brownUpd(r, .55 - .35 * eo(clamp((lt - cue('gotas')) / 1.5))); const t0 = cue('gotas'); qa(r, '.dp').forEach(e => { const i = +e.dataset.i, p = ((lt - t0) * .9 + i / 3) % 1; e.setAttribute('opacity', lt < t0 ? 0 : (1 - p).toFixed(2)); e.setAttribute('transform', `translate(${(120 - p * 200).toFixed(0)} ${(-40 + p * 60 + i * 20).toFixed(0)})`); }); } },
 { build() { return `${W(0, -150, 'pop', null, `<g class="bm">${bookmark}</g>`)}${W(270, -230, 'pop', 'mostrar', `<g transform="scale(.4)">${apple(true)}</g>`)}${L(0, 140, 'SALVA PRA MOSTRAR', 'salva', '#FFC93C', 50)}${L(0, 250, 'PRA ALGUÉM!', 'alguém', '#FF5A5F', 50, '#fff')}${follow(0.7)}`; },
   update(lt, r) { q(r, '.bm').setAttribute('transform', `translate(0 ${Math.sin(lt * 3) * 12}) rotate(${Math.sin(lt * 2) * 4})`); } },
];
