/* I.4 BENCH RUN · MOLE COUNTER. Scoop a counted number of atoms by weighing (±1%). */
(function () {
  var K = MK_CH1_KEYS.moles, U = MKCH, root = document.getElementById('toy-root'), NA = 6.02214076e23;
  var SUB = { Fe: { label: 'Iron', M: 55.845, col: '#6e6e6e', unit: 'atoms' }, C: { label: 'Carbon', M: 12.011, col: '#99B3B8', unit: 'atoms' }, Cu: { label: 'Copper', M: 63.546, col: '#b87333', unit: 'atoms' }, NaCl: { label: 'Salt (NaCl)', M: 58.44, col: '#f4f1ea', unit: 'formula units' } };
  var MISSIONS = [
    { id: 'm1', label: 'M1', text: 'Scoop <b>0.500 mol of iron</b>. Type the grams, then weigh it out.', steps: [{ s: 'Fe', want: K.m1.fe }] },
    { id: 'm2', label: 'M2', text: 'Scoop <b>0.500 mol of carbon</b>, then <b>0.500 mol of copper</b>. Same count, different piles.', steps: [{ s: 'C', want: K.m2.c }, { s: 'Cu', want: K.m2.cu }] },
    { id: 'm3', label: 'M3', text: 'Scoop exactly <b>6.18 × 10²² formula units of salt</b>.', steps: [{ s: 'NaCl', want: K.m3.nacl }] },
    { id: 'm4', label: 'M4', bonus: true, text: 'Scoop <b>1.00 mol of atoms in total</b>, split equally between iron and carbon.', steps: [{ s: 'Fe', want: K.m4.fe }, { s: 'C', want: K.m4.c }] }
  ];
  var wrong = 0, won = false, same = false, stepOf = {};
  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 420 300" class="mk-svg" role="img" aria-label="Scale and atom counter"></svg><div class="mk-readout" aria-live="polite"></div></div><div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), readout = root.querySelector('.mk-readout');
  var subst = U.seg({ label: 'Jar', items: Object.keys(SUB).map(function (k) { return [k, SUB[k].label]; }), value: 'Fe', onChange: function () { paint(null); } });
  var grams = U.entry({ label: 'Scoop mass', step: 0.01, unit: 'g', digits: 2 });
  var row = U.el('div', 'mk-row'); row.appendChild(U.button('WEIGH AND COUNT', 'mk-btn-hot', weigh));
  var brk = U.toggle({ label: 'BREAK ONE RULE: EVERY ATOM WEIGHS THE SAME', cls: 'mk-break', onChange: function (v) { same = v; U.say(sayBox, 'v', v ? 'Every atom now weighs 12 u. Equal grams, equal counts. Neat. Also wrong: Dalton weighed them, and they differ.' : 'Rule restored. Each element has its own atomic weight.'); paint(null); } });
  [subst, grams, row, brk].forEach(function (x) { ctl.appendChild(x); });
  var fxh = U.el('div', 'mk-fxhost'); ctl.appendChild(fxh); MKDeck.fnButton(fxh, ['pow10', 'ratio']);
  var mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) { var m = byId(id), i = stepOf[id] || 0; subst.set(m.steps[Math.min(i, m.steps.length - 1)].s); U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text); });
  function byId(id) { return MISSIONS.filter(function (x) { return x.id === id; })[0]; }
  function M(s) { return same ? 12 : SUB[s].M; }
  function weigh() {
    var g = grams.get(), s = subst.get();
    if (!isFinite(g) || g <= 0) { U.say(sayBox, 'n', 'Type a scoop mass in grams first.'); return; }
    var n = g / M(s), N = n * NA; paint({ g: g, n: n, N: N });
    var m = byId(mb.active()), i = m ? (stepOf[m.id] || 0) : 0, step = m && m.steps[i];
    var head = U.fmt(g) + ' g of ' + SUB[s].label.toLowerCase() + ' = ' + U.fmt(n, 3) + ' mol = \\(' + sci(N) + '\\) ' + SUB[s].unit + '.';
    if (same) { U.say(sayBox, 'v', head + ' In this broken world. Turn the rule back on to score.'); return; }
    if (!step || mb.isDone(m.id) || step.s !== s) { U.say(sayBox, 'n', head + (step && !mb.isDone(m.id) ? ' (The order wants the ' + SUB[step.s].label.toLowerCase() + ' jar.)' : '')); return; }
    if (U.within(g, step.want, K.tol)) {
      stepOf[m.id] = i + 1;
      if (stepOf[m.id] < m.steps.length) { subst.set(m.steps[i + 1].s); U.say(sayBox, 'v', head + ' Counted. Next jar.'); return; }
      mb.done(m.id); if (m.bonus) MKCH.expert();
      U.say(sayBox, 'v', head + (m.id === 'm2' ? ' Same number of atoms; the copper pile is over five times heavier.' : m.id === 'm3' ? ' You counted sixty-one sextillion by weighing. No tweezers.' : ' Logged.'));
      if (mb.allCore() && !won) { won = true; MKCH.win(Math.max(1, 3 - Math.floor(wrong / 2))); } else { var nx = mb.next(); if (nx) mb.pick(nx); }
    } else { wrong++; U.say(sayBox, 'v', head + (g / step.want > 1.5 || g / step.want < 0.67 ? ' Not even close. Which atomic weight did you use?' : ' Close, but the counter wants it within 1%.')); }
  }
  function sci(x) { if (!isFinite(x) || x === 0) return '0'; var e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e); return m.toFixed(2) + ' \\times 10^{' + e + '}'; }
  function paint(r) {
    var s = subst.get(), frac = r ? Math.min(1, r.n) : 0, dots = '';
    for (var i = 0; i < 100; i++) { var x = 240 + (i % 10) * 16, y = 40 + Math.floor(i / 10) * 16; dots += '<circle cx="' + x + '" cy="' + y + '" r="6" fill="' + (i < Math.round(frac * 100) ? SUB[s].col : '#e7dccb') + '" stroke="#8e9aa6" stroke-width="1"/>'; }
    svg.innerHTML = '<rect x="30" y="236" width="170" height="18" rx="6" fill="#c9a227"/><rect x="70" y="254" width="90" height="30" rx="6" fill="#2B4956"/>' +
      (r ? '<path d="M60 236 Q115 ' + (236 - Math.min(70, 8 + r.g * 1.5)) + ' 170 236 Z" fill="' + SUB[s].col + '" stroke="#8e9aa6"/>' : '') + dots +
      '<text x="312" y="222" text-anchor="middle" font-size="15" fill="#ECF2F0">1 dot = 0.01 mol</text>';
    readout.innerHTML = '<span class="mk-small">COUNTER · ' + SUB[s].label.toUpperCase() + ' · ' + (same ? '12.000' : SUB[s].M.toFixed(3)) + ' g/mol</span><b>' + (r ? U.fmt(r.n, 3) + ' mol' : '—') + '</b>' + (r ? '<span class="mk-small">\\(' + sci(r.N) + '\\) ' + SUB[s].unit + '</span>' : '');
    if (window.MKMath) MKMath.render(readout);
  }
  paint(null); mb.pick('m1');
  window.MK_TOY_MOLECOUNTER = { setJar: function (s) { subst.set(s); }, scoop: function (g) { grams.set(g); weigh(); }, state: function () { return { wrong: wrong, active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    solve: function (id) { id = id || mb.active(); if (mb.active() !== id) mb.pick(id); var m = byId(id); m.steps.forEach(function (s, i) { if (i < (stepOf[id] || 0)) return; subst.set(s.s); grams.set(s.want.toFixed(2)); weigh(); }); },
    fail: function () { var m = byId(mb.active()), s = m.steps[stepOf[m.id] || 0]; subst.set(s.s); grams.set((s.want * 2).toFixed(2)); weigh(); } };
  MK_QZ.push({ id: 'mole-counter', tab: 'toy', title: 'MOLE COUNTER', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) { return { id: m.id, label: m.label, steps: m.steps.map(function (s) { return SUB[s.s].label + ': scoop ' + s.want.toFixed(2) + ' g'; }), hook: 'MK_TOY_MOLECOUNTER', call: 'solve' }; }) });
})();
