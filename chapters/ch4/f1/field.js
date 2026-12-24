/* IV.1 BATCH TEST · Shape Call. Build CO₂, BF₃, CH₄, NH₃ and H₂O by setting their pairs; name each shape and predict
   each angle. No multiple choice for angles: angles are entered as numbers. */
(function () {
  var U = MKCH, V = MK_CH4_VSEPR, root = document.getElementById('field-root');
  var MOLS = ['CO2', 'BF3', 'CH4', 'NH3', 'H2O'];
  var SHAPES = ['linear', 'trigonal planar', 'tetrahedral', 'trigonal pyramidal', 'bent'];
  var tries = 0, rows = [];
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">Five molecules are drawn flat on the card. For each one, set the <b>bonding pairs</b> and <b>lone pairs</b> on the central atom, choose the <b>molecular shape</b>, and enter the <b>bond angle</b> you predict.</p>' +
    '<div class="mk-field-inputs b3-jars"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var inp = root.querySelector('.b3-jars'), sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result');
  MOLS.forEach(function (k, i) {
    var m = V[k];
    var box = U.el('div', 'mk-ctl b3-jar'); box.innerHTML = '<span class="mk-ctl-lab">Molecule ' + (i + 1) + ' · ' + m.name + ', ' + m.f + '</span>';
    var bp = U.entry({ label: 'Bonding pairs', step: 1, digits: 0 });
    var lp = U.entry({ label: 'Lone pairs', step: 1, digits: 0 });
    var sel = U.el('div', 'mk-ctl'); sel.innerHTML = '<label for="sh' + i + '">Shape</label><div class="mk-ctl-row"><select id="sh' + i + '" aria-label="Shape for ' + m.f + '"><option value="">choose…</option>' + SHAPES.map(function (n) { return '<option>' + n + '</option>'; }).join('') + '</select></div>';
    var ang = U.entry({ label: 'Bond angle', step: 0.5, digits: 1, unit: '°' });
    box.appendChild(bp); box.appendChild(lp); box.appendChild(sel); box.appendChild(ang); inp.appendChild(box);
    rows.push({ bp: bp, lp: lp, sel: sel.querySelector('select'), ang: ang });
  });
  root.querySelector('.mk-field-go').appendChild(U.button('CHECK THE SHAPES', 'mk-btn-hot', check));
  function check() {
    tries++;
    var pOk = 0, sOk = 0, aOk = 0, msgs = [];
    MOLS.forEach(function (k, i) {
      var m = V[k], r = rows[i];
      if (r.bp.get() === m.bp && r.lp.get() === m.lp) pOk++; else msgs.push(m.f + ': pairs');
      if (r.sel.value === m.shape) sOk++;
      if (isFinite(r.ang.get()) && Math.abs(r.ang.get() - m.angle) <= 1.0) aOk++;
    });
    if (pOk < 5) { U.say(sayBox, 'v', 'Pair counts still off (' + msgs.map(function (x) { return x.split(':')[0]; }).join(', ') + '). Draw each Lewis structure: a double bond counts as one domain.'); return; }
    var all = sOk === 5 && aOk === 5;
    var stars = U.field(all ? (tries === 1 ? 3 : 2) : 1);
    U.say(sayBox, 'v', 'Shapes right: ' + sOk + ' of 5. Angles right: ' + aOk + ' of 5. ' + (all ? 'CO₂ 180°, BF₃ 120°, CH₄ 109.5°, NH₃ about 107°, H₂O about 104.5°: lone pairs squeeze the bonds.' : 'Recall: linear 180°, trigonal planar 120°, tetrahedral 109.5°; lone pairs squeeze ammonia to about 107° and water to about 104.5°.'));
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
  }
  window.MK_FIELD_SHAPECALL = { solve: function () { MOLS.forEach(function (k, i) { var m = V[k], r = rows[i]; r.bp.set(String(m.bp)); r.lp.set(String(m.lp)); r.sel.value = m.shape; r.ang.set(String(m.angle)); }); check(); }, check: check,
    fail: function () { MOLS.forEach(function (k, i) { rows[i].bp.set('1'); rows[i].lp.set('0'); }); check(); } };
  MK_QZ.push({ id: 'shape-call', tab: 'field', title: 'SHAPE CALL', missions: [{ id: 'b1', label: 'Batch Test', steps: ['Pairs: CO₂ 2/0, BF₃ 3/0, CH₄ 4/0, NH₃ 3/1, H₂O 2/2', 'Shapes: linear, trigonal planar, tetrahedral, trigonal pyramidal, bent', 'Angles: 180, 120, 109.5, 107, 104.5'], hook: 'MK_FIELD_SHAPECALL', call: 'solve' }] });
})();
