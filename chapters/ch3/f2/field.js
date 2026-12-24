/* III.2 BATCH TEST · Label the Jars. Mo's labels are wrong. Build four formulas by snapping ions to zero charge
   (counts of each ion) and name each compound by choosing its name. No multiple choice: counts are entered. */
(function () {
  var U = MKCH, root = document.getElementById('field-root');
  var JARS = [
    { mo: 'MgCl', cat: 'Mg²⁺', an: 'Cl⁻', qc: 2, qa: 1, nc: 1, na: 2, f: 'MgCl₂', name: 'magnesium chloride' },
    { mo: 'FeO', cat: 'Fe³⁺', an: 'O²⁻', qc: 3, qa: 2, nc: 2, na: 3, f: 'Fe₂O₃', name: 'iron(III) oxide' },
    { mo: 'CaCO', cat: 'Ca²⁺', an: 'CO₃²⁻', qc: 2, qa: 2, nc: 1, na: 1, f: 'CaCO₃', name: 'calcium carbonate' },
    { mo: 'AlO', cat: 'Al³⁺', an: 'O²⁻', qc: 3, qa: 2, nc: 2, na: 3, f: 'Al₂O₃', name: 'aluminium oxide' }
  ];
  var NAMES = ['magnesium chloride', 'iron(III) oxide', 'calcium carbonate', 'aluminium oxide', 'iron(II) oxide', 'calcium carbide'];
  var tries = 0, rows = [];
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">Mo labelled four jars <b>MgCl</b>, <b>FeO</b>, <b>CaCO</b> and <b>AlO</b>. Rebuild each formula by snapping ions until the total charge is zero: enter how many positive ions and how many negative ions one formula unit needs. Then choose the correct name for each.</p>' +
    '<div class="mk-field-inputs b3-jars"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var inp = root.querySelector('.b3-jars'), sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result');
  JARS.forEach(function (J, i) {
    var box = U.el('div', 'mk-ctl b3-jar'); box.innerHTML = '<span class="mk-ctl-lab">Jar ' + (i + 1) + ' · Mo wrote ' + J.mo + ' · ions ' + J.cat + ' and ' + J.an + '</span>';
    var c = U.entry({ label: 'Number of ' + J.cat, step: 1, digits: 0 });
    var a = U.entry({ label: 'Number of ' + J.an, step: 1, digits: 0 });
    var sel = U.el('div', 'mk-ctl'); sel.innerHTML = '<label for="jn' + i + '">Name</label><div class="mk-ctl-row"><select id="jn' + i + '" aria-label="Name for jar ' + (i + 1) + '"><option value="">choose…</option>' + NAMES.map(function (n) { return '<option>' + n + '</option>'; }).join('') + '</select></div>';
    box.appendChild(c); box.appendChild(a); box.appendChild(sel); inp.appendChild(box);
    rows.push({ c: c, a: a, sel: sel.querySelector('select') });
  });
  root.querySelector('.mk-field-go').appendChild(U.button('CHECK THE LABELS', 'mk-btn-hot', check));
  function check() {
    tries++;
    var fOk = 0, nOk = 0, msgs = [];
    JARS.forEach(function (J, i) {
      var nc = rows[i].c.get(), na = rows[i].a.get();
      var q = nc * J.qc - na * J.qa;
      if (nc === J.nc && na === J.na) fOk++; else msgs.push('Jar ' + (i + 1) + ': ' + (isFinite(nc) && isFinite(na) ? 'charge ' + (q > 0 ? '+' : '') + q : 'counts missing'));
      if (rows[i].sel.value === J.name) nOk++;
    });
    if (fOk < 4) { U.say(sayBox, 'v', 'Formula units still off: ' + msgs.join('; ') + '. Balance the charges, then use the smallest whole numbers.'); return; }
    var stars = U.field(nOk === 4 ? (tries === 1 ? 3 : 2) : 1);
    U.say(sayBox, 'v', 'Formulas: ' + JARS.map(function (J) { return J.f; }).join(', ') + '. ' + (nOk === 4 ? 'All four names are right.' : nOk + ' of 4 names right. Iron(III) means Fe³⁺; carbonate is CO₃²⁻.'));
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
  }
  window.MK_FIELD_JARS = { solve: function () { JARS.forEach(function (J, i) { rows[i].c.set(String(J.nc)); rows[i].a.set(String(J.na)); rows[i].sel.value = J.name; }); check(); }, check: check };
  MK_QZ.push({ id: 'label-jars', tab: 'field', title: 'LABEL THE JARS', missions: [{ id: 'b1', label: 'Batch Test', steps: ['MgCl₂, Fe₂O₃, CaCO₃, Al₂O₃', 'Names: magnesium chloride, iron(III) oxide, calcium carbonate, aluminium oxide'], hook: 'MK_FIELD_JARS', call: 'solve' }] });
})();
