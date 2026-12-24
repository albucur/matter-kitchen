/* III.1 BATCH TEST · Rank the Pulls. Order six pairs from fully shared to fully transferred (smallest to largest
   pull difference), then enter the pull differences of the two closest pairs. No multiple choice. */
(function () {
  var U = MKCH, EN = MK_CH3_EN, root = document.getElementById('field-root');
  var PAIRS = [['H', 'H'], ['C', 'H'], ['H', 'Br'], ['H', 'Cl'], ['H', 'O'], ['Na', 'Cl']];
  function d(p) { return Math.abs(EN[p[0]] - EN[p[1]]); }
  function label(p) { return p[0] + '–' + p[1]; }
  var START = [3, 0, 5, 1, 4, 2];
  var order = START.slice(), tries = 0;
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">Six bonds: <b>H–H, C–H, H–Br, H–Cl, H–O, Na–Cl</b>. Put them in order from <b>fully shared</b> (smallest pull difference) to <b>fully transferred</b> (largest). Use the arrows to move a pair up or down. Then enter the pull difference Δχ of the <b>two closest</b> pairs in your order. Pauling values: H 2.20, C 2.55, Br 2.96, Cl 3.16, O 3.44, Na 0.93.</p>' +
    '<div class="b3-order" aria-label="Bond order"></div><div class="mk-field-inputs"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var list = root.querySelector('.b3-order'), inp = root.querySelector('.mk-field-inputs'), sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result');
  var e1 = U.entry({ label: 'Δχ of the first of the two closest pairs', step: 0.01, digits: 2 });
  var e2 = U.entry({ label: 'Δχ of the second of the two closest pairs', step: 0.01, digits: 2 });
  inp.appendChild(e1); inp.appendChild(e2);
  root.querySelector('.mk-field-go').appendChild(U.button('CHECK THE RANKING', 'mk-btn-hot', check));
  var sorted = PAIRS.map(function (p, i) { return i; }).sort(function (a, b) { return d(PAIRS[a]) - d(PAIRS[b]); });
  function closest() {
    var best = 0, gap = Infinity;
    for (var i = 0; i + 1 < sorted.length; i++) { var g = d(PAIRS[sorted[i + 1]]) - d(PAIRS[sorted[i]]); if (g < gap - 1e-9) { gap = g; best = i; } }
    return [d(PAIRS[sorted[best]]), d(PAIRS[sorted[best + 1]])];
  }
  function paint() {
    list.innerHTML = order.map(function (k, i) {
      return '<div class="b3-orow"><span>' + (i + 1) + '</span><b>' + label(PAIRS[k]) + '</b><button type="button" data-up="' + i + '" aria-label="Move ' + label(PAIRS[k]) + ' up">▲</button><button type="button" data-down="' + i + '" aria-label="Move ' + label(PAIRS[k]) + ' down">▼</button></div>';
    }).join('');
    list.querySelectorAll('[data-up]').forEach(function (b) { b.onclick = function () { var i = +b.getAttribute('data-up'); if (i > 0) { var t = order[i]; order[i] = order[i - 1]; order[i - 1] = t; paint(); } }; });
    list.querySelectorAll('[data-down]').forEach(function (b) { b.onclick = function () { var i = +b.getAttribute('data-down'); if (i < order.length - 1) { var t = order[i]; order[i] = order[i + 1]; order[i + 1] = t; paint(); } }; });
  }
  function check() {
    tries++;
    var okOrder = order.every(function (k, i) { return k === sorted[i]; });
    if (!okOrder) {
      var bad = 0; for (var i = 0; i < order.length; i++) if (order[i] !== sorted[i]) { bad = i; break; }
      U.say(sayBox, 'v', 'Not in order yet. Position ' + (bad + 1) + ' holds ' + label(PAIRS[order[bad]]) + ' (Δχ ' + d(PAIRS[order[bad]]).toFixed(2) + '). Work out each Δχ and compare neighbours.');
      return;
    }
    var c = closest(), v = [e1.get(), e2.get()].sort(function (a, b) { return a - b; });
    var okC = isFinite(v[0]) && isFinite(v[1]) && Math.abs(v[0] - c[0]) <= 0.011 && Math.abs(v[1] - c[1]) <= 0.011;
    var stars = U.field(okC ? (tries === 1 ? 3 : 2) : 1);
    U.say(sayBox, 'v', 'Order: ' + sorted.map(function (k) { return label(PAIRS[k]) + ' ' + d(PAIRS[k]).toFixed(2); }).join(', ') + '. ' +
      (okC ? 'The two closest are H–Br (' + c[0].toFixed(2) + ') and H–Cl (' + c[1].toFixed(2) + '), only ' + (c[1] - c[0]).toFixed(2) + ' apart: both polar covalent.' : 'Now the two closest: look for the smallest gap between neighbours.'));
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
  }
  paint();
  window.MK_FIELD_RANKPULLS = { solve: function () { order = sorted.slice(); var c = closest(); e1.set(c[0].toFixed(2)); e2.set(c[1].toFixed(2)); paint(); check(); }, check: check,
    move: function (from, to) { var t = order.splice(from, 1)[0]; order.splice(to, 0, t); paint(); } };
  MK_QZ.push({ id: 'rank-pulls', tab: 'field', title: 'RANK THE PULLS', missions: [{ id: 'b1', label: 'Batch Test', steps: ['Order: H–H, C–H, H–Br, H–Cl, H–O, Na–Cl', 'Closest pair Δχ: 0.76 and 0.96'], hook: 'MK_FIELD_RANKPULLS', call: 'solve' }] });
})();
