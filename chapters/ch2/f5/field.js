/* II.5 BATCH TEST · Mystery Jumps. Five successive ionisation energies of a mystery element show one great jump.
   Place the element in its column and give the formula of its chloride. No multiple choice. */
(function () {
  var U = MKCH, root = document.getElementById('field-root');
  var IE = [738, 1451, 7733, 10543, 13630];
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">Cass hands you five successive ionisation energies of a mystery element from the third row, in kJ/mol: <b>738, 1451, 7733, 10543, 13630</b>. One great jump is hidden in that list. Enter how many outer electrons the element has, then the formula of the chloride it forms.</p>' +
    '<svg viewBox="0 0 600 300" class="mk-svg2" role="img" aria-label="Bar chart of five successive ionisation energies"></svg>' +
    '<div class="mk-field-inputs"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var svg = root.querySelector('svg'), inp = root.querySelector('.mk-field-inputs'), sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result');
  var s = '<line x1="50" y1="250" x2="580" y2="250" stroke="#99B3B8" stroke-width="2"/>';
  IE.forEach(function (v, i) { var h = 190 * Math.log10(v) / Math.log10(20000), x = 80 + i * 100; s += '<rect x="' + x + '" y="' + (250 - h) + '" width="60" height="' + h + '" fill="' + (i >= 2 ? '#E5A93B' : '#4FD1B5') + '"/><text x="' + (x + 30) + '" y="280" text-anchor="middle" font-size="22">' + (i + 1) + '</text><text x="' + (x + 30) + '" y="' + (242 - h) + '" text-anchor="middle" font-size="20">' + v + '</text>'; });
  svg.innerHTML = s;
  var outer = U.entry({ label: 'Outer electrons', step: 1, digits: 0 });
  var chl = U.el('div', 'mk-ctl'); chl.innerHTML = '<label for="chlf">Chloride formula (for example NaCl)</label><div class="mk-ctl-row"><input id="chlf" type="text" autocomplete="off" spellcheck="false"></div>';
  inp.appendChild(outer); inp.appendChild(chl);
  root.querySelector('.mk-field-go').appendChild(U.button('PLACE THE ELEMENT', 'mk-btn-hot', check));
  function norm(s) { return String(s || '').replace(/[₀-₉]/g, function (c) { return String('₀₁₂₃₄₅₆₇₈₉'.indexOf(c)); }).replace(/\s+/g, '').toLowerCase(); }
  function check() {
    var oOk = outer.get() === 2, cOk = norm(chl.querySelector('input').value) === 'mgcl2';
    if (!oOk) { U.say(sayBox, 'v', 'Find where one cost is several times the one before. The electrons removed before that jump are the outer ones.'); return; }
    var stars = U.field(cOk ? 3 : 2);
    U.say(sayBox, 'v', 'The jump comes after 2 electrons (1451 to 7733 kJ/mol, more than five times), so two outer electrons: column 2, magnesium. Magnesium forms Mg²⁺, so its chloride is MgCl₂.' + (cOk ? '' : ' Check the chloride formula.'));
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
  }
  window.MK_FIELD_JUMPS = { solve: function () { outer.set('2'); chl.querySelector('input').value = 'MgCl2'; check(); }, check: check };
  MK_QZ.push({ id: 'mystery-jumps', tab: 'field', title: 'MYSTERY JUMPS', missions: [{ id: 'b1', label: 'Batch Test', steps: ['Outer electrons: 2', 'Chloride: MgCl2'], hook: 'MK_FIELD_JUMPS', call: 'solve' }] });
})();
