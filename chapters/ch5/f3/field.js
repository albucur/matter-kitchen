/* V.3 BATCH TEST · Missing Rung. Arrange three reaction tiles, flipping and scaling, to get the enthalpy of
   Fe2O3 + 3 CO -> 2 Fe + 3 CO2 (about -25 kJ). Tiles: (1) 2 Fe + 3/2 O2 -> Fe2O3, (2) C + O2 -> CO2, (3) C + 1/2 O2 -> CO? No:
   tiles are written as formation reactions so the route is clear. */
(function () {
  var U = MKCH, HF = MK_CH5_HF, root = document.getElementById('field-root');
  var TILES = {
    1: { eq: '2 Fe + 3/2 O₂ → Fe₂O₃', dH: HF.Fe2O3, v: { Fe: -2, O2: -1.5, Fe2O3: 1 } },
    2: { eq: 'C + O₂ → CO₂', dH: HF.CO2, v: { C: -1, O2: -1, CO2: 1 } },
    3: { eq: 'C + 1/2 O₂ → CO', dH: HF.CO, v: { C: -1, O2: -0.5, CO: 1 } }
  };
  var TV = { Fe2O3: -1, CO: -3, Fe: 2, CO2: 3 }, WANT = 3 * HF.CO2 - (HF.Fe2O3 + 3 * HF.CO);
  var st = { 1: { flip: 1, scale: 0 }, 2: { flip: 1, scale: 0 }, 3: { flip: 1, scale: 0 } }, tries = 0;
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">Missing rung: find ΔH for <b>Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂</b>. Arrange the three tiles, flipping and scaling each, until they add up to that reaction. Then enter ΔH.</p>' +
    '<div class="b5-tiles"></div><div class="mk-field-inputs"></div><div class="mk-ro2" aria-live="polite"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var tilesBox = root.querySelector('.b5-tiles'), inp = root.querySelector('.mk-field-inputs'), sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result'), ro = root.querySelector('.mk-ro2');
  var ans = U.entry({ label: 'ΔH for the reaction', step: 0.1, unit: 'kJ' }); inp.appendChild(ans);
  function eqOf(k) { var t = TILES[k]; if (st[k].flip === 1) return t.eq; var p = t.eq.split(' → '); return p[1] + ' → ' + p[0]; }
  function sum() {
    var tot = {}, dH = 0;
    [1, 2, 3].forEach(function (k) { var f = st[k].flip * st[k].scale; dH += f * TILES[k].dH; Object.keys(TILES[k].v).forEach(function (sp) { tot[sp] = (tot[sp] || 0) + f * TILES[k].v[sp]; }); });
    var match = ['C', 'O2', 'CO', 'CO2', 'Fe', 'Fe2O3'].every(function (sp) { return Math.abs((tot[sp] || 0) - (TV[sp] || 0)) < 1e-9; });
    return { dH: dH, match: match };
  }
  function paint() {
    tilesBox.innerHTML = [1, 2, 3].map(function (k) {
      var s = st[k];
      return '<div class="b5-tile" data-tile="' + k + '"><b>Tile ' + k + '</b><span class="b5-eq">' + eqOf(k) + '</span><span>ΔH = ' + (s.flip * TILES[k].dH > 0 ? '+' : '−') + U.fmt(Math.abs(TILES[k].dH), 1) + ' kJ</span>' +
        '<span class="b5-btns"><button type="button" class="mk-btn" data-flip="' + k + '">' + (s.flip === 1 ? 'FLIP' : 'FLIPPED') + '</button>' +
        [0, 1, 2, 3].map(function (m) { return '<button type="button" class="mk-chip" data-scale="' + k + '" data-m="' + m + '" aria-pressed="' + (s.scale === m) + '">×' + m + '</button>'; }).join('') + '</span></div>';
    }).join('');
    tilesBox.querySelectorAll('[data-flip]').forEach(function (b) { b.onclick = function () { var k = b.getAttribute('data-flip'); st[k].flip = -st[k].flip; paint(); }; });
    tilesBox.querySelectorAll('[data-scale]').forEach(function (b) { b.onclick = function () { st[b.getAttribute('data-scale')].scale = +b.getAttribute('data-m'); paint(); }; });
    var sm = sum();
    ro.innerHTML = '<div><span>Sum of tiles ΔH</span><b>' + (sm.dH > 0 ? '+' : sm.dH < 0 ? '−' : '') + U.fmt(Math.abs(sm.dH), 1) + ' kJ</b></div><div><span>Adds up to the target?</span><b>' + (sm.match ? 'yes' : 'not yet') + '</b></div>';
  }
  root.querySelector('.mk-field-go').appendChild(U.button('CHECK THE RUNG', 'mk-btn-hot', check));
  function check() {
    tries++;
    var sm = sum();
    if (!sm.match) { U.say(sayBox, 'v', 'The tiles do not add up to Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂ yet. Fe₂O₃ must be on the left, so flip tile 1. Carbon must cancel.'); return; }
    var v = ans.get(), aOk = isFinite(v) && Math.abs(v - WANT) <= 0.3;
    var stars = U.field(aOk ? (tries === 1 ? 3 : 2) : 1);
    U.say(sayBox, 'v', aOk ? 'Tile 1 flipped, tile 2 × 3, tile 3 flipped × 3: ΔH = ' + U.fmt(WANT, 1) + ' kJ, about −25 kJ.' : 'The tiles are right. Now enter their sum, with its sign.');
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
  }
  paint();
  window.MK_FIELD_RUNG = { solve: function () { st = { 1: { flip: -1, scale: 1 }, 2: { flip: 1, scale: 3 }, 3: { flip: -1, scale: 3 } }; ans.set(WANT.toFixed(1)); paint(); check(); }, check: check,
    fail: function () { st = { 1: { flip: 1, scale: 1 }, 2: { flip: 1, scale: 0 }, 3: { flip: 1, scale: 0 } }; paint(); check(); }, want: WANT };
  MK_QZ.push({ id: 'missing-rung', tab: 'field', title: 'MISSING RUNG', missions: [{ id: 'b1', label: 'Batch Test', steps: ['Flip tile 1', 'Tile 2 × 3', 'Flip tile 3 × 3', 'ΔH ≈ −24.8 kJ'], hook: 'MK_FIELD_RUNG', call: 'solve' }] });
})();
