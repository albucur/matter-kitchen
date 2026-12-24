/* IV.4 BENCH RUN · FREEZE STEPS. Choose a salt (or sugar) and a dose per kilogram of meltwater. Freezing-point
   lowering ΔTf = i Kf m, Kf = 1.86 K·kg/mol (ideal). The steps stay wet while the freezing point is at or below
   the air temperature. */
(function () {
  var U = MKCH, SA = MK_CH4_SALTS, KF = MK_CH4_FREEZE.Kf, MM = MK_CH4_MM, root = document.getElementById('toy-root');
  function dT(salt, g) { return SA[salt].i * KF * (g / SA[salt].M); }
  function doseFor(salt, drop) { return drop / (SA[salt].i * KF) * SA[salt].M; }
  var MISSIONS = [
    { id: 'm1', label: 'M1', kind: 'count', text: 'Compare <b>1.0 mol/kg sugar</b> with <b>1.0 mol/kg salt</b>. Enter the freezing-point lowering for the salt, in °C.', steps: ['ΔTf = 2 × 1.86 × 1.0', '3.72 °C', 'CHECK'] },
    { id: 'm2', label: 'M2', kind: 'hold', air: -3, text: 'The air is <b>−3 °C</b>. Choose <b>sodium chloride</b> and a dose that keeps the steps wet.', steps: ['Sodium chloride', 'Dose at least 47.1 g per kg', 'CHECK'] },
    { id: 'm3', label: 'M3', kind: 'hold', air: -6, text: 'The air is <b>−6 °C</b>. Choose <b>sodium chloride</b> and the dose that just holds the steps wet.', steps: ['Sodium chloride', 'About 94 g per kg', 'CHECK'] },
    { id: 'm4', label: 'M4', kind: 'precip', text: 'Two clear liquids make a solid: calcium chloride solution meets sodium carbonate solution. Enter how many spectator ions the full equation has.', steps: ['CaCl₂ + Na₂CO₃ → CaCO₃ + 2 NaCl', 'Spectators: 2 Na⁺ and 2 Cl⁻ = 4', 'CHECK'] },
    { id: 'm5', label: 'M5', bonus: true, kind: 'cacl2', air: -6, text: 'BONUS: hold the steps wet at <b>−6 °C</b> with <b>calcium chloride</b>. Enter the dose in grams per kg.', steps: ['i = 3: m = 6 ÷ (3 × 1.86)', 'Dose about 119 g per kg', 'CHECK'] }
  ];
  var st = { salt: 'nacl', dose: 0 }, wrong = 0, mb, won = false;
  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 600 380" class="mk-svg2" role="img" aria-label="Freeze steps: an icy step with salt and wet patches"></svg>' +
    '<div class="mk-legend"><span><i style="background:#dbeef5"></i>ice</span><span><i style="background:#3d7fa6"></i>wet meltwater</span></div>' +
    '<div class="mk-ro2" aria-live="polite"></div></div><div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), ro = root.querySelector('.mk-ro2');
  var saltPick = U.seg({ label: 'Solute', items: ['nacl', 'kcl', 'cacl2', 'sugar'].map(function (k) { return [k, SA[k].name]; }), value: st.salt, onChange: function (v) { st.salt = v; paint(); } });
  var dose = U.slider({ label: 'Dose per kg of meltwater', min: 0, max: 250, step: 1, value: 0, digits: 0, unit: 'g', onInput: function (v) { st.dose = v; paint(); } });
  var num = U.entry({ label: 'Your answer', step: 0.01 });
  ctl.appendChild(saltPick); ctl.appendChild(dose); ctl.appendChild(num);
  ctl.appendChild(U.button('CHECK', 'mk-btn-hot', function () { judge(); }));
  mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) { var m = MISSIONS.filter(function (x) { return x.id === id; })[0]; showFor(m); U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text); });
  function showFor(m) { saltPick.hidden = m.kind !== 'hold'; dose.hidden = m.kind !== 'hold'; num.hidden = m.kind === 'hold';
    num.querySelector('label').textContent = m.kind === 'count' ? 'Freezing-point lowering for 1.0 mol/kg salt (°C)' : m.kind === 'precip' ? 'Number of spectator ions' : 'Calcium chloride dose (g per kg)'; }
  function air() { var m = cur(); return m && m.air != null ? m.air : -6; }
  function paint() {
    var A = air(), fp = -dT(st.salt, st.dose), wet = fp <= A, s = '';
    s += '<rect x="0" y="0" width="600" height="380" fill="#0B181E"/>';
    for (var k = 0; k < 4; k++) { var y = 90 + k * 65; s += '<path d="M60 ' + y + ' H540 V' + (y + 40) + ' H60 Z" fill="' + (wet ? '#3d7fa6' : '#dbeef5') + '" opacity="' + (wet ? '.75' : '.9') + '" stroke="#2B4956" stroke-width="2"/>'; }
    for (var j = 0; j < Math.min(40, Math.round(st.dose / 5)); j++) s += '<rect x="' + (80 + (j * 71) % 440) + '" y="' + (100 + (j * 47) % 230) + '" width="9" height="9" fill="#ECF2F0" opacity=".9"/>';
    s += '<text x="300" y="50" text-anchor="middle" font-size="28" font-weight="600" fill="#E2C275">air ' + A + ' °C · ' + (wet ? 'steps wet' : 'steps icy') + '</text>';
    s += '<text x="300" y="372" text-anchor="middle" font-size="22" fill="#ECF2F0">freezing point of the meltwater: ' + fp.toFixed(1) + ' °C</text>';
    svg.innerHTML = s;
    ro.innerHTML = '<div><span>Solute</span><b>' + SA[st.salt].name + ' (i = ' + SA[st.salt].i + ')</b></div><div><span>Dose</span><b>' + st.dose + ' g/kg</b></div>' +
      '<div><span>Molality</span><b>' + (st.dose / SA[st.salt].M).toFixed(2) + ' mol/kg</b></div><div><span>Freezing point</span><b>' + fp.toFixed(1) + ' °C</b></div>';
  }
  function cur() { return MISSIONS.filter(function (m) { return m.id === mb.active(); })[0]; }
  function stars() { return wrong <= 1 ? 3 : wrong <= 3 ? 2 : 1; }
  function finishIfDone() { if (mb.allCore() && !won) { won = true; MKCH.win(stars()); } else { var n = mb.next(); if (n) mb.pick(n); } }
  function clear(m, msg) { mb.done(m.id); if (m.bonus) MKCH.expert(); U.say(sayBox, 'v', msg); finishIfDone(); }
  function judge() {
    var m = cur(); if (!m) return;
    if (mb.isDone(m.id)) { U.say(sayBox, 'n', 'Already cleared.'); return; }
    var v = num.get();
    if (m.kind === 'count') {
      if (!isFinite(v) || Math.abs(v - 3.72) > 0.03) { wrong++; U.say(sayBox, 'v', 'Salt splits into two ions: ΔTf = i Kf m = 2 × 1.86 × 1.0. Sugar gives only 1.86.'); return; }
      clear(m, 'Salt: 2 × 1.86 × 1.0 = 3.72 °C, so it freezes near −3.7 °C. Sugar: 1.86 °C. Count particles, not grams.');
    } else if (m.kind === 'hold') {
      if (st.salt !== 'nacl') { wrong++; U.say(sayBox, 'v', 'This order asks for sodium chloride.'); return; }
      var need = doseFor('nacl', -m.air);
      if (st.dose + 0.5 < need) { wrong++; U.say(sayBox, 'v', 'Still icy: ' + st.dose + ' g/kg lowers the freezing point only to ' + (-dT('nacl', st.dose)).toFixed(1) + ' °C. You need at least ' + need.toFixed(1) + ' g/kg.'); return; }
      if (st.dose > need * 1.25 + 2) { wrong++; U.say(sayBox, 'v', 'That works, but it wastes salt. Use close to ' + need.toFixed(0) + ' g/kg.'); return; }
      clear(m, 'At ' + st.dose + ' g/kg the freezing point is ' + (-dT('nacl', st.dose)).toFixed(1) + ' °C, at or below the air at ' + m.air + ' °C: the steps stay wet. Cold Case closed: dissolved particles lower the freezing point.');
    } else if (m.kind === 'precip') {
      if (v !== 4) { wrong++; U.say(sayBox, 'v', 'Full equation: CaCl₂(aq) + Na₂CO₃(aq) → CaCO₃(s) + 2 NaCl(aq). Sodium and chloride ions stay dissolved on both sides.'); return; }
      clear(m, 'Spectators: 2 Na⁺ and 2 Cl⁻, four ions. Net ionic: Ca²⁺(aq) + CO₃²⁻(aq) → CaCO₃(s).');
    } else {
      var need2 = doseFor('cacl2', 6);
      if (!isFinite(v) || Math.abs(v - need2) > need2 * 0.05) { wrong++; U.say(sayBox, 'v', 'Calcium chloride splits into three ions: m = 6 ÷ (3 × 1.86), then grams = m × 110.98.'); return; }
      clear(m, 'm = 6 ÷ 5.58 = 1.075 mol/kg; × 110.98 = ' + need2.toFixed(1) + ' g/kg.');
    }
  }
  mb.pick('m1'); showFor(MISSIONS[0]); paint();
  window.MK_TOY_FREEZE = {
    state: function () { return { salt: st.salt, dose: st.dose, active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    solve: function (id) {
      var m = MISSIONS.filter(function (x) { return x.id === (id || mb.active()); })[0]; mb.pick(m.id); showFor(m);
      if (m.kind === 'count') num.set('3.72');
      if (m.kind === 'hold') { st.salt = 'nacl'; saltPick.set('nacl'); st.dose = Math.ceil(doseFor('nacl', -m.air)); dose.set(st.dose); }
      if (m.kind === 'precip') num.set('4');
      if (m.kind === 'cacl2') num.set(doseFor('cacl2', 6).toFixed(1));
      paint(); judge();
    },
    fail: function () {
      var m = cur() || MISSIONS[0]; mb.pick(m.id); showFor(m);
      if (m.kind === 'hold') { st.salt = 'nacl'; saltPick.set('nacl'); st.dose = 0; dose.set(0); }
      else num.set('1');
      judge();
    }
  };
  MK_QZ.push({ id: 'freeze-steps', tab: 'toy', title: 'FREEZE STEPS', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) { return { id: m.id, label: m.label, steps: m.steps, hook: 'MK_TOY_FREEZE', call: 'solve' }; }) });
})();
