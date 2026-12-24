/* III.5 BATCH TEST · Fuel Audit. Balance two fuel equations by setting coefficients, then rank the fuels by heat
   released per gram. Bond-energy estimates: hydrogen 482 kJ per 2 mol H₂ (4.03 g); propane 2008 kJ per mol (44.1 g). */
(function () {
  var U = MKCH, root = document.getElementById('field-root');
  var tries = 0;
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">Two fuels. Balance each equation by entering its coefficients, then enter the heat released <b>per gram</b> for each fuel, and say which gives more heat per gram by typing <b>1</b> for hydrogen or <b>2</b> for propane.</p>' +
    '<p class="b3-eq">H₂ + O₂ → H₂O &nbsp;·&nbsp; C₃H₈ + O₂ → CO₂ + H₂O</p>' +
    '<div class="mk-field-inputs"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var inp = root.querySelector('.mk-field-inputs'), sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result');
  var h = ['H₂', 'O₂', 'H₂O'].map(function (n) { return U.entry({ label: 'Hydrogen: coefficient of ' + n, step: 1, digits: 0, value: 1 }); });
  var p = ['C₃H₈', 'O₂', 'CO₂', 'H₂O'].map(function (n) { return U.entry({ label: 'Propane: coefficient of ' + n, step: 1, digits: 0, value: 1 }); });
  var eh = U.entry({ label: 'Hydrogen: heat released per gram', step: 1, digits: 1, unit: 'kJ/g' });
  var ep = U.entry({ label: 'Propane: heat released per gram', step: 1, digits: 1, unit: 'kJ/g' });
  var pick = U.entry({ label: 'More heat per gram: 1 = hydrogen, 2 = propane', step: 1, digits: 0 });
  h.concat(p, [eh, ep, pick]).forEach(function (x) { inp.appendChild(x); });
  root.querySelector('.mk-field-go').appendChild(U.button('CHECK THE AUDIT', 'mk-btn-hot', check));
  var KH = 482 / 4.032, KP = 2008 / 44.097;
  function check() {
    tries++;
    var hv = h.map(function (e) { return e.get(); }), pv = p.map(function (e) { return e.get(); });
    var hOk = hv[0] === 2 && hv[1] === 1 && hv[2] === 2, pOk = pv[0] === 1 && pv[1] === 5 && pv[2] === 3 && pv[3] === 4;
    if (!hOk || !pOk) { U.say(sayBox, 'v', (!hOk ? 'Hydrogen equation not balanced. ' : '') + (!pOk ? 'Propane equation not balanced. ' : '') + 'Count atoms on each side; change coefficients only.'); return; }
    var gOk = Math.abs(eh.get() - KH) <= 1.5 && Math.abs(ep.get() - KP) <= 1.5, pOk2 = pick.get() === 1;
    var stars = U.field(gOk && pOk2 ? (tries === 1 ? 3 : 2) : 1);
    U.say(sayBox, 'v', 'Balanced: 2H₂ + O₂ → 2H₂O and C₃H₈ + 5O₂ → 3CO₂ + 4H₂O. ' + (gOk && pOk2 ? 'Hydrogen releases about ' + KH.toFixed(1) + ' kJ/g, propane about ' + KP.toFixed(1) + ' kJ/g. Hydrogen gives more heat per gram.' : 'Now per gram: hydrogen 482 kJ for 4.03 g; propane 2008 kJ for 44.1 g.'));
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
  }
  window.MK_FIELD_FUEL = { solve: function () { h[0].set('2'); h[1].set('1'); h[2].set('2'); p[0].set('1'); p[1].set('5'); p[2].set('3'); p[3].set('4'); eh.set(KH.toFixed(1)); ep.set(KP.toFixed(1)); pick.set('1'); check(); }, check: check, KH: KH, KP: KP };
  MK_QZ.push({ id: 'fuel-audit', tab: 'field', title: 'FUEL AUDIT', missions: [{ id: 'b1', label: 'Batch Test', steps: ['2, 1, 2 and 1, 5, 3, 4', 'Hydrogen about 119.5 kJ/g, propane about 45.5 kJ/g', 'More per gram: 1 (hydrogen)'], hook: 'MK_FIELD_FUEL', call: 'solve' }] });
})();
