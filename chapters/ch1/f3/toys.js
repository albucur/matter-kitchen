/* I.3 BENCH RUN · RATIO FORGE. Compounds form in one fixed mass ratio (Proust); find it, predict the leftovers. */
(function () {
  var K = MK_CH1_KEYS.forge, U = MKCH, root = document.getElementById('toy-root');
  var AW = { Fe: 55.845, S: 32.06, H: 1.008, O: 15.999, Cu: 63.546 };
  var RECIPES = {
    fes: { label: 'Iron + sulfur', a: 'Fe', b: 'S', na: 1, nb: 1, prod: 'iron sulfide \\(\\ce{FeS}\\)' },
    h2o: { label: 'Hydrogen + oxygen', a: 'H', b: 'O', na: 2, nb: 1, prod: 'water \\(\\ce{H2O}\\)' },
    cuo: { label: 'Copper + oxygen (black)', a: 'Cu', b: 'O', na: 1, nb: 1, prod: 'black copper oxide \\(\\ce{CuO}\\)' },
    cu2o: { label: 'Copper + oxygen (red)', a: 'Cu', b: 'O', na: 2, nb: 1, prod: 'red copper oxide \\(\\ce{Cu2O}\\)' }
  };
  var MISSIONS = [
    { id: 'm1', label: 'M1', text: 'Load <b>7.00 g of iron</b>. Find the sulfur that leaves <b>nothing</b> over, and predict the product mass.', r: 'fes', a: K.m1.fe, kind: 'exact', want: K.m1.product },
    { id: 'm2', label: 'M2', text: 'Load <b>10.0 g of iron</b> with <b>4.02 g of sulfur</b>. Predict how much iron is left over.', r: 'fes', a: K.m2.fe, b: K.m2.s, kind: 'left', want: K.m2.left },
    { id: 'm3', label: 'M3', text: 'Load <b>1.008 g of hydrogen</b>. Find the oxygen that leaves nothing over, and predict the water.', r: 'h2o', a: K.m3.h, kind: 'exact', want: K.m3.water },
    { id: 'm4', label: 'M4', bonus: true, text: 'Load <b>10.0 g of copper</b>. Make the black oxide with nothing over, then the red one. Predict each oxygen mass.', r: 'cuo', a: K.m4.cu, kind: 'two', want: [K.m4.oBlack, K.m4.oRed] }
  ];
  var runs = 0, won = false, anyRatio = false, sub = 0;
  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 420 300" class="mk-svg" role="img" aria-label="Two hoppers feeding the forge"></svg><div class="mk-readout" aria-live="polite"></div><p class="mk-caption">⚠ Never try this at home: heating iron with sulfur gives off toxic sulfur dioxide. In the game, the forge is sealed.</p></div><div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), readout = root.querySelector('.mk-readout');
  var recipe = U.seg({ label: 'Recipe', items: Object.keys(RECIPES).map(function (k) { return [k, RECIPES[k].label]; }), value: 'fes', onChange: paint });
  var ma = U.entry({ label: 'Hopper A', step: 0.01, unit: 'g', digits: 2 }), mbx = U.entry({ label: 'Hopper B', step: 0.01, unit: 'g', digits: 2 });
  var pred = U.entry({ label: 'Your prediction', step: 0.01, unit: 'g', digits: 2 });
  var row = U.el('div', 'mk-row'); row.appendChild(U.button('FORGE', 'mk-btn-hot', forge));
  var brk = U.toggle({ label: 'BREAK ONE RULE: ANY RATIO', cls: 'mk-break', onChange: function (v) { anyRatio = v; U.say(sayBox, 'v', v ? 'Now anything combines with anything in any amount. Every batch is a different substance. Proust weeps.' : 'Rule restored. One compound, one ratio.'); } });
  [recipe, ma, mbx, pred, row, brk].forEach(function (x) { ctl.appendChild(x); });
  ma.addEventListener('input', paint); mbx.addEventListener('input', paint);
  var fx = U.el('div', 'mk-fxhost'); ctl.appendChild(fx); MKDeck.fnButton(fx, ['ratio']);
  var board = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) { var m = byId(id); sub = 0; recipe.set(m.r); ma.set(m.a.toFixed(m.a < 2 ? 3 : 2)); if (m.b) mbx.set(m.b.toFixed(2)); else mbx.set(''); pred.set(''); U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text); paint(); });
  function byId(id) { return MISSIONS.filter(function (x) { return x.id === id; })[0]; }
  function react(rk, a, b) {
    var R = RECIPES[rk], ra = R.na * AW[R.a], rb = R.nb * AW[R.b];
    if (anyRatio) return { prod: a + b, la: 0, lb: 0, needB: b };
    var units = Math.min(a / ra, b / rb);
    return { prod: units * (ra + rb), la: a - units * ra, lb: b - units * rb, needB: a * rb / ra };
  }
  function forge() {
    var a = ma.get(), b = mbx.get(), p = pred.get(), rk = recipe.get();
    if (!isFinite(a) || !isFinite(b) || a <= 0 || b <= 0) { U.say(sayBox, 'n', 'Load both hoppers first.'); return; }
    var r = react(rk, a, b), m = byId(board.active());
    runs++; paint(r);
    var out = 'Made ' + U.fmt(r.prod) + ' g of ' + RECIPES[rk].prod + '. Left over: ' + U.fmt(r.la) + ' g ' + RECIPES[rk].a + ', ' + U.fmt(r.lb) + ' g ' + RECIPES[rk].b + '.';
    if (anyRatio) { U.say(sayBox, 'v', out + ' And next batch will be different again. Turn the rule back on to score.'); return; }
    if (!m || board.isDone(m.id)) { U.say(sayBox, 'n', out); return; }
    var wantR = m.kind === 'two' ? (sub ? 'cu2o' : 'cuo') : m.r;
    if (rk !== wantR || Math.abs(a - m.a) > 1e-6) { U.say(sayBox, 'n', out + ' (Set up the order: ' + RECIPES[wantR].label + ', ' + m.a + ' g in hopper A.)'); return; }
    var ok;
    if (m.kind === 'left') ok = Math.abs(b - m.b) < 1e-6 && isFinite(p) && Math.abs(p - m.want) <= K.tol + 1e-9;
    else if (m.kind === 'exact') ok = Math.abs(r.la) <= K.tol && Math.abs(r.lb) <= K.tol && isFinite(p) && Math.abs(p - m.want) <= K.tol + 1e-9;
    else ok = Math.abs(r.la) <= K.tol && Math.abs(r.lb) <= K.tol && isFinite(p) && Math.abs(p - m.want[sub]) <= K.tol + 1e-9 && Math.abs(b - m.want[sub]) <= K.tol + 1e-9;
    if (!ok) { U.say(sayBox, 'v', out + (Math.abs(r.la) > K.tol || Math.abs(r.lb) > K.tol ? (m.kind === 'left' ? '' : ' Something is left over, so that was not the ratio.') : '') + (isFinite(p) ? ' Your prediction was off.' : ' No prediction, no credit.')); return; }
    if (m.kind === 'two' && sub === 0) { sub = 1; recipe.set('cu2o'); mbx.set(''); pred.set(''); U.say(sayBox, 'v', out + ' Now the red one: same copper, how much oxygen?'); return; }
    board.done(m.id); if (m.bonus) { MKCH.expert(); U.say(sayBox, 'v', out + ' 2.52 ÷ 1.26 = 2. Small whole numbers: Dalton\u2019s clue.'); }
    else U.say(sayBox, 'v', out + (m.id === 'm2' ? ' The iron that had no sulfur partner just sits there.' : ' One compound, one ratio. Logged.'));
    if (board.allCore() && !won) { won = true; MKCH.win(runs <= 4 ? 3 : runs <= 7 ? 2 : 1); } else { var n = board.next(); if (n && board.isDone(m.id)) board.pick(n); }
  }
  function paint(r) {
    var a = ma.get() || 0, b = mbx.get() || 0, R = RECIPES[recipe.get()]; r = r && r.prod != null ? r : null;
    var ha = Math.min(1, a / 12), hb = Math.min(1, b / 12);
    svg.innerHTML = '<rect x="40" y="40" width="90" height="150" rx="10" fill="#e7dccb" stroke="#e0a070" stroke-width="3"/><rect x="44" y="' + (186 - 142 * ha) + '" width="82" height="' + (142 * ha) + '" fill="#6e6e6e"/><text x="85" y="212" text-anchor="middle" font-size="16" fill="#ECF2F0">' + R.a + '</text>' +
      '<rect x="290" y="40" width="90" height="150" rx="10" fill="#e7dccb" stroke="#e0a070" stroke-width="3"/><rect x="294" y="' + (186 - 142 * hb) + '" width="82" height="' + (142 * hb) + '" fill="' + (R.b === 'S' ? '#e8c547' : '#9fe3ff') + '"/><text x="335" y="212" text-anchor="middle" font-size="16" fill="#ECF2F0">' + R.b + '</text>' +
      '<path d="M130 120 L180 200 M290 120 L240 200" stroke="#8e9aa6" stroke-width="8"/><rect x="170" y="200" width="80" height="60" rx="10" fill="#5a6470"/><path d="M190 262 q10 -20 20 0 q10 -20 20 0z" fill="#f07a1a"/>' +
      (r ? '<rect x="175" y="' + (255 - Math.min(50, r.prod * 3)) + '" width="70" height="' + Math.min(50, r.prod * 3) + '" fill="' + (recipe.get() === 'cu2o' ? '#b5442e' : recipe.get() === 'h2o' ? '#2f9db0' : '#99B3B8') + '"/>' : '');
    readout.innerHTML = '<span class="mk-small">FORGE RUNS</span><b>' + runs + '</b><span class="mk-small">par 4</span>' + (r ? '<span class="mk-small">product ' + U.fmt(r.prod) + ' g · left ' + U.fmt(r.la) + ' / ' + U.fmt(r.lb) + ' g</span>' : '');
  }
  board.pick('m1');
  var SOL = { m1: [[K.m1.s, K.m1.product]], m2: [[K.m2.s, K.m2.left]], m3: [[K.m3.o, K.m3.water]], m4: [[K.m4.oBlack, K.m4.oBlack], [K.m4.oRed, K.m4.oRed]] };
  window.MK_TOY_RATIOFORGE = { setRecipe: function (k) { recipe.set(k); }, load: function (a, b) { ma.set(a); mbx.set(b); }, predict: function (g) { pred.set(g); }, forge: forge, react: react,
    state: function () { return { runs: runs, active: board.active(), done: MISSIONS.map(function (m) { return board.isDone(m.id); }) }; },
    solve: function (id) { id = id || board.active(); if (board.active() !== id) board.pick(id); var m = byId(id); SOL[id].forEach(function (s, i) { if (i < sub) return; recipe.set(m.kind === 'two' ? (i ? 'cu2o' : 'cuo') : m.r); ma.set(String(m.a)); mbx.set(s[0].toFixed(2)); pred.set(s[1].toFixed(2)); forge(); }); },
    fail: function () { var m = byId(board.active()); recipe.set(m.r); ma.set(String(m.a)); mbx.set('9.99'); pred.set('1.00'); forge(); } };
  MK_QZ.push({ id: 'ratio-forge', tab: 'toy', title: 'RATIO FORGE', active: function () { return board.active(); }, missions: MISSIONS.map(function (m) { return { id: m.id, label: m.label, steps: SOL[m.id].map(function (s, i) { return 'Hopper A ' + m.a + ' g · hopper B ' + s[0].toFixed(2) + ' g · predict ' + s[1].toFixed(2) + ' g' + (m.kind === 'two' ? (i ? ' (red)' : ' (black)') : ''); }), hook: 'MK_TOY_RATIOFORGE', call: 'solve' }; }) });
})();
