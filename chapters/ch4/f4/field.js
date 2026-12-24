/* IV.4 BATCH TEST · Steps at Minus Six. Choose a salt and a dose per kilogram of meltwater to hold the steps wet at
   −6 °C (ideal salt: about 94 g per kg of water); explain why it fails at −25 °C. */
(function () {
  var U = MKCH, SA = MK_CH4_SALTS, KF = MK_CH4_FREEZE.Kf, root = document.getElementById('field-root');
  var tries = 0;
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">Hold the steps wet at <b>−6 °C</b>. Choose a solute and set the dose per kilogram of meltwater (ideal model, ΔTf = i Kf m, Kf = 1.86). Then say why the same trick fails at <b>−25 °C</b>.</p>' +
    '<div class="mk-field-inputs"></div><div class="mk-ro2" aria-live="polite"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var inp = root.querySelector('.mk-field-inputs'), sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result'), ro = root.querySelector('.mk-ro2');
  var salt = U.seg({ label: 'Solute', items: ['nacl', 'kcl', 'cacl2', 'sugar'].map(function (k) { return [k, SA[k].name]; }), value: 'nacl', onInput: null, onChange: paint });
  var dose = U.entry({ label: 'Dose per kg of meltwater', step: 1, unit: 'g' });
  inp.appendChild(salt); inp.appendChild(dose);
  var sel = U.el('div', 'mk-ctl'); sel.innerHTML = '<label for="why-cold">Why does it fail at −25 °C?</label><div class="mk-ctl-row"><select id="why-cold" aria-label="Why it fails at minus 25"><option value="">choose…</option>' +
    '<option value="a">It would need far more dissolved particles than can dissolve, and salt stops dissolving well in very cold water</option><option value="b">Salt gives off cold below −20 °C</option><option value="c">Ice cannot melt at any temperature below zero</option></select></div>';
  inp.appendChild(sel); var why = sel.querySelector('select');
  function need(k, drop) { return drop / (SA[k].i * KF) * SA[k].M; }
  function paint() { var k = salt.get(); ro.innerHTML = '<div><span>Solute</span><b>' + SA[k].name + ' (i = ' + SA[k].i + ')</b></div><div><span>Dose needed at −6 °C</span><b>work it out</b></div>'; }
  root.querySelector('.mk-field-go').appendChild(U.button('CHECK THE STEPS', 'mk-btn-hot', check));
  function check() {
    tries++;
    var k = salt.get(), v = dose.get(), n = need(k, 6);
    if (!isFinite(v) || v + 1e-9 < n * 0.97 || v > n * 1.08) { U.say(sayBox, 'v', 'Not yet for ' + SA[k].name + '. Find m = 6 ÷ (i × 1.86), then grams = m × molar mass. Too much wastes salt; too little leaves ice.'); return; }
    var wOk = why.value === 'a';
    var stars = U.field(wOk ? (tries === 1 ? 3 : 2) : 1);
    U.say(sayBox, 'v', SA[k].name + ': about ' + n.toFixed(1) + ' g per kg at −6 °C. ' + (wOk ? 'At −25 °C salt would need about ' + need('nacl', 25).toFixed(0) + ' g per kg, more than dissolves well in such cold water, so crews use other salts or grit.' : 'Now explain −25 °C.'));
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
  }
  paint();
  window.MK_FIELD_STEPS = { solve: function () { salt.set('nacl'); dose.set(need('nacl', 6).toFixed(1)); why.value = 'a'; check(); }, check: check, fail: function () { salt.set('nacl'); dose.set('5'); check(); } };
  MK_QZ.push({ id: 'steps-minus-six', tab: 'field', title: 'STEPS AT MINUS SIX', missions: [{ id: 'b1', label: 'Batch Test', steps: ['Sodium chloride: m = 6 ÷ 3.72 = 1.61 mol/kg', '1.61 × 58.44 ≈ 94 g per kg', 'At −25 °C too much salt would be needed'], hook: 'MK_FIELD_STEPS', call: 'solve' }] });
})();
