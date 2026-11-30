SCENES.pipoca = [
 { build() { return `${W(0, 20, 'pop', null, `<g class="ks"><g transform="scale(1.5)">${kernel()}</g></g>`)}${qmark(-260, -200, 'milho', '#FFC93C', 200, -14)}${qmark(270, -130, 'estoura', '#FF5A5F', 170, 12)}${L(0, 330, 'MILHO DE PIPOCA', 'milho', '#FFC93C', 52)}`; },
   update(lt, r) { q(r, '.ks').setAttribute('transform', `rotate(${Math.sin(lt * 9) * 4})`); } },
 { build() { return `${W(0, 10, 'pop', null, `<g transform="scale(2)">${kernel(false)}<ellipse cx="0" cy="0" rx="58" ry="72" fill="#fff6d0" stroke="#b86d00" stroke-width="4" stroke-dasharray="10 8"/></g>`)}
   ${W(0, 20, 'pop', 'água', `<g class="drop" transform="scale(1.15)">${dropP('#4fc3ff')}</g>`)}${L(0, -330, 'UM POUQUINHO DE ÁGUA', 'água', '#4fc3ff', 48, '#fff')}${L(0, 340, 'CASCA DURA', 'casca', '#FFC93C', 56)}`; },
   update(lt, r) { const d = q(r, '.drop'); if (d) d.setAttribute('transform', `scale(${1.15 + .05 * Math.sin(lt * 5)}) rotate(${Math.sin(lt * 3) * 6})`); } },
 { build() { return `${W(0, 300, 'pop', 'esquenta', `<g class="fls">${flame('fl')}<g transform="translate(-110 20) scale(.7)">${flame('fl')}</g><g transform="translate(110 20) scale(.7)">${flame('fl')}</g></g>`)}
   ${W(0, 150, 'up', null, pan())}${W(0, 30, 'pop', null, `<g class="ks">${kernel()}</g>`)}
   ${W(-40, -150, 'fade', 'vapor', `<g class="stm" fill="none" stroke="url(#steamG)" stroke-width="16" stroke-linecap="round"><path d="M-40 0 q-25 -40 0 -80 q25 -40 0 -80"/><path d="M40 10 q-25 -40 0 -80 q25 -40 0 -80"/></g>`)}
   ${W(250, -260, 'pop', 'pressão', `<g><circle r="95" fill="#fff" stroke="${OLD}" stroke-width="9" filter="url(#sh)"/><path d="M-66 40 A76 76 0 1 1 66 40" fill="none" stroke="#ffd2d2" stroke-width="14"/><path d="M40 -50 A76 76 0 0 1 66 40" fill="none" stroke="#ff3b3b" stroke-width="14"/><line class="ndl" x1="0" y1="0" x2="0" y2="-66" stroke="#14213D" stroke-width="10" stroke-linecap="round"/><circle r="14" fill="#14213D"/></g>`)}
   ${L(250, -120, 'PRESSÃO', 'pressão', '#FF5A5F', 44, '#fff')}${L(-250, -330, 'VAPOR', 'vapor', '#bfe9ff', 50)}`; },
   update(lt, r, cue) { const k = clamp((lt - cue('esquenta')) / 3); q(r, '.ks').setAttribute('transform', `rotate(${Math.sin(lt * 22) * (1 + 7 * k)}) translate(0 ${-Math.abs(Math.sin(lt * 18)) * 8 * k})`);
     qa(r, '.fl').forEach((f, i) => f.setAttribute('transform', `scale(${1 + .08 * Math.sin(lt * 14 + i)},${1 + .12 * Math.sin(lt * 11 + i * 2)})`));
     q(r, '.stm').setAttribute('transform', `translate(0 ${-((lt * 40) % 30)})`); const p = clamp((lt - cue('pressão')) / 2.2); q(r, '.ndl').setAttribute('transform', `rotate(${-120 + 220 * eo(p) + Math.sin(lt * 30) * 3 * p})`); } },
 { build() { return `${W(-250, 0, 'left', null, `<g transform="scale(1.05)">${thermo2()}</g>`)}${L(-250, 230, '180°C', 'cento', '#FF5A5F', 58, '#fff')}
   <g transform="translate(170 0)"><g class="kk"><g transform="scale(1.2)">${kernel()}</g></g><g class="popd"><g class="bst">${burst(230)}</g><g transform="scale(1.05)">${popcorn()}</g></g></g>
   ${big(170, -260, 'POW!', 'pow', '#FF5A5F', 150)}${L(170, 300, 'A CASCA NÃO AGUENTA', 'aguenta', '#FFC93C', 40)}`; },
   update(lt, r, cue) { const f = .15 + .8 * eo(clamp((lt - cue('cento')) / 1.6)); const m = q(r, '.merc2'); m.setAttribute('y', 110 - 270 * f); m.setAttribute('height', 270 * f);
     const tp = cue('pow') - 0.05, s = clamp((lt - cue('cento')) / 2.5); q(r, '.kk').setAttribute('transform', `rotate(${Math.sin(lt * 30) * 9 * s}) scale(${1 + .12 * s})`);
     q(r, '.kk').setAttribute('opacity', lt < tp ? 1 : 0); const pp = (lt - tp) / .4; q(r, '.popd').setAttribute('transform', `scale(${lt < tp ? 0 : Math.max(0, eb(pp))})`); q(r, '.bst').setAttribute('transform', `rotate(${lt * 30})`); } },
 { build() { return `${W(0, -20, 'pop', null, `<g class="pp"><g transform="scale(1.4)">${popcorn()}</g></g>`)}${L(-230, -320, 'AMIDO', 'amido', '#FFC93C', 52)}${L(230, -320, 'VIRA ESPUMA', 'espuma', '#fff', 46)}${L(0, 320, 'ESFRIA NA HORA', 'esfria', '#7fd3ff', 52)}
   ${[[-320, 150], [320, 170], [-300, -120], [310, -110]].map(([x, y], i) => W(x, y, 'pop', 'branquinha', `<g class="mini" data-i="${i}"><g transform="scale(.38)">${popcorn()}</g></g>`)).join('')}`; },
   update(lt, r) { q(r, '.pp').setAttribute('transform', `scale(${1 + .03 * Math.sin(lt * 4)})`); qa(r, '.mini').forEach(e => { const i = +e.dataset.i; e.setAttribute('transform', `translate(0 ${-Math.abs(Math.sin(lt * 4 + i)) * 30})`); }); } },
 { build() { return `${W(-220, -170, 'left', null, `<g transform="scale(.7)">${popcorn()}</g>`)}${W(220, -170, 'right', null, `<g transform="scale(.7)">${popcorn()}</g>`)}${W(0, -170, 'pop', 'ou', vsG)}
   ${L(-220, 20, 'DOCE', 'doce', '#ff8fc8', 56)}${L(220, 20, 'SALGADA', 'salgada', '#FFC93C', 56)}${L(0, 200, 'COMENTA AÍ!', 'comenta', '#fff', 64)}${follow(0.7)}`; } },
];
