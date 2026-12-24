/* I.2 BENCH RUN · STILL & PAN. Separate seawater by property (boiling point) on a fuel budget. */
(function () {
  var K = MK_CH1_KEYS.still, U = MKCH, root = document.getElementById('toy-root');
  var MISSIONS = [
    { id: 'm1', label: 'M1', text: 'Make at least <b>1.0 L</b> of drinkable water using no more than <b>1.0 kg</b> of driftwood.' },
    { id: 'm2', label: 'M2', text: 'Make at least <b>4.0 L</b> of water <i>and</i> <b>140 g</b> of salt on <b>3.0 kg</b> of wood or less.' },
    { id: 'm3', label: 'M3', text: 'Do M2 again, but leave no more than <b>0.05 L</b> of brine in the pan, finish within <b>6 h</b> and burn no more than <b>2.9 kg</b>.' },
    { id: 'm4', label: 'M4', bonus: true, text: 'SOLAR STILL: make <b>0.5 L</b> of water from sunlight alone (0.12 kW per m² of pan) within <b>8 h</b>.' }
  ];
  var fails = 0, won = false, saltBoils = false, last = null;
  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 420 300" class="mk-svg" role="img" aria-label="Pot, condenser and salt pan"></svg><div class="mk-readout" aria-live="polite"></div><div class="mk-ebar" aria-label="Energy budget"></div></div><div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), readout = root.querySelector('.mk-readout'), ebar = root.querySelector('.mk-ebar');
  var pour = U.slider({ label: 'Seawater poured', min: 0.5, max: 8, step: 0.05, value: 2, unit: 'L', digits: 2, onInput: paint });
  var area = U.slider({ label: 'Pan size', min: 0.1, max: 1.0, step: 0.05, value: 0.3, unit: 'm²', digits: 2, onInput: paint });
  var power = U.slider({ label: 'Burner power', min: 0.5, max: 6, step: 0.5, value: 2, unit: 'kW', digits: 1, onInput: paint });
  var hours = U.slider({ label: 'Run time', min: 0.25, max: 10, step: 0.05, value: 1, unit: 'h', digits: 2, onInput: paint });
  var cool = U.toggle({ label: 'COLD-WATER CONDENSER', onChange: paint });
  var solar = U.toggle({ label: 'SOLAR MODE (no wood)', onChange: paint });
  var brk = U.toggle({ label: 'BREAK ONE RULE: SALT BOILS TOO', cls: 'mk-break', onChange: function (v) { saltBoils = v; U.say(sayBox, 'v', v ? 'Salt now boils off with the water. Taste the "fresh" water.' : 'Rule restored. Salt stays behind; that is the whole trick.'); paint(); } });
  var row = U.el('div', 'mk-row'); row.appendChild(U.button('RUN THE STILL', 'mk-btn-hot', run));
  [pour, area, power, hours, cool, solar, row, brk].forEach(function (x) { ctl.appendChild(x); });
  var fx = U.el('div', 'mk-fxhost'); ctl.appendChild(fx); MKDeck.fnButton(fx, ['ratio']);
  var mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) { var m = MISSIONS.filter(function (x) { return x.id === id; })[0]; U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text); });

  function model() {
    var P = solar.get() ? K.solarKwPerM2 * area.get() : power.get(), t = hours.get();
    var Q = P * t * 3.6, wood = solar.get() ? 0 : Q / (K.mjPerKgWood * K.toPot);
    var cap = area.get() * K.panDepthL, over = pour.get() > cap + 1e-9;
    var evap = Math.min(pour.get(), Q / K.mjPerL);
    var eff = Math.max(0.3, 0.70 + 0.30 * (cool.get() ? 1 : 0) - Math.max(0, (P - 4) * 0.05));
    var water = over ? 0 : evap * eff, salt = over ? 0 : (saltBoils ? 0 : K.saltPerL * evap), brine = over ? pour.get() : Math.max(0, pour.get() - evap);
    return { P: P, t: t, Q: Q, wood: wood, water: water, salt: salt, brine: brine, over: over, eff: eff, cap: cap, evap: evap, salty: saltBoils };
  }
  function goals(id, r) {
    if (r.over) return 'The pan overflowed: it holds only ' + U.fmt(r.cap, 1) + ' L. Bigger pan or less seawater.';
    if (r.salty && id !== 'm4') return 'The "fresh" water is as salty as the sea. Turn the rule back on.';
    if (id === 'm4') { if (!solar.get()) return 'Switch on SOLAR MODE: no wood for this one.'; if (r.water < K.m4.water - 1e-9) return 'Only ' + U.fmt(r.water) + ' L. More pan, more hours, or catch more of the steam.'; if (r.t > K.m4.hours + 1e-9) return 'Past sundown. Eight hours of sun at most.'; return null; }
    if (solar.get()) return 'Solar mode is for M4. Light the burner.';
    if (id === 'm1') { if (r.wood > K.m1.wood + 1e-9) return 'OUT OF FUEL: that run needs ' + U.fmt(r.wood) + ' kg of wood; you have 1.0 kg.'; if (r.water < K.m1.water - 1e-9) return 'Only ' + U.fmt(r.water) + ' L of fresh water. Keep going or catch more steam.'; return null; }
    var woodCap = id === 'm3' ? K.m3.wood : K.m2.wood;
    if (r.wood > woodCap + 1e-9) return 'OUT OF FUEL: that run needs ' + U.fmt(r.wood) + ' kg of wood; you have ' + U.fmt(woodCap, 1) + ' kg.';
    if (r.water < K.m2.water - 1e-9) return 'Only ' + U.fmt(r.water) + ' L of water; you need 4.0 L.';
    if (r.salt < K.m2.salt - 1e-9) return 'Only ' + U.fmt(r.salt, 0) + ' g of salt; you need 140 g.';
    if (id === 'm3') { if (r.brine > K.m3.brineTol + 1e-9) return U.fmt(r.brine) + ' L of brine left in the pan. Boil it down to 0.05 L or less, and no further than the wood allows.'; if (r.t > K.m3.hours + 1e-9) return 'Too slow: ' + U.fmt(r.t, 2) + ' h. Six hours at most.'; }
    return null;
  }
  function run() {
    var r = model(), id = mb.active(); last = r; paint(); bars(r, id);
    if (!id || mb.isDone(id)) { U.say(sayBox, 'n', 'RUN: ' + U.fmt(r.water) + ' L water, ' + U.fmt(r.salt, 0) + ' g salt, ' + U.fmt(r.wood) + ' kg wood.'); return; }
    var why = goals(id, r);
    if (why) { fails++; U.say(sayBox, 'v', why); return; }
    mb.done(id); if (id === 'm4') MKCH.expert();
    U.say(sayBox, 'v', id === 'm1' ? 'Water out, salt left behind. Boiling point did the sorting.' : id === 'm4' ? 'The sun does it for free. Slowly.' : 'Logged: ' + U.fmt(r.water) + ' L of water and ' + U.fmt(r.salt, 0) + ' g of salt on ' + U.fmt(r.wood) + ' kg of wood.');
    if (mb.allCore() && !won) { won = true; MKCH.win(fails <= 2 ? 3 : fails <= 4 ? 2 : 1); } else { var n = mb.next(); if (n) mb.pick(n); }
  }
  function bars(r, id) {
    var budget = solar.get() ? 0 : (id === 'm1' ? K.m1.wood : id === 'm3' ? K.m3.wood : K.m2.wood) * K.mjPerKgWood, burn = r.wood * K.mjPerKgWood;
    var tot = Math.max(budget, burn, 1), pot = burn * K.toPot;
    if (solar.get()) { ebar.innerHTML = '<span class="mk-small">ENERGY: ' + U.fmt(r.Q) + ' MJ of sunlight into the pan</span>'; return; }
    ebar.innerHTML = '<div class="mk-stack"><span style="width:' + (100 * pot / tot) + '%" class="s-pot" title="into the water"></span><span style="width:' + (100 * (burn - pot) / tot) + '%" class="s-lost" title="lost to the air"></span></div>' +
      '<div class="mk-stack-key"><span class="k-pot">to the water ' + U.fmt(pot, 1) + ' MJ</span><span class="k-lost">lost to the air ' + U.fmt(burn - pot, 1) + ' MJ</span><span>budget ' + U.fmt(budget, 1) + ' MJ' + (burn > budget + 1e-9 ? ' <b class="mk-bad">OUT OF FUEL</b>' : '') + '</span></div>';
  }
  function paint() {
    var r = model(), w = Math.min(1, r.water / 5), b = Math.min(1, pour.get() / 8);
    svg.innerHTML = '<rect x="30" y="170" width="120" height="80" rx="12" fill="#5a6470"/><rect x="40" y="' + (240 - 60 * b) + '" width="100" height="' + (60 * b) + '" fill="#2f9db0" opacity=".8"/>' +
      (solar.get() ? '<circle cx="90" cy="60" r="26" fill="#f2c94c"/>' : '<path d="M60 262 q15 -25 30 0 q15 -25 30 0 z" fill="#f07a1a" opacity="' + Math.min(1, 0.3 + r.P / 6) + '"/>') +
      '<path d="M150 190 L260 150" stroke="' + (cool.get() ? '#5b8bd6' : '#8e9aa6') + '" stroke-width="12" stroke-linecap="round"/><rect x="250" y="150" width="70" height="100" rx="10" fill="rgba(200,230,255,.35)" stroke="#5b8bd6" stroke-width="3"/>' +
      '<rect x="254" y="' + (246 - 92 * w) + '" width="62" height="' + (92 * w) + '" fill="#9fe3ff"/><text x="285" y="272" font-size="15" text-anchor="middle" fill="#ECF2F0">fresh</text>' +
      '<rect x="340" y="232" width="' + (40 + 40 * area.get()) + '" height="14" rx="4" fill="#c9a227"/><text x="360" y="272" font-size="15" text-anchor="middle" fill="#ECF2F0">pan</text>';
    readout.innerHTML = '<span class="mk-small">PLANNED RUN</span><b>' + U.fmt(r.wood) + ' kg wood · ' + U.fmt(r.t, 2) + ' h</b><span class="mk-small">pan holds ' + U.fmt(r.cap, 1) + ' L</span>' + (last ? '<span class="mk-small">last run: ' + U.fmt(last.water) + ' L water · ' + U.fmt(last.salt, 0) + ' g salt · ' + U.fmt(last.brine) + ' L brine left</span>' : '');
  }
  paint(); mb.pick('m1');
  var SOL = { m1: { pour: 2, area: 0.2, P: 2, t: 0.5, cool: true, solar: false }, m2: { pour: 4.0, area: 0.4, P: 2, t: 1.45, cool: true, solar: false }, m3: { pour: 4.0, area: 0.4, P: 2, t: 1.45, cool: true, solar: false }, m4: { pour: 0.6, area: 0.5, P: 2, t: 7.5, cool: true, solar: true } };
  function set(o) { if (o.pour != null) pour.set(o.pour); if (o.area != null) area.set(o.area); if (o.P != null) power.set(o.P); if (o.t != null) hours.set(o.t); if (o.cool != null) cool.set(o.cool); if (o.solar != null) solar.set(o.solar); paint(); }
  window.MK_TOY_STILLPAN = { set: set, run: run, model: model, state: function () { return { fails: fails, active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    solve: function (id) { id = id || mb.active(); mb.pick(id); set(SOL[id]); run(); }, fail: function () { set({ pour: 8, area: 0.8, P: 6, t: 10, solar: false }); run(); } };
  MK_QZ.push({ id: 'still-pan', tab: 'toy', title: 'STILL & PAN', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) { var s = SOL[m.id]; return { id: m.id, label: m.label, steps: ['Pour ' + s.pour + ' L, pan ' + s.area + ' m²', s.solar ? 'SOLAR MODE on, ' + s.t + ' h' : 'Burner ' + s.P + ' kW for ' + s.t + ' h', 'Condenser ON', 'RUN THE STILL'], hook: 'MK_TOY_STILLPAN', call: 'solve' }; }) });
})();
