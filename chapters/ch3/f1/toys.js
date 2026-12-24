/* III.1 BENCH RUN · BOND TUG. Pick two atoms; the electron cloud leans toward the atom with the higher Pauling
   electronegativity. Predict the bond type from the pull difference, then check. Guides: < 0.4 nonpolar covalent,
   0.4 to 1.7 polar covalent, > 1.7 ionic. Noble gases form no bond. */
(function () {
  var U = MKCH, EN = MK_CH3_EN, CUT = MK_CH3_CUT, NAME = MK_CH3_NAME, root = document.getElementById('toy-root');
  var ATOMS = ['H', 'C', 'N', 'O', 'F', 'Na', 'Mg', 'Cl', 'Br', 'Ar'];
  var TYPES = [['nonpolar', 'Nonpolar covalent'], ['polar', 'Polar covalent'], ['ionic', 'Ionic'], ['none', 'No bond']];
  function dchi(a, b) { if (EN[a] == null || EN[b] == null) return null; return Math.abs(EN[a] - EN[b]); }
  function typeOf(a, b) { var d = dchi(a, b); if (d == null) return 'none'; return d < CUT.nonpolar ? 'nonpolar' : d <= CUT.ionic ? 'polar' : 'ionic'; }
  function typeName(t) { return TYPES.filter(function (x) { return x[0] === t; })[0][1]; }
  var MISSIONS = [
    { id: 'm1', label: 'M1', text: 'Bring two <b>hydrogen</b> atoms together. Predict the bond type, then check.', want: ['H', 'H'], steps: ['Left atom H', 'Right atom H', 'Predict: nonpolar covalent', 'CHECK'] },
    { id: 'm2', label: 'M2', text: 'Make <b>hydrogen chloride</b>, H with Cl. Predict the bond type, then check.', want: ['H', 'Cl'], steps: ['Atoms H and Cl', 'Predict: polar covalent', 'CHECK'] },
    { id: 'm3', label: 'M3', text: 'Make <b>sodium chloride</b>, Na with Cl. Predict the bond type, then check.', want: ['Na', 'Cl'], steps: ['Atoms Na and Cl', 'Predict: ionic', 'CHECK'] },
    { id: 'm4', label: 'M4', text: 'Close the Cold Case: pair <b>argon</b> with sodium. Predict what happens, then check.', want: ['Ar', 'Na'], steps: ['Atoms Ar and Na', 'Predict: no bond', 'CHECK'] },
    { id: 'm5', label: 'M5', bonus: true, text: 'BONUS: find any pair whose pull difference is <b>between 1.5 and 1.9</b>, right on the guide line between polar and ionic. Predict its type.', range: [1.5, 1.9], steps: ['For example H and F (1.78) or Al and Cl (1.55)', 'Predict the type for your pair', 'CHECK'] }
  ];
  var st = { a: 'H', b: 'H', guess: null }, wrong = 0, mb, won = false, checked = false;
  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 600 360" class="mk-svg2" role="img" aria-label="Bond tug: two atoms and the electron cloud between them"></svg>' +
    '<div class="mk-legend"><span><i style="background:#4FD1B5"></i>shared electron cloud</span><span><i style="background:#E5A93B"></i>Pauling electronegativity</span></div>' +
    '<div class="mk-ro2" aria-live="polite"></div></div><div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), ro = root.querySelector('.mk-ro2');
  function picks(label, key) {
    var w = U.el('div', 'mk-ctl'); w.innerHTML = '<span class="mk-ctl-lab">' + label + '</span><div class="b3-picks" role="group" aria-label="' + label + '"></div>';
    var box = w.querySelector('.b3-picks');
    ATOMS.forEach(function (s) { var b = U.el('button', 'mk-pick', s); b.type = 'button'; b.setAttribute('data-atom', s); b.setAttribute('aria-label', label + ': ' + NAME[s]); b.onclick = function () { st[key] = s; checked = false; paint(); }; box.appendChild(b); });
    w.paint = function () { box.querySelectorAll('.mk-pick').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-atom') === st[key])); }); };
    return w;
  }
  var pa = picks('Left atom', 'a'), pb = picks('Right atom', 'b');
  ctl.appendChild(pa); ctl.appendChild(pb);
  var guess = U.el('div', 'mk-ctl'); guess.innerHTML = '<span class="mk-ctl-lab">Your prediction</span><div class="b3-picks" role="group" aria-label="Your prediction"></div>';
  TYPES.forEach(function (t) { var b = U.el('button', 'mk-pick', t[1]); b.type = 'button'; b.setAttribute('data-guess', t[0]); b.onclick = function () { st.guess = t[0]; paint(); }; guess.querySelector('.b3-picks').appendChild(b); });
  ctl.appendChild(guess);
  ctl.appendChild(U.button('CHECK THE BOND', 'mk-btn-hot', function () { judge(); }));
  mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) { var m = MISSIONS.filter(function (x) { return x.id === id; })[0]; U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text); });

  var COLR = { H: '#dfe7ea', C: '#4a4f55', N: '#4f6fc0', O: '#c94a36', F: '#b9d36a', Na: '#8c6ab5', Mg: '#a3aab0', Cl: '#6f9a4a', Br: '#9e3a1e', Ar: '#9a86c8' };
  function atomSvg(cx, cy, s) {
    var r = { H: 34, F: 44 }[s] || 52;
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + COLR[s] + '" stroke="#060E11" stroke-width="2"/>' +
      '<text x="' + cx + '" y="' + (cy + 11) + '" text-anchor="middle" font-size="32" fill="' + (s === 'H' || s === 'F' || s === 'Mg' ? '#0B181E' : '#ECF2F0') + '">' + s + '</text>' +
      '<text x="' + cx + '" y="' + (cy + r + 34) + '" text-anchor="middle" font-size="22" fill="#E5A93B">' + (EN[s] == null ? 'no scale' : EN[s].toFixed(2)) + '</text>';
  }
  function paint() {
    pa.paint(); pb.paint();
    guess.querySelectorAll('.mk-pick').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-guess') === st.guess)); });
    var d = dchi(st.a, st.b), s = '<defs><radialGradient id="b3cloud"><stop offset="0" stop-color="#4FD1B5" stop-opacity=".55"/><stop offset="1" stop-color="#4FD1B5" stop-opacity="0"/></radialGradient></defs>';
    var lean = 0;
    if (d != null) { var hi = EN[st.b] - EN[st.a]; lean = Math.max(-1, Math.min(1, hi / 2.4)); }
    var cx = 300 + lean * 90;
    if (d == null) {
      // noble gas: each atom keeps its own settled cloud
      s += '<ellipse cx="190" cy="170" rx="100" ry="90" fill="url(#b3cloud)"/><ellipse cx="410" cy="170" rx="100" ry="90" fill="url(#b3cloud)"/>';
    } else {
      s += '<ellipse cx="' + cx.toFixed(1) + '" cy="170" rx="230" ry="105" fill="url(#b3cloud)"/>';
    }
    s += atomSvg(190, 170, st.a) + atomSvg(410, 170, st.b);
    if (d != null && d >= 0.4) {
      var leftHi = EN[st.a] > EN[st.b];
      s += '<text x="' + (leftHi ? 120 : 480) + '" y="70" text-anchor="middle" font-size="30" fill="#E2C275">δ−</text>';
      s += '<text x="' + (leftHi ? 480 : 120) + '" y="70" text-anchor="middle" font-size="30" fill="#E2C275">δ+</text>';
    }
    svg.innerHTML = s;
    var t = typeOf(st.a, st.b);
    ro.innerHTML = '<div><span>Left pull</span><b>' + (EN[st.a] == null ? 'none' : EN[st.a].toFixed(2)) + '</b></div><div><span>Right pull</span><b>' + (EN[st.b] == null ? 'none' : EN[st.b].toFixed(2)) + '</b></div>' +
      '<div><span>Pull difference Δχ</span><b>' + (d == null ? 'none' : d.toFixed(2)) + '</b></div>' +
      '<div><span>Bond type</span><b>' + (checked ? typeName(t) : 'predict first') + '</b></div>';
  }
  function cur() { return MISSIONS.filter(function (m) { return m.id === mb.active(); })[0]; }
  function stars() { return wrong <= 1 ? 3 : wrong <= 3 ? 2 : 1; }
  function finishIfDone() { if (mb.allCore() && !won) { won = true; MKCH.win(stars()); } else { var n = mb.next(); if (n) mb.pick(n); } }
  function pairMatches(m) {
    if (m.range) { var d = dchi(st.a, st.b); return d != null && d >= m.range[0] && d <= m.range[1]; }
    return (st.a === m.want[0] && st.b === m.want[1]) || (st.a === m.want[1] && st.b === m.want[0]);
  }
  function judge() {
    var m = cur(); if (!m) return;
    if (!pairMatches(m)) { wrong++; U.say(sayBox, 'v', m.range ? 'That pair’s difference is ' + (dchi(st.a, st.b) == null ? 'not defined, because a noble gas forms no bond' : dchi(st.a, st.b).toFixed(2)) + '. Look for one between 1.5 and 1.9.' : 'This order needs ' + NAME[m.want[0]] + ' with ' + NAME[m.want[1]] + '. You have ' + NAME[st.a] + ' with ' + NAME[st.b] + '.'); return; }
    if (!st.guess) { U.say(sayBox, 'n', 'Pick your prediction first, then check.'); return; }
    var t = typeOf(st.a, st.b), d = dchi(st.a, st.b);
    checked = true; paint();
    if (st.guess !== t) { wrong++; U.say(sayBox, 'v', 'Not quite. ' + (d == null ? 'A noble gas has a full outer shell, so it forms no bond.' : 'Δχ = ' + d.toFixed(2) + '. Below 0.4 is nonpolar, 0.4 to 1.7 polar, above 1.7 ionic, as a guide.')); return; }
    if (mb.isDone(m.id)) { U.say(sayBox, 'n', 'Already cleared.'); return; }
    mb.done(m.id); if (m.bonus) MKCH.expert();
    var msg = t === 'none' ? 'Argon keeps its electrons. A full outer shell gives it no reason to share or take: no bond.' :
      t === 'ionic' ? 'Δχ = ' + d.toFixed(2) + ': the electron is taken, not shared. Ionic.' :
      t === 'polar' ? 'Δχ = ' + d.toFixed(2) + ': shared, but the cloud leans. Polar covalent.' : 'Δχ = ' + d.toFixed(2) + ': shared evenly. Nonpolar covalent.';
    if (m.bonus) msg += ' Near 1.7 the bond is in between: the guide line is not a wall.';
    U.say(sayBox, 'v', msg);
    finishIfDone();
  }
  paint(); mb.pick('m1');
  window.MK_TOY_BONDTUG = {
    state: function () { return { a: st.a, b: st.b, guess: st.guess, active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    set: function (a, b, g) { st.a = a; st.b = b; st.guess = g || null; paint(); },
    solve: function (id) {
      var m = MISSIONS.filter(function (x) { return x.id === (id || mb.active()); })[0]; mb.pick(m.id);
      if (m.range) { st.a = 'H'; st.b = 'F'; } else { st.a = m.want[0]; st.b = m.want[1]; }
      st.guess = typeOf(st.a, st.b); paint(); judge();
    },
    fail: function () { var m = cur() || MISSIONS[0]; mb.pick(m.id); if (m.range) { st.a = 'H'; st.b = 'H'; } else { st.a = m.want[0]; st.b = m.want[1]; } var t = typeOf(st.a, st.b); st.guess = t === 'ionic' ? 'nonpolar' : 'ionic'; paint(); judge(); }
  };
  MK_QZ.push({ id: 'bond-tug', tab: 'toy', title: 'BOND TUG', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) { return { id: m.id, label: m.label, steps: m.steps, hook: 'MK_TOY_BONDTUG', call: 'solve' }; }) });
})();
