/* V.1 BATCH TEST · Nail Order. Set ore and char to deliver 700 kg of iron at 90% yield with the least waste.
   Theoretical iron needed = 700 / 0.90 = 777.8 kg; stoichiometric ore and char; name the limiting reagent. No multiple choice:
   masses are entered or set with sliders. */
(function () {
  var U = MKCH, MM = MK_CH5_MM, root = document.getElementById('field-root');
  var tries = 0;
  var theo = 700 / 0.9, nFe = theo * 1000 / MM.Fe, oreNeed = nFe / 2 * MM.Fe2O3 / 1000, chNeed = nFe * 3 / 4 * MM.C / 1000;
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">The shelter needs <b>700 kg of iron</b> for nails and beams. The furnace gives a <b>90% yield</b>. Set the <b>ore</b> and <b>char</b> that deliver it with the least waste: just enough of each, in the equation’s ratio (2 Fe₂O₃ + 3 C → 4 Fe + 3 CO₂). Then enter the theoretical iron the load must allow for.</p>' +
    '<div class="mk-field-inputs"></div><div class="mk-ro2" aria-live="polite"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var inp = root.querySelector('.mk-field-inputs'), sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result'), ro = root.querySelector('.mk-ro2');
  var th = U.entry({ label: 'Theoretical iron the load must allow for', step: 0.1, unit: 'kg' });
  var ore = U.slider({ label: 'Ore, Fe₂O₃', min: 0, max: 2000, step: 1, value: 700, digits: 0, unit: 'kg', onInput: paint });
  var ch = U.slider({ label: 'Char, C', min: 0, max: 400, step: 0.5, value: 100, digits: 1, unit: 'kg', onInput: paint });
  inp.appendChild(th); inp.appendChild(ore); inp.appendChild(ch);
  function model() {
    var no = ore.get() * 1000 / MM.Fe2O3, nc = ch.get() * 1000 / MM.C, ext = Math.min(no / 2, nc / 3);
    return { iron: 4 * ext * MM.Fe / 1000, lim: Math.abs(no / 2 - nc / 3) < 0.002 * Math.max(no / 2, nc / 3) ? 'neither' : (no / 2 < nc / 3 ? 'ore' : 'char') };
  }
  function paint() { var m = model(); ro.innerHTML = '<div><span>Order</span><b>700 kg iron at 90% yield</b></div><div><span>Iron at best from this load</span><b>' + U.fmt(m.iron, 1) + ' kg</b></div><div><span>Runs out first</span><b>' + m.lim + '</b></div>'; }
  root.querySelector('.mk-field-go').appendChild(U.button('CHECK THE ORDER', 'mk-btn-hot', check));
  function check() {
    tries++;
    var t = th.get();
    if (!isFinite(t) || Math.abs(t - theo) > 1.0) { U.say(sayBox, 'v', 'Theoretical iron first: 700 kg ÷ 0.90 ≈ 777.8 kg. The load must allow for the losses.'); return; }
    var m = model(), oOk = Math.abs(ore.get() - oreNeed) <= oreNeed * 0.01, cOk = Math.abs(ch.get() - chNeed) <= chNeed * 0.01 + 0.5;
    if (m.iron < theo * 0.995) { U.say(sayBox, 'v', 'This load makes only ' + U.fmt(m.iron, 1) + ' kg at best. It must allow for 777.8 kg.'); return; }
    var all = oOk && cOk;
    var stars = U.field(all ? (tries === 1 ? 3 : 2) : 1);
    U.say(sayBox, 'v', all ? 'Order set: about ' + U.fmt(oreNeed, 0) + ' kg ore and ' + U.fmt(chNeed, 1) + ' kg char, nothing left over, 777.8 kg theoretical, 700 kg at 90%.' : 'Enough iron, but with waste: the least-waste load is about ' + U.fmt(oreNeed, 0) + ' kg ore and ' + U.fmt(chNeed, 1) + ' kg char, in the ratio 2 to 3.');
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
  }
  paint();
  window.MK_FIELD_NAIL = { solve: function () { th.set(theo.toFixed(1)); ore.set(Math.round(oreNeed)); ch.set(Math.round(chNeed * 2) / 2); paint(); check(); }, check: check,
    fail: function () { th.set('700'); check(); }, need: { ore: oreNeed, ch: chNeed, theo: theo } };
  MK_QZ.push({ id: 'nail-order', tab: 'field', title: 'NAIL ORDER', missions: [{ id: 'b1', label: 'Batch Test', steps: ['Theoretical 700 ÷ 0.90 = 777.8 kg', 'Ore about 1112 kg', 'Char about 125.5 kg'], hook: 'MK_FIELD_NAIL', call: 'solve' }] });
})();
