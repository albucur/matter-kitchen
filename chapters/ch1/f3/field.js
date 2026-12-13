/* I.3 BATCH TEST · The Glaze Lab. Build the two copper oxide formulas from atom counts, then cost the oxygen. No multiple choice. */
(function () {
  var K = MK_CH1_KEYS.glaze, U = MKCH, root = document.getElementById('field-root');
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">The colony potter has two copper glazes. The <b>black</b> one is 79.9% copper by mass; the <b>red</b> one is 88.8% copper. Build each formula from whole atoms (smallest whole numbers), then work out how much oxygen 25.0 g of copper takes to make the black glaze.</p><div class="mk-glaze"></div><div class="mk-field-inputs"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var g = root.querySelector('.mk-glaze');
  function counter(label) { var w = U.el('div', 'mk-glaze-slot', '<h4>' + label + '</h4>'); var cu = U.slider({ label: 'Cu atoms', min: 1, max: 4, step: 1, value: 1, digits: 0 }), o = U.slider({ label: 'O atoms', min: 1, max: 4, step: 1, value: 2, digits: 0 }); var f = U.el('p', 'mk-formula'); function p() { f.innerHTML = '\\(\\ce{Cu' + (cu.get() > 1 ? cu.get() : '') + 'O' + (o.get() > 1 ? o.get() : '') + '}\\)'; if (window.MKMath) MKMath.render(f); } cu.addEventListener('input', p); o.addEventListener('input', p); cu.querySelectorAll('button').forEach(function (b) { b.addEventListener('click', p); }); o.querySelectorAll('button').forEach(function (b) { b.addEventListener('click', p); }); w.appendChild(cu); w.appendChild(o); w.appendChild(f); g.appendChild(w); p(); return { cu: cu, o: o, paint: p }; }
  var black = counter('BLACK GLAZE'), red = counter('RED GLAZE');
  var ox = U.entry({ label: 'Oxygen for 25.0 g of copper (black glaze)', step: 0.01, units: ['g', 'mol', 'L'], digits: 2 });
  root.querySelector('.mk-field-inputs').appendChild(ox);
  var sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result');
  root.querySelector('.mk-field-go').appendChild(U.button('FIRE THE KILN', 'mk-btn-hot', check));
  function pct(cu, o) { return 100 * cu * 63.546 / (cu * 63.546 + o * 15.999); }
  function check() {
    var bOk = black.cu.get() === 1 && black.o.get() === 1, rOk = red.cu.get() === 2 && red.o.get() === 1;
    var nOk = ox.unit() === 'g' && U.within(ox.get(), K.o, K.tol);
    var notes = [];
    if (!bOk) notes.push('Your black formula is ' + U.fmt(pct(black.cu.get(), black.o.get()), 1) + '% copper; the glaze is 79.9%.' + (black.cu.get() === black.o.get() ? ' Same ratio, but use the smallest whole numbers.' : ''));
    if (!rOk) notes.push('Your red formula is ' + U.fmt(pct(red.cu.get(), red.o.get()), 1) + '% copper; the glaze is 88.8%.' + (red.cu.get() === 2 * red.o.get() ? ' Same ratio, but use the smallest whole numbers.' : ''));
    if (!(bOk && rOk)) { U.say(sayBox, 'v', notes.join(' ')); return; }
    var stars = U.field(nOk ? 3 : 2);
    U.say(sayBox, 'v', 'Both glazes fire true. ' + (nOk ? 'And the oxygen is right: ' : 'The oxygen number is off, or its unit is: ') + '25.0 × 15.999 ÷ 63.546 = 6.29 g. Red takes half as much oxygen per gram of copper: the ratio is 2, a small whole number.');
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
  }
  window.MK_FIELD_GLAZE = { solve: function () { black.cu.set(1); black.o.set(1); red.cu.set(2); red.o.set(1); black.paint(); red.paint(); ox.set('6.29', 'g'); check(); }, check: check };
  MK_QZ.push({ id: 'glaze', tab: 'field', title: 'THE GLAZE LAB', missions: [{ id: 'b1', label: 'Batch Test', steps: ['Black: 1 Cu, 1 O (CuO)', 'Red: 2 Cu, 1 O (Cu₂O)', 'Oxygen: 6.29 g'], hook: 'MK_FIELD_GLAZE', call: 'solve' }] });
})();
