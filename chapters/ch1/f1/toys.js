/* I.1 BENCH RUN · SEALED SCALE. Predict the final reading (±0.05 g) before the balance reveals it. */
(function () {
  var K = MK_CH1_KEYS.sealed, U = MKCH, root = document.getElementById('toy-root');
  var SAMPLES = {
    mg: { label: 'Magnesium ribbon', vessel: 'dish', before: K.mg, after: K.mgo, sealedVessel: K.jar },
    wool: { label: 'Iron wool (flask)', vessel: 'flask', before: K.flask, after: K.flaskOpen, flask: true },
    fe: { label: 'Iron filings', vessel: 'dish', before: K.fe, after: K.rust, sealedVessel: K.jar },
    wood: { label: 'Driftwood chip', vessel: 'dome', before: K.chip, after: K.grate, sealedVessel: K.dome - K.chip }
  };
  var MISSIONS = [
    { id: 'm1', label: 'M1', text: 'Burn 2.43 g of magnesium in an <b>open</b> dish. Predict the reading after.', steps: [{ s: 'mg', sealed: false, act: 'react', want: K.mgo }] },
    { id: 'm2', label: 'M2', text: 'Rust iron wool in a <b>sealed</b> flask (212.40 g). Predict the reading after. Then predict it again once you open the stopper.', steps: [{ s: 'wool', sealed: true, act: 'react', want: K.flask }, { s: 'wool', sealed: true, act: 'open', want: K.flaskOpen }] },
    { id: 'm3', label: 'M3', text: 'Rust 5.585 g of iron completely in the <b>open</b>. Predict the reading.', steps: [{ s: 'fe', sealed: false, act: 'react', want: K.rust }] },
    { id: 'm4', label: 'M4', bonus: true, text: 'Burn a driftwood chip under a <b>sealed</b> glass dome (350.00 g in total), then a fresh chip on an <b>open</b> grate. Predict both readings.', steps: [{ s: 'wood', sealed: true, act: 'react', want: K.dome }, { s: 'wood', sealed: false, act: 'react', want: K.grate }] }
  ];
  var st, wrong = 0, mb, vanish = false;
  function reset() { st = { s: 'mg', sealed: false, reacted: false, opened: false, step: {}, reading: 0 }; st.reading = before(); }
  function before() { var S = SAMPLES[st.s]; if (S.flask) return S.before; return st.sealed ? S.sealedVessel + S.before : S.before; }
  function afterReact() { var S = SAMPLES[st.s]; if (S.flask) return st.sealed ? S.before : S.after; return st.sealed ? S.sealedVessel + S.before : S.after; }

  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 420 300" class="mk-svg" role="img" aria-label="Balance with the sample"></svg><div class="mk-readout" aria-live="polite"></div></div><div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), readout = root.querySelector('.mk-readout');
  var sample = U.seg({ label: 'Sample', items: Object.keys(SAMPLES).map(function (k) { return [k, SAMPLES[k].label]; }), value: 'mg', onChange: function (v) { st.s = v; st.reacted = false; st.opened = false; st.reading = before(); paint(); } });
  var stopper = U.toggle({ label: 'STOPPER IN (sealed)', onChange: function (v) { st.sealed = v; st.reacted = false; st.opened = false; st.reading = before(); paint(); } });
  var pred = U.entry({ label: 'Your prediction', step: 0.01, unit: 'g', digits: 2 });
  var row = U.el('div', 'mk-row');
  var bReact = U.button('REACT (burn / rust)', 'mk-btn-hot', function () { act('react'); });
  var bOpen = U.button('OPEN THE STOPPER', '', function () { act('open'); });
  var bReset = U.button('RESET', 'mk-btn-sm', function () { st.reacted = false; st.opened = false; st.reading = before(); paint(); });
  row.appendChild(bReact); row.appendChild(bOpen); row.appendChild(bReset);
  var brk = U.toggle({ label: 'BREAK ONE RULE: VANISHING MASS', cls: 'mk-break', onChange: function (v) { vanish = v; U.say(sayBox, 'v', v ? 'Mass now vanishes when things burn. Watch the ledger stop balancing.' : 'Rule restored. Every gram has a receipt again.'); paint(); } });
  [sample, stopper, pred, row, brk].forEach(function (x) { ctl.appendChild(x); });
  var fx = U.el('div', 'mk-fxhost'); ctl.appendChild(fx); MKDeck.fnButton(fx, ['ratio']);
  mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) { var m = MISSIONS.filter(function (x) { return x.id === id; })[0]; var i = st.step[id] || 0; U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text + (m.steps.length > 1 ? ' (part ' + (i + 1) + ' of ' + m.steps.length + ')' : '')); });

  function curMission() { return MISSIONS.filter(function (m) { return m.id === mb.active(); })[0]; }
  function act(kind) {
    var S = SAMPLES[st.s];
    if (kind === 'open') { if (!S.flask || !st.sealed || !st.reacted || st.opened) { U.say(sayBox, 'n', 'NOTHING TO OPEN. Rust the iron wool in the sealed flask first.'); return; } }
    if (kind === 'react' && st.reacted) { U.say(sayBox, 'n', 'ALREADY REACTED. Press RESET for a fresh sample.'); return; }
    var p = pred.get(), m = curMission(), step = m && m.steps[st.step[m.id] || 0];
    var matches = step && !mb.isDone(m.id) && step.s === st.s && step.sealed === st.sealed && step.act === kind;
    if (matches && !isFinite(p)) { U.say(sayBox, 'v', 'Prediction first. Then the balance talks.'); return; }
    if (kind === 'react') { st.reacted = true; st.reading = afterReact(); } else { st.opened = true; st.reading = S.after; }
    if (vanish) { st.reading = U.round(st.reading * (0.55 + Math.random() * 0.3), 2); paint(); U.say(sayBox, 'v', 'Now nothing is reproducible. Turn it back on.'); return; }
    paint(true);
    if (!matches) { U.say(sayBox, 'n', 'READING: ' + U.fmt(st.reading) + ' g. (Exploring. Set up the active order to score.)'); return; }
    if (U.within(p, step.want, 0) || Math.abs(p - step.want) <= K.tol + 1e-9) {
      st.step[m.id] = (st.step[m.id] || 0) + 1;
      if (st.step[m.id] >= m.steps.length) { mb.done(m.id); if (m.bonus) MKCH.expert(); U.say(sayBox, 'v', wrong === 0 && !mb.isDone('m2') ? 'Balanced equation or it didn\u2019t happen. ...It happened.' : 'Logged. The ledger balances.'); }
      else U.say(sayBox, 'v', 'Right: ' + U.fmt(step.want) + ' g. Now the next part.');
      if (mb.allCore() && !won) { won = true; MKCH.win(stars()); }
      else { var n = mb.next(); if (n && mb.isDone(m.id)) mb.pick(n); }
    } else {
      wrong++; arrows(!st.sealed || kind === 'open');
      U.say(sayBox, 'v', (!st.sealed || kind === 'open' ? 'You forgot the air. The air never forgets you. ' : 'Sealed means nothing gets in or out. ') + 'The balance read ' + U.fmt(st.reading) + ' g. Reset and try again.');
    }
  }
  var won = false;
  function stars() { return wrong <= 1 ? 3 : wrong <= 3 ? 2 : 1; }
  function arrows(on) { var a = svg.querySelector('.mk-arrows'); if (a) a.style.opacity = on ? 1 : 0; }
  function paint(flash) {
    var S = SAMPLES[st.s], v = S.flask ? 'flask' : (st.sealed ? (S.vessel === 'dome' ? 'dome' : 'jar') : (S.vessel === 'dome' ? 'grate' : 'dish'));
    var col = st.reacted ? (st.s === 'mg' ? '#f4f1ea' : st.s === 'wood' ? '#3a3a3a' : '#a0461e') : (st.s === 'mg' ? '#c9ccd1' : st.s === 'wood' ? '#9a6b3e' : '#6e6e6e');
    var g = '<rect x="90" y="236" width="240" height="18" rx="6" fill="#c9a227"/><rect x="150" y="254" width="120" height="30" rx="6" fill="#2B4956"/>';
    if (v === 'dish' || v === 'grate') g += '<path d="M150 236 Q210 214 270 236 Z" fill="#e7dccb" stroke="#e0a070"/><circle cx="210" cy="226" r="' + (st.reacted && st.s === 'wood' ? 3 : 9) + '" fill="' + col + '"/>';
    if (v === 'jar') g += '<rect x="160" y="150" width="100" height="86" rx="12" fill="rgba(200,230,255,.35)" stroke="#5b8bd6" stroke-width="3"/><rect x="185" y="138" width="50" height="14" rx="4" fill="#e0a070"/><circle cx="210" cy="222" r="9" fill="' + col + '"/>';
    if (v === 'dome') g += '<path d="M150 236 Q150 130 210 128 Q270 130 270 236 Z" fill="rgba(200,230,255,.3)" stroke="#5b8bd6" stroke-width="3"/><circle cx="210" cy="226" r="7" fill="' + col + '"/>' + (st.reacted ? '<circle cx="190" cy="170" r="6" fill="#9fe3ff" opacity=".8"/><circle cx="228" cy="160" r="6" fill="#9fe3ff" opacity=".8"/>' : '');
    if (v === 'flask') g += '<path d="M185 120 L185 160 L150 230 Q150 236 160 236 L260 236 Q270 236 270 230 L235 160 L235 120 Z" fill="rgba(200,230,255,.35)" stroke="#5b8bd6" stroke-width="3"/>' + (st.sealed && !st.opened ? '<rect x="180" y="106" width="60" height="16" rx="4" fill="#e0a070"/>' : '') + '<path d="M175 222 q15 -18 35 0 t35 0" stroke="' + col + '" stroke-width="6" fill="none"/>';
    g += '<g class="mk-arrows" style="opacity:0;transition:opacity .4s"><path d="M120 120 L175 175" stroke="#2f9db0" stroke-width="5" marker-end="url(#ah)"/><path d="M300 120 L245 175" stroke="#2f9db0" stroke-width="5" marker-end="url(#ah)"/><text x="96" y="110" font-size="14" fill="#163f8f">O₂ in</text></g>';
    g += '<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="#2f9db0"/></marker></defs>';
    if (st.reacted && !st.opened && v !== 'flask') g += '<path d="M200 214 q10 -30 0 -50 q20 20 10 50 z" fill="#f07a1a" opacity=".6"/>';
    svg.innerHTML = g;
    readout.innerHTML = '<span class="mk-small">BALANCE</span><b>' + U.fmt(st.reading) + ' g</b>' + (vanish ? '<span class="mk-bad">LEDGER: UNBALANCED</span>' : '');
    if (flash) { readout.classList.remove('mk-pop'); void readout.offsetWidth; readout.classList.add('mk-pop'); }
    bOpen.disabled = !(S.flask && st.sealed && st.reacted && !st.opened);
  }
  reset(); paint(); mb.pick('m1');

  function setup(step) { sample.set(step.s); stopper.set(step.sealed); st.reacted = false; st.opened = false; st.reading = before(); if (step.act === 'open') { st.reacted = true; st.reading = afterReact(); } }
  window.MK_TOY_SEALEDSCALE = {
    reset: function () { reset(); wrong = 0; paint(); }, setSample: function (id) { sample.set(id); }, setSealed: function (b) { stopper.set(b); },
    burn: function () { act('react'); }, open: function () { act('open'); }, predict: function (g) { pred.set(g); }, state: function () { return { sample: st.s, sealed: st.sealed, reading: st.reading, wrong: wrong, active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    solve: function (id) { var m = MISSIONS.filter(function (x) { return x.id === (id || mb.active()); })[0]; mb.pick(m.id); m.steps.forEach(function (s, i) { if (i < (st.step[m.id] || 0)) return; setup(s); pred.set(s.want.toFixed(2)); if (s.act === 'open' && !st.reacted) act('react'); act(s.act); }); },
    fail: function () { var m = curMission(), s = m.steps[st.step[m.id] || 0]; setup(s); pred.set((s.want + 1).toFixed(2)); act(s.act); }
  };
  MK_QZ.push({ id: 'sealed-scale', tab: 'toy', title: 'SEALED SCALE', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) {
    return { id: m.id, label: m.label, steps: m.steps.map(function (s) { return 'Sample: ' + SAMPLES[s.s].label + ' · stopper ' + (s.sealed ? 'IN' : 'OUT') + ' · predict ' + s.want.toFixed(2) + ' g · ' + (s.act === 'open' ? 'OPEN THE STOPPER' : 'REACT'); }), hook: 'MK_TOY_SEALEDSCALE', call: 'solve' };
  }) });
})();
