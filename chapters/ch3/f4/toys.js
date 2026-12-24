/* III.4 BENCH RUN · FLUX FURNACE. Draw Lewis structures by placing shared pairs and lone pairs, then set soda and
   lime to meet a melting limit and a water-resistance limit. Stylised, stated curves:
   melt °C = 1710 − 42 × soda% − 9 × lime%; water attacks glass when soda% − 0.5 × lime% > 20. Furnace is screen only. */
(function () {
  var U = MKCH, G = MK_CH3_GLASS, VAL = MK_CH3_VALENCE, root = document.getElementById('toy-root');
  function melt(soda, lime) { return G.silicaMelt - G.sodaDrop * soda - G.limeDrop * lime; }
  function durable(soda, lime) { return soda - G.limeGuard * lime <= G.solubleAbove; }
  // Lewis targets: bonds[side] = shared pairs on that side (t, r, b, l); lone[side] = lone pairs; total electrons = valence sum
  var LEWIS = {
    H2: { name: 'H₂', centre: 'H', outer: 'H', sides: ['r'], bonds: { r: 1 }, lone: {}, total: 2 },
    HCl: { name: 'HCl', centre: 'Cl', outer: 'H', sides: ['l'], bonds: { l: 1 }, lone: { t: 1, r: 1, b: 1 }, total: 8 },
    H2O: { name: 'H₂O', centre: 'O', outer: 'H', sides: ['l', 'r'], bonds: { l: 1, r: 1 }, lone: { t: 1, b: 1 }, total: 8 },
    CO2: { name: 'CO₂', centre: 'C', outer: 'O', sides: ['l', 'r'], bonds: { l: 2, r: 2 }, lone: { l: 2, r: 2 }, total: 16 },
    CH4: { name: 'CH₄', centre: 'C', outer: 'H', sides: ['t', 'r', 'b', 'l'], bonds: { t: 1, r: 1, b: 1, l: 1 }, lone: {}, total: 8 }
  };
  var MISSIONS = [
    { id: 'm1', label: 'M1', text: 'Draw the Lewis structure of <b>hydrogen chloride, HCl</b>: share pairs and place lone pairs.', lew: 'HCl', steps: ['One shared pair between H and Cl', 'Three lone pairs on Cl', 'CHECK THE STRUCTURE'] },
    { id: 'm2', label: 'M2', text: 'Draw <b>water, H₂O</b>, and <b>carbon dioxide, CO₂</b>. Carbon dioxide needs double bonds.', lew: 'H2O', also: 'CO2', steps: ['H₂O: two shared pairs, two lone pairs on O', 'CO₂: two double bonds, two lone pairs on each O', 'CHECK THE STRUCTURE'] },
    { id: 'm3', label: 'M3', text: 'Pure sand: melt it with <b>no soda</b>. Can the furnace reach it? Read the melting point.', steps: ['Soda 0%', 'Lime 0%', 'HEAT'] },
    { id: 'm4', label: 'M4', text: 'Make glass that melts <b>below 1100 °C</b> and <b>resists water</b>. Set soda and lime.', steps: ['Soda 15%', 'Lime 10%', 'HEAT'] },
    { id: 'm5', label: 'M5', bonus: true, text: 'BONUS: melt below <b>1000 °C</b> and still resist water.', steps: ['Soda 17%', 'Lime 12%', 'HEAT'] }
  ];
  var st = { soda: 0, lime: 0, mol: 'HCl', bonds: {}, lone: {}, mode: 'bond' }, wrong = 0, mb, won = false, lastMelt = null, lewDone = {};
  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 600 400" class="mk-svg2" role="img" aria-label="Flux furnace: Lewis structure and glass melt readouts"></svg>' +
    '<div class="mk-legend"><span><i style="background:#E5A93B"></i>electron pair</span><span><i style="background:#9fb3b8"></i>shared bond</span></div><div class="mk-ro2" aria-live="polite"></div></div><div class="mk-controls"></div></div>' +
    '<div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), ro = root.querySelector('.mk-ro2');
  var molRow = U.seg({ label: 'Molecule', items: [['HCl', 'HCl'], ['H2O', 'H₂O'], ['CO2', 'CO₂'], ['CH4', 'CH₄'], ['H2', 'H₂']], value: 'HCl', onChange: function (v) { st.mol = v; st.bonds = {}; st.lone = {}; paint(); } });
  ctl.appendChild(molRow);
  var modeRow = U.seg({ label: 'Tap a side to add', items: [['bond', 'Shared pair'], ['lone', 'Lone pair'], ['erase', 'Remove']], value: 'bond', onChange: function (v) { st.mode = v; } });
  ctl.appendChild(modeRow);
  ctl.appendChild(U.button('CHECK THE STRUCTURE', 'mk-btn-hot', checkLewis));
  var soda = U.slider({ label: 'Soda (flux)', min: 0, max: 30, step: 1, value: 0, unit: '%', digits: 0, onInput: function (v) { st.soda = v; paint(); } });
  var lime = U.slider({ label: 'Lime', min: 0, max: 20, step: 1, value: 0, unit: '%', digits: 0, onInput: function (v) { st.lime = v; paint(); } });
  ctl.appendChild(soda); ctl.appendChild(lime);
  ctl.appendChild(U.button('HEAT', 'mk-btn-hot', heat));
  mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) {
    var m = MISSIONS.filter(function (x) { return x.id === id; })[0];
    if (m.lew && !lewDone[m.lew]) { st.mol = m.lew; molRow.set(m.lew); st.bonds = {}; st.lone = {}; }
    U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text); paint();
  });

  function electrons() {
    var L = LEWIS[st.mol], n = 0;
    ['t', 'r', 'b', 'l'].forEach(function (sd) { n += 2 * (st.bonds[sd] || 0) + 2 * (st.lone[sd] || 0); });
    return n;
  }
  function tap(sd) {
    if (st.mode === 'bond') st.bonds[sd] = Math.min(3, (st.bonds[sd] || 0) + 1);
    else if (st.mode === 'lone') st.lone[sd] = Math.min(3, (st.lone[sd] || 0) + 1);
    else { if (st.lone[sd]) st.lone[sd]--; else if (st.bonds[sd]) st.bonds[sd]--; }
    paint();
  }
  function paint() {
    var L = LEWIS[st.mol], cx = 180, cy = 190, s = '';
    var pos = { t: [cx, cy - 95], r: [cx + 95, cy], b: [cx, cy + 95], l: [cx - 95, cy] };
    s += '<text x="180" y="34" text-anchor="middle" font-size="26">LEWIS: ' + L.name + '</text>';
    L.sides.forEach(function (sd) {
      var p = pos[sd], b = st.bonds[sd] || 0;
      var dx = p[0] - cx, dy = p[1] - cy, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
      for (var k = 0; k < b; k++) { var o = (k - (b - 1) / 2) * 9; s += '<line x1="' + (cx + ux * 30 + nx * o).toFixed(1) + '" y1="' + (cy + uy * 30 + ny * o).toFixed(1) + '" x2="' + (p[0] - ux * 24 + nx * o).toFixed(1) + '" y2="' + (p[1] - uy * 24 + ny * o).toFixed(1) + '" stroke="#9fb3b8" stroke-width="5" stroke-linecap="round"/>'; }
      s += '<text x="' + p[0] + '" y="' + (p[1] + 11) + '" text-anchor="middle" font-size="32">' + L.outer + '</text>';
      var lp = st.lone[sd] || 0;
      for (var q = 0; q < lp; q++) { var oo = (q - (lp - 1) / 2) * 14; var lx = p[0] + ux * 34 + nx * oo, ly = p[1] + uy * 34 + ny * oo; s += '<circle cx="' + lx.toFixed(1) + '" cy="' + ly.toFixed(1) + '" r="5" fill="#E5A93B"/>'; }
    });
    // lone pairs on the centre atom: sides without an outer atom
    ['t', 'r', 'b', 'l'].forEach(function (sd) {
      if (L.sides.indexOf(sd) >= 0) return;
      var lp = st.lone[sd] || 0, v = { t: [0, -1], r: [1, 0], b: [0, 1], l: [-1, 0] }[sd];
      for (var q = 0; q < lp; q++) for (var d = -1; d <= 1; d += 2) {
        var px = cx + v[0] * 36 + (-v[1]) * d * 7 + (lp > 1 ? 0 : 0), py = cy + v[1] * 36 + v[0] * d * 7;
        s += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="5" fill="#E5A93B"/>';
      }
      if (lp > 1) {}
    });
    s += '<text x="' + cx + '" y="' + (cy + 13) + '" text-anchor="middle" font-size="40" fill="#E2C275">' + L.centre + '</text>';
    // tap targets
    ['t', 'r', 'b', 'l'].forEach(function (sd) {
      var p = pos[sd];
      s += '<g class="hit" data-side="' + sd + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="40" fill="#ffffff" opacity="0.001"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="42" fill="none" stroke="#2B4956" stroke-width="2" stroke-dasharray="5 6"/></g>';
    });
    // furnace panel
    var mp = melt(st.soda, st.lime), ok = durable(st.soda, st.lime);
    s += '<text x="460" y="34" text-anchor="middle" font-size="26">FURNACE</text>';
    s += '<path d="M380 300 L400 130 L520 130 L540 300 Z" fill="#2b2622" stroke="#5a4a3a" stroke-width="4"/>';
    s += '<ellipse cx="460" cy="215" rx="46" ry="62" fill="#e8661f" opacity="' + (lastMelt ? '.85' : '.35') + '"/>';
    s += '<rect x="376" y="300" width="168" height="16" fill="#3a3a38"/>';
    var gx = 380, gw = 170, top = 340;
    s += '<rect x="' + gx + '" y="' + top + '" width="' + gw + '" height="22" rx="4" fill="#12242C" stroke="#2B4956"/>';
    s += '<rect x="' + gx + '" y="' + top + '" width="' + (gw * st.soda / 30).toFixed(1) + '" height="22" rx="4" fill="#E5A93B" opacity=".8"/>';
    s += '<text x="300" y="380" text-anchor="end" font-size="20"></text>';
    svg.innerHTML = s;
    svg.querySelectorAll('[data-side]').forEach(function (g) { g.addEventListener('click', function () { tap(g.getAttribute('data-side')); }); });
    ro.innerHTML = '<div><span>Electrons placed</span><b>' + electrons() + ' of ' + L.total + '</b></div><div><span>Soda · lime</span><b>' + st.soda + '% · ' + st.lime + '%</b></div>' +
      '<div><span>Melting point</span><b>' + mp.toFixed(0) + ' °C</b></div><div><span>Water resistance</span><b class="' + (ok ? '' : 'bad') + '">' + (ok ? 'resists' : 'dissolves') + '</b></div>' +
      '<div><span>Furnace limit</span><b>1400 °C</b></div>';
  }
  function cur() { return MISSIONS.filter(function (m) { return m.id === mb.active(); })[0]; }
  function stars() { return wrong <= 1 ? 3 : wrong <= 3 ? 2 : 1; }
  function finishIfDone() { if (mb.allCore() && !won) { won = true; MKCH.win(stars()); } else { var n = mb.next(); if (n) mb.pick(n); } }
  function clear(id, msg) { if (!mb.isDone(id)) { mb.done(id); if (id === 'm5') MKCH.expert(); } U.say(sayBox, 'v', msg); finishIfDone(); }
  function lewisOk() {
    var L = LEWIS[st.mol];
    return ['t', 'r', 'b', 'l'].every(function (sd) { return (st.bonds[sd] || 0) === (L.bonds[sd] || 0) && (st.lone[sd] || 0) === (L.lone[sd] || 0); });
  }
  function checkLewis() {
    var L = LEWIS[st.mol];
    if (!lewisOk()) {
      wrong++;
      var e = electrons();
      U.say(sayBox, 'v', e !== L.total ? 'You placed ' + e + ' electrons; ' + L.name + ' has ' + L.total + ' valence electrons. Every electron must be shown, as a shared pair or a lone pair.' : 'The count is right, but the pairs are in the wrong places. Shared pairs go between atoms; lone pairs sit on one atom.');
      return;
    }
    lewDone[st.mol] = true;
    var m = cur();
    if (m && m.id === 'm1' && st.mol === 'HCl') clear('m1', 'HCl: one shared pair, three lone pairs on chlorine. Both atoms are settled.');
    else if (m && m.id === 'm2') {
      if (lewDone['H2O'] && lewDone['CO2']) clear('m2', 'Water has two lone pairs on oxygen. Carbon dioxide has two double bonds: carbon shares four pairs.');
      else { U.say(sayBox, 'v', L.name + ' is right. Now draw ' + (lewDone['H2O'] ? 'CO₂' : 'H₂O') + '.'); molRow.set(lewDone['H2O'] ? 'CO2' : 'H2O'); }
    } else U.say(sayBox, 'v', L.name + ' is drawn correctly.');
  }
  function heat() {
    var m = cur(), mp = melt(st.soda, st.lime), ok = durable(st.soda, st.lime);
    lastMelt = mp <= 1400; paint();
    if (!m) return;
    if (m.id === 'm3') {
      if (st.soda === 0 && st.lime === 0) clear('m3', 'Pure silica: ' + mp.toFixed(0) + ' °C, above the furnace limit of 1400 °C. Sand alone will not melt here. It needs a flux.');
      else { wrong++; U.say(sayBox, 'v', 'This order asks about pure sand: set soda and lime to 0%.'); }
    } else if (m.id === 'm4' || m.id === 'm5') {
      var lim = m.id === 'm4' ? 1100 : 1000;
      if (mp >= lim) { wrong++; U.say(sayBox, 'v', 'Melting point ' + mp.toFixed(0) + ' °C, not below ' + lim + ' °C. ' + (mp > 1400 ? 'The furnace cannot reach it. ' : '') + 'More soda lowers it.'); return; }
      if (!ok) { wrong++; U.say(sayBox, 'v', 'It melts at ' + mp.toFixed(0) + ' °C, but water attacks it: too much soda for the lime. Add lime or use less soda.'); return; }
      clear(m.id, 'Melts at ' + mp.toFixed(0) + ' °C and resists water: soda ' + st.soda + '%, lime ' + st.lime + '%. Soda-lime glass.');
    } else U.say(sayBox, 'n', 'Melting point ' + mp.toFixed(0) + ' °C. ' + (ok ? 'Resists water.' : 'Dissolves in water.'));
  }
  paint(); mb.pick('m1');
  function setLew(mol) { st.mol = mol; molRow.set(mol); st.mol = mol; var L = LEWIS[mol]; st.bonds = {}; st.lone = {}; Object.keys(L.bonds).forEach(function (k) { st.bonds[k] = L.bonds[k]; }); Object.keys(L.lone).forEach(function (k) { st.lone[k] = L.lone[k]; }); paint(); }
  window.MK_TOY_FLUX = {
    state: function () { return { mol: st.mol, soda: st.soda, lime: st.lime, bonds: st.bonds, lone: st.lone, active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    setGlass: function (so, li) { soda.set(so); lime.set(li); st.soda = so; st.lime = li; paint(); },
    setLewis: setLew,
    melt: melt, durable: durable,
    solve: function (id) {
      var m = MISSIONS.filter(function (x) { return x.id === (id || mb.active()); })[0]; mb.pick(m.id);
      if (m.id === 'm1') { setLew('HCl'); checkLewis(); }
      else if (m.id === 'm2') { setLew('H2O'); checkLewis(); mb.pick('m2'); setLew('CO2'); checkLewis(); }
      else if (m.id === 'm3') { window.MK_TOY_FLUX.setGlass(0, 0); heat(); }
      else if (m.id === 'm4') { window.MK_TOY_FLUX.setGlass(15, 10); heat(); }
      else if (m.id === 'm5') { window.MK_TOY_FLUX.setGlass(17, 12); heat(); }
    },
    fail: function () { mb.pick('m1'); st.mol = 'HCl'; molRow.set('HCl'); st.bonds = { l: 2 }; st.lone = {}; paint(); checkLewis(); }
  };
  MK_QZ.push({ id: 'flux-furnace', tab: 'toy', title: 'FLUX FURNACE', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) { return { id: m.id, label: m.label, steps: m.steps, hook: 'MK_TOY_FLUX', call: 'solve' }; }) });
})();
