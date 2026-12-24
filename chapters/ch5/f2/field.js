/* V.2 BATCH TEST · Fuel Trial. From two calorimeter traces, give the heat per gram for each fuel and correct for the cup.
   Fuel A: 0.50 g, 200 g water, rise 17.0 K, cup 150 J/K counted. Fuel B: 0.80 g, 250 g water, rise 11.0 K, cup not counted. */
(function () {
  var U = MKCH, C = MK_CH5_CAL.cWater, CUP = MK_CH5_CAL.cupJ, T = MK_CH5_TRIAL, root = document.getElementById('field-root');
  var tries = 0;
  var qA = (T.A.waterG * C * T.A.dT + CUP * T.A.dT) / 1000, qB = T.B.waterG * C * T.B.dT / 1000, hvA = qA / T.A.fuelG, hvB = qB / T.B.fuelG;
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">Two traces. <b>Fuel A</b> (char): 0.50 g burned under 200 g of water, rise 17.0 K; count the cup (150 J/K). <b>Fuel B</b> (dry wood): 0.80 g burned under 250 g of water, rise 11.0 K; the cup is not counted. Enter the heat released by each fuel in kJ, then the heat per gram in kJ/g, and say which fuel gives more heat per gram.</p>' +
    '<div class="mk-stage"><svg viewBox="0 0 600 260" class="mk-svg2" role="img" aria-label="Two calorimeter temperature traces"></svg></div>' +
    '<div class="mk-field-inputs"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var inp = root.querySelector('.mk-field-inputs'), sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result'), svg = root.querySelector('svg');
  svg.innerHTML = '<line x1="50" y1="220" x2="580" y2="220" stroke="#99B3B8" stroke-width="2"/><line x1="50" y1="220" x2="50" y2="20" stroke="#99B3B8" stroke-width="2"/>' +
    '<polyline points="50,205 150,205 200,110 330,60 460,66 570,80" fill="none" stroke="#F27430" stroke-width="4"/><polyline points="50,205 150,205 200,150 330,118 460,122 570,132" fill="none" stroke="#4FD1B5" stroke-width="4"/>' +
    '<text x="470" y="48" font-size="22" fill="#F27430">Fuel A · rise 17.0 K</text><text x="470" y="160" font-size="22" fill="#4FD1B5">Fuel B · rise 11.0 K</text><text x="560" y="248" font-size="20" fill="#99B3B8" text-anchor="end">time</text>';
  var qa = U.entry({ label: 'Fuel A · heat released (cup counted)', step: 0.01, unit: 'kJ' });
  var pa = U.entry({ label: 'Fuel A · heat per gram', step: 0.1, unit: 'kJ/g' });
  var qb = U.entry({ label: 'Fuel B · heat released', step: 0.01, unit: 'kJ' });
  var pb = U.entry({ label: 'Fuel B · heat per gram', step: 0.1, unit: 'kJ/g' });
  [qa, pa, qb, pb].forEach(function (e) { inp.appendChild(e); });
  var sel = U.el('div', 'mk-ctl'); sel.innerHTML = '<label for="more-heat">More heat per gram</label><div class="mk-ctl-row"><select id="more-heat" aria-label="Fuel with more heat per gram"><option value="">choose…</option><option value="A">Fuel A · char</option><option value="B">Fuel B · dry wood</option></select></div>';
  inp.appendChild(sel); var more = sel.querySelector('select');
  root.querySelector('.mk-field-go').appendChild(U.button('CHECK THE TRIAL', 'mk-btn-hot', check));
  function near(e, want, tol) { var v = e.get(); return isFinite(v) && Math.abs(v - want) <= tol; }
  function check() {
    tries++;
    if (!near(qa, qA, 0.1)) { U.say(sayBox, 'v', near(qa, T.A.waterG * C * T.A.dT / 1000, 0.1) ? 'That is the water alone. Fuel A asks you to count the cup: add 150 J/K × 17.0 K.' : 'Fuel A: q = (m c + cup) × ΔT = (200 × 4.184 + 150) × 17.0 J. Give kJ.'); return; }
    if (!near(qb, qB, 0.1)) { U.say(sayBox, 'v', 'Fuel B: q = m c ΔT = 250 × 4.184 × 11.0 J. Give kJ.'); return; }
    var pOk = near(pa, hvA, 0.3) && near(pb, hvB, 0.3), mOk = more.value === 'A';
    var stars = U.field(pOk && mOk ? (tries === 1 ? 3 : 2) : 1);
    U.say(sayBox, 'v', 'Fuel A: ' + U.fmt(qA, 2) + ' kJ, ' + U.fmt(hvA, 1) + ' kJ/g. Fuel B: ' + U.fmt(qB, 2) + ' kJ, ' + U.fmt(hvB, 1) + ' kJ/g. ' + (pOk && mOk ? 'Char gives more than twice the heat per gram.' : 'Divide each heat by the grams burned, then compare.'));
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
  }
  window.MK_FIELD_FUEL = { solve: function () { qa.set(qA.toFixed(2)); pa.set(hvA.toFixed(1)); qb.set(qB.toFixed(2)); pb.set(hvB.toFixed(1)); more.value = 'A'; check(); }, check: check,
    fail: function () { qa.set('1'); qb.set('1'); check(); }, keys: { qA: qA, qB: qB, hvA: hvA, hvB: hvB } };
  MK_QZ.push({ id: 'fuel-trial', tab: 'field', title: 'FUEL TRIAL', missions: [{ id: 'b1', label: 'Batch Test', steps: ['Fuel A: (200 × 4.184 + 150) × 17.0 J', 'Fuel A per gram ≈ 33.6 kJ/g', 'Fuel B: 250 × 4.184 × 11.0 J ≈ 14.4 kJ/g', 'More per gram: A'], hook: 'MK_FIELD_FUEL', call: 'solve' }] });
})();
