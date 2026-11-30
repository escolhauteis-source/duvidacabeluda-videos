const moon = (x, y, r = 70) => `<g transform="translate(${x} ${y})"><circle r="${r * 1.6}" fill="#fff6c0" opacity=".12"/><circle r="${r}" fill="url(#moonG)"/><circle cx="${r * .3}" cy="${-r * .2}" r="${r * .18}" fill="#d9b23c" opacity=".5"/><circle cx="${-r * .35}" cy="${r * .3}" r="${r * .12}" fill="#d9b23c" opacity=".5"/></g>`;
const vert = (w = 90) => `<g><path d="M${-w / 2} -14 L${w / 2} -14 L${w / 2 + 22} 0 L${w / 2} 14 L${-w / 2} 14 L${-w / 2 - 22} 0Z" fill="#fff4dc" stroke="${OLD}" stroke-width="5"/>${shine(-w / 4, -6, w / 6, 4, 0, .6)}</g>`;
SCENES.coruja = [
 { build() { return `${moon(300, -320)}${W(0, 60, 'pop', null, `<g transform="scale(.95)">${owl()}</g>`)}${qmark(-290, -250, 'virar', '#FFC93C', 190, -14)}${L(0, 360, 'QUASE TODA?', 'quase', '#FFC93C', 52)}`; },
   update(lt, r) { q(r, '.owlHead').setAttribute('transform', `rotate(${Math.sin(lt * 2.2) * 28} 0 -60)`); } },
 { build() { return `${W(0, 40, 'fade', null, `<circle r="300" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="20"/><circle class="arc" r="300" fill="none" stroke="#FFC93C" stroke-width="20" stroke-linecap="round" stroke-dasharray="1885" stroke-dashoffset="1885" transform="rotate(-90)"/>`)}
   ${W(0, 70, 'pop', null, `<g transform="scale(.8)">${owl()}</g>`)}${big(0, -330, '270°', 'duzentos', '#FFC93C', 130)}`; },
   update(lt, r, cue) { const p = eio(clamp((lt - cue('gira')) / 2)); q(r, '.arc').setAttribute('stroke-dashoffset', 1885 * (1 - .75 * p)); q(r, '.owlHead').setAttribute('transform', `rotate(${Math.sin(p * Math.PI * 2) * 60} 0 -60)`); } },
 { build() { let a = '', b = ''; for (let i = 0; i < 14; i++) a += `<g class="va" data-i="${i}" transform="translate(0 ${-250 + i * 38})">${vert(90)}</g>`; for (let i = 0; i < 7; i++) b += `<g class="vb" data-i="${i}" transform="translate(0 ${-250 + i * 76})">${vert(90)}</g>`;
   return `<g transform="translate(-190 0)">${a}</g><g transform="translate(190 0)">${b}</g>${L(-190, -330, 'CORUJA', 'pescoço', '#FFC93C', 44)}${L(190, -330, 'GENTE', 'gente', '#fff', 44)}
   ${big(-190, 375, '14', 'catorze', '#FFC93C', 120)}${big(190, 375, '7', 'gente', '#fff', 120)}${W(0, 30, 'pop', 'dobro', `<g transform="rotate(-8)">${label(0, 0, 'O DOBRO!', '#FF5A5F', 48, '#fff')}</g>`)}`; },
   update(lt, r, cue) { const t0 = cue('catorze'); qa(r, '.va').forEach(e => e.setAttribute('opacity', clamp((lt - t0 + .3 - (+e.dataset.i) * .07) / .15)));
     const t1 = cue('dobro') - .6; qa(r, '.vb').forEach(e => e.setAttribute('opacity', clamp((lt - t1 - (+e.dataset.i) * .07) / .15))); } },
 { build() { return `${W(0, 70, 'pop', null, `<g transform="scale(.85)">${owl()}</g>`)}${L(0, -350, 'OLHOS NÃO SE MEXEM', 'olhos', '#FFC93C', 46)}${L(0, 370, 'VIRA O PESCOÇO', 'virar', '#7fd3ff', 50)}
   ${W(-300, -150, 'pop', 'lados', `<g transform="scale(-1 1)">${arrowR(-60, 0, 60, 0, '#fff')}</g>`)}${W(300, -150, 'pop', 'lados', arrowR(-60, 0, 60, 0, '#fff'))}`; },
   update(lt, r, cue) { const p = clamp((lt - cue('virar')) / .4); q(r, '.owlHead').setAttribute('transform', `rotate(${Math.sin((lt - cue('virar')) * 2.6) * 45 * p} 0 -60)`); } },
 { build() { return `${W(0, -250, 'pop', 'cérebro', `<g transform="scale(.75)">${brain()}</g>`)}<path class="vess" d="" fill="none" stroke="#7a1020" stroke-width="44" stroke-linecap="round"/><path class="vess2" d="" fill="none" stroke="url(#redB)" stroke-width="30" stroke-linecap="round"/>
   <g class="cells">${Array.from({ length: 9 }, (_, i) => `<circle class="cel" data-i="${i}" r="14" fill="#ffd0d6" stroke="#7a1020" stroke-width="4"/>`).join('')}</g>
   ${L(-200, 80, 'VASOS ESPECIAIS', 'vasos', '#FF5A5F', 40, '#fff')}${W(250, -250, 'pop', 'mantém', checkG(.9))}${L(0, 370, 'MESMO TORCIDO!', 'torcido', '#FFC93C', 52)}`; },
   update(lt, r, cue) { const tw = clamp((lt - cue('torcido') + .3) / .8) * 70 + 18; let d = ''; for (let i = 0; i <= 30; i++) { const y = 330 - i * 15, x = Math.sin(i / 30 * Math.PI * 3) * tw; d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y; }
     q(r, '.vess').setAttribute('d', d); const v2 = q(r, '.vess2'); v2.setAttribute('d', d); const Ln = v2.getTotalLength();
     qa(r, '.cel').forEach(c => { const i = +c.dataset.i, s = ((lt * 140 + i * Ln / 9) % Ln), p = v2.getPointAtLength(s); c.setAttribute('cx', p.x); c.setAttribute('cy', p.y); }); } },
 { build() { return `${moon(-300, -320, 55)}${W(0, -90, 'pop', null, ctaBubble)}${L(0, 150, 'NEM DÁ, NÉ?', 'nem', '#fff', 56)}${L(0, 260, 'COMENTA AÍ!', 'comenta', '#FFC93C', 60)}${follow(0.7)}`; },
   update(lt, r) { dotsUpd(lt, r); } },
];
