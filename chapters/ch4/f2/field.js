/* IV.2 BATCH TEST · Thaw Budget. Energy to turn 500 g of ice at −10 °C into steam at 100 °C (about 1,515 kJ).
   Enter each segment's share, the total, and name the greediest segment. */
(function () {
  var U = MKCH, H = MK_CH4_HEAT, K = MK_CH4_KEYS.heat, root = document.getElementById('field-root');
  var SEG = [['Warm the ice, −10 °C to 0 °C', K.seg1], ['Melt the ice at 0 °C', K.seg2], ['Warm the water, 0 °C to 100 °C', K.seg3], ['Boil the water at 100 °C', K.seg4]];
  var tries = 0, rows = [];
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">The infirmary must turn <b>500 g of ice at −10 °C</b> into <b>steam at 100 °C</b>. Enter the heat each segment of the heating curve needs, in <b>kilojoules</b>. Then enter the total and choose the segment that takes the biggest share.</p>' +
    '<div class="mk-field-inputs"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var inp = root.querySelector('.mk-field-inputs'), sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result');
  SEG.forEach(function (S, i) { var e = U.entry({ label: (i + 1) + ' · ' + S[0], step: 0.1, unit: 'kJ' }); inp.appendChild(e); rows.push(e); });
  var tot = U.entry({ label: 'Total heat', step: 0.1, unit: 'kJ' }); inp.appendChild(tot);
  var sel = U.el('div', 'mk-ctl'); sel.innerHTML = '<label for="greedy">Greediest segment</label><div class="mk-ctl-row"><select id="greedy" aria-label="Greediest segment"><option value="">choose…</option>' + SEG.map(function (S, i) { return '<option value="' + (i + 1) + '">' + (i + 1) + ' · ' + S[0] + '</option>'; }).join('') + '</select></div>';
  inp.appendChild(sel); var gsel = sel.querySelector('select');
  root.querySelector('.mk-field-go').appendChild(U.button('CHECK THE BUDGET', 'mk-btn-hot', check));
  function check() {
    tries++;
    var okN = 0, msgs = [];
    SEG.forEach(function (S, i) { var v = rows[i].get(); if (isFinite(v) && Math.abs(v - S[1] / 1000) <= 0.15) okN++; else msgs.push(i + 1); });
    if (okN < 4) { U.say(sayBox, 'v', 'Segment' + (msgs.length > 1 ? 's ' : ' ') + msgs.join(', ') + ' not right yet. Slopes: q = mcΔT. Flats: q = mL. Give answers in kilojoules.'); return; }
    var tOk = isFinite(tot.get()) && Math.abs(tot.get() - K.totalKJ) <= 1.0, gOk = +gsel.value === K.greediest;
    var stars = U.field(tOk && gOk ? (tries === 1 ? 3 : 2) : 1);
    U.say(sayBox, 'v', 'Segments: 10.45, 167, 209.2 and 1,128.5 kJ. ' + (tOk ? 'Total 1,515.15 kJ.' : 'Now add them for the total.') + ' ' + (gOk ? 'Boiling is the greediest: separating molecules completely costs far more than loosening them.' : 'Which segment takes the biggest share?'));
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
  }
  window.MK_FIELD_THAW = { solve: function () { SEG.forEach(function (S, i) { rows[i].set(String(S[1] / 1000)); }); tot.set(String(K.totalKJ)); gsel.value = String(K.greediest); check(); }, check: check,
    fail: function () { SEG.forEach(function (S, i) { rows[i].set('1'); }); check(); } };
  MK_QZ.push({ id: 'thaw-budget', tab: 'field', title: 'THAW BUDGET', missions: [{ id: 'b1', label: 'Batch Test', steps: ['10.45, 167, 209.2, 1,128.5 kJ', 'Total 1,515.15 kJ', 'Greediest: 4, boiling'], hook: 'MK_FIELD_THAW', call: 'solve' }] });
})();
