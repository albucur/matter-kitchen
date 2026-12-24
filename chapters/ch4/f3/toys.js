/* IV.3 BENCH RUN · DISSOLVE TANK. Choose a solute and a solvent; the solubility table decides whether it dissolves
   (like dissolves like). Then make a solution of a target molarity: c = n / V, and test the conductivity lamp. */
(function () {
  var U = MKCH, SO = MK_CH4_SOLUTES, SV = MK_CH4_SOLVENTS, DIS = MK_CH4_DISSOLVE, MM = MK_CH4_MM, root = document.getElementById('toy-root');
  var MISSIONS = [
    { id: 'm1', label: 'M1', kind: 'dissolve', a: 'salt', b: 'water', text: 'Put <b>salt</b> in <b>water</b>. Predict whether it dissolves, then test.', steps: ['Solute salt, solvent water', 'Predict: dissolves', 'TEST'] },
    { id: 'm2', label: 'M2', kind: 'dissolve', a: 'oil', b: 'water', text: 'Put <b>olive oil</b> in <b>water</b>. Predict, then test.', steps: ['Solute olive oil, solvent water', 'Predict: does not dissolve', 'TEST'] },
    { id: 'm3', label: 'M3', kind: 'dissolve', a: 'oil', b: 'hexane', text: 'Put <b>olive oil</b> in <b>hexane</b>. Predict, then test.', steps: ['Solute olive oil, solvent hexane', 'Predict: dissolves', 'TEST'] },
    { id: 'm4', label: 'M4', kind: 'molar', text: 'Make <b>0.200 mol/L salt water</b>: weigh <b>5.85 g</b> of salt into a <b>500 mL</b> flask. Enter the molarity you get.', steps: ['Salt 5.85 g, water 500 mL', 'Molarity 0.200 mol/L', 'TEST'] },
    { id: 'm5', label: 'M5', kind: 'lamp', text: 'Test the <b>conductivity lamp</b> in salt water and in sugar water. Say which one lights it.', steps: ['Salt water: lights', 'Sugar water: dark', 'TEST'] },
    { id: 'm6', label: 'M6', bonus: true, kind: 'dilute', text: 'BONUS: dilute <b>100 mL of 2.0 mol/L</b> salt water to <b>0.50 mol/L</b>. Enter the final volume in mL.', steps: ['c₁V₁ = c₂V₂: 2.0 × 100 = 0.50 × V', 'V = 400 mL', 'TEST'] }
  ];
  var st = { a: 'salt', b: 'water', guess: null, mass: 5.85, vol: 500, lamp: null, lampAns: null }, wrong = 0, mb, won = false;
  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 600 380" class="mk-svg2" role="img" aria-label="Dissolve tank: a beaker with solute and solvent"></svg>' +
    '<div class="mk-legend"><span><i style="background:#4FD1B5"></i>dissolved</span><span><i style="background:#E5A93B"></i>separate layer</span></div>' +
    '<div class="mk-ro2" aria-live="polite"></div></div><div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), ro = root.querySelector('.mk-ro2');
  var pa = U.seg({ label: 'Solute', items: ['salt', 'sugar', 'oil', 'grease'].map(function (k) { return [k, SO[k].name]; }), value: st.a, onChange: function (v) { st.a = v; tested = false; paint(); } });
  var pb = U.seg({ label: 'Solvent', items: ['water', 'hexane', 'oil'].map(function (k) { return [k, SV[k].name]; }), value: st.b, onChange: function (v) { st.b = v; tested = false; paint(); } });
  var gp = U.seg({ label: 'Your prediction', items: [['yes', 'Dissolves'], ['no', 'Does not dissolve']], value: null, onChange: function (v) { st.guess = v; } });
  var massE = U.entry({ label: 'Salt weighed (g)', step: 0.05, value: '5.85' });
  var volE = U.entry({ label: 'Water volume (mL)', step: 10, value: '500' });
  var molE = U.entry({ label: 'Molarity you calculate', step: 0.01, unit: 'mol/L' });
  var lampPick = U.seg({ label: 'Which lights the lamp?', items: [['salt', 'Salt water'], ['sugar', 'Sugar water'], ['both', 'Both'], ['none', 'Neither']], value: null, onChange: function (v) { st.lampAns = v; } });
  var dilE = U.entry({ label: 'Final volume after dilution', step: 10, unit: 'mL' });
  [pa, pb, gp, massE, volE, molE, lampPick, dilE].forEach(function (w) { ctl.appendChild(w); });
  ctl.appendChild(U.button('TEST', 'mk-btn-hot', function () { judge(); }));
  mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) { var m = MISSIONS.filter(function (x) { return x.id === id; })[0]; showFor(m); U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text); });
  var tested = false;
  function showFor(m) {
    var d = m.kind === 'dissolve';
    [pa, pb, gp].forEach(function (w) { w.hidden = !d; });
    [massE, volE, molE].forEach(function (w) { w.hidden = m.kind !== 'molar'; });
    lampPick.hidden = m.kind !== 'lamp'; dilE.hidden = m.kind !== 'dilute';
  }
  function molarity() { return (massE.get() / MM.NaCl) / (volE.get() / 1000); }
  function paint() {
    var m = cur() || MISSIONS[0], s = '';
    var dissolved = DIS[st.a][st.b];
    s += '<path d="M190 60 H410 L400 340 H200 Z" fill="#9fc4cc" fill-opacity=".18" stroke="#9fc4cc" stroke-width="3"/>';
    var solv = st.b === 'water' ? '#3d7fa6' : '#c9b27a';
    if (m.kind !== 'dissolve') { solv = '#3d7fa6'; }
    s += '<path d="M196 140 H404 L397 334 H203 Z" fill="' + solv + '" fill-opacity=".55"/>';
    if (m.kind === 'dissolve') {
      if (tested && !dissolved) s += '<path d="M197 140 H403 L402 180 H198 Z" fill="#E5A93B" fill-opacity=".8"/>';
      else if (tested && dissolved) { for (var i = 0; i < 18; i++) s += '<circle cx="' + (215 + (i * 53) % 175) + '" cy="' + (160 + (i * 37) % 160) + '" r="6" fill="#4FD1B5"/>'; }
      else { for (var j = 0; j < 9; j++) s += '<circle cx="' + (270 + j * 8) + '" cy="128" r="6" fill="#ECF2F0"/>'; }
      s += '<text x="300" y="40" text-anchor="middle" font-size="26" font-weight="600" fill="#E2C275">' + SO[st.a].name + ' in ' + SV[st.b].name.toLowerCase() + '</text>';
    } else if (m.kind === 'lamp') {
      s += '<rect x="270" y="70" width="18" height="170" rx="6" fill="#99B3B8"/><rect x="312" y="70" width="18" height="170" rx="6" fill="#99B3B8"/>';
      s += '<circle cx="300" cy="60" r="26" fill="' + (st.lamp === 'salt' ? '#ffe2a0' : '#1A323D') + '" stroke="#E5A93B" stroke-width="3"/>';
      s += '<text x="300" y="372" text-anchor="middle" font-size="22" fill="#ECF2F0">conductivity lamp</text>';
    } else {
      var c = m.kind === 'molar' ? molarity() : 0.5;
      s += '<text x="300" y="40" text-anchor="middle" font-size="26" font-weight="600" fill="#E2C275">' + (m.kind === 'molar' ? (isFinite(c) ? 'c = ' + c.toFixed(3) + ' mol/L' : 'weigh and fill') : 'dilution: c₁V₁ = c₂V₂') + '</text>';
    }
    svg.innerHTML = s;
    ro.innerHTML = '<div><span>Solute</span><b>' + SO[st.a].name + '</b></div><div><span>Solvent</span><b>' + SV[st.b].name + '</b></div>' +
      '<div><span>Result</span><b>' + (m.kind === 'dissolve' ? (tested ? (dissolved ? 'dissolved' : 'separate layer') : 'test it') : m.kind) + '</b></div>';
  }
  function cur() { return MISSIONS.filter(function (m) { return m.id === mb.active(); })[0]; }
  function stars() { return wrong <= 1 ? 3 : wrong <= 3 ? 2 : 1; }
  function finishIfDone() { if (mb.allCore() && !won) { won = true; MKCH.win(stars()); } else { var n = mb.next(); if (n) mb.pick(n); } }
  function clear(m, msg) { mb.done(m.id); if (m.bonus) MKCH.expert(); U.say(sayBox, 'v', msg); finishIfDone(); }
  function judge() {
    var m = cur(); if (!m) return;
    if (mb.isDone(m.id)) { U.say(sayBox, 'n', 'Already cleared.'); return; }
    if (m.kind === 'dissolve') {
      if (st.a !== m.a || st.b !== m.b) { wrong++; U.say(sayBox, 'v', 'This order needs ' + SO[m.a].name.toLowerCase() + ' in ' + SV[m.b].name.toLowerCase() + '.'); return; }
      if (!st.guess) { U.say(sayBox, 'n', 'Pick your prediction first, then test.'); return; }
      var d = DIS[st.a][st.b]; tested = true; paint();
      if ((st.guess === 'yes') !== !!d) { wrong++; U.say(sayBox, 'v', 'The test disagrees. Like dissolves like: compare whether solute and solvent are polar, ionic or nonpolar.'); return; }
      clear(m, SO[m.a].name + ' in ' + SV[m.b].name.toLowerCase() + ': ' + (d ? 'dissolves.' : 'does not dissolve; it forms a separate layer.') + ' Like dissolves like.');
    } else if (m.kind === 'molar') {
      var c = molarity(), v = molE.get();
      if (Math.abs(massE.get() - 5.85) > 0.011 || Math.abs(volE.get() - 500) > 0.5) { wrong++; U.say(sayBox, 'v', 'Set the balance to 5.85 g of salt and the flask to 500 mL.'); return; }
      if (!isFinite(v) || Math.abs(v - 0.2) > 0.002) { wrong++; U.say(sayBox, 'v', 'Work out n = 5.85 ÷ 58.44 and divide by 0.500 L.'); return; }
      clear(m, 'n = 5.85 ÷ 58.44 = 0.100 mol; V = 0.500 L; c = 0.200 mol/L.');
    } else if (m.kind === 'lamp') {
      if (!st.lampAns) { U.say(sayBox, 'n', 'Choose which one lights the lamp.'); return; }
      st.lamp = st.lampAns; paint();
      if (st.lampAns !== 'salt') { wrong++; U.say(sayBox, 'v', 'Only ions carry charge through water. Salt splits into ions; sugar dissolves as whole molecules.'); return; }
      clear(m, 'Salt water lights the lamp: NaCl(s) → Na⁺(aq) + Cl⁻(aq). Sugar water stays dark.');
    } else {
      var v2 = dilE.get();
      if (!isFinite(v2) || Math.abs(v2 - 400) > 1) { wrong++; U.say(sayBox, 'v', 'Use c₁V₁ = c₂V₂: V₂ = 2.0 × 100 ÷ 0.50.'); return; }
      clear(m, 'V₂ = 2.0 × 100 ÷ 0.50 = 400 mL. Add water up to 400 mL.');
    }
  }
  mb.pick('m1'); showFor(MISSIONS[0]); paint();
  window.MK_TOY_DISSOLVE = {
    state: function () { return { a: st.a, b: st.b, active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    solve: function (id) {
      var m = MISSIONS.filter(function (x) { return x.id === (id || mb.active()); })[0]; mb.pick(m.id); showFor(m);
      if (m.kind === 'dissolve') { st.a = m.a; st.b = m.b; pa.set(m.a); pb.set(m.b); st.guess = DIS[m.a][m.b] ? 'yes' : 'no'; gp.set(st.guess); }
      if (m.kind === 'molar') { massE.set('5.85'); volE.set('500'); molE.set('0.2'); }
      if (m.kind === 'lamp') { st.lampAns = 'salt'; lampPick.set('salt'); }
      if (m.kind === 'dilute') dilE.set('400');
      paint(); judge();
    },
    fail: function () {
      var m = cur() || MISSIONS[0]; mb.pick(m.id); showFor(m);
      if (m.kind === 'dissolve') { st.a = m.a; st.b = m.b; pa.set(m.a); pb.set(m.b); st.guess = DIS[m.a][m.b] ? 'no' : 'yes'; gp.set(st.guess); }
      if (m.kind === 'molar') { massE.set('5.85'); volE.set('500'); molE.set('1'); }
      if (m.kind === 'lamp') { st.lampAns = 'sugar'; lampPick.set('sugar'); }
      if (m.kind === 'dilute') dilE.set('100');
      judge();
    }
  };
  MK_QZ.push({ id: 'dissolve-tank', tab: 'toy', title: 'DISSOLVE TANK', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) { return { id: m.id, label: m.label, steps: m.steps, hook: 'MK_TOY_DISSOLVE', call: 'solve' }; }) });
})();
