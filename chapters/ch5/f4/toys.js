/* V.4 BENCH RUN · SHUFFLE BOX. A small lattice of cells holds particles. W, the number of arrangements, is the
   binomial count C(cells, particles); S = k ln W. Then Gibbs: dG = dH - T dS, favoured when dG < 0. */
(function () {
  var U = MKCH, G = MK_CH5_GIBBS, root = document.getElementById('toy-root');
  var KB = 1.380649e-23;
  var MISSIONS = [
    { id: 'm1', label: 'M1', text: 'Put <b>2 particles</b> on a lattice of <b>4 cells</b>. How many arrangements W are there?', steps: ['Particles 2', 'Lattice 4 cells', 'SHUFFLE', 'W', 'CHECK'], kind: 'W', p: 2, cells: 4 },
    { id: 'm2', label: 'M2', text: 'Put <b>3 particles</b> on a lattice of <b>9 cells</b>. How many arrangements W are there?', steps: ['Particles 3', 'Lattice 9 cells', 'SHUFFLE', 'W', 'CHECK'], kind: 'W', p: 3, cells: 9 },
    { id: 'm3', label: 'M3', text: 'For 3 particles on 9 cells, give the entropy <b>S = k ln W</b> in units of k (that is, ln W), to 2 decimals.', steps: ['ln W', 'CHECK'], kind: 'S', p: 3, cells: 9 },
    { id: 'm4', label: 'M4', text: 'Choose <b>melting ice</b> and set <b>25 °C</b>. Give ΔG in kJ/mol.', steps: ['Melting ice', '25 °C', 'ΔG', 'CHECK'], kind: 'G', rx: 'melt', T: 25 },
    { id: 'm5', label: 'M5', text: 'Choose <b>melting ice</b>. At what temperature (°C) does it flip, where ΔG = 0?', steps: ['Melting ice', 'Crossover', 'CHECK'], kind: 'cross', rx: 'melt' },
    { id: 'm6', label: 'M6', bonus: true, text: 'BONUS: choose <b>splitting water</b> at 25 °C. Give ΔG in kJ/mol and say whether it is favoured.', steps: ['Splitting water', '25 °C', 'ΔG', 'CHECK'], kind: 'G', rx: 'split', T: 25 }
  ];
  var st = { p: 2, cells: 4, rx: 'melt', T: 25, shuffled: false }, wrong = 0, mb, won = false, seed = 3;
  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 600 380" class="mk-svg2" role="img" aria-label="Shuffle box: particles on a lattice, with W and S counted"></svg>' +
    '<div class="mk-legend"><span><i style="background:#9aa4ab"></i>particle</span><span><i style="background:#2B4956"></i>empty cell</span></div>' +
    '<div class="mk-ro2" aria-live="polite"></div></div><div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), ro = root.querySelector('.mk-ro2');
  var sizePick = U.seg({ label: 'Lattice', items: [['4', '4 cells (2 × 2)'], ['9', '9 cells (3 × 3)'], ['16', '16 cells (4 × 4)']], value: '4', onChange: function (v) { st.cells = +v; if (st.p > st.cells) st.p = st.cells; pS.set(st.p); st.shuffled = false; paint(); } });
  var pS = U.slider({ label: 'Particles', min: 0, max: 16, step: 1, value: 2, digits: 0, onInput: function (v) { st.p = Math.min(v, st.cells); if (st.p !== v) pS.input.value = st.p; st.shuffled = false; paint(); } });
  ctl.appendChild(sizePick); ctl.appendChild(pS);
  ctl.appendChild(U.button('SHUFFLE', '', function () { seed = (seed * 7 + 3) % 101; st.shuffled = true; paint(); }));
  var rxPick = U.seg({ label: 'Reaction', items: [['burn', 'Burning char'], ['melt', 'Melting ice'], ['freeze', 'Freezing water'], ['split', 'Splitting water'], ['smelt', 'Smelting']], value: 'melt', onChange: function (v) { st.rx = v; paint(); } });
  var tS = U.slider({ label: 'Temperature', min: -50, max: 1500, step: 1, value: 25, digits: 0, unit: '°C', onInput: function (v) { st.T = v; paint(); } });
  ctl.appendChild(rxPick); ctl.appendChild(tS);
  var ans = U.entry({ label: 'Your answer', step: 0.01 });
  ctl.appendChild(ans);
  ctl.appendChild(U.button('CHECK', 'mk-btn-hot', function () { judge(); }));
  mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) { var m = MISSIONS.filter(function (x) { return x.id === id; })[0]; U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text); paint(); });

  function choose(n, k) { if (k < 0 || k > n) return 0; var r = 1; for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
  function dG(rx, Tc) { var g = G[rx]; return g.dH - (Tc + 273.15) * g.dS / 1000; }
  function paint() {
    var n = Math.round(Math.sqrt(st.cells)), cell = Math.min(60, 280 / n), x = 40, y = 70;
    var occ = {}, order = [];
    for (var k = 0; k < st.cells; k++) order.push(k);
    order.sort(function (a, b) { return ((a * 7919 + seed * 104729) % 1000003) - ((b * 7919 + seed * 104729) % 1000003); });
    if (!st.shuffled) order = order.map(function (_, i) { return i; });
    for (k = 0; k < st.p; k++) occ[order[k]] = 1;
    var s = '<text x="20" y="40" font-size="26" font-weight="600" fill="#E2C275">S = k ln W</text>';
    for (k = 0; k < st.cells; k++) { var cx = x + (k % n) * cell, cy = y + Math.floor(k / n) * cell; s += '<rect x="' + cx + '" y="' + cy + '" width="' + cell + '" height="' + cell + '" fill="#12242C" stroke="#2B4956" stroke-width="2"/>'; if (occ[k]) s += '<circle cx="' + (cx + cell / 2) + '" cy="' + (cy + cell / 2) + '" r="' + (cell * 0.34) + '" fill="#9aa4ab" stroke="#060E11" stroke-width="2"/>'; }
    // Gibbs panel
    var g = G[st.rx], dg = dG(st.rx, st.T), gx = 360;
    s += '<text x="' + gx + '" y="80" font-size="24" font-weight="600" fill="#E2C275">' + g.name + '</text><text x="' + gx + '" y="112" font-size="22" fill="#ECF2F0">' + g.eq + '</text>';
    s += '<text x="' + gx + '" y="160" font-size="22" fill="#ECF2F0">ΔH = ' + g.dH + ' kJ/mol</text><text x="' + gx + '" y="192" font-size="22" fill="#ECF2F0">ΔS = ' + g.dS + ' J/(mol·K)</text>';
    s += '<text x="' + gx + '" y="236" font-size="22" fill="#ECF2F0">T = ' + st.T + ' °C</text>';
    s += '<text x="' + gx + '" y="286" font-size="26" font-weight="600" fill="' + (dg < 0 ? '#4FD1B5' : '#F27430') + '">ΔG = ' + U.fmt(dg, 1) + ' kJ/mol</text>';
    s += '<text x="' + gx + '" y="322" font-size="22" fill="#99B3B8">' + (dg < 0 ? 'favoured' : 'not favoured') + '</text>';
    svg.innerHTML = s;
    var W = choose(st.cells, st.p);
    ro.innerHTML = '<div><span>Lattice</span><b>' + st.cells + ' cells, ' + st.p + ' particles</b></div><div><span>Arrangements W</span><b>' + W + '</b></div><div><span>S = k ln W</span><b>' + U.fmt(Math.log(Math.max(W, 1)), 2) + ' k</b></div>' +
      '<div><span>ΔG</span><b>' + U.fmt(dg, 2) + ' kJ/mol</b></div>';
  }
  function cur() { return MISSIONS.filter(function (m) { return m.id === mb.active(); })[0]; }
  function stars() { return wrong <= 1 ? 3 : wrong <= 3 ? 2 : 1; }
  function finishIfDone() { if (mb.allCore() && !won) { won = true; MKCH.win(stars()); } else { var n = mb.next(); if (n) mb.pick(n); } }
  function judge() {
    var o = cur(); if (!o) return;
    var v = ans.get(), good = false, msg = '';
    if (o.kind === 'W' || o.kind === 'S') {
      if (st.p !== o.p || st.cells !== o.cells) { U.say(sayBox, 'n', 'Set ' + o.p + ' particles on ' + o.cells + ' cells first.'); return; }
      var W = choose(o.cells, o.p);
      if (o.kind === 'W') { good = isFinite(v) && Math.abs(v - W) < 0.01; msg = 'Not yet. W = C(cells, particles): the number of ways to choose the occupied cells.'; }
      else { good = isFinite(v) && Math.abs(v - Math.log(W)) <= 0.02; msg = 'Not yet. S ÷ k = ln W, the natural logarithm of W.'; }
    } else if (o.kind === 'G') {
      if (st.rx !== o.rx) { U.say(sayBox, 'n', 'Choose ' + G[o.rx].name.toLowerCase() + ' first.'); return; }
      if (Math.abs(st.T - o.T) > 0.5) { U.say(sayBox, 'n', 'Set the temperature to ' + o.T + ' °C.'); return; }
      var want = dG(o.rx, o.T); good = isFinite(v) && Math.abs(v - want) <= 0.15; msg = 'Not yet. ΔG = ΔH − T ΔS, with T in kelvin and ΔS in kJ/(mol·K).';
    } else if (o.kind === 'cross') {
      if (st.rx !== o.rx) { U.say(sayBox, 'n', 'Choose melting ice first.'); return; }
      var tc = G.melt.dH * 1000 / G.melt.dS - 273.15; good = isFinite(v) && Math.abs(v - tc) <= 1.0; msg = 'Not yet. At the flip ΔG = 0, so T = ΔH ÷ ΔS. Give °C.';
    }
    if (!good) { wrong++; U.say(sayBox, 'v', msg); return; }
    if (mb.isDone(o.id)) { U.say(sayBox, 'n', 'Already cleared.'); return; }
    mb.done(o.id); if (o.bonus) MKCH.expert();
    U.say(sayBox, 'v', { W: 'W = ' + choose(o.cells, o.p) + ' arrangements.', S: 'S = k ln ' + choose(o.cells, o.p) + ' = ' + U.fmt(Math.log(choose(o.cells, o.p)), 2) + ' k.',
      G: o.rx ? 'ΔG = ' + U.fmt(dG(o.rx, o.T), 2) + ' kJ/mol: ' + (dG(o.rx, o.T) < 0 ? 'favoured.' : 'not favoured.') : '', cross: 'Melting flips near 0 °C (273 K).' }[o.kind]);
    finishIfDone();
  }
  paint(); mb.pick('m1');
  window.MK_TOY_SHUFFLE = {
    state: function () { return { p: st.p, cells: st.cells, rx: st.rx, T: st.T, active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    choose: choose, dG: dG,
    solve: function (id) {
      var o = MISSIONS.filter(function (x) { return x.id === (id || mb.active()); })[0]; mb.pick(o.id);
      if (o.kind === 'W' || o.kind === 'S') { sizePick.set(String(o.cells)); st.cells = o.cells; pS.set(o.p); st.p = o.p; st.shuffled = true; ans.set(o.kind === 'W' ? String(choose(o.cells, o.p)) : Math.log(choose(o.cells, o.p)).toFixed(2)); }
      else { rxPick.set(o.rx); st.rx = o.rx; if (o.kind === 'G') { tS.set(o.T); st.T = o.T; ans.set(dG(o.rx, o.T).toFixed(2)); } else ans.set((G.melt.dH * 1000 / G.melt.dS - 273.15).toFixed(1)); }
      paint(); judge();
    },
    fail: function () { var o = cur() || MISSIONS[0]; mb.pick(o.id); if (o.cells) { sizePick.set(String(o.cells)); st.cells = o.cells; pS.set(o.p); st.p = o.p; } if (o.rx) { rxPick.set(o.rx); st.rx = o.rx; } if (o.T != null) { tS.set(o.T); st.T = o.T; } ans.set('-999'); paint(); judge(); }
  };
  MK_QZ.push({ id: 'shuffle-box', tab: 'toy', title: 'SHUFFLE BOX', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) { return { id: m.id, label: m.label, steps: m.steps, hook: 'MK_TOY_SHUFFLE', call: 'solve' }; }) });
})();
