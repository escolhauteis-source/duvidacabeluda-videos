const ffUpd = (lt, r, sel, rate = 3, ph = 0) => { const g = q(r, sel); if (!g) return; const b = .35 + .65 * Math.max(0, Math.sin(lt * rate + ph)) ** 2;
  qa(g, '.glowCore').forEach(e => e.setAttribute('opacity', b)); qa(g, '.halo').forEach(e => e.setAttribute('opacity', .15 + .55 * b));
  qa(g, '.wingA').forEach(e => e.setAttribute('transform', `rotate(${-25 + Math.sin(lt * 40 + ph) * 12} 10 -70)`)); qa(g, '.wingB').forEach(e => e.setAttribute('transform', `rotate(${15 - Math.sin(lt * 40 + ph) * 12} 50 -60)`)); };
SCENES.vagalume = [
 { build() { return `${sparkles(16)}${W(0, 40, 'pop', null, `<g class="f1"><g transform="scale(1.3)">${firefly()}</g></g>`)}${qmark(-280, -270, 'brilha', '#e9ff7a', 190, -14)}${L(0, 340, 'POR QUE BRILHA?', 'brilha', '#e9ff7a', 52)}`; },
   update(lt, r) { spkUpd(lt, r); ffUpd(lt, r, '.f1', 3); q(r, '.f1').setAttribute('transform', `translate(${Math.sin(lt * 1.3) * 30} ${Math.sin(lt * 2.1) * 25})`); } },
 { build() { return `${sparkles(10)}${W(30, 0, 'pop', null, `<g class="f1"><g transform="scale(1.55)">${firefly()}</g></g>`)}${W(-200, 230, 'pop', 'lanterna', `<g>${arrowR(0, 60, 0, -60, '#e9ff7a')}</g>`)}${L(-120, 340, 'LANTERNA NA BARRIGA', 'lanterna', '#e9ff7a', 46)}`; },
   update(lt, r) { spkUpd(lt, r); ffUpd(lt, r, '.f1', 2.4); } },
 { build() { return `${L(-150, -330, 'LUCIFERINA', 'luciferina', '#FFC93C', 52)}${big(-150, -210, '+', 'reage', '#fff', 90)}
   ${W(-150, -110, 'pop', 'oxigênio', `<g><circle r="62" fill="url(#blueB)" stroke="#0f2f6a" stroke-width="7" filter="url(#sh)"/>${shine(-20, -25, 18, 9)}<text y="20" text-anchor="middle" font-family="Archivo Black" font-size="54" fill="#fff">O2</text></g>`)}
   ${W(200, -200, 'pop', 'enzima', `<g transform="scale(1.4)">${enzyme()}</g>`)}${L(200, -90, 'ENZIMA', 'enzima', '#7be07b', 40)}
   ${W(0, 30, 'pop', 'vira', `<path d="M-30 0 L30 0 L0 50Z" fill="#fff"/>`)}${W(0, 220, 'pop', 'luz', `<g class="lz"><circle r="170" fill="url(#glowHalo)" opacity=".55"/>${burst(140, '#f4ff8a')}</g>`)}${big(0, 255, 'LUZ!', 'luz', '#14213D', 96)}`; },
   update(lt, r) { pacUpd(lt, r, 7); const z = q(r, '.lz'); z.setAttribute('transform', `rotate(${lt * 25}) scale(${1 + .06 * Math.sin(lt * 6)})`); } },
 { build() { return `${W(0, -190, 'pop', null, `<g class="f1"><g transform="scale(.75)">${firefly()}</g></g>`)}${L(0, -360, 'LUZ FRIA', 'fria', '#7fd3ff', 56)}
   <line x1="-320" y1="260" x2="320" y2="260" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/>
   <rect class="barL" x="-220" y="260" width="160" height="0" rx="14" fill="url(#ffGlow)" stroke="#2a5a00" stroke-width="6"/><rect class="barC" x="60" y="260" width="160" height="0" rx="10" fill="url(#redB)" stroke="#5a0610" stroke-width="6"/>
   ${L(-140, 330, 'LUZ', 'luz', '#e9ff7a', 48)}${L(140, 330, 'CALOR', 'calor', '#FF5A5F', 48, '#fff')}${W(140, 170, 'pop', 'quase', `<g transform="scale(.6)">${snowflake(0, 0, 1)}</g>`)}`; },
   update(lt, r, cue) { ffUpd(lt, r, '.f1', 3); const a = 320 * eo(clamp((lt - cue('luz')) / .8)), c = 22 * eo(clamp((lt - cue('calor')) / .5));
     const L1 = q(r, '.barL'), C = q(r, '.barC'); L1.setAttribute('y', 260 - a); L1.setAttribute('height', a); C.setAttribute('y', 260 - c); C.setAttribute('height', c); } },
 { build() { return `${sparkles(12)}${W(-210, -60, 'left', null, `<g class="fa"><g transform="scale(.7)">${firefly()}</g></g>`)}${W(210, -60, 'right', null, `<g class="fb"><g transform="scale(-.7 .7)">${firefly()}</g></g>`)}
   ${L(0, -320, 'PISCA = CONVERSA', 'conversar', '#e9ff7a', 50)}${L(0, 230, 'CADA ESPÉCIE, UM RITMO', 'ritmo', '#FFC93C', 42)}${W(0, -40, 'pop', 'par', `<g class="hrt" transform="scale(1.4)">${heart('#ff4d6d')}</g>`)}`; },
   update(lt, r) { spkUpd(lt, r); ffUpd(lt, r, '.fa', 7); ffUpd(lt, r, '.fb', 3.2, 1); const h = q(r, '.hrt'); h.setAttribute('transform', `scale(${1.4 + .12 * Math.sin(lt * 8)})`); } },
 { build() { return `${sparkles(10)}${W(0, -90, 'pop', null, ctaBubble)}${W(250, 90, 'pop', 'perto', `<g class="f1"><g transform="scale(.5)">${firefly()}</g></g>`)}${L(0, 230, 'COMENTA AÍ!', 'comenta', '#FFC93C', 64)}${follow(0.7)}`; },
   update(lt, r) { spkUpd(lt, r); dotsUpd(lt, r); ffUpd(lt, r, '.f1', 3); } },
];
