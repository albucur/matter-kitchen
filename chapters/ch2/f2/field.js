/* II.2 BATCH TEST · Rock Without a Name. An unknown spectrum is a blend. Switch on the reference line sets that
   account for every line, then give the energy of the strongest line. No multiple choice. */
(function () {
  var K = MK_CH2_KEYS.rockname, U = MKCH, root = document.getElementById('field-root'), L = MK_CH2_LINES, COL = MK_SPEC_COLOUR;
  var REFS = ['Na', 'K', 'Li', 'Ca', 'Sr', 'Cu', 'H'];
  var RN = { Na: 'Sodium', K: 'Potassium', Li: 'Lithium', Ca: 'Calcium', Sr: 'Strontium', Cu: 'Copper', H: 'Hydrogen' };
  var blend = []; K.blend.forEach(function (r) { blend = blend.concat(L[r]); });
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">Crate nine holds a rock whose flame gives the spectrum below. It is a <b>blend</b>. Switch on reference line sets until <b>every</b> line of the unknown is accounted for and no reference line is left unmatched. Then read the strongest line (the blue one) and give its photon energy.</p>' +
    '<svg viewBox="0 0 640 300" class="mk-svg2" role="img" aria-label="Unknown line spectrum with reference markers"></svg><div class="mk-picks" id="refs" role="group" aria-label="Reference line sets"></div>' +
    '<div class="mk-field-inputs"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var svg = root.querySelector('svg'), refs = root.querySelector('#refs'), inp = root.querySelector('.mk-field-inputs'), sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result');
  var on = {};
  REFS.forEach(function (r) { var b = U.el('button', 'mk-pick', RN[r]); b.type = 'button'; b.setAttribute('data-r', r); b.setAttribute('aria-pressed', 'false'); b.onclick = function () { on[r] = !on[r]; b.setAttribute('aria-pressed', String(on[r])); paint(); }; refs.appendChild(b); });
  var line = U.entry({ label: 'Strongest line', step: 0.1, unit: 'nm', digits: 1 });
  var en = U.entry({ label: 'Its photon energy', step: 0.001e-19, units: ['J', 'kJ', 'nm'], digits: 3 });
  inp.appendChild(line); inp.appendChild(en);
  root.querySelector('.mk-field-go').appendChild(U.button('ACCOUNT FOR THE LINES', 'mk-btn-hot', check));
  function X(nm) { return 30 + (nm - 380) / 400 * 580; }
  function paint() {
    var s = '<text x="20" y="32" font-size="22">UNKNOWN ROCK</text><rect x="30" y="42" width="580" height="100" rx="4" fill="#020608" stroke="#2B4956" stroke-width="2"/>';
    blend.forEach(function (nm) { var x = X(nm), c = COL(nm); s += '<rect x="' + (x - 5) + '" y="45" width="10" height="94" fill="' + c + '" opacity=".28"/><rect x="' + (x - 1.8) + '" y="45" width="3.6" height="94" fill="' + c + '"/>'; });
    s += '<rect x="30" y="160" width="580" height="60" rx="4" fill="#020608" stroke="#2B4956" stroke-width="2"/>';
    REFS.forEach(function (r) { if (!on[r]) return; L[r].forEach(function (nm) { var x = X(nm); s += '<path d="M' + (x - 7) + ' 158 l7 9 l7 -9 Z" fill="#ECF2F0"/><line x1="' + x + '" y1="164" x2="' + x + '" y2="216" stroke="' + COL(nm) + '" stroke-width="2"/>'; }); });
    s += '<line x1="30" y1="236" x2="610" y2="236" stroke="#99B3B8" stroke-width="2"/>';
    for (var nm = 400; nm <= 750; nm += 50) s += '<line x1="' + X(nm) + '" y1="236" x2="' + X(nm) + '" y2="243" stroke="#99B3B8"/><text x="' + X(nm) + '" y="268" text-anchor="middle" font-size="20">' + nm + '</text>';
    s += '<text x="610" y="294" text-anchor="end" font-size="20" fill="#99B3B8">nm</text>';
    svg.innerHTML = s;
  }
  function check() {
    var chosen = REFS.filter(function (r) { return on[r]; }).sort().join(','), want = K.blend.slice().sort().join(',');
    if (chosen !== want) {
      var extra = REFS.filter(function (r) { return on[r] && K.blend.indexOf(r) < 0; }), missing = K.blend.filter(function (r) { return !on[r]; });
      U.say(sayBox, 'v', extra.length ? 'Some markers do not sit on any line of the unknown: ' + extra.map(function (r) { return RN[r].toLowerCase(); }).join(', ') + '.' : missing.length ? 'Some lines of the unknown have no marker yet.' : 'Switch on the reference sets.');
      return;
    }
    var lOk = isFinite(line.get()) && Math.abs(line.get() - K.strongestNm) <= K.tolNm;
    var v = en.get(), u = en.unit(), eJ = u === 'J' ? v : u === 'kJ' ? v * 1000 : NaN, eOk = isFinite(eJ) && U.within(eJ, K.strongestE, K.tolE);
    if (!lOk) { U.say(sayBox, 'v', 'Every line is accounted for. Now read the strongest line, the blue one, on the scale.'); return; }
    var stars = U.field(eOk ? 3 : 2);
    U.say(sayBox, 'v', 'The blend is strontium and sodium. The strongest line is at 460.7 nm: E = hc ÷ λ = 6.626 × 10⁻³⁴ × 2.998 × 10⁸ ÷ 4.607 × 10⁻⁷ = 4.31 × 10⁻¹⁹ J.' + (eOk ? '' : u ? ' Your energy is off, or its unit is.' : ' Choose the energy unit.'));
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
  }
  paint();
  window.MK_FIELD_ROCKNAME = { solve: function () { K.blend.forEach(function (r) { if (!on[r]) refs.querySelector('[data-r="' + r + '"]').click(); }); line.set('460.7'); en.set('4.31e-19', 'J'); check(); }, check: check };
  MK_QZ.push({ id: 'rock-without-a-name', tab: 'field', title: 'ROCK WITHOUT A NAME', missions: [{ id: 'b1', label: 'Batch Test', steps: ['Switch on strontium and sodium', 'Strongest line 460.7 nm', 'Energy 4.31e-19 J'], hook: 'MK_FIELD_ROCKNAME', call: 'solve' }] });
})();
