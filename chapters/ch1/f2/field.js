/* I.2 BATCH TEST · The Sundown Ration. Twelve people, 3.0 L each, before the sun sets in 6 h. No multiple choice. */
(function () {
  var K = MK_CH1_KEYS.ration, U = MKCH, root = document.getElementById('field-root');
  var PER_POT_LH = K.potKw * 3.6 / 2.59, WOOD_PER_POT_H = K.potKw * 3.6 / (15 * 0.25);
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">Twelve colonists need <b>3.0 L</b> of fresh water each by sundown, six hours from now. Each 4 kW pot boils off about <b>' + U.fmt(PER_POT_LH) + ' L per hour</b> and burns <b>' + U.fmt(WOOD_PER_POT_H) + ' kg of wood per hour</b>. Driftwood comes in 5 kg bundles. Haul too little and you run dry; haul too much and the shore crew hates you.</p><div class="mk-field-inputs"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var inp = root.querySelector('.mk-field-inputs');
  var pots = U.slider({ label: 'Pots on the fire', min: 1, max: 6, step: 1, value: 1, digits: 0 });
  var hrs = U.slider({ label: 'Hours of boiling', min: 0.5, max: 8, step: 0.5, value: 2, unit: 'h', digits: 1 });
  var bundles = U.slider({ label: 'Wood bundles hauled (5 kg each)', min: 1, max: 12, step: 1, value: 2, digits: 0 });
  var salt = U.entry({ label: 'Salt left in the pans when you are done', step: 0.01, units: ['g', 'kg', 'L'], digits: 2 });
  [pots, hrs, bundles, salt].forEach(function (x) { inp.appendChild(x); });
  var sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result'); var tries = 0;
  root.querySelector('.mk-field-go').appendChild(U.button('LIGHT THE FIRES', 'mk-btn-hot', check));
  function check() {
    tries++;
    var potHours = pots.get() * hrs.get(), woodHave = bundles.get() * K.bundleKg, woodNeed = potHours * WOOD_PER_POT_H;
    var water = Math.min(potHours, woodHave / WOOD_PER_POT_H) * PER_POT_LH;
    if (hrs.get() > K.hours) { U.say(sayBox, 'v', 'The sun set at hour six. Water after dark doesn\u2019t count.'); return; }
    if (water < K.litres - 1e-9) { U.say(sayBox, 'v', (woodNeed > woodHave ? 'The fires went out at ' + U.fmt(woodHave / WOOD_PER_POT_H / pots.get(), 1) + ' h. ' : '') + 'Only ' + U.fmt(water, 1) + ' L by sundown. Twelve people, 36 L.'); return; }
    var sOk = U.within(salt.unit() === 'g' ? salt.get() / 1000 : salt.unit() === 'kg' ? salt.get() : NaN, K.saltKg, 0.03);
    var spare = woodHave <= 30 ? 3 : woodHave <= 40 ? 2 : 1, stars = U.field(sOk ? spare : Math.min(spare, 2));
    U.say(sayBox, 'v', 'Water for twelve by sundown. You hauled ' + woodHave + ' kg; the minimum is ' + U.fmt(K.mj / 3.75, 1) + ' kg (36 L × 2.59 MJ ÷ 3.75 MJ per kg). ' + (sOk ? 'Salt: 36.4 L of seawater × 36 g = 1.31 kg. Correct.' : 'The salt number is off, or its unit is: each litre of fresh water came out of 1.011 L of seawater carrying 36 g of salt.'));
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
  }
  window.MK_FIELD_RATION = { solve: function () { pots.set(2); hrs.set(3.5); bundles.set(6); salt.set('1.31', 'kg'); check(); }, check: check };
  MK_QZ.push({ id: 'sundown', tab: 'field', title: 'THE SUNDOWN RATION', missions: [{ id: 'b1', label: 'Batch Test', steps: ['2 pots for 3.5 h', '6 bundles (30 kg)', 'Salt: 1.31 kg'], hook: 'MK_FIELD_RATION', call: 'solve' }] });
})();
