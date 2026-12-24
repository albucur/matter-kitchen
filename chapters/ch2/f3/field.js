/* II.3 BATCH TEST · Predict the Missing One. Four neighbours of a gap: give mass, density and oxide formula.
   The reveal shows germanium. No multiple choice. */
(function () {
  var K = MK_CH2_KEYS.missing, U = MKCH, root = document.getElementById('field-root');
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">A gap sits in the card table. Its neighbours: <b>silicon</b> above (mass 28.085, density 2.33 g/cm³, oxide SiO₂), <b>tin</b> below (118.71, 7.29 g/cm³, SnO₂), <b>gallium</b> on the left (69.723) and <b>arsenic</b> on the right (74.922). Predict the missing element: its mass from all four neighbours, its density, and the formula of its oxide with oxygen.</p>' +
    '<div class="mk-cards"><div class="crow" style="grid-template-columns:repeat(3,minmax(0,1fr));max-width:26rem"><span></span><div class="mk-ecard"><b>Si</b><span>28.085</span></div><span></span><div class="mk-ecard"><b>Ga</b><span>69.723</span></div><div class="mk-ecard gap"><b>?</b><span>gap</span></div><div class="mk-ecard"><b>As</b><span>74.922</span></div><span></span><div class="mk-ecard"><b>Sn</b><span>118.71</span></div><span></span></div></div>' +
    '<div class="mk-field-inputs"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var inp = root.querySelector('.mk-field-inputs');
  var mass = U.entry({ label: 'Predicted mass', step: 0.1, digits: 2 });
  var dens = U.entry({ label: 'Predicted density', step: 0.01, unit: 'g/cm³', digits: 2 });
  var ox = U.el('div', 'mk-ctl'); ox.innerHTML = '<label for="oxf">Oxide formula (for example SiO2)</label><div class="mk-ctl-row"><input id="oxf" type="text" autocomplete="off" spellcheck="false"></div>';
  [mass, dens, ox].forEach(function (x) { inp.appendChild(x); });
  var sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result');
  root.querySelector('.mk-field-go').appendChild(U.button('REVEAL THE GAP', 'mk-btn-hot', check));
  function norm(s) { return String(s || '').replace(/[\s₀-₉]/g, function (c) { var i = '₀₁₂₃₄₅₆₇₈₉'.indexOf(c); return i >= 0 ? String(i) : ''; }).toLowerCase(); }
  function check() {
    var mOk = isFinite(mass.get()) && U.within(mass.get(), 72.86, K.tolMass);
    var dOk = isFinite(dens.get()) && U.within(dens.get(), K.density, K.tolDensity);
    var oOk = norm(ox.querySelector('input').value) === 'geo2';
    if (!mOk && !dOk && !oOk) { U.say(sayBox, 'v', 'Start with the mass: average the four neighbours.'); return; }
    var n = (mOk ? 1 : 0) + (dOk ? 1 : 0) + (oOk ? 1 : 0), stars = U.field(n === 3 ? 3 : n === 2 ? 2 : 1);
    U.say(sayBox, 'v', 'The gap was germanium: mass 72.63, density 5.32 g/cm³, oxide GeO₂. Your prediction: mass (28.085 + 118.71 + 69.723 + 74.922) ÷ 4 = 72.86' + (mOk ? ' ✓' : ' ✗') + '; density about 5.3 g/cm³, between its neighbours' + (dOk ? ' ✓' : ' ✗') + '; oxide GeO₂, like SiO₂ and SnO₂' + (oOk ? ' ✓' : ' ✗') + '.');
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3><p>Germanium, found in 1886.</p></div>';
  }
  window.MK_FIELD_MISSING = { solve: function () { mass.set('72.86'); dens.set('5.32'); ox.querySelector('input').value = 'GeO2'; check(); }, check: check };
  MK_QZ.push({ id: 'predict-missing', tab: 'field', title: 'PREDICT THE MISSING ONE', missions: [{ id: 'b1', label: 'Batch Test', steps: ['Mass 72.86', 'Density 5.32 g/cm³', 'Oxide GeO2'], hook: 'MK_FIELD_MISSING', call: 'solve' }] });
})();
