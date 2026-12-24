/* I.5 BENCH RUN · BALLOON BENCH. Equal volumes, equal counts (Avogadro); Boyle and Charles on a bench (±2%). */
(function () {
  var K = MK_CH1_KEYS.balloon, U = MKCH, root = document.getElementById('toy-root'), RL = 0.082057366;
  var GAS = { N2: { label: 'Nitrogen', M: 28.014, col: '#9fb7d6', tex: '\\ce{N2}' }, O2: { label: 'Oxygen', M: 31.998, col: '#9fe3ff', tex: '\\ce{O2}' }, CO2: { label: 'Carbon dioxide', M: 44.009, col: '#c9ccd1', tex: '\\ce{CO2}' }, He: { label: 'Helium', M: 4.0026, col: '#f2c94c', tex: '\\ce{He}' } };
  var MISSIONS = [
    { id: 'm1', label: 'M1', text: 'Fill a <b>24.47 L</b> balloon at <b>25 °C and 1 atm</b> with nitrogen, then oxygen, then carbon dioxide. Predict each mass.', unit: 'g', steps: [{ gas: 'N2', V: 24.47, P: 1, T: 25, want: K.m1.N2 }, { gas: 'O2', V: 24.47, P: 1, T: 25, want: K.m1.O2 }, { gas: 'CO2', V: 24.47, P: 1, T: 25, want: K.m1.CO2 }] },
    { id: 'm2', label: 'M2', text: 'A <b>2.0 L</b> balloon at <b>1.0 atm</b> is squeezed to <b>2.5 atm</b> (same temperature). Predict the new volume.', unit: 'L', steps: [{ gas: 'N2', V: 2.0, P: 1.0, T: 25, P2: 2.5, want: K.m2.v }] },
    { id: 'm3', label: 'M3', text: 'A <b>5.0 L</b> balloon at <b>25 °C</b> goes into the cold store at <b>−5 °C</b> (same pressure). Predict the new volume.', unit: 'L', steps: [{ gas: 'N2', V: 5.0, P: 1, T: 25, T2: -5, want: K.m3.v }] },
    { id: 'm4', label: 'M4', bonus: true, text: 'A <b>10.0 L</b> helium balloon in 25 °C air (air ≈ 28.96 g/mol). Predict how many grams it can lift.', unit: 'g', steps: [{ gas: 'He', V: 10.0, P: 1, T: 25, lift: true, want: K.m4.lift }] }
  ];
  var wrong = 0, won = false, big = false, stepOf = {};
  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 420 300" class="mk-svg" role="img" aria-label="Balloon on the bench"></svg><div class="mk-readout" aria-live="polite"></div></div><div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), readout = root.querySelector('.mk-readout');
  var gas = U.seg({ label: 'Gas', items: Object.keys(GAS).map(function (k) { return [k, GAS[k].label]; }), value: 'N2', onChange: function () { paint(); } });
  var vol = U.slider({ label: 'Starting volume', min: 0.5, max: 30, step: 0.01, value: 24.47, unit: 'L', digits: 2, onInput: paint });
  var pr = U.slider({ label: 'Pressure', min: 0.5, max: 3, step: 0.1, value: 1, unit: 'atm', digits: 1, onInput: paint });
  var tc = U.slider({ label: 'Temperature', min: -20, max: 100, step: 1, value: 25, unit: '°C', digits: 0, onInput: paint });
  var pred = U.entry({ label: 'Your prediction', step: 0.01, units: ['g', 'L', 'mL', 'mol'], digits: 2 });
  var row = U.el('div', 'mk-row'); row.appendChild(U.button('RUN THE BENCH', 'mk-btn-hot', runIt));
  var brk = U.toggle({ label: 'BREAK ONE RULE: BIG PARTICLES', cls: 'mk-break', onChange: function (v) { big = v; U.say(sayBox, 'v', v ? 'Particles now take up real room. Squeeze hard and the balloon stops shrinking. Real gases do this near liquefying; at room conditions they don\u2019t.' : 'Rule restored. The particles are tiny next to the gaps.'); paint(); } });
  [gas, vol, pr, tc, pred, row, brk].forEach(function (x) { ctl.appendChild(x); });
  var fxh = U.el('div', 'mk-fxhost'); ctl.appendChild(fxh); MKDeck.fnButton(fxh, ['ratio', 'sqrt']);
  var mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) { setup(id); var m = byId(id); U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text); });
  function byId(id) { return MISSIONS.filter(function (x) { return x.id === id; })[0]; }
  function cur() { var m = byId(mb.active()); return m ? m.steps[Math.min(stepOf[m.id] || 0, m.steps.length - 1)] : null; }
  function setup(id) { var m = byId(id), s = m.steps[Math.min(stepOf[id] || 0, m.steps.length - 1)]; gas.set(s.gas); vol.set(s.V); pr.set(s.P); tc.set(s.T); pred.set('', m.unit); paint(); }
  function result(s) {
    var n = (s.P * s.V) / (RL * (s.T + 273.15)), M = GAS[s.gas].M;
    if (s.P2 != null) { var v2 = s.P * s.V / s.P2; return big ? Math.max(v2, s.V * 0.6) : v2; }
    if (s.T2 != null) return s.V * (s.T2 + 273.15) / (s.T + 273.15);
    if (s.lift) return n * (28.96 - M);
    return n * M;
  }
  function runIt() {
    var m = byId(mb.active()), s = cur(), p = pred.get(), u = pred.unit();
    var live = { gas: gas.get(), V: vol.get(), P: pr.get(), T: tc.get() };
    var match = s && !mb.isDone(m.id) && live.gas === s.gas && Math.abs(live.V - s.V) < 1e-6 && Math.abs(live.P - s.P) < 1e-6 && live.T === s.T;
    var truth = match ? result(s) : result(live);
    paint(match ? s : null, truth);
    if (big) { U.say(sayBox, 'v', 'With big particles the bench reads ' + U.fmt(truth) + (s && (s.P2 || s.T2 != null) ? ' L' : ' g') + '. Turn the rule back on to score.'); return; }
    if (!match) { var nn = live.P * live.V / (RL * (live.T + 273.15)); U.say(sayBox, 'n', 'BENCH: ' + U.fmt(nn, 3) + ' mol of ' + GAS[live.gas].label.toLowerCase() + ' = ' + U.fmt(nn * GAS[live.gas].M) + ' g. (Exploring. Reset the active order to score.)'); return; }
    if (!isFinite(p)) { U.say(sayBox, 'v', 'Prediction first, with a unit.'); return; }
    var val = u === 'mL' ? p / 1000 : p, okUnit = (m.unit === 'L' && (u === 'L' || u === 'mL')) || (m.unit === 'g' && u === 'g');
    if (okUnit && U.within(val, s.want, K.tol)) {
      stepOf[m.id] = (stepOf[m.id] || 0) + 1;
      if (stepOf[m.id] < m.steps.length) { setup(m.id); U.say(sayBox, 'v', 'Right: ' + U.fmt(truth) + ' g. Same volume, next gas.'); return; }
      mb.done(m.id); if (m.bonus) MKCH.expert();
      U.say(sayBox, 'v', m.id === 'm1' ? 'Same volume, same count of molecules: 1.000 mol each. Only the masses differ. That is Avogadro.' : m.id === 'm3' ? 'Kelvin did it. 268.15 ÷ 298.15 of the volume.' : m.id === 'm4' ? 'Ten litres lifts about ten grams. A party balloon will not carry you.' : 'Logged. Twice the squeeze... well, 2.5 times: 1/2.5 of the volume.');
      if (mb.allCore() && !won) { won = true; MKCH.win(Math.max(1, 3 - Math.floor(wrong / 2))); } else { var nx = mb.next(); if (nx) mb.pick(nx); }
      return;
    }
    wrong++;
    if (s.T2 != null && (val < 0 || U.within(val, s.V * s.T2 / s.T, 0.05))) { U.say(sayBox, 'v', 'Zero degrees Celsius is not zero motion. Use kelvin: add 273.15.', 'warn'); return; }
    if (!okUnit) { U.say(sayBox, 'v', 'Check the unit. This one wants ' + (m.unit === 'L' ? 'a volume' : 'grams') + '.'); return; }
    U.say(sayBox, 'v', 'The bench reads ' + U.fmt(truth) + ' ' + m.unit + '. Try that one again.');
  }
  function paint(s, truth) {
    var g = gas.get(), V = vol.get(); if (s && truth && (s.P2 || s.T2 != null)) V = truth;
    var r = 30 + 70 * Math.cbrt(Math.min(V, 30) / 30);
    svg.innerHTML = '<line x1="210" y1="' + (150 + r) + '" x2="210" y2="280" stroke="#e0a070" stroke-width="2"/><rect x="150" y="270" width="120" height="20" rx="6" fill="#c9a227"/>' +
      '<ellipse cx="210" cy="150" rx="' + r + '" ry="' + (r * 1.12) + '" fill="' + GAS[g].col + '" stroke="#c9d2ee" stroke-width="2" style="transition:all .5s"/>' +
      '<text x="210" y="156" text-anchor="middle" font-size="18" fill="#ECF2F0">' + g.replace('2', '₂') + '</text>' +
      '<text x="20" y="30" font-size="14" fill="#ECF2F0">' + U.fmt(pr.get(), 1) + ' atm · ' + tc.get() + ' °C</text>';
    readout.innerHTML = '<span class="mk-small">BALLOON</span><b>' + U.fmt(V) + ' L</b>' + (truth != null ? '<span class="mk-small">bench result: ' + U.fmt(truth) + '</span>' : '');
  }
  paint(); mb.pick('m1');
  window.MK_TOY_BALLOONBENCH = { setGas: function (k) { gas.set(k); }, set: function (o) { if (o.V != null) vol.set(o.V); if (o.P != null) pr.set(o.P); if (o.T != null) tc.set(o.T); }, predict: function (v, u) { pred.set(v, u); }, run: runIt,
    state: function () { return { wrong: wrong, active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    solve: function (id) { id = id || mb.active(); if (mb.active() !== id) mb.pick(id); var m = byId(id); m.steps.forEach(function (s, i) { if (i < (stepOf[id] || 0)) return; setup(id); pred.set(s.want.toFixed(2), m.unit); runIt(); }); },
    fail: function () { var m = byId(mb.active()); setup(m.id); pred.set('999', m.unit); runIt(); }, celsius: function () { mb.pick('m3'); setup('m3'); pred.set('-1.0', 'L'); runIt(); } };
  MK_QZ.push({ id: 'balloon-bench', tab: 'toy', title: 'BALLOON BENCH', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) { return { id: m.id, label: m.label, steps: m.steps.map(function (s) { return GAS[s.gas].label + ': predict ' + s.want.toFixed(2) + ' ' + m.unit; }), hook: 'MK_TOY_BALLOONBENCH', call: 'solve' }; }) });
})();
