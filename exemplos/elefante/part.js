const sunG = `<g class="sun"><circle r="120" fill="#ffd24a" opacity=".18"/>${Array.from({ length: 12 }, (_, i) => `<line x1="0" y1="-95" x2="0" y2="-130" stroke="#ffc93c" stroke-width="12" stroke-linecap="round" transform="rotate(${i * 30})"/>`).join('')}<circle r="75" fill="url(#goldB)" stroke="#c98a00" stroke-width="6"/></g>`;
const earUpd = (lt, r, amp, sp = 6) => qa(r, '.ear').forEach(e => { const s = +e.dataset.s; e.setAttribute('transform', `rotate(${s * amp * Math.sin(lt * sp)} ${s * 90} -100)`); });
const acUnit = `<g><rect x="-170" y="-60" width="340" height="120" rx="26" fill="#f4f8ff" stroke="#14213D" stroke-width="9" filter="url(#sh)"/>${[-20, 5, 30].map(y => `<line x1="-130" y1="${y}" x2="130" y2="${y}" stroke="#9fb2d0" stroke-width="7" stroke-linecap="round"/>`).join('')}<circle cx="135" cy="-32" r="9" fill="#2fbf5a"/></g>`;
const veinLerp = (r, k) => { const c = `rgb(${Math.round(224 + (58 - 224) * k)},${Math.round(62 + (160 - 62) * k)},${Math.round(82 + (255 - 82) * k)})`; qa(r, '.veins').forEach(v => v.setAttribute('stroke', c)); };
SCENES.elefante = [
 { build() { return `${W(310, -320, 'fade', null, sunG)}${W(0, 60, 'pop', null, `<g transform="scale(.95)">${elephant()}</g>`)}${qmark(-300, -250, 'orelhas', '#FFC93C', 190, -14)}${L(0, 360, 'ORELHAS GIGANTES', 'orelhas', '#FFC93C', 50)}`; },
   update(lt, r) { earUpd(lt, r, 5, 3); q(r, '.sun').setAttribute('transform', `rotate(${lt * 15})`); } },
 { build() { return `${W(0, -280, 'pop', 'funcionam', acUnit)}${W(0, 80, 'pop', null, `<g transform="scale(.85)">${elephant()}</g>`)}${W(-320, -110, 'pop', 'ar', `<g transform="scale(.55)">${snowflake(0, 0, 1)}</g>`)}${W(320, -110, 'pop', 'ar', `<g transform="scale(.55)">${snowflake(0, 0, 1)}</g>`)}
   ${L(0, 370, 'AR-CONDICIONADO', 'ar', '#7fd3ff', 52)}`; },
   update(lt, r) { earUpd(lt, r, 10, 5); } },
 { build() { return `${W(-40, 20, 'pop', null, `<g transform="scale(1.5) translate(-130 0)"><path d="M90 -120 C280 -210 330 40 230 150 C180 200 110 170 90 100Z" fill="url(#eleEar)" stroke="#3a2a40" stroke-width="7"/>
     ${['M100 -60 C170 -80 230 -40 250 20', 'M100 0 C160 0 210 40 220 100', 'M160 -30 L200 40', 'M130 -95 C200 -140 260 -100 280 -40', 'M120 60 C150 90 180 110 190 140', 'M200 -60 L250 -80', 'M180 10 L240 0'].map((d, i) => `<path class="vn" data-i="${i}" d="${d}" stroke="#e03e52" stroke-width="${i < 4 ? 6 : 4}" fill="none" stroke-linecap="round" stroke-dasharray="400" stroke-dashoffset="400"/>`).join('')}</g>`)}
   ${L(0, -350, 'VASOS DE SANGUE', 'vasos', '#FF5A5F', 52, '#fff')}${L(0, 350, 'BEM FININHOS', 'fininhos', '#FFC93C', 50)}`; },
   update(lt, r, cue) { qa(r, '.vn').forEach(v => v.setAttribute('stroke-dashoffset', 400 * (1 - eo(clamp((lt - cue('vasos') - (+v.dataset.i) * .15) / .8))))); } },
 { build() { return `${W(0, 70, 'pop', null, `<g transform="scale(.9)">${elephant()}</g>`)}${W(-330, -80, 'fade', 'vento', `<g class="wl">${windLines()}</g>`)}${W(330, -80, 'fade', 'vento', `<g class="wr"><g transform="scale(-1 1)">${windLines()}</g></g>`)}
   ${L(0, -350, 'ABANA AS ORELHAS', 'abana', '#FFC93C', 48)}${L(0, 370, 'O VENTO ESFRIA O SANGUE', 'esfria', '#7fd3ff', 40)}`; },
   update(lt, r, cue) { const a = clamp((lt - cue('abana')) / .3); earUpd(lt, r, 4 + 22 * a, 9); veinLerp(r, eo(clamp((lt - cue('esfria')) / 1)));
     const o = (lt * 120) % 60; q(r, '.wl').setAttribute('transform', `translate(${-o} 0)`); q(r, '.wr').setAttribute('transform', `translate(${o} 0)`); } },
 { build() { return `${W(-160, 60, 'left', null, `<g transform="scale(.75)">${elephant()}</g>`)}${W(250, 10, 'right', null, thermo2())}${W(250, -230, 'pop', 'baixar', arrowR(0, -50, 0, 50, '#7fd3ff'))}
   ${L(0, -350, 'SANGUE FRESQUINHO', 'fresquinho', '#7fd3ff', 48)}${L(0, 370, 'BAIXA A TEMPERATURA', 'temperatura', '#FFC93C', 46)}`; },
   update(lt, r, cue) { earUpd(lt, r, 14, 7); veinLerp(r, 1); const f = .85 - .5 * eo(clamp((lt - cue('baixar')) / 1.5)); const m = q(r, '.merc2'); m.setAttribute('y', 110 - 270 * f); m.setAttribute('height', 270 * f); } },
 { build() { return `${W(0, -100, 'pop', null, planeIcon)}${W(270, 120, 'pop', 'calor', `<g transform="scale(.6)">${sunG}</g>`)}${L(0, 200, 'MANDA PRO AMIGO!', 'manda', '#FFC93C', 58)}${follow(0.7)}`; },
   update(lt, r) { shareUpd(lt, r); q(r, '.sun').setAttribute('transform', `rotate(${lt * 15})`); } },
];
