SCENES.abacaxi = [
 { build() { return `${W(0, 30, 'pop', null, `<g class="pa"><g transform="scale(1.15)">${pineapple()}</g></g>`)}${W(-280, -60, 'pop', 'queimar', `<g transform="scale(.7)">${flame('fl')}</g>`)}${W(280, -20, 'pop', 'queimar', `<g transform="scale(.6)">${flame('fl')}</g>`)}
   ${qmark(270, -260, 'abacaxi', '#FFC93C', 190, 12)}${L(0, 340, 'QUEIMA A BOCA?', 'queimar', '#FF5A5F', 54, '#fff')}`; },
   update(lt, r) { q(r, '.pa').setAttribute('transform', `rotate(${Math.sin(lt * 3) * 5})`); qa(r, '.fl').forEach((f, i) => f.setAttribute('transform', `scale(${1 + .1 * Math.sin(lt * 13 + i)},${1 + .14 * Math.sin(lt * 10 + i)})`)); } },
 { build() { return `${W(-200, -40, 'left', null, `<g transform="scale(.8)">${pineapple()}</g>`)}${W(220, -40, 'pop', 'enzima', `<g transform="scale(2)">${enzyme()}</g>`)}${L(220, 120, 'ENZIMA', 'enzima', '#7be07b', 46)}
   ${big(0, -300, 'BROMELINA', 'bromelina', '#FFC93C', 92)}`; },
   update(lt, r) { pacUpd(lt, r, 6); } },
 { build() { let ch = ''; const cols = ['#ff7a85', '#ffc93c', '#7fd3ff', '#b58cff', '#7be07b', '#ff9f43']; for (let i = 0; i < 8; i++) { const x = -350 + i * 100; ch += `<g class="${i < 4 ? 'chL' : 'chR'}"><line x1="${x}" y1="0" x2="${x + 100}" y2="0" stroke="#fff" stroke-width="${i == 3 ? 0 : 10}"/><circle cx="${x}" cy="0" r="38" fill="${cols[i % 6]}" stroke="${OLD}" stroke-width="6"/></g>`; }
   return `${W(0, -230, 'fade', null, `<g>${ch}</g>`)}${L(0, -350, 'QUEBRA PROTEÍNAS', 'quebra', '#fff', 46)}${W(0, -120, 'pop', 'quebra', `<g transform="scale(.9)">${scissors()}</g>`)}
   ${W(0, 140, 'up', 'língua', `<g transform="scale(.85)">${tongue()}</g>`)}${L(0, 360, 'LÍNGUA = PROTEÍNA', 'feita', '#FFC93C', 50)}`; },
   update(lt, r, cue) { const s = eo(clamp((lt - cue('quebra')) / .5)) * 40; q(r, '.chL') && qa(r, '.chL').forEach(e => e.setAttribute('transform', `translate(${-s} 0)`)); qa(r, '.chR').forEach(e => e.setAttribute('transform', `translate(${s} 0)`)); } },
 { build() { return `${W(0, 60, 'pop', null, `<g transform="scale(1.1)">${tongue()}<g class="bites">${[[-70, -10], [60, 40], [-20, 110], [90, -50]].map(([x, y], i) => `<circle class="bt" data-i="${i}" cx="${x}" cy="${y}" r="22" fill="#b8405a" opacity="0"/>`).join('')}</g></g>`)}
   ${[[-120, 20], [110, 80], [0, 170]].map(([x, y], i) => W(x, y, 'pop', 'tentando', `<g class="pm" data-i="${i}"><g transform="scale(.8)">${enzyme()}</g></g>`)).join('')}
   ${W(-260, -260, 'left', null, `<g transform="scale(.55)">${pineapple()}</g>`)}${L(110, -300, 'TE DIGERINDO!', 'digerir', '#FF5A5F', 54, '#fff')}`; },
   update(lt, r, cue) { pacUpd(lt, r, 10); qa(r, '.pm').forEach(e => { const i = +e.dataset.i; e.setAttribute('transform', `translate(${Math.sin(lt * 2 + i * 2) * 40} ${Math.cos(lt * 1.6 + i) * 25})`); });
     qa(r, '.bt').forEach(e => { const i = +e.dataset.i; e.setAttribute('opacity', clamp((lt - cue('tentando') - .6 - i * .5) / .3) * .55); }); } },
 { build() { return `${W(-220, -140, 'left', null, `<g transform="scale(.6)">${tongue()}</g>`)}${W(-220, -140, 'pop', 'regenera', `<g transform="translate(120 -90)">${checkG(.9)}</g>`)}${L(-220, 50, 'SE REGENERA', 'regenera', '#5bd65b', 42)}
   ${W(220, -60, 'pop', 'cozido', `<g transform="scale(.55)">${pan()}<g transform="translate(0 -40) scale(.9)"><ellipse rx="150" ry="44" fill="url(#pineB)" stroke="${OLD}" stroke-width="8"/><ellipse rx="40" ry="12" fill="#fff3b0" stroke="${OLD}" stroke-width="5"/></g><g transform="translate(0 230)">${flame('fl')}</g></g>`)}
   ${L(220, 140, 'COZIDO', 'cozido', '#FFC93C', 46)}${W(0, 280, 'pop', 'calor', `<g transform="scale(1.2)">${enzyme()}</g>`)}${W(0, 280, 'pop', 'desativa', bigX(.8))}${L(0, 400, 'CALOR DESATIVA', 'desativa', '#FF5A5F', 40, '#fff')}`; },
   update(lt, r) { pacUpd(lt, r, 7); qa(r, '.fl').forEach((f, i) => f.setAttribute('transform', `scale(${1 + .1 * Math.sin(lt * 13 + i)},${1 + .14 * Math.sin(lt * 10 + i)})`)); } },
 { build() { return `${W(0, -110, 'pop', null, atG)}${W(260, 60, 'pop', 'ama', `<g transform="scale(.5)">${pineapple()}</g>`)}${L(0, 200, 'MARCA O AMIGO!', 'marca', '#FFC93C', 60)}${follow(0.7)}`; },
   update(lt, r) { q(r, '.at').setAttribute('transform', `rotate(${Math.sin(lt * 3) * 6}) scale(${1 + .04 * Math.sin(lt * 5)})`); } },
];
