/* V.2 BENCH RUN · CALORIMETER. Choose a fuel and its mass, ignite, and read a live temperature trace of the water.
   Heat caught q = m c dT (plus the cup's share, cup constant 150 J/K, when the cup is counted). Heat per gram lets fuels be compared. */
(function () {
  var U = MKCH, CAL = MK_CH5_CAL, FU = MK_CH5_FUELS, root = document.getElementById('toy-root');
  var MISSIONS = [
    { id: 'm1', label: 'M1', text: 'Warm <b>200 g of water by 15 K</b>. How much heat does it take, in kJ? (No fuel needed.)', steps: ['q = m c ΔT', '200 × 4.184 × 15 J', 'Answer in kJ', 'CHECK'], kind: 'warm' },
    { id: 'm2', label: 'M2', text: 'Burn <b>1.00 g of char</b> under 200 g of water. Read the rise, then give the heat caught by the water, in kJ.', steps: ['Fuel char, 1.00 g', 'Water 200 g', 'IGNITE', 'q = m c ΔT in kJ', 'CHECK'], kind: 'q', fuel: 'char', g: 1.0, water: 200 },
    { id: 'm3', label: 'M3', text: 'Burn <b>1.00 g of dry wood</b> under 200 g of water. Give the heat caught by the water, in kJ.', steps: ['Fuel dry wood, 1.00 g', 'Water 200 g', 'IGNITE', 'q in kJ', 'CHECK'], kind: 'q', fuel: 'wood', g: 1.0, water: 200 },
    { id: 'm4', label: 'M4', text: 'Burn <b>0.50 g of coke</b> under 250 g of water. Give the heat caught, in kJ.', steps: ['Fuel coke, 0.50 g', 'Water 250 g', 'IGNITE', 'q in kJ', 'CHECK'], kind: 'q', fuel: 'coke', g: 0.5, water: 250 },
    { id: 'm5', label: 'M5', text: 'Which fuel releases <b>more heat per gram</b>: char or dry wood? Enter the heat per gram of char in kJ/g, counting the cup.', steps: ['Char, cup counted', 'Heat per gram', 'CHECK'], kind: 'per', fuel: 'char', g: 1.0, water: 200 },
    { id: 'm6', label: 'M6', bonus: true, text: 'BONUS: the sign. Choose the sign of <b>ΔH for the burning fuel</b>.', steps: ['Heat leaves the fuel', 'ΔH negative', 'CHECK'], kind: 'sign' }
  ];
  var st = { fuel: 'char', g: 1.0, water: 200, cup: false, lit: false, sign: null }, wrong = 0, mb, won = false;
  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 600 380" class="mk-svg2" role="img" aria-label="Calorimeter with a live temperature trace"></svg>' +
    '<div class="mk-legend"><span><i style="background:#F27430"></i>temperature trace</span><span><i style="background:#5aa0c4"></i>water</span></div>' +
    '<div class="mk-ro2" aria-live="polite"></div></div><div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), ro = root.querySelector('.mk-ro2');
  var fuelPick = U.seg({ label: 'Fuel', items: [['char', 'Char'], ['coke', 'Coke'], ['wood', 'Dry wood']], value: st.fuel, onChange: function (v) { st.fuel = v; st.lit = false; paint(); } });
  var gS = U.slider({ label: 'Fuel burned', min: 0.1, max: 2, step: 0.05, value: 1.0, digits: 2, unit: 'g', onInput: function (v) { st.g = v; st.lit = false; paint(); } });
  var wS = U.slider({ label: 'Water in the cup', min: 100, max: 400, step: 10, value: 200, digits: 0, unit: 'g', onInput: function (v) { st.water = v; st.lit = false; paint(); } });
  var cupT = U.toggle({ label: 'Count the heat the cup takes (150 J/K)', on: false, onChange: function (v) { st.cup = v; paint(); } });
  ctl.appendChild(fuelPick); ctl.appendChild(gS); ctl.appendChild(wS); ctl.appendChild(cupT);
  ctl.appendChild(U.button('IGNITE', '', function () { st.lit = true; paint(); U.say(sayBox, 'n', 'The fuel burns and the trace climbs. Read the rise, then work out q = m c ΔT.'); }));
  var ans = U.entry({ label: 'Your answer', step: 0.1 });
  ctl.appendChild(ans);
  var signPick = U.seg({ label: 'Sign of ΔH for the burning fuel (bonus)', items: [['neg', 'Negative'], ['pos', 'Positive']], value: null, onChange: function (v) { st.sign = v; } });
  ctl.appendChild(signPick);
  ctl.appendChild(U.button('CHECK', 'mk-btn-hot', function () { judge(); }));
  mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) { var m = MISSIONS.filter(function (x) { return x.id === id; })[0]; U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text); paint(); });

  function model() {
    var released = st.g * FU[st.fuel].hv * 1000;            // J released by the fuel
    var cap = st.water * CAL.cWater + (st.cup ? CAL.cupJ : 0);
    var dT = released / cap;
    return { released: released, dT: dT, qWater: st.water * CAL.cWater * dT / 1000, qAll: cap * dT / 1000, perG: cap * dT / 1000 / st.g };
  }
  function paint() {
    var m = model();
    var s = '<rect x="0" y="330" width="600" height="50" fill="#1b1c1c"/>';
    s += '<text x="20" y="36" font-size="26" font-weight="600" fill="#E2C275">q = m c ΔT</text>';
    // cup
    s += '<rect x="40" y="110" width="170" height="200" rx="14" fill="#1b2226" stroke="#E5A93B" stroke-width="4"/><rect x="54" y="124" width="142" height="172" rx="8" fill="#12242C" stroke="#9fc4cc" stroke-width="2"/>';
    s += '<rect x="56" y="170" width="138" height="124" fill="#1f4d68" opacity=".9"/>';
    s += '<rect x="118" y="40" width="12" height="210" rx="6" fill="#9fc4cc" opacity=".6"/><rect x="121" y="' + (230 - (st.lit ? Math.min(150, m.dT * 3) : 0)) + '" width="6" height="' + (40 + (st.lit ? Math.min(150, m.dT * 3) : 0)) + '" fill="#c94a36"/><circle cx="124" cy="272" r="10" fill="#c94a36"/>';
    s += '<ellipse cx="124" cy="318" rx="34" ry="10" fill="#2a2a28" stroke="#6c7479" stroke-width="2"/>' + (st.lit ? '<path d="M112 316 q-8 -26 12 -40 q2 18 16 24 q8 14 -6 18 Z" fill="#F27430"/>' : '');
    // trace
    var x0 = 270, y0 = 310, x1 = 580, y1 = 60;
    s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x1 + '" y2="' + y0 + '" stroke="#99B3B8" stroke-width="2"/><line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + y1 + '" stroke="#99B3B8" stroke-width="2"/>';
    s += '<text x="' + x1 + '" y="' + (y0 + 24) + '" font-size="20" fill="#99B3B8" text-anchor="end">time</text><text x="' + (x0 + 8) + '" y="' + (y1 - 4) + '" font-size="20" fill="#99B3B8">temperature (°C)</text>';
    var rise = st.lit ? Math.min(220, m.dT * 4.2) : 0, pts = [];
    for (var i = 0; i <= 60; i++) { var t = i / 60, x = x0 + t * (x1 - x0), y; if (t < 0.2) y = y0 - 10; else if (t < 0.7) y = y0 - 10 - rise * (t - 0.2) / 0.5; else y = y0 - 10 - rise + rise * 0.06 * (t - 0.7) / 0.3; pts.push(x.toFixed(1) + ',' + y.toFixed(1)); }
    s += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#F27430" stroke-width="4"/>';
    if (st.lit) s += '<text x="' + (x0 + 170) + '" y="' + (y0 - 20 - rise) + '" font-size="22" fill="#E2C275">rise ' + U.fmt(m.dT, 1) + ' K</text>';
    svg.innerHTML = s;
    ro.innerHTML = '<div><span>Fuel</span><b>' + FU[st.fuel].name + ', ' + U.fmt(st.g, 2) + ' g</b></div><div><span>Water</span><b>' + st.water + ' g</b></div>' +
      '<div><span>Temperature rise</span><b>' + (st.lit ? U.fmt(m.dT, 1) + ' K' : 'ignite first') + '</b></div><div><span>Cup counted</span><b>' + (st.cup ? 'yes, 150 J/K' : 'no') + '</b></div>';
  }
  function cur() { return MISSIONS.filter(function (m) { return m.id === mb.active(); })[0]; }
  function stars() { return wrong <= 1 ? 3 : wrong <= 3 ? 2 : 1; }
  function finishIfDone() { if (mb.allCore() && !won) { won = true; MKCH.win(stars()); } else { var n = mb.next(); if (n) mb.pick(n); } }
  function judge() {
    var o = cur(); if (!o) return;
    var good = false, msg = '', v = ans.get(), m;
    if (o.kind === 'warm') { good = isFinite(v) && Math.abs(v - 200 * CAL.cWater * 15 / 1000) <= 0.1; msg = 'Not yet. q = m c ΔT = 200 × 4.184 × 15 J. Give kJ.'; }
    else if (o.kind === 'sign') { good = st.sign === 'neg'; msg = 'Heat leaves the burning fuel, so ΔH for the fuel is negative.'; }
    else {
      if (st.fuel !== o.fuel || Math.abs(st.g - o.g) > 0.001 || st.water !== o.water) { U.say(sayBox, 'n', 'Set ' + FU[o.fuel].name.toLowerCase() + ', ' + U.fmt(o.g, 2) + ' g, and ' + o.water + ' g of water first.'); return; }
      if (!st.lit) { U.say(sayBox, 'n', 'Ignite the fuel first and read the trace.'); return; }
      m = model();
      if (o.kind === 'q') { good = isFinite(v) && (Math.abs(v - m.qWater) <= 0.15 || Math.abs(v - m.qAll) <= 0.15); msg = 'Not yet. Read the rise, then q = m c ΔT for the water, in kJ.'; }
      else { if (!st.cup) { U.say(sayBox, 'n', 'Count the cup this time: switch on the cup’s share.'); return; } good = isFinite(v) && Math.abs(v - m.perG) <= 0.3; msg = 'Not yet. Add the cup’s share, then divide the heat by the grams burned.'; }
    }
    if (!good) { wrong++; U.say(sayBox, 'v', msg); return; }
    if (mb.isDone(o.id)) { U.say(sayBox, 'n', 'Already cleared.'); return; }
    mb.done(o.id); if (o.bonus) MKCH.expert();
    m = model();
    U.say(sayBox, 'v', { warm: 'q = 200 × 4.184 × 15 J = 12,552 J ≈ 12.5 kJ.', q: 'Heat caught by the water: ' + U.fmt(m.qWater, 2) + ' kJ' + (st.cup ? '; with the cup ' + U.fmt(m.qAll, 2) + ' kJ.' : '.'),
      per: 'Char: ' + U.fmt(m.perG, 1) + ' kJ/g, about twice dry wood. More heat per gram.', sign: 'Heat leaves the fuel, so ΔH is negative.' }[o.kind]);
    finishIfDone();
  }
  paint(); mb.pick('m1');
  function setup(o) { if (o.fuel) { fuelPick.set(o.fuel); st.fuel = o.fuel; gS.set(o.g); st.g = o.g; wS.set(o.water); st.water = o.water; st.lit = true; } }
  window.MK_TOY_CALORIMETER = {
    state: function () { return { fuel: st.fuel, g: st.g, water: st.water, lit: st.lit, cup: st.cup, active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    model: model,
    solve: function (id) {
      var o = MISSIONS.filter(function (x) { return x.id === (id || mb.active()); })[0]; mb.pick(o.id);
      if (o.kind === 'warm') ans.set((200 * CAL.cWater * 15 / 1000).toFixed(2));
      else if (o.kind === 'sign') { st.sign = 'neg'; signPick.set('neg'); }
      else { setup(o); if (o.kind === 'per') { cupT.set(true); st.cup = true; } var m = model(); ans.set((o.kind === 'per' ? m.perG : m.qWater).toFixed(2)); }
      paint(); judge();
    },
    fail: function () { var o = cur() || MISSIONS[0]; mb.pick(o.id); setup(o); ans.set('0.1'); st.sign = 'pos'; signPick.set('pos'); paint(); judge(); }
  };
  MK_QZ.push({ id: 'calorimeter', tab: 'toy', title: 'CALORIMETER', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) { return { id: m.id, label: m.label, steps: m.steps, hook: 'MK_TOY_CALORIMETER', call: 'solve' }; }) });
})();
