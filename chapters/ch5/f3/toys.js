/* V.3 BENCH RUN · HESS LADDER. Reaction tiles can be flipped (sign of dH flips) and scaled (x1/2, x1, x2, x3).
   The ladder adds the tiles; when their net change matches the target reaction, the sum is its enthalpy (Hess's law). */
(function () {
  var U = MKCH, H = MK_CH5_HESS, HF = MK_CH5_HF, root = document.getElementById('toy-root');
  // species vectors: C, O2, CO, CO2, Fe, Fe2O3
  var TILES = {
    A: { eq: 'C + O₂ → CO₂', dH: H.cCO2, v: { C: -1, O2: -1, CO2: 1 } },
    B: { eq: 'CO + ½ O₂ → CO₂', dH: H.coCO2, v: { CO: -1, O2: -0.5, CO2: 1 } },
    D: { eq: '2 Fe + 3 CO₂ → Fe₂O₃ + 3 CO', dH: 24.8, v: { Fe: -2, CO2: -3, Fe2O3: 1, CO: 3 } },
    E: { eq: '2 C + O₂ → 2 CO', dH: 2 * H.cCO, v: { C: -2, O2: -1, CO: 2 } }
  };
  var TARGETS = {
    co: { eq: 'C + ½ O₂ → CO', v: { C: -1, O2: -0.5, CO: 1 }, dH: H.cCO },
    ore: { eq: 'Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂', v: { Fe2O3: -1, CO: -3, Fe: 2, CO2: 3 }, dH: -24.8 },
    twoco: { eq: '2 C + O₂ → 2 CO', v: { C: -2, O2: -1, CO: 2 }, dH: 2 * H.cCO }
  };
  var MISSIONS = [
    { id: 'm1', label: 'M1', target: 'co', tiles: ['A', 'B'], text: 'Find ΔH for <b>C + ½ O₂ → CO</b> from tiles A and B. Flip or scale, add, then check.', steps: ['Tile A as written', 'Tile B flipped', 'CHECK THE LADDER'] },
    { id: 'm2', label: 'M2', target: 'ore', tiles: ['D'], text: 'Find ΔH for <b>Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂</b>. Tile D is the reverse reaction.', steps: ['Tile D flipped', 'CHECK THE LADDER'] },
    { id: 'm3', label: 'M3', target: 'twoco', tiles: ['A', 'B'], text: 'Find ΔH for <b>2 C + O₂ → 2 CO</b> using tiles A and B.', steps: ['Tile A × 2', 'Tile B flipped × 2', 'CHECK THE LADDER'] },
    { id: 'm4', label: 'M4', target: 'co', tiles: ['A', 'B', 'E'], text: 'Enter ΔH for <b>C + ½ O₂ → CO</b> in kJ, using any tiles.', steps: ['Build the target', 'Enter ΔH', 'CHECK THE LADDER'], entry: true },
    { id: 'm5', label: 'M5', target: 'ore', tiles: ['A', 'B', 'D'], text: 'BONUS: build <b>Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂</b> a second way and enter its ΔH in kJ.', steps: ['Flip tile D', 'CHECK THE LADDER'], bonus: true }
  ];
  var st = {}, ans = null, wrong = 0, mb, won = false;
  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 600 380" class="mk-svg2" role="img" aria-label="Hess ladder: energy levels and the sum of the tiles"></svg>' +
    '<div class="b5-tiles"></div><div class="mk-ro2" aria-live="polite"></div></div><div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), tilesBox = root.querySelector('.b5-tiles'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), ro = root.querySelector('.mk-ro2');
  var entry = U.entry({ label: 'Your ΔH (M4)', step: 0.1, unit: 'kJ' });
  ctl.appendChild(entry);
  ctl.appendChild(U.button('CHECK THE LADDER', 'mk-btn-hot', function () { judge(); }));
  ctl.appendChild(U.button('RESET TILES', '', function () { reset(); paint(); }));
  mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function () { reset(); var o = cur(); U.say(sayBox, 'n', 'ORDER ' + o.label + ': ' + o.text); paint(); });
  function reset() { st = {}; Object.keys(TILES).forEach(function (k) { st[k] = { flip: 1, scale: 0 }; }); }
  function cur() { return MISSIONS.filter(function (m) { return m.id === mb.active(); })[0]; }
  function sub(eq) { return eq; }
  function tileEq(k) {
    var t = TILES[k], s = st[k];
    if (s.flip === 1) return t.eq;
    var parts = t.eq.split(' → '); return parts[1] + ' → ' + parts[0];
  }
  function sum() {
    var o = cur(), tot = { C: 0, O2: 0, CO: 0, CO2: 0, Fe: 0, Fe2O3: 0 }, dH = 0;
    o.tiles.forEach(function (k) { var s = st[k], f = s.flip * s.scale; dH += f * TILES[k].dH; Object.keys(TILES[k].v).forEach(function (sp) { tot[sp] += f * TILES[k].v[sp]; }); });
    var tv = TARGETS[o.target].v, match = ['C', 'O2', 'CO', 'CO2', 'Fe', 'Fe2O3'].every(function (sp) { return Math.abs((tot[sp] || 0) - (tv[sp] || 0)) < 1e-9; });
    return { dH: dH, match: match, used: o.tiles.some(function (k) { return st[k].scale !== 0; }) };
  }
  function renderTiles() {
    var o = cur();
    tilesBox.innerHTML = o.tiles.map(function (k) {
      var s = st[k], f = s.flip * s.scale;
      return '<div class="b5-tile" data-tile="' + k + '"><b>Tile ' + k + '</b><span class="b5-eq">' + tileEq(k) + '</span><span>ΔH = ' + (s.flip * TILES[k].dH > 0 ? '+' : '−') + U.fmt(Math.abs(TILES[k].dH), 1) + ' kJ</span>' +
        '<span class="b5-btns"><button type="button" class="mk-btn" data-flip="' + k + '">' + (s.flip === 1 ? 'FLIP' : 'FLIPPED') + '</button>' +
        [0, 0.5, 1, 2, 3].map(function (m) { return '<button type="button" class="mk-chip" data-scale="' + k + '" data-m="' + m + '" aria-pressed="' + (s.scale === m) + '">×' + (m === 0.5 ? '½' : m) + '</button>'; }).join('') + '</span>' +
        '<span class="mk-small">counted: ' + (f === 0 ? 'not used' : '× ' + U.fmt(f, 1)) + '</span></div>';
    }).join('');
    tilesBox.querySelectorAll('[data-flip]').forEach(function (b) { b.onclick = function () { var k = b.getAttribute('data-flip'); st[k].flip = -st[k].flip; paint(); }; });
    tilesBox.querySelectorAll('[data-scale]').forEach(function (b) { b.onclick = function () { st[b.getAttribute('data-scale')].scale = +b.getAttribute('data-m'); paint(); }; });
  }
  function paint() {
    var o = cur(), sm = sum(), tg = TARGETS[o.target];
    var s = '<text x="20" y="36" font-size="26" font-weight="600" fill="#E2C275">Target: ' + tg.eq + '</text>';
    // energy ladder sketch
    var lv = o.target === 'ore' ? [['Fe₂O₃ + 3 CO', 110], ['2 Fe + 3 CO₂', 170]] : [['C + O₂', 90], ['CO + ½ O₂', 170], ['CO₂', 320]];
    lv.forEach(function (l) { s += '<line x1="60" y1="' + l[1] + '" x2="260" y2="' + l[1] + '" stroke="#E2C275" stroke-width="5"/><text x="270" y="' + (l[1] + 8) + '" font-size="22" fill="#ECF2F0">' + l[0] + '</text>'; });
    s += '<text x="30" y="370" font-size="22" fill="#99B3B8">enthalpy falls downward</text>';
    svg.innerHTML = s;
    renderTiles();
    ro.innerHTML = '<div><span>Sum of tiles ΔH</span><b>' + (sm.dH > 0 ? '+' : sm.dH < 0 ? '−' : '') + U.fmt(Math.abs(sm.dH), 1) + ' kJ</b></div><div><span>Tiles add up to the target?</span><b>' + (sm.match ? 'yes' : 'not yet') + '</b></div>';
  }
  function stars() { return wrong <= 1 ? 3 : wrong <= 3 ? 2 : 1; }
  function finishIfDone() { if (mb.allCore() && !won) { won = true; MKCH.win(stars()); } else { var n = mb.next(); if (n) mb.pick(n); } }
  function judge() {
    var o = cur(); if (!o) return;
    var sm = sum(), tg = TARGETS[o.target];
    if (!sm.match) { wrong++; U.say(sayBox, 'v', 'The tiles do not add up to ' + tg.eq + ' yet. Cancel species that should not appear: flip a tile to swap its sides, and scale to match counts.'); return; }
    if (o.entry) { var v = entry.get(); if (!isFinite(v) || Math.abs(v - tg.dH) > 0.3) { wrong++; U.say(sayBox, 'v', 'The ladder is right, but the entered ΔH is not. Read the sum of the tiles, with its sign.'); return; } }
    if (mb.isDone(o.id)) { U.say(sayBox, 'n', 'Already cleared.'); return; }
    mb.done(o.id); if (o.bonus) MKCH.expert();
    U.say(sayBox, 'v', tg.eq + ': ΔH = ' + (tg.dH > 0 ? '+' : '−') + U.fmt(Math.abs(tg.dH), 1) + ' kJ. Start and finish set the total, whatever the route.');
    finishIfDone();
  }
  reset(); mb.pick('m1'); paint();
  function setTile(k, flip, scale) { st[k] = { flip: flip, scale: scale }; }
  window.MK_TOY_HESS = {
    state: function () { var sm = sum(); return { sum: sm.dH, match: sm.match, active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    solve: function (id) {
      var o = MISSIONS.filter(function (x) { return x.id === (id || mb.active()); })[0]; mb.pick(o.id); reset();
      if (o.id === 'm1' || o.id === 'm4') { setTile('A', 1, 1); setTile('B', -1, 1); }
      else if (o.id === 'm2' || o.id === 'm5') { setTile('D', -1, 1); }
      else if (o.id === 'm3') { setTile('A', 1, 2); setTile('B', -1, 2); }
      if (o.entry) entry.set(String(TARGETS[o.target].dH));
      paint(); judge();
    },
    fail: function () { var o = cur() || MISSIONS[0]; mb.pick(o.id); reset(); setTile(o.tiles[0], 1, 1); if (o.entry) entry.set('5'); paint(); judge(); }
  };
  MK_QZ.push({ id: 'hess-ladder', tab: 'toy', title: 'HESS LADDER', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) { return { id: m.id, label: m.label, steps: m.steps, hook: 'MK_TOY_HESS', call: 'solve' }; }) });
})();
