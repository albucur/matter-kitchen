/* II.1 BATCH TEST · Two Coppers. Copper reads 63.55 on the map; its isotopes weigh 62.93 and 64.93.
   Set the two abundance sliders (they always add to 100%) and say which count differs between the isotopes. No multiple choice. */
(function () {
  var K = MK_CH2_KEYS.copper, U = MKCH, root = document.getElementById('field-root');
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">Copper on the Element Map reads <b>63.55</b>. Its atoms come in two kinds: copper-63 at <b>62.93</b> and copper-65 at <b>64.93</b>. Set the share of each so the weighted average balances the map reading, then enter the number of <b>neutrons</b> in each isotope. Copper has 29 protons.</p>' +
    '<svg viewBox="0 0 600 250" class="mk-svg2" role="img" aria-label="Copper mass spectrum with the map value marked"></svg>' +
    '<div class="mk-field-inputs"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var svg = root.querySelector('svg'), inp = root.querySelector('.mk-field-inputs'), sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result');
  var a63 = U.slider({ label: 'Share of copper-63', min: 0, max: 100, step: 0.5, value: 50, unit: '%', digits: 1, onInput: function (v) { sync(a65, 100 - v); paint(); } });
  var a65 = U.slider({ label: 'Share of copper-65', min: 0, max: 100, step: 0.5, value: 50, unit: '%', digits: 1, onInput: function (v) { sync(a63, 100 - v); paint(); } });
  var n63 = U.entry({ label: 'Neutrons in copper-63', step: 1, digits: 0 });
  var n65 = U.entry({ label: 'Neutrons in copper-65', step: 1, digits: 0 });
  [a63, a65, n63, n65].forEach(function (x) { inp.appendChild(x); });
  var tries = 0;
  root.querySelector('.mk-field-go').appendChild(U.button('WEIGH THE MIX', 'mk-btn-hot', check));
  function sync(sl, v) { sl.input.value = v; var o = sl.querySelector('output'); if (o) o.textContent = U.fmt(v, 1) + ' %'; }
  function avg() { return a63.get() / 100 * K.cu63 + a65.get() / 100 * K.cu65; }
  function paint() {
    var x0 = 50, x1 = 570, base = 200;
    function X(m) { return x0 + (m - 62) / 4 * (x1 - x0); }
    var s = '<line x1="' + x0 + '" y1="' + base + '" x2="' + x1 + '" y2="' + base + '" stroke="#99B3B8" stroke-width="2"/>';
    for (var m = 62; m <= 66; m++) s += '<text x="' + X(m) + '" y="232" text-anchor="middle" font-size="22">' + m + '</text>';
    [[K.cu63, a63.get()], [K.cu65, a65.get()]].forEach(function (b) { var h = 160 * b[1] / 100; s += '<rect x="' + (X(b[0]) - 12) + '" y="' + (base - h) + '" width="24" height="' + h + '" fill="#4FD1B5"/>'; });
    s += '<line x1="' + X(K.avg) + '" y1="20" x2="' + X(K.avg) + '" y2="' + base + '" stroke="#E5A93B" stroke-width="3" stroke-dasharray="7 5"/><text x="' + X(K.avg) + '" y="16" text-anchor="middle" font-size="20" fill="#E5A93B">map 63.55</text>';
    var xa = X(avg()); s += '<path d="M' + xa + ' ' + (base + 2) + ' l-10 15 l20 0 Z" fill="#F27430"/>';
    svg.innerHTML = s;
  }
  function check() {
    tries++;
    var av = avg(), aOk = Math.abs(a63.get() - K.cu63pct) <= K.tolPct && Math.abs(a63.get() + a65.get() - 100) < 0.01;
    var nOk = n63.get() === 34 && n65.get() === 36;
    if (!aOk) { U.say(sayBox, 'v', 'The mix averages ' + av.toFixed(2) + '. ' + (av > K.avg ? 'Too heavy: more copper-63.' : 'Too light: more copper-65.') + ' The marker shows the average.'); return; }
    var stars = U.field(nOk ? (tries === 1 ? 3 : 2) : 1);
    U.say(sayBox, 'v', 'Balanced: ' + a63.get().toFixed(1) + '% × 62.93 + ' + a65.get().toFixed(1) + '% × 64.93 = ' + av.toFixed(2) + '. ' + (nOk ? 'Neutrons: 63 − 29 = 34 and 65 − 29 = 36. Only the neutron count changes.' : 'Now the neutrons: mass number minus 29 protons.'));
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
  }
  paint();
  window.MK_FIELD_COPPER = { solve: function () { a63.set(69); n63.set('34'); n65.set('36'); check(); }, check: check };
  MK_QZ.push({ id: 'two-coppers', tab: 'field', title: 'TWO COPPERS', missions: [{ id: 'b1', label: 'Batch Test', steps: ['Copper-63 share 69%, copper-65 share 31%', 'Neutrons: 34 and 36'], hook: 'MK_FIELD_COPPER', call: 'solve' }] });
})();
