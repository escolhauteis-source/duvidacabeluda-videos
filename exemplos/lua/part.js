const DEFS4 = `<defs>
 ${rg('moonB', '#fffbe6', '#f3dc8a', '#b08a26')}${rg('craterG', '#b8943a', '#d9bb62', '#fff1b0', .65, .65, .75)}
 ${rg('moonDark', '#7a809e', '#454b6a', '#1c2036')}${rg('craterD', '#2a2f48', '#3a4060', '#6a7090', .65, .65, .75)}
 ${rg('earthB', '#a8e8ff', '#2f8de0', '#0b3a80')}${rg('landG', '#b6f59a', '#46c454', '#1a7a2a')}
 ${rg('sunB', '#fffbe0', '#ffd23c', '#ff8a00')}${rg('probeG', '#ffffff', '#c9d2de', '#5a6478')}${lg('panelG', '#7fc8ff', '#1f4fa0')}
 ${rg('calG', '#ffffff', '#f2f4fa', '#c9cfe0')}${lg('rulerG', '#ffe27a', '#f2a91c')}
 ${rg('lockG', '#ffe9a3', '#ffc93c', '#b07800')}
</defs>`;
const OM = '#5a4200', OE = '#08244f';
let _cid = 0;
// estrelinhas piscando no fundo
const stars = (n, seed = 3) => { const R = rnd(seed * 31 + n); let s = ''; for (let i = 0; i < n; i++) s += `<circle class="st" data-i="${i}" cx="${(R() * 880 - 440).toFixed(0)}" cy="${(R() * 820 - 410).toFixed(0)}" r="${(2.5 + R() * 4).toFixed(1)}" fill="#fff"/>`; return `<g>${s}</g>`; };
const stUpd = (lt, r) => qa(r, '.st').forEach(e => { const i = +e.dataset.i; e.setAttribute('opacity', (.35 + .65 * Math.abs(Math.sin(lt * (1 + i % 3 * .7) + i * 1.3))).toFixed(2)); });
// Lua fofa: mood 'happy' | 'open' | 'wow' | 'sleepy'; dark = lado de lá sem rosto
function moon(mood = 'happy', dark = false) {
  const body = dark ? 'moonDark' : 'moonB', cr = dark ? 'craterD' : 'craterG', ol = dark ? '#0c0e1c' : OM;
  const craters = (dark ? [[-80, -70, 34], [60, -90, 22], [90, 30, 40], [-40, 70, 28], [10, -10, 18], [-100, 20, 16], [40, 100, 18]]
    : [[-95, -60, 22], [90, -75, 16], [100, 55, 26], [-85, 85, 18], [20, 110, 12]]).map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${cr})" stroke="${ol}" stroke-width="4" opacity=".9"/>`).join('');
  let face = '';
  if (!dark) {
    const ey = mood === 'sleepy' ? `<path d="M-74 -12 Q-50 4 -26 -12 M26 -12 Q50 4 74 -12" stroke="${OM}" stroke-width="8" fill="none" stroke-linecap="round"/>`
      : mood === 'happy' ? `<path d="M-74 -8 Q-50 -32 -26 -8 M26 -8 Q50 -32 74 -8" stroke="${OM}" stroke-width="8" fill="none" stroke-linecap="round"/>`
      : `${cuteEye(-50, -14, 26)}${cuteEye(50, -14, 26)}`;
    const mouth = mood === 'wow' ? `<ellipse cx="0" cy="50" rx="18" ry="24" fill="#7a1a1a" stroke="${OM}" stroke-width="6"/>` : smile(38, 22, OM);
    face = `${ey}${mouth}${blush(88, 30, .9)}`;
  }
  return `<g><circle r="150" fill="url(#${body})" stroke="${ol}" stroke-width="9"/>${craters}${face}${shine(-70, -88, 42, 16, -30, dark ? .18 : .5)}${shine(-108, -30, 10, 18, -10, dark ? .12 : .35)}</g>`;
}
// Terra fofa
function earth(face = true, mood = 'open') {
  const id = 'ec' + (_cid++);
  const land = `<path d="M-120 -60 C-90 -110 -30 -100 -20 -60 C-10 -20 -60 0 -50 40 C-40 80 -90 90 -120 40Z" fill="url(#landG)"/>
   <path d="M30 -130 C80 -120 120 -80 110 -40 C100 -10 60 -20 50 10 C40 40 10 30 0 0 C-10 -40 0 -110 30 -130Z" fill="url(#landG)"/>
   <path d="M20 80 C60 70 100 90 90 120 C70 140 30 140 10 120Z" fill="url(#landG)"/>`;
  const ey = mood === 'happy' ? `<path d="M-64 -4 Q-42 -26 -20 -4 M20 -4 Q42 -26 64 -4" stroke="${OE}" stroke-width="8" fill="none" stroke-linecap="round"/>` : `${cuteEye(-42, -8, 24)}${cuteEye(42, -8, 24)}`;
  return `<g><clipPath id="${id}"><circle r="130"/></clipPath><circle r="130" fill="url(#earthB)"/><g clip-path="url(#${id})">${land}</g>
   <circle r="130" fill="none" stroke="${OE}" stroke-width="9"/>${shine(-60, -78, 36, 14, -30, .55)}
   ${face ? `${ey}${smile(40, 18, OE)}${blush(78, 30, .8)}` : ''}</g>`;
}
function sun() {
  let rays = ''; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, x1 = Math.cos(a) * 125, y1 = Math.sin(a) * 125, x2 = Math.cos(a) * 175, y2 = Math.sin(a) * 175; rays += `<line x1="${x1.toFixed(0)}" y1="${y1.toFixed(0)}" x2="${x2.toFixed(0)}" y2="${y2.toFixed(0)}" stroke="#ffb02e" stroke-width="18" stroke-linecap="round"/>`; }
  return `<g><g class="rays">${rays}</g><circle r="110" fill="url(#sunB)" stroke="#a84a00" stroke-width="9"/>${cuteEye(-36, -10, 20)}${cuteEye(36, -10, 20)}${smile(30, 18, '#a84a00')}${blush(66, 24, .7)}${shine(-50, -60, 28, 12, -30, .6)}</g>`;
}
function probe() {
  return `<g><line x1="-40" y1="-80" x2="-110" y2="-200" stroke="#cfd6e2" stroke-width="7"/><line x1="40" y1="-80" x2="120" y2="-190" stroke="#cfd6e2" stroke-width="7"/><line x1="0" y1="-100" x2="0" y2="-230" stroke="#cfd6e2" stroke-width="7"/>
   <circle cx="-110" cy="-200" r="9" fill="#ffd166"/><circle cx="120" cy="-190" r="9" fill="#ffd166"/><circle cx="0" cy="-230" r="9" fill="#ffd166"/>
   <rect x="-250" y="-20" width="140" height="60" rx="8" fill="url(#panelG)" stroke="#0a1a3a" stroke-width="7"/><rect x="110" y="-20" width="140" height="60" rx="8" fill="url(#panelG)" stroke="#0a1a3a" stroke-width="7"/>
   <path d="M-215 -20 L-215 40 M-180 -20 L-180 40 M-145 -20 L-145 40 M145 -20 L145 40 M180 -20 L180 40 M215 -20 L215 40" stroke="#0a1a3a" stroke-width="3" opacity=".6"/>
   <rect x="-110" y="-110" width="220" height="230" rx="80" fill="url(#probeG)" stroke="#1a2030" stroke-width="9"/>${shine(-55, -60, 18, 46, 0, .7)}
   <circle cx="0" cy="10" r="46" fill="#1a2030"/><circle cx="0" cy="10" r="30" fill="#3a6bff"/><circle cx="10" cy="0" r="10" fill="#fff"/>
   <circle class="flash" cx="0" cy="10" r="90" fill="#fff" opacity="0"/></g>`;
}
const flashUpd = (lt, r, t0) => { const p = ((lt - t0) % 1.1 + 1.1) % 1.1; q(r, '.flash').setAttribute('opacity', lt > t0 ? (Math.max(0, 1 - p * 5) * .9).toFixed(2) : 0); };
const calendar = n => `<g><rect x="-150" y="-160" width="300" height="320" rx="30" fill="url(#calG)" stroke="#14213D" stroke-width="9" filter="url(#sh)"/>
  <path d="M-150 -100 L-150 -130 Q-150 -160 -120 -160 L120 -160 Q150 -160 150 -130 L150 -100Z" fill="#FF5A5F" stroke="#14213D" stroke-width="9"/>
  <rect x="-90" y="-190" width="20" height="60" rx="10" fill="#14213D"/><rect x="70" y="-190" width="20" height="60" rx="10" fill="#14213D"/>
  <text y="80" text-anchor="middle" font-family="Archivo Black" font-size="170" fill="#14213D">${n}</text><text y="138" text-anchor="middle" font-family="Archivo Black" font-size="40" fill="#FF5A5F">DIAS</text></g>`;
const padlock = `<g><path d="M-60 -30 L-60 -90 A60 60 0 0 1 60 -90 L60 -30" stroke="#8a93a8" stroke-width="26" fill="none"/><path d="M-60 -30 L-60 -90 A60 60 0 0 1 60 -90 L60 -30" stroke="#2a2f3c" stroke-width="8" fill="none" opacity=".5"/>
  <rect x="-100" y="-40" width="200" height="160" rx="30" fill="url(#lockG)" stroke="#5a3a00" stroke-width="9" filter="url(#sh)"/>${shine(-55, -10, 26, 10, 0, .7)}
  <circle cx="0" cy="30" r="20" fill="#5a3a00"/><rect x="-9" y="30" width="18" height="50" rx="9" fill="#5a3a00"/></g>`;
const clock = `<g><circle r="170" fill="url(#calG)" stroke="#14213D" stroke-width="12" filter="url(#sh)"/>${shine(-70, -100, 40, 14, -30, .9)}
  ${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<line x1="${(Math.cos(a) * 130).toFixed(0)}" y1="${(Math.sin(a) * 130).toFixed(0)}" x2="${(Math.cos(a) * 150).toFixed(0)}" y2="${(Math.sin(a) * 150).toFixed(0)}" stroke="#14213D" stroke-width="${i % 3 ? 6 : 12}" stroke-linecap="round"/>`; }).join('')}
  <line class="hH" x1="0" y1="0" x2="0" y2="-80" stroke="#14213D" stroke-width="16" stroke-linecap="round"/><line class="hM" x1="0" y1="0" x2="0" y2="-120" stroke="#FF5A5F" stroke-width="10" stroke-linecap="round"/><circle r="16" fill="#14213D"/></g>`;
const ruler = `<g><rect x="-260" y="-40" width="520" height="80" rx="12" fill="url(#rulerG)" stroke="#7a4a00" stroke-width="8" filter="url(#sh)"/>
  ${Array.from({ length: 21 }, (_, i) => `<line x1="${-240 + i * 24}" y1="-40" x2="${-240 + i * 24}" y2="${i % 5 ? -15 : 0}" stroke="#7a4a00" stroke-width="5"/>`).join('')}${shine(-150, 20, 80, 8, 0, .5)}</g>`;
const wave = (cls, y, col = '#7fd3ff') => `<path class="${cls}" d="" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round" data-y="${y}"/>`;
const waveUpd = (lt, r, cls, x0, x1, a = 18) => qa(r, '.' + cls).forEach(p => { const y0 = +p.dataset.y; let d = ''; for (let i = 0; i <= 40; i++) { const x = x0 + (x1 - x0) * i / 40; d += (i ? 'L' : 'M') + x.toFixed(0) + ' ' + (y0 + Math.sin(i / 40 * Math.PI * 4 - lt * 4) * a).toFixed(1); } p.setAttribute('d', d); });

SCENES.lua = [
 // 0 gancho
 { build() { return `${stars(26, 1)}${W(40, -30, 'pop', null, `<g transform="scale(1.25)">${moon('open')}</g>`)}${W(-250, 250, 'up', 'gente', `<g class="eB" transform="scale(.6)">${earth(true, 'open')}</g>`)}
   ${qmark(330, -110, 'lado', '#FFC93C', 170, 12)}${L(0, -360, 'SEMPRE O MESMO LADO?', 'lado', '#FFC93C', 50)}`; },
   update(lt, r) { stUpd(lt, r); q(r, '.eB').setAttribute('transform', `scale(.6) rotate(${Math.sin(lt * 2) * 6})`); } },
 // 1 ela gira, sim
 { build() { return `${stars(22, 2)}<ellipse cx="0" cy="-10" rx="270" ry="270" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="14 18" opacity=".45"/>
   ${W(0, -10, 'pop', null, `<g transform="scale(.8)">${earth(true, 'open')}</g>`)}${W(0, -10, 'fade', null, `<g class="orb"><g transform="scale(.42)">${moon('happy')}</g></g>`)}
   ${L(-230, -360, 'NÃO GIRA?', 'parece', '#7c8cff', 44, '#fff')}${L(230, -360, 'GIRA SIM!', 'sim', '#FFC93C', 44)}${L(0, 370, '1 VOLTA = 1 GIRO', 'rodear', '#4dd8ff', 50)}`; },
   update(lt, r) { stUpd(lt, r); const a = lt * 0.9 - 1.2, x = Math.cos(a) * 270, y = Math.sin(a) * 270; q(r, '.orb').setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a * 180 / Math.PI + 90).toFixed(1)})`); } },
 // 2 vinte e sete dias
 { build() { return `${stars(18, 3)}${W(0, -60, 'pop', 'vinte', calendar(27))}
   ${W(-270, 230, 'left', 'duas', `<g transform="scale(.42)">${moon('open')}</g>`)}${W(270, 230, 'right', 'duas', `<g transform="scale(.48)">${earth(true, 'happy')}</g>`)}
   ${L(-230, -330, 'GIRO', 'dias', '#FFC93C', 46)}${L(230, -330, 'VOLTA', 'dias', '#4dd8ff', 46)}${big(0, 250, '=', 'duas', '#fff', 120)}${L(0, 370, 'SEMPRE A MESMA CARA', 'cara', '#FF6BCB', 46, '#fff')}`; },
   update(lt, r) { stUpd(lt, r); } },
 // 3 gravidade estica a Lua
 { build() { return `${stars(16, 4)}${W(-260, 0, 'pop', null, `<g transform="scale(.9)">${earth(true, 'open')}</g>`)}${W(200, 0, 'pop', null, `<g class="str"><g transform="scale(.8)">${moon('wow')}</g></g>`)}
   ${W(-30, 0, 'fade', 'gravidade', `<g class="pull">${arrowR(140, -170, -60, -170, '#ff6bcb')}${arrowR(140, 170, -60, 170, '#ff6bcb')}</g>`)}
   ${L(-260, -330, 'GRAVIDADE', 'gravidade', '#FF6BCB', 44, '#fff')}${L(240, -330, 'COINCIDÊNCIA?', 'coincidência', '#7c8cff', 38, '#fff')}${L(200, 290, 'CALOMBO!', 'calombo', '#FFC93C', 52)}`; },
   update(lt, r, cue) { stUpd(lt, r); const p = eo((lt - cue('esticou')) / .9), s = 1 + .28 * p; q(r, '.str').setAttribute('transform', `scale(${s.toFixed(3)} ${(1 / Math.sqrt(s)).toFixed(3)})`); q(r, '.pull').setAttribute('transform', `translate(${(Math.sin(lt * 6) * 10).toFixed(1)} 0)`); } },
 // 4 freio
 { build() { return `${stars(18, 5)}${W(0, -10, 'pop', null, `<g class="spin"><g transform="scale(1.05)">${moon('open')}</g></g>`)}
   <path class="spinArr" d="M-220 -120 A250 250 0 0 1 -120 -220" stroke="#4dd8ff" stroke-width="16" fill="none" stroke-linecap="round"/>
   ${L(0, -360, 'FREIO!', 'freio', '#FF5A5F', 56, '#fff')}${L(0, 330, 'GIRANDO MAIS DEVAGAR', 'girando', '#FFC93C', 46)}`; },
   update(lt, r, cue) { stUpd(lt, r); const t0 = cue('freio'); const ang = lt < t0 ? lt * 220 : t0 * 220 + 220 * (1 - Math.exp(-(lt - t0) * 1.2)) / 1.2; q(r, '.spin').setAttribute('transform', `rotate(${ang.toFixed(1)})`); q(r, '.spinArr').setAttribute('transform', `rotate(${(ang * .5).toFixed(1)})`); } },
 // 5 travamento de maré
 { build() { return `${stars(18, 6)}${W(-240, -30, 'pop', null, `<g transform="scale(.85)">${earth(true, 'happy')}</g>`)}${W(240, -30, 'pop', null, `<g transform="scale(.7)">${moon('happy')}</g>`)}
   <line x1="-130" y1="-30" x2="135" y2="-30" stroke="#fff" stroke-width="8" stroke-dasharray="16 14" opacity=".6"/>
   ${W(0, -40, 'pop', 'travou', `<g class="lk">${padlock}</g>`)}${L(0, -330, 'TRAVOU!', 'travou', '#FFC93C', 54)}${L(0, 300, 'TRAVAMENTO DE MARÉ', 'travamento', '#4dd8ff', 50)}`; },
   update(lt, r, cue) { stUpd(lt, r); const p = lt - cue('travou'); q(r, '.lk').setAttribute('transform', `rotate(${(Math.sin(p * 18) * 10 * Math.exp(-Math.max(0, p) * 3)).toFixed(1)})`); } },
 // 6 chamada do meio
 { build() { return `${stars(22, 7)}${W(0, -40, 'pop', null, `<g transform="scale(.95)">${shadow(150, 230)}<g class="bob">${moon('happy')}</g></g>`)}
   ${W(0, -320, 'pop', 'segue', `<g transform="scale(.55)">${atG}</g>`)}${L(0, 250, 'CURTE CURIOSIDADES?', 'curte', '#FFC93C', 46)}${follow(0.7)}`; },
   update(lt, r) { stUpd(lt, r); q(r, '.bob').setAttribute('transform', `translate(0 ${(Math.sin(lt * 3) * 12).toFixed(1)})`); const a = q(r, '.at'); if (a) a.setAttribute('transform', `rotate(${(Math.sin(lt * 3) * 8).toFixed(1)})`); } },
 // 7 lado escuro?
 { build() { return `${stars(30, 8)}${W(0, -20, 'pop', null, `<g transform="scale(1.2)">${moon('open', true)}</g>`)}
   ${L(0, -360, 'LADO ESCURO?', 'escuro', '#7c8cff', 54, '#fff')}${W(0, -20, 'pop', 'não', `<g transform="scale(1.3)">${bigX()}</g>`)}${L(0, 330, 'NÃO É ESCURO!', 'não', '#FFC93C', 52)}`; },
   update(lt, r) { stUpd(lt, r); } },
 // 8 lua nova
 { build() { return `${stars(14, 9)}${W(-300, -230, 'pop', null, `<g class="sunR" transform="scale(.75)">${sun()}</g>`)}
   <g class="beams" stroke="#ffe27a" stroke-width="8" stroke-linecap="round" opacity=".6"><line x1="-190" y1="-160" x2="-110" y2="-60"/><line x1="-220" y1="-110" x2="-130" y2="-10"/><line x1="-160" y1="-200" x2="-70" y2="-110"/></g>
   ${W(0, 0, 'pop', null, `<g transform="scale(.85)"><circle r="150" fill="url(#moonDark)" stroke="#0c0e1c" stroke-width="9"/><path class="litH" d="M0 -150 A150 150 0 0 0 0 150 A150 150 0 0 1 0 -150Z" fill="url(#moonB)"/>${shine(-80, -80, 30, 14, -30, .5)}</g>`)}
   ${W(300, 220, 'pop', 'nova', `<g transform="scale(.55)">${earth(true, 'open')}</g>`)}
   ${L(-230, 140, 'LADO DE LÁ', 'recebe', '#FFC93C', 40)}${L(0, -360, 'RECEBE LUZ DO SOL', 'luz', '#FFC93C', 48)}${L(0, 370, 'NA LUA NOVA: TODO ACESO', 'nova', '#4dd8ff', 42)}`; },
   update(lt, r, cue) { stUpd(lt, r); const p = eo((lt - cue('iluminado')) / .8); q(r, '.litH').setAttribute('d', `M0 -150 A150 150 0 0 0 0 150 A${(150 * (1 - p) + .5).toFixed(1)} 150 0 0 1 0 -150Z`); q(r, '.sunR').setAttribute('transform', `scale(.75) rotate(${(lt * 20).toFixed(1)})`); q(r, '.beams').setAttribute('opacity', (.4 + .3 * Math.sin(lt * 5)).toFixed(2)); } },
 // 9 Luna 3, 1959
 { build() { return `${stars(22, 10)}${W(-310, 260, 'pop', null, `<g transform="scale(.75)">${moon('open', true)}</g>`)}${W(60, -60, 'right', null, `<g class="pr"><g transform="scale(.95) rotate(12)">${probe()}</g></g>`)}
   ${big(0, -300, '1959', 'mil', '#FFC93C', 150)}${L(150, 220, 'SONDA LUNA 3', 'luna', '#FF5A5F', 46, '#fff')}${L(140, 330, 'PRIMEIRAS FOTOS', 'fotos', '#4dd8ff', 44)}`; },
   update(lt, r, cue) { stUpd(lt, r); flashUpd(lt, r, cue('fotos')); q(r, '.pr').setAttribute('transform', `translate(0 ${(Math.sin(lt * 2) * 14).toFixed(1)})`); } },
 // 10 balança: 59%
 { build() { return `${stars(20, 11)}${W(0, -70, 'pop', null, `<g class="wob"><g transform="scale(1.05)">${moon('happy')}</g></g>`)}
   ${L(0, -370, 'A LUA BALANÇA', 'balança', '#7c8cff', 48, '#fff')}${big(0, 300, '59%', 'cinquenta', '#FFC93C', 170)}${L(0, 370, 'DÁ PRA VER DAQUI', 'daqui', '#4dd8ff', 40)}`; },
   update(lt, r, cue) { stUpd(lt, r); const a = Math.sin(lt * 2.4) * 12 * clamp((lt - cue('balança') + .3) / .5); q(r, '.wob').setAttribute('transform', `rotate(${a.toFixed(1)}) translate(${(a * 2).toFixed(1)} 0)`); } },
 // 11 se afasta 4 cm por ano
 { build() { return `${stars(20, 12)}${W(-280, -80, 'pop', null, `<g transform="scale(.85)">${earth(true, 'open')}</g>`)}${W(150, -80, 'pop', null, `<g class="away"><g transform="scale(.6)">${moon('happy')}</g></g>`)}
   ${W(0, 170, 'up', 'quase', ruler)}${big(0, 330, '~4 CM POR ANO', 'quatro', '#FFC93C', 80)}${L(0, -360, 'SE AFASTANDO!', 'afasta', '#FF6BCB', 50, '#fff')}`; },
   update(lt, r) { stUpd(lt, r); q(r, '.away').setAttribute('transform', `translate(${(Math.min(lt * 22, 150)).toFixed(1)} ${(Math.sin(lt * 2) * 8).toFixed(1)})`); } },
 // 12 marés freiam a Terra
 { build() { return `${stars(14, 13)}${W(0, -60, 'pop', null, `<g class="eSpin"><g transform="scale(1.3)">${earth(true, 'happy')}</g></g>`)}
   ${W(0, 0, 'fade', 'marés', `${wave('wv', 170)}${wave('wv', 215, '#4dd8ff')}`)}${L(0, -370, 'MARÉS = FREIO', 'freiam', '#FF5A5F', 48, '#fff')}${L(0, 330, 'DIAS UM TIQUINHO MAIS LONGOS', 'deixando', '#FFC93C', 38)}`; },
   update(lt, r) { stUpd(lt, r); waveUpd(lt, r, 'wv', -330, 330, 16); q(r, '.eSpin').setAttribute('transform', `rotate(${(Math.sin(lt * 1.5) * 8).toFixed(1)})`); } },
 // 13 dia com mais de 24 horas
 { build() { return `${stars(18, 14)}${W(0, -60, 'pop', null, clock)}${big(0, 260, '+ DE 24 HORAS', 'vinte', '#FFC93C', 96)}${L(0, -370, 'FUTURO DISTANTE', 'futuro', '#7c8cff', 46, '#fff')}`; },
   update(lt, r) { stUpd(lt, r); q(r, '.hM').setAttribute('transform', `rotate(${(lt * 360).toFixed(1)})`); q(r, '.hH').setAttribute('transform', `rotate(${(lt * 30).toFixed(1)})`); } },
 // 14 CTA final
 { build() { return `${stars(20, 15)}${W(0, -150, 'pop', null, `<g transform="scale(.85)">${ctaBubble}</g>`)}${W(-250, 160, 'pop', 'sabia', `<g transform="scale(.55)">${moon('open')}</g>`)}
   ${L(130, 140, 'COMENTA AÍ!', 'comenta', '#FFC93C', 52)}${L(130, 240, 'VOCÊ SABIA?', 'sabia', '#4dd8ff', 44)}${follow(0.7)}`; },
   update(lt, r) { stUpd(lt, r); dotsUpd(lt, r); } },
];
