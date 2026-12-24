/* II.1 BENCH RUN · ISOTOPE SORTER. Build atoms from protons, neutrons and electrons, then set isotope abundances
   until the weighted average lands on the Element Map value. */
(function () {
  var K = MK_CH2_KEYS.isotope, U = MKCH, root = document.getElementById('toy-root');
  var NAMES = { 1: 'Hydrogen', 2: 'Helium', 3: 'Lithium', 6: 'Carbon', 8: 'Oxygen', 10: 'Neon', 11: 'Sodium', 12: 'Magnesium', 17: 'Chlorine', 19: 'Potassium', 20: 'Calcium' };
  var SYM = { 1: 'H', 2: 'He', 3: 'Li', 6: 'C', 8: 'O', 10: 'Ne', 11: 'Na', 12: 'Mg', 17: 'Cl', 19: 'K', 20: 'Ca' };
  var MISSIONS = [
    { id: 'm1', label: 'M1', text: 'Build <b>chlorine-35</b>: the neutral atom with mass number 35.', test: function (s) { return s.p === 17 && s.n === 18 && s.e === 17; },
      hint: 'Chlorine has 17 protons. A = Z + N, so N = 35 − 17.', steps: ['Protons 17', 'Neutrons 18', 'Electrons 17 (neutral)'], set: { p: 17, n: 18, e: 17 } },
    { id: 'm2', label: 'M2', text: 'Turn it into <b>chlorine-37</b> without changing its name or its charge.', test: function (s) { return s.p === 17 && s.n === 20 && s.e === 17; },
      hint: 'Only the neutrons may change: 37 − 17 = 20.', steps: ['Keep protons 17 and electrons 17', 'Neutrons 20'], set: { p: 17, n: 20, e: 17 } },
    { id: 'm3', label: 'M3', text: 'Make a <b>chloride ion</b>, Cl⁻, from chlorine-35.', test: function (s) { return s.p === 17 && s.n === 18 && s.e === 18; },
      hint: 'A negative ion has one more electron than proton.', steps: ['Protons 17', 'Neutrons 18', 'Electrons 18'], set: { p: 17, n: 18, e: 18 } },
    { id: 'm4', label: 'M4', text: 'Chlorine on the map reads <b>35.45</b>. Set the share of chlorine-35 so the weighted average lands on it.', avg: 'cl', steps: ['Chlorine-35 share 75.8%'], pct: K.cl35pct },
    { id: 'm5', label: 'M5', bonus: true, text: 'Aston’s neon: masses 19.992 and 21.991, map value <b>20.180</b>. Set the share of neon-20.', avg: 'ne', steps: ['Neon-20 share 90.6%'], pct: K.ne20pct }
  ];
  var st = { p: 1, n: 0, e: 1 }, wrong = 0, mb, won = false;
  var AVG = { cl: { light: K.cl35, heavy: K.cl37, map: K.clAvg, lname: 'chlorine-35', hname: 'chlorine-37', pct: 50 },
              ne: { light: K.ne20, heavy: K.ne22, map: K.neAvg, lname: 'neon-20', hname: 'neon-22', pct: 50 } };

  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 600 400" class="mk-svg2" role="img" aria-label="Atom builder and mass spectrum"></svg>' +
    '<div class="mk-legend"><span><i style="background:#d9553f"></i>protons</span><span><i style="background:#8fa4aa"></i>neutrons</span><span><i style="background:#E5A93B"></i>electrons</span></div>' +
    '<div class="mk-ro2" aria-live="polite"></div></div><div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), ro = root.querySelector('.mk-ro2');
  function counter(label, key, max) {
    var w = U.el('div', 'mk-ctl'); w.innerHTML = '<span class="mk-ctl-lab">' + label + '</span><div class="mk-ctl-row"><button type="button" class="mk-step" data-d="-1" aria-label="Remove one: ' + label + '">−</button><output class="mk-ctl-val" aria-live="polite"></output><button type="button" class="mk-step" data-d="1" aria-label="Add one: ' + label + '">+</button></div>';
    w.querySelectorAll('.mk-step').forEach(function (b) { b.onclick = function () { st[key] = Math.max(key === 'p' ? 1 : 0, Math.min(max, st[key] + (+b.getAttribute('data-d')))); paint(); checkBuild(); }; });
    w.out = w.querySelector('output'); w.key = key; return w;
  }
  var cp = counter('Protons', 'p', 20), cn = counter('Neutrons', 'n', 24), ce = counter('Electrons', 'e', 20);
  [cp, cn, ce].forEach(function (x) { ctl.appendChild(x); });
  var which = U.seg({ label: 'Mass spectrum', items: [['cl', 'Chlorine'], ['ne', 'Neon']], value: 'cl', onChange: function () { paint(); } });
  var share = U.slider({ label: 'Share of the lighter isotope', min: 0, max: 100, step: 0.1, value: 50, unit: '%', digits: 1, onInput: function () { paint(); } });
  var checkAvg = U.button('CHECK THE AVERAGE', 'mk-btn-hot', function () { judgeAvg(); });
  ctl.appendChild(which); ctl.appendChild(share); ctl.appendChild(checkAvg);
  mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) {
    var m = MISSIONS.filter(function (x) { return x.id === id; })[0];
    if (m.avg) { which.set(m.avg); }
    U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text);
  });

  function charge() { return st.p - st.e; }
  function chargeText() { var q = charge(); return q === 0 ? '0 (neutral)' : (q > 0 ? '+' : '−') + (Math.abs(q) > 1 ? Math.abs(q) : ''); }
  function shellsFor(e) { var caps = [2, 8, 8, 2], out = []; for (var i = 0; i < 4 && e > 0; i++) { var k = Math.min(caps[i], e); out.push(k); e -= k; } return out; }
  function nucleusSvg(cx, cy) {
    var items = [], pp = st.p, nn = st.n;
    while (pp || nn) { if (pp) { items.push('p'); pp--; } if (nn) { items.push('n'); nn--; } }
    var pos = items.length ? [[0, 0]] : [], ring = 1, r = 11;
    while (pos.length < items.length) { var cnt = 6 * ring; for (var i = 0; i < cnt && pos.length < items.length; i++) { var a = 2 * Math.PI * i / cnt + ring * 0.4; pos.push([ring * 1.9 * r * Math.cos(a), ring * 1.9 * r * Math.sin(a)]); } ring++; }
    return items.map(function (t, i) { return '<circle cx="' + (cx + pos[i][0]).toFixed(1) + '" cy="' + (cy + pos[i][1]).toFixed(1) + '" r="' + r + '" fill="' + (t === 'p' ? '#d9553f' : '#8fa4aa') + '" stroke="#060E11" stroke-width="1.2"/>'; }).join('');
  }
  function avgOf(key, pct) { var A = AVG[key]; return pct / 100 * A.light + (1 - pct / 100) * A.heavy; }
  function paint() {
    [cp, cn, ce].forEach(function (x) { x.out.textContent = st[x.key]; });
    var cx = 180, cy = 190, sh = shellsFor(st.e), R = [78, 118, 156, 182];
    var s = '<defs><radialGradient id="isCloud" cx=".5" cy=".5" r=".5"><stop offset=".6" stop-color="#4FD1B5" stop-opacity="0"/><stop offset="1" stop-color="#4FD1B5" stop-opacity=".22"/></radialGradient></defs>';
    s += '<text x="180" y="34" text-anchor="middle" font-size="24">ATOM BUILDER</text>';
    sh.forEach(function (cnt, i) {
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R[i] + '" fill="url(#isCloud)" stroke="#99B3B8" stroke-width="1.2" stroke-dasharray="4 6" opacity=".9"/>';
      for (var k = 0; k < cnt; k++) { var a = -Math.PI / 2 + 2 * Math.PI * k / cnt + i * 0.3; s += '<circle cx="' + (cx + R[i] * Math.cos(a)).toFixed(1) + '" cy="' + (cy + R[i] * Math.sin(a)).toFixed(1) + '" r="7" fill="#E5A93B" stroke="#6b4a10"/>'; }
    });
    s += nucleusSvg(cx, cy);
    // isotope symbol: mass number top left, proton number bottom left
    var sym = SYM[st.p] || '?';
    s += '<text x="52" y="352" font-size="26" text-anchor="end">' + (st.p + st.n) + '</text><text x="52" y="384" font-size="26" text-anchor="end">' + st.p + '</text>';
    s += '<text x="58" y="378" font-size="44">' + sym + '</text>';
    var q = charge(); if (q !== 0) s += '<text x="' + (66 + sym.length * 26) + '" y="346" font-size="26">' + (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '−') + '</text>';
    // mass spectrum
    var key = which.get(), A = AVG[key], pct = share.get(), x0 = 370, x1 = 580, base = 340, top = 70;
    s += '<text x="475" y="34" text-anchor="middle" font-size="24">MASS SPECTRUM</text>';
    s += '<line x1="' + x0 + '" y1="' + base + '" x2="' + x1 + '" y2="' + base + '" stroke="#99B3B8" stroke-width="2"/>';
    var lo = Math.floor(A.light) - 1, hi = Math.ceil(A.heavy) + 1;
    function X(m) { return x0 + (m - lo) / (hi - lo) * (x1 - x0); }
    for (var m = lo; m <= hi; m++) { s += '<line x1="' + X(m).toFixed(1) + '" y1="' + base + '" x2="' + X(m).toFixed(1) + '" y2="' + (base + 7) + '" stroke="#99B3B8" stroke-width="2"/><text x="' + X(m).toFixed(1) + '" y="' + (base + 32) + '" text-anchor="middle" font-size="20">' + m + '</text>'; }
    [[A.light, pct], [A.heavy, 100 - pct]].forEach(function (b) {
      var h = (base - top) * b[1] / 100;
      s += '<rect x="' + (X(b[0]) - 9).toFixed(1) + '" y="' + (base - h).toFixed(1) + '" width="18" height="' + h.toFixed(1) + '" fill="#4FD1B5"/>';
    });
    var avg = avgOf(key, pct), xm = X(A.map);
    s += '<line x1="' + xm.toFixed(1) + '" y1="' + (top - 12) + '" x2="' + xm.toFixed(1) + '" y2="' + base + '" stroke="#E5A93B" stroke-width="3" stroke-dasharray="7 5"/>';
    s += '<text x="' + xm.toFixed(1) + '" y="' + (top - 18) + '" text-anchor="middle" font-size="20" fill="#E5A93B">map ' + A.map.toFixed(A.map === 35.45 ? 2 : 3) + '</text>';
    var xa = X(avg);
    s += '<path d="M' + xa.toFixed(1) + ' ' + (base + 2) + ' l-9 14 l18 0 Z" fill="#F27430"/>';
    svg.innerHTML = s;
    var nm = NAMES[st.p] || 'element ' + st.p;
    ro.innerHTML = '<div><span>Element</span><b>' + nm + '</b></div><div><span>Proton number Z</span><b>' + st.p + '</b></div><div><span>Mass number A</span><b>' + (st.p + st.n) + '</b></div>' +
      '<div><span>Charge</span><b>' + chargeText() + '</b></div><div><span>Shells</span><b>' + (sh.join(', ') || '0') + '</b></div>' +
      '<div><span>Average mass</span><b class="' + (Math.abs(avg - A.map) <= 0.011 ? '' : '') + '">' + avg.toFixed(3) + '</b></div>';
  }
  function cur() { return MISSIONS.filter(function (m) { return m.id === mb.active(); })[0]; }
  function stars() { return wrong <= 1 ? 3 : wrong <= 3 ? 2 : 1; }
  function finishIfDone() { if (mb.allCore() && !won) { won = true; MKCH.win(stars()); } else { var n = mb.next(); if (n) mb.pick(n); } }
  function checkBuild() {
    var m = cur(); if (!m || m.avg || mb.isDone(m.id)) return;
    if (m.test(st)) { mb.done(m.id); U.say(sayBox, 'v', m.id === 'm2' ? 'Same 17 protons, so still chlorine. Two more neutrons, so chlorine-37.' : m.id === 'm3' ? 'Still 17 protons, so still chlorine. One extra electron gives the charge of −1.' : 'Chlorine-35: 17 protons and 18 neutrons, 17 electrons, neutral.'); finishIfDone(); }
  }
  function judgeAvg() {
    var m = cur(), key = which.get(), A = AVG[key], pct = share.get(), avg = avgOf(key, pct);
    if (!m || !m.avg) { U.say(sayBox, 'n', 'Average now: ' + avg.toFixed(3) + '. Pick order M4 or M5 to score.'); return; }
    if (m.avg !== key) { U.say(sayBox, 'v', 'This order is about ' + AVG[m.avg].lname.split('-')[0] + '. Switch the mass spectrum.'); return; }
    if (Math.abs(pct - m.pct) <= K.tolPct) {
      mb.done(m.id); if (m.bonus) MKCH.expert();
      U.say(sayBox, 'v', 'Landed: ' + pct.toFixed(1) + '% ' + A.lname + ' gives ' + avg.toFixed(3) + '. The average sits between the bars, closer to the taller one.');
      finishIfDone();
    } else {
      wrong++;
      U.say(sayBox, 'v', 'Average ' + avg.toFixed(3) + ', map ' + A.map + '. ' + (avg > A.map ? 'Too heavy: add more of the lighter isotope.' : 'Too light: add more of the heavier isotope.'));
    }
  }
  paint(); mb.pick('m1');

  window.MK_TOY_ISOTOPE = {
    state: function () { return { p: st.p, n: st.n, e: st.e, active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    solve: function (id) {
      var m = MISSIONS.filter(function (x) { return x.id === (id || mb.active()); })[0]; mb.pick(m.id);
      if (m.avg) { which.set(m.avg); share.set(m.pct); judgeAvg(); }
      else { st.p = m.set.p; st.n = m.set.n; st.e = m.set.e; paint(); checkBuild(); }
    },
    fail: function () { st.p = 17; st.n = 19; st.e = 17; paint(); U.say(sayBox, 'v', 'Not yet. Read Z, A and the charge, then adjust one part at a time.'); }
  };
  MK_QZ.push({ id: 'isotope-sorter', tab: 'toy', title: 'ISOTOPE SORTER', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) {
    return { id: m.id, label: m.label, steps: m.steps, hook: 'MK_TOY_ISOTOPE', call: 'solve' };
  }) });
})();
