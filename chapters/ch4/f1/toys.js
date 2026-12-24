/* IV.1 BENCH RUN · PAIR PUSHER. Electron pairs around a central atom are pushed apart; their resting places come from
   minimising the repulsion sum Σ 1/rᵢⱼ (lone pairs weighted heavier, stated on screen). Pick a molecule, choose the
   bonding and lone pairs to place, release them, then read the shape and angle. */
(function () {
  var U = MKCH, V = MK_CH4_VSEPR, root = document.getElementById('toy-root');
  var MOLS = ['CO2', 'BF3', 'CH4', 'NH3', 'H2O'];
  var MISSIONS = [
    { id: 'm1', label: 'M1', mol: 'CO2', text: 'Build <b>carbon dioxide</b>, CO₂: place its pairs, release them, then name the shape.', steps: ['Molecule CO₂', 'Bonding pairs 2, lone pairs 0', 'RELEASE THE PAIRS', 'Shape: linear', 'CHECK'] },
    { id: 'm2', label: 'M2', mol: 'BF3', text: 'Build <b>boron trifluoride</b>, BF₃, and name the shape.', steps: ['Molecule BF₃', 'Bonding pairs 3, lone pairs 0', 'RELEASE THE PAIRS', 'Shape: trigonal planar', 'CHECK'] },
    { id: 'm3', label: 'M3', mol: 'CH4', text: 'Build <b>methane</b>, CH₄. The flat drawing showed 90°. Read the real angle.', steps: ['Molecule CH₄', 'Bonding pairs 4, lone pairs 0', 'RELEASE THE PAIRS', 'Shape: tetrahedral', 'CHECK'] },
    { id: 'm4', label: 'M4', mol: 'NH3', text: 'Build <b>ammonia</b>, NH₃: three bonds and one lone pair. Name the molecular shape.', steps: ['Molecule NH₃', 'Bonding pairs 3, lone pairs 1', 'RELEASE THE PAIRS', 'Shape: trigonal pyramidal', 'CHECK'] },
    { id: 'm5', label: 'M5', mol: 'H2O', text: 'Build <b>water</b>, H₂O: two bonds and two lone pairs. Name the shape.', steps: ['Molecule H₂O', 'Bonding pairs 2, lone pairs 2', 'RELEASE THE PAIRS', 'Shape: bent', 'CHECK'] },
    { id: 'm6', label: 'M6', bonus: true, mol: 'SO2', text: 'BONUS: build <b>sulfur dioxide</b>, SO₂: two double bonds and one lone pair on sulfur. Name its shape.', steps: ['Molecule SO₂', 'Bonding pairs 2, lone pairs 1', 'RELEASE THE PAIRS', 'Shape: bent', 'CHECK'] }
  ];
  var SHAPES = ['linear', 'trigonal planar', 'tetrahedral', 'trigonal pyramidal', 'bent'];
  var st = { mol: 'CH4', bp: 4, lp: 0, released: false, guess: null }, wrong = 0, mb, won = false;
  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 600 380" class="mk-svg2" role="img" aria-label="Pair pusher: electron pairs around a central atom on a sphere"></svg>' +
    '<div class="mk-legend"><span><i style="background:#E5A93B"></i>bonding pair and atom</span><span><i style="background:#4FD1B5"></i>lone pair</span></div>' +
    '<div class="mk-ro2" aria-live="polite"></div></div><div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), ro = root.querySelector('.mk-ro2');
  var molPick = U.seg({ label: 'Molecule', items: MOLS.concat(['SO2']).map(function (k) { return [k, V[k].f]; }), value: st.mol, onChange: function (v) { st.mol = v; st.released = false; st.guess = null; paint(); } });
  var bpS = U.slider({ label: 'Bonding pairs (domains)', min: 0, max: 4, step: 1, value: 4, digits: 0, onInput: function (v) { st.bp = v; st.released = false; paint(); } });
  var lpS = U.slider({ label: 'Lone pairs on the central atom', min: 0, max: 3, step: 1, value: 0, digits: 0, onInput: function (v) { st.lp = v; st.released = false; paint(); } });
  ctl.appendChild(molPick); ctl.appendChild(bpS); ctl.appendChild(lpS);
  ctl.appendChild(U.button('RELEASE THE PAIRS', '', function () {
    var m = V[st.mol];
    if (st.bp !== m.bp || st.lp !== m.lp) { wrong++; U.say(sayBox, 'v', 'Count again for ' + m.f + '. Draw its Lewis structure first: count the bonds to the central atom as domains, then its lone pairs.'); return; }
    st.released = true; paint(); U.say(sayBox, 'n', 'The pairs push apart and settle. Now name the shape the atoms make.');
  }));
  var guess = U.seg({ label: 'Your shape call', items: SHAPES.map(function (s) { return [s, s.charAt(0).toUpperCase() + s.slice(1)]; }), value: null, onChange: function (v) { st.guess = v; } });
  ctl.appendChild(guess);
  ctl.appendChild(U.button('CHECK THE SHAPE', 'mk-btn-hot', function () { judge(); }));
  mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) { var m = MISSIONS.filter(function (x) { return x.id === id; })[0]; U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text); });

  /* repulsion model: points on a unit sphere, minimise Σ wᵢwⱼ / rᵢⱼ by moving points along the repulsion force */
  function relax(bp, lp) {
    var n = bp + lp, P = [], i, j;
    if (n === 0) return P;
    for (i = 0; i < n; i++) { var a = i * 2.39996, z = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - z * z); P.push([r * Math.cos(a) + 0.01 * i, r * Math.sin(a), z]); }
    for (var it = 0; it < 600; it++) {
      var F = P.map(function () { return [0, 0, 0]; });
      for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) {
        var d = [P[i][0] - P[j][0], P[i][1] - P[j][1], P[i][2] - P[j][2]], L = Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]) || 1e-6;
        var w = (i >= bp ? 1.25 : 1) * (j >= bp ? 1.25 : 1), f = w / (L * L * L);
        for (var k = 0; k < 3; k++) { F[i][k] += f * d[k]; F[j][k] -= f * d[k]; }
      }
      for (i = 0; i < n; i++) {
        var p = P[i], dot = F[i][0] * p[0] + F[i][1] * p[1] + F[i][2] * p[2];
        for (k = 0; k < 3; k++) p[k] += 0.05 * (F[i][k] - dot * p[k]);
        var nn = Math.sqrt(p[0] * p[0] + p[1] * p[1] + p[2] * p[2]); for (k = 0; k < 3; k++) p[k] /= nn;
      }
    }
    return P;
  }
  var COLR = { C: '#4a4f55', O: '#c94a36', B: '#e0a07a', H: '#dfe7ea', F: '#b9d36a', N: '#4f6fc0', S: '#d8c24a', Cl: '#6f9a4a', Be: '#7fae8a', P: '#d9822b' };
  function paint() {
    molPick.set && null;
    var m = V[st.mol], s = '<defs><radialGradient id="b4sph" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#1A323D"/><stop offset="1" stop-color="#0B181E"/></radialGradient>' +
      '<radialGradient id="b4lone" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#bff3e6" stop-opacity=".9"/><stop offset="1" stop-color="#4FD1B5" stop-opacity=".25"/></radialGradient></defs>';
    var cx = 290, cy = 190, R = 140;
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="url(#b4sph)" stroke="#2B4956" stroke-width="2"/>';
    var P = st.released ? relax(st.bp, st.lp) : [];
    if (!st.released) {
      for (var q = 0; q < st.bp + st.lp; q++) { var aa = -Math.PI / 2 + q * 2 * Math.PI / Math.max(1, st.bp + st.lp) + 0.3; s += '<circle cx="' + (cx + 70 * Math.cos(aa)).toFixed(1) + '" cy="' + (cy + 70 * Math.sin(aa)).toFixed(1) + '" r="16" fill="' + (q < st.bp ? '#E5A93B' : '#4FD1B5') + '" opacity=".55"/>'; }
    }
    var centre = m.f.replace(/[₀-₉]/g, '').replace(/[A-Z][a-z]?/g, function (x, idx) { return idx === 0 ? x : ''; }) || 'C';
    var outer = { CO2: 'O', BF3: 'F', CH4: 'H', NH3: 'H', H2O: 'H', SO2: 'O' }[st.mol];
    centre = { CO2: 'C', BF3: 'B', CH4: 'C', NH3: 'N', H2O: 'O', SO2: 'S' }[st.mol];
    var proj = P.map(function (p) { return [cx + R * 0.82 * p[0], cy - R * 0.82 * p[1], p[2]]; });
    proj.forEach(function (p, i) {
      if (i < st.bp) {
        var ex = cx + (p[0] - cx) * 1.0, ey = cy + (p[1] - cy) * 1.0;
        s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) + '" stroke="#E5A93B" stroke-width="' + (p[2] < 0 ? 4 : 7) + '" stroke-linecap="round"/>';
        s += '<circle cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" r="24" fill="' + COLR[outer] + '" stroke="#060E11" stroke-width="2"/>' +
          '<text x="' + ex.toFixed(1) + '" y="' + (ey + 9).toFixed(1) + '" text-anchor="middle" font-size="26" font-weight="600" fill="' + (outer === 'H' || outer === 'F' || outer === 'S' ? '#0B181E' : '#ECF2F0') + '">' + outer + '</text>';
      } else {
        var lx = cx + (p[0] - cx) * 0.62, ly = cy + (p[1] - cy) * 0.62;
        s += '<ellipse cx="' + lx.toFixed(1) + '" cy="' + ly.toFixed(1) + '" rx="34" ry="26" fill="url(#b4lone)"/>';
      }
    });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="32" fill="' + COLR[centre] + '" stroke="#060E11" stroke-width="2"/><text x="' + cx + '" y="' + (cy + 10) + '" text-anchor="middle" font-size="30" font-weight="600" fill="' + (centre === 'S' || centre === 'B' ? '#0B181E' : '#ECF2F0') + '">' + centre + '</text>';
    if (st.released) s += '<text x="20" y="36" font-size="26" font-weight="600" fill="#E2C275">' + m.f + ' · ' + m.shape + '</text><text x="20" y="366" font-size="24" fill="#ECF2F0">bond angle about ' + m.angle + '°</text>';
    else s += '<text x="20" y="36" font-size="26" font-weight="600" fill="#E2C275">' + m.f + ' · pairs not released</text>';
    svg.innerHTML = s;
    ro.innerHTML = '<div><span>Molecule</span><b>' + m.f + '</b></div><div><span>Pairs placed</span><b>' + st.bp + ' bonding, ' + st.lp + ' lone</b></div>' +
      '<div><span>Electron geometry</span><b>' + (st.released ? m.eg : 'release first') + '</b></div><div><span>Molecular shape</span><b>' + (st.released ? 'name it' : 'release first') + '</b></div>';
  }
  function cur() { return MISSIONS.filter(function (m) { return m.id === mb.active(); })[0]; }
  function stars() { return wrong <= 1 ? 3 : wrong <= 3 ? 2 : 1; }
  function finishIfDone() { if (mb.allCore() && !won) { won = true; MKCH.win(stars()); } else { var n = mb.next(); if (n) mb.pick(n); } }
  function judge() {
    var o = cur(); if (!o) return;
    if (st.mol !== o.mol) { wrong++; U.say(sayBox, 'v', 'This order asks for ' + V[o.mol].f + '. You have ' + V[st.mol].f + ' on the bench.'); return; }
    if (!st.released) { U.say(sayBox, 'n', 'Set the pairs for ' + V[o.mol].f + ' and release them first.'); return; }
    if (!st.guess) { U.say(sayBox, 'n', 'Pick your shape call first, then check.'); return; }
    var m = V[st.mol];
    if (st.guess !== m.shape) { wrong++; U.say(sayBox, 'v', 'Not quite. Count all pairs for the electron geometry (' + m.eg + '), then name only where the atoms are: ' + (m.lp ? 'lone pairs hide, so the shape is ' + m.shape + '.' : 'with no lone pairs the shape matches.')); return; }
    if (mb.isDone(o.id)) { U.say(sayBox, 'n', 'Already cleared.'); return; }
    mb.done(o.id); if (o.bonus) MKCH.expert();
    U.say(sayBox, 'v', m.f + ': ' + (m.bp + m.lp) + ' pairs, ' + m.eg + ' electron geometry, molecular shape ' + m.shape + ', angle about ' + m.angle + '°.' + (m.lp ? ' The lone pair' + (m.lp > 1 ? 's push' : ' pushes') + ' harder and squeeze' + (m.lp > 1 ? '' : 's') + ' the bonds.' : ''));
    finishIfDone();
  }
  paint(); mb.pick('m1');
  function load(k, bp, lp) { st.mol = k; molPick.set(k); st.bp = bp; st.lp = lp; bpS.set(bp); lpS.set(lp); st.released = false; st.guess = null; guess.set(null); paint(); }
  window.MK_TOY_PAIRPUSH = {
    state: function () { return { mol: st.mol, bp: st.bp, lp: st.lp, released: st.released, active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    solve: function (id) { var o = MISSIONS.filter(function (x) { return x.id === (id || mb.active()); })[0]; mb.pick(o.id); var m = V[o.mol]; load(o.mol, m.bp, m.lp); st.released = true; st.guess = m.shape; guess.set(m.shape); paint(); judge(); },
    fail: function () { var o = cur() || MISSIONS[0]; mb.pick(o.id); var m = V[o.mol]; load(o.mol, m.bp, m.lp); st.released = true; st.guess = m.shape === 'linear' ? 'bent' : 'linear'; guess.set(st.guess); paint(); judge(); }
  };
  MK_QZ.push({ id: 'pair-pusher', tab: 'toy', title: 'PAIR PUSHER', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) { return { id: m.id, label: m.label, steps: m.steps, hook: 'MK_TOY_PAIRPUSH', call: 'solve' }; }) });
})();
