const DEFS4 = `<defs>
 ${rg('catB', '#ffd29a', '#f29a3c', '#a8520f')}${rg('catBelly', '#fffaf0', '#ffe9cc', '#e9c79c')}${rg('catEarIn', '#ffc2cf', '#ff8fa8', '#d65a7a')}
 ${rg('throatG', '#ffe1e8', '#ff9fb4', '#c24a68')}${rg('foldG', '#ffb3c4', '#e8607a', '#9a2a44')}${rg('padG', '#fff4d0', '#ffd27a', '#c98a00')}
 ${rg('bandG', '#fff1d6', '#f5cf95', '#c9965a')}
</defs>`;
const OC = '#3a1a06';
// gato fofo com volume: corpo, cabeça, orelhas, rabo; eyes: 'open' | 'happy' | 'worried'
function cat3(eyes = 'happy') {
  const ey = eyes === 'open' ? `${cuteEye(-52, -135, 24)}${cuteEye(52, -135, 24)}`
    : eyes === 'happy' ? `<path d="M-78 -132 Q-52 -156 -26 -132 M26 -132 Q52 -156 78 -132" stroke="${OC}" stroke-width="9" fill="none" stroke-linecap="round"/>`
    : `${cuteEye(-52, -128, 22, -3)}${cuteEye(52, -128, 22, 3)}<path d="M-84 -168 L-30 -158 M84 -168 L30 -158" stroke="${OC}" stroke-width="8" stroke-linecap="round"/>`;
  const mouth = eyes === 'worried' ? `<path d="M-16 -70 Q0 -82 16 -70" stroke="${OC}" stroke-width="6" fill="none" stroke-linecap="round"/>`
    : `<path d="M-22 -80 Q-11 -66 0 -80 Q11 -66 22 -80" stroke="${OC}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  return `<g>${shadow(180, 225)}
   <path class="catTail" d="M120 170 C260 160 280 40 220 -10" stroke="${OC}" stroke-width="46" fill="none" stroke-linecap="round"/><path class="catTail2" d="M120 170 C260 160 280 40 220 -10" stroke="url(#catB)" stroke-width="30" fill="none" stroke-linecap="round"/>
   <path d="M-150 120 C-170 0 -100 -60 0 -60 C100 -60 170 0 150 120 C140 210 80 230 0 230 C-80 230 -140 210 -150 120Z" fill="url(#catB)" stroke="${OC}" stroke-width="8"/>
   <path d="M-70 60 C-80 160 -40 210 0 210 C40 210 80 160 70 60 C60 10 -60 10 -70 60Z" fill="url(#catBelly)"/>
   <ellipse cx="-70" cy="215" rx="48" ry="26" fill="url(#catBelly)" stroke="${OC}" stroke-width="7"/><ellipse cx="70" cy="215" rx="48" ry="26" fill="url(#catBelly)" stroke="${OC}" stroke-width="7"/>
   <g class="catHead">
    <path d="M-150 -230 L-130 -330 L-60 -260Z M150 -230 L130 -330 L60 -260Z" fill="url(#catB)" stroke="${OC}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M-132 -250 L-122 -305 L-82 -268Z M132 -250 L122 -305 L82 -268Z" fill="url(#catEarIn)"/>
    <ellipse cx="0" cy="-150" rx="160" ry="125" fill="url(#catB)" stroke="${OC}" stroke-width="9"/>
    <path d="M-30 -270 L-20 -230 M0 -275 L0 -232 M30 -270 L20 -230" stroke="#c06a1c" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="0" cy="-90" rx="62" ry="42" fill="url(#catBelly)"/>
    ${ey}<path d="M-14 -104 L14 -104 L0 -88Z" fill="#ff7a95" stroke="${OC}" stroke-width="5" stroke-linejoin="round"/>${mouth}
    <path d="M-60 -95 L-150 -110 M-60 -82 L-150 -78 M60 -95 L150 -110 M60 -82 L150 -78" stroke="${OC}" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    ${blush(95, -98, 1)}${shine(-80, -220, 34, 13, -20, .4)}</g>
   ${shine(-95, 40, 18, 40, 10, .3)}</g>`;
}
// ondas de vibração (RRRR)
const purrWaves = (n = 3) => `<g>${Array.from({ length: n }, (_, i) => `<path class="pw" data-i="${i}" d="M0 -60 Q30 0 0 60" stroke="#ffd166" stroke-width="12" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
const pwUpd = (lt, r) => qa(r, '.pw').forEach(e => { const i = +e.dataset.i, p = (lt * 1.6 + i / 3) % 1; e.setAttribute('transform', `translate(${p * 120} 0) scale(${.6 + p * .8})`); e.setAttribute('opacity', (1 - p).toFixed(2)); });
// pregas vocais vistas de cima, com almofadinhas opcionais
function folds(pads = false) {
  return `<g><ellipse rx="230" ry="190" fill="url(#throatG)" stroke="#7a1a30" stroke-width="9"/>${shine(-110, -110, 44, 16, -25, .5)}
   <ellipse rx="150" ry="150" fill="#3a0a16"/>
   <g class="fL"><path d="M-150 -120 C-60 -90 -20 -40 -12 0 C-20 40 -60 90 -150 120 C-170 60 -170 -60 -150 -120Z" fill="url(#foldG)" stroke="#5a0a20" stroke-width="7"/>${pads ? `<ellipse cx="-50" cy="0" rx="26" ry="46" fill="url(#padG)" stroke="#8a5a00" stroke-width="5"/>` : ''}</g>
   <g class="fR"><path d="M150 -120 C60 -90 20 -40 12 0 C20 40 60 90 150 120 C170 60 170 -60 150 -120Z" fill="url(#foldG)" stroke="#5a0a20" stroke-width="7"/>${pads ? `<ellipse cx="50" cy="0" rx="26" ry="46" fill="url(#padG)" stroke="#8a5a00" stroke-width="5"/>` : ''}</g></g>`;
}
const foldUpd = (lt, r, sp = 22, amp = 9) => { const o = Math.abs(Math.sin(lt * sp)) * amp; q(r, '.fL').setAttribute('transform', `translate(${-o} 0)`); q(r, '.fR').setAttribute('transform', `translate(${o} 0)`); };
const bandAid = `<g transform="rotate(-30)"><rect x="-80" y="-26" width="160" height="52" rx="26" fill="url(#bandG)" stroke="#8a5a2a" stroke-width="6"/><rect x="-28" y="-22" width="56" height="44" rx="8" fill="#e8c28a"/>${[-14, 0, 14].map(x => `<circle cx="${x}" cy="-8" r="3" fill="#b8884a"/><circle cx="${x}" cy="8" r="3" fill="#b8884a"/>`).join('')}</g>`;
SCENES.gato = [
 { build() { return `${W(0, 90, 'pop', null, `<g transform="scale(.95)">${cat3('happy')}</g>`)}${W(230, -170, 'fade', null, purrWaves())}${W(-230, -170, 'fade', null, `<g transform="scale(-1 1)">${purrWaves()}</g>`)}
   ${qmark(-300, -300, 'ronrona', '#FFC93C', 170, -14)}${L(0, -360, 'RRRRRR...', null, '#ffd166', 50)}${L(0, 370, 'RONRONA?', 'ronrona', '#FFC93C', 56)}`; },
   update(lt, r) { pwUpd(lt, r); q(r, '.catHead').setAttribute('transform', `rotate(${Math.sin(lt * 2) * 4} 0 -60)`); } },
 { build() { return `${W(0, 110, 'pop', null, `<g transform="scale(.85)">${cat3('open')}</g>`)}
   ${W(0, 112, 'pop', 'garganta', `<g><circle class="glow" r="70" fill="#ff6bcb" opacity=".35"/><circle r="34" fill="url(#throatG)" stroke="#7a1a30" stroke-width="6"/></g>`)}
   ${W(200, -40, 'pop', 'laringe', arrowR(90, -80, -130, 130, '#fff'))}${L(240, -170, 'LARINGE', 'laringe', '#FF6BCB', 46, '#fff')}${L(0, 380, 'PREGAS VOCAIS', 'pregas', '#FFC93C', 52)}`; },
   update(lt, r) { const g = q(r, '.glow'); g.setAttribute('transform', `scale(${1 + .25 * Math.sin(lt * 8)})`); } },
 { build() { return `${W(0, 20, 'pop', null, `<g transform="scale(1.05)">${folds(false)}</g>`)}
   ${W(-330, 0, 'pop', 'puxa', `<g class="arrIn">${arrowR(0, -90, 0, 90, '#7fd3ff')}</g>`)}${W(330, 0, 'pop', 'solta', `<g class="arrOut">${arrowR(0, 90, 0, -90, '#ffd166')}</g>`)}
   ${L(-260, -300, 'PUXA O AR', 'puxa', '#7fd3ff', 40)}${L(260, -300, 'SOLTA O AR', 'solta', '#ffd166', 40)}${L(0, 370, 'VIBRAM RAPIDINHO!', 'vibrarem', '#FF6BCB', 50, '#fff')}`; },
   update(lt, r, cue) { foldUpd(lt, r, clamp((lt - cue('vibrarem') + .2) / .4) * 22 + 2, 10); const a = (lt * 90) % 40; q(r, '.arrIn').setAttribute('transform', `translate(0 ${a - 20})`); q(r, '.arrOut').setAttribute('transform', `translate(0 ${20 - a})`); } },
 { build() { return `${W(0, -120, 'pop', null, `<g transform="scale(.8)">${folds(true)}</g>`)}${W(-250, -310, 'pop', 'almofadinhas', `<g transform="scale(.6)">${arrowR(-40, -60, 60, 60, '#ffd166')}</g>`)}${L(-200, -360, 'ALMOFADINHAS', 'almofadinhas', '#ffd166', 38)}
   <path class="wave" d="" fill="none" stroke="#FF6BCB" stroke-width="12" stroke-linecap="round"/>
   ${big(0, 270, '25', 'vinte', '#FFC93C', 150)}${L(0, 370, 'VIBRAÇÕES POR SEGUNDO', 'vibrações', '#fff', 38)}`; },
   update(lt, r, cue) { foldUpd(lt, r, 20, 6); const a = 40 * clamp((lt - cue('grave')) / .4); let d = ''; for (let i = 0; i <= 80; i++) { const x = -400 + i * 10; d += (i ? 'L' : 'M') + x + ' ' + (130 + Math.sin(i / 80 * Math.PI * 6 - lt * 8) * a).toFixed(1); } q(r, '.wave').setAttribute('d', d); } },
 { build() { return `${W(-20, 110, 'pop', null, `<g transform="scale(.8)">${cat3('worried')}</g>`)}${W(150, 140, 'pop', 'machucado', bandAid)}
   ${W(-310, -250, 'pop', 'ronronar', `<g transform="scale(1.3)">${heart('#ff4d6d')}</g>`)}${W(-310, -250, 'pop', 'felicidade', `<g transform="scale(.55)">${bigX()}</g>`)}
   ${L(160, -330, 'NERVOSO', 'nervoso', '#FF5A5F', 46, '#fff')}${L(160, -230, 'MACHUCADO', 'machucado', '#7fd3ff', 46)}${L(0, 380, 'NEM SEMPRE É FELICIDADE', 'felicidade', '#FFC93C', 38)}`; },
   update(lt, r) { q(r, '.catHead').setAttribute('transform', `translate(${Math.sin(lt * 30) * 2} 0)`); } },
 { build() { return `${W(0, -130, 'pop', null, `<g transform="scale(.9)">${atG}</g>`)}${W(310, -40, 'pop', 'gato', `<g transform="scale(.35)">${cat3('happy')}</g>`)}${L(0, 160, 'MARCA O AMIGO', 'marca', '#FFC93C', 54)}${L(0, 260, 'QUE AMA GATO!', 'ama', '#FF6BCB', 50, '#fff')}${follow(0.7)}`; },
   update(lt, r) { const a = q(r, '.at'); a.setAttribute('transform', `rotate(${Math.sin(lt * 3) * 8})`); } },
];
