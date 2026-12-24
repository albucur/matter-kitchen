/* II.4 BENCH RUN · SHELL STACKER. Choose an element, place its electrons shell by shell (2, 8, 8, 2 up to Z = 20),
   then forecast the ion it forms. Shells are drawn as shaded probability bands, not orbits of beads alone. */
(function () {
  var U = MKCH, root = document.getElementById('toy-root');
  var EL = MK_CH2_EL, BY = MK_CH2_BY;
  var PICKS = ['H', 'He', 'Li', 'C', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar', 'K', 'Ca'];
  var MISSIONS = [
    { id: 'm1', label: 'M1', text: 'Stack the electrons of <b>sodium</b> (11).', sym: 'Na', steps: ['Sodium: 2, 8, 1'] },
    { id: 'm2', label: 'M2', text: 'Stack <b>neon</b> (10). What is special about its outer shell?', sym: 'Ne', steps: ['Neon: 2, 8 (full)'] },
    { id: 'm3', label: 'M3', text: 'Forecast the ion of <b>magnesium</b>: move electrons off or on until the outer shell is settled, then check.', sym: 'Mg', ion: true, steps: ['Magnesium: 2, 8, 2', 'Remove 2 electrons: Mg²⁺'] },
    { id: 'm4', label: 'M4', text: 'Forecast the ion of <b>oxygen</b> the same way.', sym: 'O', ion: true, steps: ['Oxygen: 2, 6', 'Add 2 electrons: O²⁻'] },
    { id: 'm5', label: 'M5', bonus: true, text: 'Stack <b>calcium</b> (20), then forecast its ion.', sym: 'Ca', ion: true, steps: ['Calcium: 2, 8, 8, 2', 'Remove 2 electrons: Ca²⁺'] }
  ];
  var st = { sym: 'Na', shells: [0, 0, 0, 0], moved: 0, stacked: false }, wrong = 0, mb, won = false;
  var CAPS = [2, 8, 8, 2];

  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 600 440" class="mk-svg2" role="img" aria-label="Electron shells of the chosen atom"></svg>' +
    '<div class="mk-ro2" aria-live="polite"></div></div><div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), ro = root.querySelector('.mk-ro2');
  var pick = U.el('div', 'mk-ctl'); pick.innerHTML = '<span class="mk-ctl-lab">Element</span><div class="mk-picks" role="group" aria-label="Element"></div>';
  var pb = pick.querySelector('.mk-picks');
  PICKS.forEach(function (s) { var b = U.el('button', 'mk-pick', s); b.type = 'button'; b.setAttribute('data-s', s); b.title = BY[s].name; b.onclick = function () { setEl(s); }; pb.appendChild(b); });
  ctl.appendChild(pick);
  var shellBox = U.el('div', 'mk-shellbtns'); ctl.appendChild(shellBox);
  var sctl = [];
  ['Shell 1', 'Shell 2', 'Shell 3', 'Shell 4'].forEach(function (lab, i) {
    var w = U.el('div', 'mk-ctl'); w.innerHTML = '<span class="mk-ctl-lab">' + lab + ' (holds ' + CAPS[i] + ')</span><div class="mk-ctl-row"><button type="button" class="mk-step" data-d="-1" aria-label="Remove an electron from ' + lab + '">−</button><output class="mk-ctl-val"></output><button type="button" class="mk-step" data-d="1" aria-label="Add an electron to ' + lab + '">+</button></div>';
    w.querySelectorAll('.mk-step').forEach(function (b) { b.onclick = function () { addShell(i, +b.getAttribute('data-d')); }; });
    w.out = w.querySelector('output'); shellBox.appendChild(w); sctl.push(w);
  });
  var row = U.el('div', 'mk-row');
  row.appendChild(U.button('CHECK THE STACK', 'mk-btn-hot', function () { judge('stack'); }));
  row.appendChild(U.button('RESET', 'mk-btn-sm', function () { st.shells = [0, 0, 0, 0]; st.moved = 0; st.stacked = false; paint(); }));
  ctl.appendChild(row);
  var ionRow = U.el('div', 'mk-row');
  ionRow.appendChild(U.button('REMOVE OUTER ELECTRON', '', function () { move(-1); }));
  ionRow.appendChild(U.button('ADD OUTER ELECTRON', '', function () { move(1); }));
  ctl.appendChild(ionRow);
  ctl.appendChild(U.button('CHECK THE ION', 'mk-btn-hot', function () { judge('ion'); }));
  mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) { var m = MISSIONS.filter(function (x) { return x.id === id; })[0]; setEl(m.sym); U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text); });

  function setEl(s) {
    st.sym = s; st.shells = [0, 0, 0, 0]; st.moved = 0; st.stacked = false;
    pb.querySelectorAll('.mk-pick').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-s') === s)); });
    paint();
  }
  function total() { return st.shells.reduce(function (a, b) { return a + b; }, 0); }
  function addShell(i, d) {
    var e = BY[st.sym];
    if (d > 0) {
      if (total() >= e.Z) { U.say(sayBox, 'v', e.name + ' has only ' + e.Z + ' electrons to place.'); return; }
      if (st.shells[i] >= CAPS[i]) { U.say(sayBox, 'v', 'Shell ' + (i + 1) + ' is full with ' + CAPS[i] + '.'); return; }
      if (i > 0 && st.shells[i - 1] < Math.min(CAPS[i - 1], e.Z - st.shells.slice(0, i - 1).reduce(function (a, b) { return a + b; }, 0))) { U.say(sayBox, 'v', 'Fill shell ' + i + ' before shell ' + (i + 1) + ' opens.'); return; }
      st.shells[i]++;
    } else if (st.shells[i] > 0) st.shells[i]--;
    st.moved = 0; st.stacked = false; paint();
  }
  function outerIndex() { for (var i = 3; i >= 0; i--) if (st.shells[i] > 0) return i; return 0; }
  function move(d) {
    var e = BY[st.sym];
    if (total() !== e.Z && !st.stacked) { U.say(sayBox, 'v', 'Stack all ' + e.Z + ' electrons first.'); return; }
    var o = outerIndex();
    if (d < 0) { if (st.shells[o] <= 0) return; st.shells[o]--; if (st.shells[o] === 0 && o > 0) {} st.moved--; }
    else {
      var lim = o === 0 ? 2 : 8;
      if (st.shells[o] >= lim) { if (o < 3 && st.shells[o] >= CAPS[o]) { o++; } else { U.say(sayBox, 'v', 'That shell is full.'); return; } }
      st.shells[o]++; st.moved++;
    }
    paint();
  }
  function target() { return BY[st.sym]; }
  function correctStack() { var e = target(); return [0, 1, 2, 3].every(function (i) { return st.shells[i] === (e.shells[i] || 0); }); }
  function chargeNow() { return target().Z - total(); }
  function ionLabel() { var q = chargeNow(), s = st.sym; return q === 0 ? s : s + (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '⁺' : '⁻'); }
  function settled() {
    var o = outerIndex(), n = st.shells[o];
    if (total() === 0) return false;
    return o === 0 ? n === 2 : n === 8;
  }
  function paint() {
    var e = target(), cx = 250, cy = 225, R = [62, 112, 160, 200];
    var s = '<text x="20" y="34" font-size="24">' + e.name.toUpperCase() + ' · Z = ' + e.Z + '</text>';
    for (var i = 0; i < 4; i++) {
      var n = st.shells[i];
      // probability shading: band thickness grows with electrons in the shell
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R[i] + '" fill="none" stroke="#4FD1B5" stroke-width="' + (6 + n * 2.2) + '" opacity="' + (0.06 + 0.025 * n).toFixed(3) + '"/>';
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R[i] + '" fill="none" stroke="#99B3B8" stroke-width="1.2" stroke-dasharray="4 6" opacity=".7"/>';
      for (var k = 0; k < n; k++) { var a = -Math.PI / 2 + 2 * Math.PI * k / n + i * 0.25; s += '<circle cx="' + (cx + R[i] * Math.cos(a)).toFixed(1) + '" cy="' + (cy + R[i] * Math.sin(a)).toFixed(1) + '" r="8" fill="#E5A93B" stroke="#6b4a10"/>'; }
    }
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="30" fill="#d9822b" stroke="#6b3410" stroke-width="2"/>';
    s += '<text x="' + cx + '" y="' + (cy + 9) + '" text-anchor="middle" font-size="26" fill="#1B1203">' + e.Z + 'p</text>';
    // shell tally on the right
    s += '<text x="480" y="90" font-size="22" fill="#99B3B8">SHELLS</text>';
    for (var j = 0; j < 4; j++) s += '<text x="480" y="' + (126 + j * 40) + '" font-size="26">' + (j + 1) + ':  ' + st.shells[j] + '</text>';
    s += '<text x="480" y="310" font-size="22" fill="#99B3B8">ION</text><text x="480" y="346" font-size="32" fill="#E2C275">' + (total() === e.Z || st.moved ? ionLabel() : '—') + '</text>';
    svg.innerHTML = s;
    sctl.forEach(function (w, i) { w.out.textContent = st.shells[i]; });
    var q = chargeNow();
    ro.innerHTML = '<div><span>Electrons placed</span><b>' + total() + ' of ' + e.Z + '</b></div><div><span>Outer shell</span><b>' + st.shells[outerIndex()] + '</b></div>' +
      '<div><span>Charge</span><b>' + (q === 0 ? '0' : (q > 0 ? '+' : '−') + Math.abs(q)) + '</b></div><div><span>Outer shell settled?</span><b>' + (total() ? (settled() ? 'yes' : 'no') : '—') + '</b></div>';
  }
  function cur() { return MISSIONS.filter(function (m) { return m.id === mb.active(); })[0]; }
  function stars() { return wrong <= 1 ? 3 : wrong <= 3 ? 2 : 1; }
  function finishIfDone(m) { if (m.bonus) MKCH.expert(); if (mb.allCore() && !won) { won = true; MKCH.win(stars()); } else { var n = mb.next(); if (n && mb.isDone(m.id)) mb.pick(n); } }
  function judge(kind) {
    var m = cur(); if (!m) return;
    if (st.sym !== m.sym) { U.say(sayBox, 'v', 'This order is about ' + BY[m.sym].name + '.'); return; }
    if (kind === 'stack') {
      if (m.ion && m.id !== 'm5') { U.say(sayBox, 'n', 'This order asks for the ion. Stack first, then move electrons and CHECK THE ION.'); }
      if (correctStack()) { st.stacked = true; if (!m.ion) { mb.done(m.id); U.say(sayBox, 'v', m.id === 'm2' ? 'Neon: 2, 8. The outer shell is full, so neon is settled and quiet.' : 'Sodium: 2, 8, 1. One outer electron, like lithium.'); finishIfDone(m); } else U.say(sayBox, 'v', 'Stacked: ' + target().shells.join(', ') + '. Now move electrons until the outer shell is settled, then CHECK THE ION.'); }
      else { wrong++; U.say(sayBox, 'v', total() !== target().Z ? 'Place all ' + target().Z + ' electrons.' : 'Not the lowest-energy stack. Fill each shell before the next opens: 2, then 8, then 8.'); }
      return;
    }
    if (!m.ion) { U.say(sayBox, 'n', 'This order asks for the stack. Use CHECK THE STACK.'); return; }
    if (total() + 0 !== target().Z && st.moved === 0) { U.say(sayBox, 'v', 'Stack all the electrons first.'); return; }
    var want = { Mg: 2, O: -2, Ca: 2 }[m.sym], q = chargeNow();
    if (q === want && settled()) { mb.done(m.id); U.say(sayBox, 'v', BY[m.sym].name + ' forms ' + ionLabel() + ': ' + (want > 0 ? 'it loses ' + want + ' outer electron' + (want > 1 ? 's' : '') : 'it gains ' + (-want) + ' electrons') + ' and the outer shell is settled.'); finishIfDone(m); }
    else { wrong++; U.say(sayBox, 'v', !settled() ? 'The outer shell is not settled yet. Aim for a full outer shell (2 for the first shell, otherwise 8).' : 'Settled, but not by the shortest route.'); }
  }
  setEl('Na'); mb.pick('m1');

  function loadStack(sym) { setEl(sym); var e = BY[sym]; for (var i = 0; i < 4; i++) st.shells[i] = e.shells[i] || 0; st.stacked = true; paint(); }
  window.MK_TOY_SHELLS = {
    state: function () { return { sym: st.sym, shells: st.shells.slice(), active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    solve: function (id) {
      var m = MISSIONS.filter(function (x) { return x.id === (id || mb.active()); })[0]; mb.pick(m.id);
      loadStack(m.sym);
      if (!m.ion) { judge('stack'); return; }
      var want = { Mg: 2, O: -2, Ca: 2 }[m.sym];
      for (var k = 0; k < Math.abs(want); k++) move(want > 0 ? -1 : 1);
      judge('ion');
    },
    fail: function () { setEl('Na'); st.shells = [2, 9, 0, 0]; paint(); judge('stack'); }
  };
  MK_QZ.push({ id: 'shell-stacker', tab: 'toy', title: 'SHELL STACKER', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) {
    return { id: m.id, label: m.label, steps: m.steps, hook: 'MK_TOY_SHELLS', call: 'solve' };
  }) });
})();
