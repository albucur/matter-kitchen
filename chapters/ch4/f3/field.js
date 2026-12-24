/* IV.3 BATCH TEST · Ward Saline. Prepare 2.0 L at 0.154 mol/L salt (18.0 g) on a virtual balance and flask;
   say why "about two spoons" will not do. */
(function () {
  var U = MKCH, K = MK_CH4_KEYS.saline, MM = MK_CH4_MM.NaCl, root = document.getElementById('field-root');
  var tries = 0;
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">The ward needs <b>2.0 L</b> of saline at <b>0.154 mol/L</b> salt. Set the virtual balance to the mass of salt you need, and the flask to the final volume. Then choose why “about two spoons” will not do.</p>' +
    '<div class="mk-field-inputs"></div><div class="mk-ro2" aria-live="polite"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var inp = root.querySelector('.mk-field-inputs'), sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result'), ro = root.querySelector('.mk-ro2');
  var mass = U.slider({ label: 'Balance: salt', min: 0, max: 40, step: 0.1, value: 0, digits: 1, unit: 'g', onInput: paint });
  var vol = U.slider({ label: 'Flask: final volume', min: 0, max: 3, step: 0.1, value: 0, digits: 1, unit: 'L', onInput: paint });
  inp.appendChild(mass); inp.appendChild(vol);
  var sel = U.el('div', 'mk-ctl'); sel.innerHTML = '<label for="why-spoon">Why not “about two spoons”?</label><div class="mk-ctl-row"><select id="why-spoon" aria-label="Why not about two spoons"><option value="">choose…</option>' +
    '<option value="a">Spoons hold different amounts, and a dose for the body must be measured exactly</option><option value="b">Salt spoons are always 18 g</option><option value="c">Saline does not contain salt</option></select></div>';
  inp.appendChild(sel); var why = sel.querySelector('select');
  function paint() { var c = vol.get() > 0 ? (mass.get() / MM) / vol.get() : 0; ro.innerHTML = '<div><span>Moles of salt</span><b>' + (mass.get() / MM).toFixed(3) + ' mol</b></div><div><span>Concentration</span><b>' + c.toFixed(3) + ' mol/L</b></div>'; }
  root.querySelector('.mk-field-go').appendChild(U.button('CHECK THE SALINE', 'mk-btn-hot', check));
  function check() {
    tries++;
    var mOk = Math.abs(mass.get() - K.grams) <= K.tol + 1e-9, vOk = Math.abs(vol.get() - 2.0) < 0.05;
    if (!mOk || !vOk) { U.say(sayBox, 'v', 'Not yet. n = c × V = 0.154 × 2.0 mol, then grams = n × 58.44. The volume must be 2.0 L.'); return; }
    var wOk = why.value === 'a';
    var stars = U.field(wOk ? (tries === 1 ? 3 : 2) : 1);
    U.say(sayBox, 'v', 'n = 0.308 mol; mass = 0.308 × 58.44 = 18.0 g in 2.0 L. ' + (wOk ? 'Right: a spoon is not a measure, and the body needs an exact concentration.' : 'Now say why spoons will not do.'));
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
  }
  paint();
  window.MK_FIELD_SALINE = { solve: function () { mass.set(K.grams); vol.set(2.0); why.value = 'a'; check(); }, check: check, fail: function () { mass.set(5); vol.set(1); check(); } };
  MK_QZ.push({ id: 'ward-saline', tab: 'field', title: 'WARD SALINE', missions: [{ id: 'b1', label: 'Batch Test', steps: ['0.154 × 2.0 = 0.308 mol', '0.308 × 58.44 = 18.0 g', 'Volume 2.0 L', 'Spoons are not a measure'], hook: 'MK_FIELD_SALINE', call: 'solve' }] });
})();
