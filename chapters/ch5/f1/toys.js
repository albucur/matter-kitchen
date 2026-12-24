/* V.1 BENCH RUN · LIMITING LINE. Ore and char sliders feed the idealised furnace 2 Fe2O3 + 3 C -> 4 Fe + 3 CO2.
   Moles are compared by the ratio test n / coefficient; the smaller marks the limiting reagent. Crates empty in step
   with the equation. Then yield: percent yield = actual / theoretical x 100%. */
(function () {
  var U = MKCH, MM = MK_CH5_MM, root = document.getElementById('toy-root');
  var MISSIONS = [
    { id: 'm1', label: 'M1', text: 'Load <b>Mo’s plan</b>: 16.0 kg ore and 2.00 kg char. Run the furnace and name what runs out first.', steps: ['Ore 16.0 kg', 'Char 2.00 kg', 'RUN THE FURNACE', 'Runs out first: ore', 'CHECK'], kind: 'limit', ore: 16.0, ch: 2.0, want: 'ore' },
    { id: 'm2', label: 'M2', text: 'With Mo’s load, how much <b>iron</b> can the furnace make at best (kg)?', steps: ['Mo’s load', 'Iron at best', 'CHECK'], kind: 'iron', ore: 16.0, ch: 2.0 },
    { id: 'm3', label: 'M3', text: 'With Mo’s load, how much <b>char is left over</b> (kg)?', steps: ['Mo’s load', 'Char left', 'CHECK'], kind: 'left', ore: 16.0, ch: 2.0 },
    { id: 'm4', label: 'M4', text: 'Load <b>10.0 kg ore and 0.50 kg char</b>. Which runs out first now?', steps: ['Ore 10.0 kg', 'Char 0.50 kg', 'RUN THE FURNACE', 'Runs out first: char', 'CHECK'], kind: 'limit', ore: 10.0, ch: 0.5, want: 'char' },
    { id: 'm5', label: 'M5', text: 'Mo’s furnace could make 11.19 kg of iron but he collects <b>9.51 kg</b>. What is the <b>percent yield</b>?', steps: ['Actual 9.51 kg', 'Theoretical 11.19 kg', 'Percent yield', 'CHECK'], kind: 'yield' },
    { id: 'm6', label: 'M6', bonus: true, text: 'BONUS: find a load with <b>no leftover</b>: ore and char in exactly the equation’s ratio, with at least 5 kg of ore.', steps: ['Ratio char ÷ ore = 3 × 12.011 ÷ (2 × 159.687) by mass', 'Nothing left', 'CHECK'], kind: 'exact' }
  ];
  var st = { ore: 16.0, ch: 2.0, ran: false, guess: null }, wrong = 0, mb, won = false;
  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 600 380" class="mk-svg2" role="img" aria-label="Limiting line: ore and char crates feeding the furnace"></svg>' +
    '<div class="mk-legend"><span><i style="background:#a8402c"></i>ore Fe₂O₃ crates</span><span><i style="background:#3a3f44"></i>char C crates</span><span><i style="background:#9aa4ab"></i>iron Fe</span></div>' +
    '<div class="mk-ro2" aria-live="polite"></div></div><div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), ro = root.querySelector('.mk-ro2');
  var oreS = U.slider({ label: 'Ore, Fe₂O₃', min: 0, max: 30, step: 0.1, value: 16.0, digits: 1, unit: 'kg', onInput: function (v) { st.ore = v; st.ran = false; paint(); } });
  var chS = U.slider({ label: 'Char, C', min: 0, max: 5, step: 0.01, value: 2.0, digits: 2, unit: 'kg', onInput: function (v) { st.ch = v; st.ran = false; paint(); } });
  ctl.appendChild(oreS); ctl.appendChild(chS);
  ctl.appendChild(U.button('RUN THE FURNACE', '', function () { st.ran = true; paint(); U.say(sayBox, 'n', 'The crates empty in step with the equation, two ore for every three char, until one runs out.'); }));
  var guess = U.seg({ label: 'What runs out first?', items: [['ore', 'Ore'], ['char', 'Char'], ['none', 'Neither: nothing left']], value: null, onChange: function (v) { st.guess = v; } });
  ctl.appendChild(guess);
  var ans = U.entry({ label: 'Your answer (M2, M3, M5)', step: 0.01 });
  ctl.appendChild(ans);
  ctl.appendChild(U.button('CHECK', 'mk-btn-hot', function () { judge(); }));
  mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) { var m = MISSIONS.filter(function (x) { return x.id === id; })[0]; U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text); paint(); });

  function model(oreKg, chKg) {
    var no = oreKg * 1000 / MM.Fe2O3, nc = chKg * 1000 / MM.C;
    var ro_ = no / 2, rc = nc / 3, ext = Math.min(ro_, rc);
    var lim = Math.abs(ro_ - rc) <= 0.005 * 1000 / MM.C / 3 + 1e-9 ? 'none' : (ro_ < rc ? 'ore' : 'char');
    return { no: no, nc: nc, rOre: ro_, rChar: rc, ext: ext, lim: lim, ironKg: 4 * ext * MM.Fe / 1000,
      oreLeftKg: (no - 2 * ext) * MM.Fe2O3 / 1000, charLeftKg: (nc - 3 * ext) * MM.C / 1000 };
  }
  function crates(x, y, n, col, max) {
    var s = '', k = Math.min(n, max);
    for (var i = 0; i < k; i++) { var cx = x + (i % 6) * 26, cy = y - Math.floor(i / 6) * 26; s += '<rect x="' + cx + '" y="' + (cy - 22) + '" width="22" height="22" rx="3" fill="' + col + '" stroke="#060E11" stroke-width="1.5"/>'; }
    return s;
  }
  function paint() {
    var m = model(st.ore, st.ch), o = cur();
    var s = '<rect x="0" y="320" width="600" height="60" fill="#1b1c1c"/>';
    s += '<text x="20" y="36" font-size="26" font-weight="600" fill="#E2C275">2 Fe₂O₃ + 3 C → 4 Fe + 3 CO₂</text>';
    var oreN = Math.round(m.no / 5), chN = Math.round(m.nc / 8);
    if (st.ran) { oreN = Math.round((m.no - 2 * m.ext) / 5); chN = Math.round((m.nc - 3 * m.ext) / 8); }
    s += crates(20, 300, oreN, '#a8402c', 24) + crates(200, 300, chN, '#3a3f44', 24);
    s += '<text x="20" y="330" font-size="22" fill="#ECF2F0"></text>';
    s += '<path d="M400 320 L415 150 L505 150 L520 320 Z" fill="#3b3a36" stroke="#E5A93B" stroke-width="3"/><path d="M440 320 L440 275 Q460 250 480 275 L480 320 Z" fill="' + (st.ran ? '#F27430' : '#16191b') + '"/>';
    if (st.ran) s += '<rect x="530" y="290" width="60" height="30" rx="4" fill="#9aa4ab"/>';
    s += '<text x="90" y="70" font-size="22" fill="#99B3B8">ore ' + U.fmt(st.ore, 1) + ' kg</text><text x="230" y="70" font-size="22" fill="#99B3B8">char ' + U.fmt(st.ch, 2) + ' kg</text>';
    if (st.ran) s += '<text x="380" y="110" font-size="24" font-weight="600" fill="#E2C275">' + (m.lim === 'none' ? 'nothing left over' : m.lim + ' ran out first') + '</text>';
    svg.innerHTML = s;
    ro.innerHTML = '<div><span>Ore</span><b>' + U.fmt(m.no, 1) + ' mol · ÷ 2 = ' + U.fmt(m.rOre, 1) + '</b></div><div><span>Char</span><b>' + U.fmt(m.nc, 1) + ' mol · ÷ 3 = ' + U.fmt(m.rChar, 1) + '</b></div>' +
      '<div><span>Iron at best</span><b>' + (st.ran ? U.fmt(m.ironKg, 2) + ' kg' : 'run the furnace') + '</b></div>' +
      '<div><span>Left over</span><b>' + (st.ran ? (m.lim === 'none' ? 'nothing' : m.lim === 'ore' ? U.fmt(m.charLeftKg, 3) + ' kg char' : U.fmt(m.oreLeftKg, 2) + ' kg ore') : 'run the furnace') + '</b></div>' +
      (o && o.kind === 'yield' ? '<div><span>Yield question</span><b>9.51 kg collected of 11.19 kg</b></div>' : '');
  }
  function cur() { return MISSIONS.filter(function (m) { return m.id === mb.active(); })[0]; }
  function stars() { return wrong <= 1 ? 3 : wrong <= 3 ? 2 : 1; }
  function finishIfDone() { if (mb.allCore() && !won) { won = true; MKCH.win(stars()); } else { var n = mb.next(); if (n) mb.pick(n); } }
  function loaded(o) { return Math.abs(st.ore - o.ore) < 0.051 && Math.abs(st.ch - o.ch) < 0.0051; }
  function judge() {
    var o = cur(); if (!o) return;
    var m = model(st.ore, st.ch), good = false, msg = '';
    if (o.kind === 'limit') {
      if (!loaded(o)) { U.say(sayBox, 'n', 'Set the sliders to ' + U.fmt(o.ore, 1) + ' kg ore and ' + U.fmt(o.ch, 2) + ' kg char first.'); return; }
      if (!st.ran) { U.say(sayBox, 'n', 'Run the furnace first.'); return; }
      if (!st.guess) { U.say(sayBox, 'n', 'Choose what runs out first, then check.'); return; }
      good = st.guess === o.want; if (!good) { wrong++; msg = 'Not quite. Turn both masses into moles, divide by the coefficients (2 for ore, 3 for char), and compare.'; }
    } else if (o.kind === 'iron' || o.kind === 'left') {
      if (!loaded(o)) { U.say(sayBox, 'n', 'Set Mo’s load: 16.0 kg ore and 2.00 kg char.'); return; }
      var mm = model(16.0, 2.0), want = o.kind === 'iron' ? mm.ironKg : mm.charLeftKg, v = ans.get();
      good = isFinite(v) && Math.abs(v - want) <= (o.kind === 'iron' ? 0.03 : 0.004);
      if (!good) { wrong++; msg = o.kind === 'iron' ? 'Not yet. Ore limits: 50.1 rounds of the equation, each giving 4 mol of iron. Give kg.' : 'Not yet. Char used = 3 × 50.1 mol. Subtract from 166.5 mol and change to kg.'; }
    } else if (o.kind === 'yield') {
      var v2 = ans.get(); good = isFinite(v2) && Math.abs(v2 - 9.51 / 11.191 * 100) <= 0.6;
      if (!good) { wrong++; msg = 'Not yet. Percent yield = actual ÷ theoretical × 100% = 9.51 ÷ 11.19 × 100%.'; }
    } else if (o.kind === 'exact') {
      good = st.ore >= 5 && m.lim === 'none';
      if (!good) { wrong++; msg = 'Not yet. Match the ratio test: ore mol ÷ 2 = char mol ÷ 3, with at least 5 kg ore. By mass, char is about 0.1128 kg per kg of ore.'; }
    }
    if (!good) { U.say(sayBox, 'v', msg); return; }
    if (mb.isDone(o.id)) { U.say(sayBox, 'n', 'Already cleared.'); return; }
    mb.done(o.id); if (o.bonus) MKCH.expert();
    var mm2 = model(16.0, 2.0);
    U.say(sayBox, 'v', { limit: 'Right: ' + o.want + ' runs out first.', iron: 'Iron at best: ' + U.fmt(mm2.ironKg, 2) + ' kg.', left: 'Char left: ' + U.fmt(mm2.charLeftKg, 3) + ' kg. Mo’s leftover is char.',
      yield: 'Percent yield = 9.51 ÷ 11.19 × 100% ≈ 85%.', exact: 'Nothing left: the load matches 2 Fe₂O₃ to 3 C.' }[o.kind]);
    finishIfDone();
  }
  paint(); mb.pick('m1');
  function load(ore, ch) { oreS.set(ore); chS.set(ch); st.ore = ore; st.ch = ch; }
  window.MK_TOY_LIMITLINE = {
    state: function () { return { ore: st.ore, ch: st.ch, ran: st.ran, active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    model: model,
    solve: function (id) {
      var o = MISSIONS.filter(function (x) { return x.id === (id || mb.active()); })[0]; mb.pick(o.id);
      if (o.kind === 'limit') { load(o.ore, o.ch); st.ran = true; st.guess = o.want; guess.set(o.want); }
      else if (o.kind === 'iron') { load(16.0, 2.0); ans.set(model(16, 2).ironKg.toFixed(2)); }
      else if (o.kind === 'left') { load(16.0, 2.0); ans.set(model(16, 2).charLeftKg.toFixed(3)); }
      else if (o.kind === 'yield') { ans.set((9.51 / 11.191 * 100).toFixed(1)); }
      else { load(10.0, +(10.0 * 3 * MM.C / (2 * MM.Fe2O3)).toFixed(2)); }
      paint(); judge();
    },
    fail: function () { var o = cur() || MISSIONS[0]; mb.pick(o.id); if (o.kind === 'limit') { load(o.ore, o.ch); st.ran = true; st.guess = o.want === 'ore' ? 'char' : 'ore'; guess.set(st.guess); } else ans.set('1'); paint(); judge(); }
  };
  MK_QZ.push({ id: 'limiting-line', tab: 'toy', title: 'LIMITING LINE', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) { return { id: m.id, label: m.label, steps: m.steps, hook: 'MK_TOY_LIMITLINE', call: 'solve' }; }) });
})();
