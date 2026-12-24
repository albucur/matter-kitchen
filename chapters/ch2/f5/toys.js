/* II.5 BENCH RUN · TREND PULLER (stretch). Compare atomic radii across the map, pull electrons off one at a time,
   and read the shell structure from the sudden jump in successive ionisation energies. */
(function () {
  var U = MKCH, root = document.getElementById('toy-root');
  var BY = MK_CH2_BY, SIE = MK_CH2_SIE;
  var RAD = ['Li', 'Na', 'K', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl'];
  var PULL = ['Li', 'Na', 'Mg', 'Al', 'Si', 'K', 'Ca'];
  var MISSIONS = [
    { id: 'm1', label: 'M1', text: 'Down the column: tap <b>lithium, sodium and potassium</b> and compare their radii. Which holds its outer electron most tightly? Tap it.', ask: 'tight', steps: ['Compare Li, Na, K', 'Most tightly held: lithium'] },
    { id: 'm2', label: 'M2', text: 'Across the row from sodium to chlorine, which way does the radius change?', ask: 'across', steps: ['Across the row: atoms shrink'] },
    { id: 'm3', label: 'M3', text: 'Pull electrons off <b>magnesium</b> one at a time. After how many electrons does the great jump come?', sym: 'Mg', ask: 'jump', steps: ['Magnesium: pull electrons', 'Jump after 2'] },
    { id: 'm4', label: 'M4', text: 'Do the same for <b>aluminium</b>, and say which column it belongs to.', sym: 'Al', ask: 'jump', steps: ['Aluminium: pull electrons', 'Jump after 3'] },
    { id: 'm5', label: 'M5', bonus: true, text: 'Pull electrons off <b>silicon</b>. After how many does the great jump come?', sym: 'Si', ask: 'jump', steps: ['Silicon: pull electrons', 'Jump after 4'] }
  ];
  var st = { view: 'radius', sel: ['Li', 'Na', 'K'], sym: 'Mg', pulled: 0, ans: {} }, wrong = 0, mb, won = false;

  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 640 420" class="mk-svg2" role="img" aria-label="Atomic radii and successive ionisation energies"></svg>' +
    '<div class="mk-ro2" aria-live="polite"></div></div><div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), ro = root.querySelector('.mk-ro2');
  var view = U.seg({ label: 'View', items: [['radius', 'Atomic radii'], ['pull', 'Pull electrons']], value: 'radius', onChange: function (v) { st.view = v; paint(); } });
  ctl.appendChild(view);
  var picks = U.el('div', 'mk-ctl'); picks.innerHTML = '<span class="mk-ctl-lab">Element</span><div class="mk-picks" role="group" aria-label="Element"></div>';
  ctl.appendChild(picks);
  var prow = U.el('div', 'mk-row');
  prow.appendChild(U.button('PULL ONE ELECTRON', 'mk-btn-hot', function () { pull(); }));
  prow.appendChild(U.button('RESET PULLS', 'mk-btn-sm', function () { st.pulled = 0; paint(); }));
  ctl.appendChild(prow);
  var ansBox = U.el('div', 'mk-picks'); ctl.appendChild(ansBox);
  ctl.appendChild(U.button('CHECK THE ANSWER', 'mk-btn-hot', function () { judge(); }));
  mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) {
    var m = MISSIONS.filter(function (x) { return x.id === id; })[0];
    if (m.sym) { st.view = 'pull'; st.sym = m.sym; st.pulled = 0; view.set('pull'); } else { st.view = 'radius'; view.set('radius'); }
    paintAnswers(); paint();
    U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text);
  });

  function cur() { return MISSIONS.filter(function (m) { return m.id === mb.active(); })[0]; }
  function paintAnswers() {
    var m = cur(), a = m ? m.ask : 'tight';
    var opts = a === 'tight' ? [['Li', 'Lithium'], ['Na', 'Sodium'], ['K', 'Potassium']] : a === 'across' ? [['shrink', 'Atoms shrink'], ['grow', 'Atoms grow'], ['same', 'No change']] : [['1', 'After 1'], ['2', 'After 2'], ['3', 'After 3'], ['4', 'After 4']];
    ansBox.innerHTML = '<span class="mk-ctl-lab" style="width:100%">Your answer</span>';
    opts.forEach(function (o) { var b = U.el('button', 'mk-pick', o[1]); b.type = 'button'; b.setAttribute('data-a', o[0]); b.setAttribute('aria-pressed', String(st.ans[m ? m.id : ''] === o[0])); b.onclick = function () { if (m) st.ans[m.id] = o[0]; paintAnswers(); }; ansBox.appendChild(b); });
  }
  function paintPicks() {
    var box = picks.querySelector('.mk-picks'), list = st.view === 'radius' ? ['Li', 'Na', 'K', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl'] : PULL;
    box.innerHTML = '';
    list.forEach(function (s) {
      var b = U.el('button', 'mk-pick', s); b.type = 'button'; b.title = BY[s].name;
      var on = st.view === 'radius' ? st.sel.indexOf(s) >= 0 : st.sym === s;
      b.setAttribute('aria-pressed', String(on));
      b.onclick = function () { if (st.view === 'radius') { var i = st.sel.indexOf(s); if (i >= 0) st.sel.splice(i, 1); else { st.sel.push(s); if (st.sel.length > 4) st.sel.shift(); } } else { st.sym = s; st.pulled = 0; } paint(); };
      box.appendChild(b);
    });
  }
  function pull() {
    if (st.view !== 'pull') { st.view = 'pull'; view.set('pull'); }
    var arr = SIE[st.sym];
    if (st.pulled >= Math.min(arr.length, 6)) { U.say(sayBox, 'n', 'That is far enough: the jump is already behind you.'); return; }
    st.pulled++; paint();
    var j = jumpAfter(st.sym);
    if (st.pulled === j + 1) U.say(sayBox, 'v', 'There it is: electron ' + st.pulled + ' costs ' + U.fmt(arr[st.pulled - 1] / arr[st.pulled - 2], 1) + ' times as much as the one before. You have reached a full inner shell.');
  }
  function jumpAfter(sym) { var a = SIE[sym], best = 1, br = 0; for (var i = 1; i < Math.min(a.length, 6); i++) { var r = a[i] / a[i - 1]; if (r > br) { br = r; best = i; } } return best; }
  function paint() {
    paintPicks();
    var s = '';
    if (st.view === 'radius') {
      s += '<text x="20" y="34" font-size="24">ATOMIC RADII (pm), DRAWN TO SCALE</text>';
      var list = st.sel.length ? st.sel : ['Na'];
      list.forEach(function (sym, i) {
        var e = BY[sym], x = 640 * (i + 0.5) / list.length, R = e.radius * 0.55;
        s += '<circle cx="' + x + '" cy="220" r="' + R.toFixed(1) + '" fill="#4FD1B5" opacity=".16"/><circle cx="' + x + '" cy="220" r="' + R.toFixed(1) + '" fill="none" stroke="#4FD1B5" stroke-width="3"/>';
        s += '<circle cx="' + x + '" cy="220" r="16" fill="#d9822b" stroke="#6b3410" stroke-width="2"/>';
        s += '<text x="' + x + '" y="395" text-anchor="middle" font-size="26">' + sym + ' · ' + e.radius + ' pm</text>';
      });
      svg.innerHTML = s;
      ro.innerHTML = list.map(function (sym) { var e = BY[sym]; return '<div><span>' + e.name + '</span><b>' + e.radius + ' pm · IE ' + e.ie1 + '</b></div>'; }).join('');
      return;
    }
    var arr = SIE[st.sym], n = Math.min(arr.length, 6), x0 = 70, x1 = 620, y1 = 350, y0 = 60;
    s += '<text x="20" y="34" font-size="24">' + BY[st.sym].name.toUpperCase() + ': SUCCESSIVE IONISATION ENERGIES</text>';
    s += '<line x1="' + x0 + '" y1="' + y1 + '" x2="' + x1 + '" y2="' + y1 + '" stroke="#99B3B8" stroke-width="2"/><line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + y1 + '" stroke="#99B3B8" stroke-width="2"/>';
    var mx = Math.log10(arr[n - 1] * 1.6), mn = Math.log10(200);
    var j = jumpAfter(st.sym);
    for (var i = 0; i < n; i++) {
      var bw = (x1 - x0) / n * 0.62, xc = x0 + (x1 - x0) * (i + 0.5) / n;
      var h = (y1 - y0) * (Math.log10(arr[i]) - mn) / (mx - mn);
      if (i < st.pulled) {
        s += '<rect x="' + (xc - bw / 2).toFixed(1) + '" y="' + (y1 - h).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + (i >= j ? '#E5A93B' : '#4FD1B5') + '"/>';
        s += '<text x="' + xc.toFixed(1) + '" y="' + (y1 - h - 8).toFixed(1) + '" text-anchor="middle" font-size="20">' + arr[i] + '</text>';
      } else s += '<rect x="' + (xc - bw / 2).toFixed(1) + '" y="' + (y1 - 6) + '" width="' + bw.toFixed(1) + '" height="6" fill="#2B4956"/>';
      s += '<text x="' + xc.toFixed(1) + '" y="' + (y1 + 30) + '" text-anchor="middle" font-size="22">' + (i + 1) + '</text>';
    }
    s += '<text x="' + x1 + '" y="412" text-anchor="end" font-size="20" fill="#99B3B8">electron removed (kJ/mol, log scale)</text>';
    svg.innerHTML = s;
    var last = st.pulled ? arr[st.pulled - 1] : null, prev = st.pulled > 1 ? arr[st.pulled - 2] : null;
    ro.innerHTML = '<div><span>Electrons pulled</span><b>' + st.pulled + '</b></div><div><span>Last cost</span><b>' + (last ? last + ' kJ/mol' : '—') + '</b></div>' +
      '<div><span>Times the one before</span><b>' + (prev ? '× ' + U.fmt(last / prev, 1) : '—') + '</b></div><div><span>Outer electrons</span><b>' + BY[st.sym].shells[BY[st.sym].shells.length - 1] + '</b></div>';
  }
  function stars() { return wrong <= 1 ? 3 : wrong <= 3 ? 2 : 1; }
  function finishIfDone(m) { if (m.bonus) MKCH.expert(); if (mb.allCore() && !won) { won = true; MKCH.win(stars()); } else { var n = mb.next(); if (n && mb.isDone(m.id)) mb.pick(n); } }
  function judge() {
    var m = cur(); if (!m) return;
    var a = st.ans[m.id];
    if (!a) { U.say(sayBox, 'v', 'Choose an answer first.'); return; }
    var ok = false, why = '';
    if (m.ask === 'tight') { ok = a === 'Li'; why = 'Lithium is smallest, so its outer electron is closest to the nucleus and least shielded: it is held most tightly (IE 520 kJ/mol, against 496 for Na and 419 for K).'; }
    if (m.ask === 'across') { ok = a === 'shrink'; why = 'Across the row the atoms shrink: sodium 190 pm down to chlorine 79 pm. Electrons join the same shell while the nucleus gains protons.'; }
    if (m.ask === 'jump') {
      var j = jumpAfter(m.sym);
      if (st.sym !== m.sym || st.pulled <= j) { U.say(sayBox, 'v', 'Pull electrons from ' + BY[m.sym].name + ' until you have passed the great jump.'); return; }
      ok = +a === j; why = BY[m.sym].name + ': the jump comes after ' + j + ' electron' + (j > 1 ? 's' : '') + ', so it has ' + j + ' outer electron' + (j > 1 ? 's' : '') + '.';
    }
    if (ok) { mb.done(m.id); U.say(sayBox, 'v', why); finishIfDone(m); }
    else { wrong++; U.say(sayBox, 'v', m.ask === 'jump' ? 'Look again at where the bars suddenly leap.' : m.ask === 'tight' ? 'Compare the radii and the first ionisation energies in the readout.' : 'Read the radii from sodium to chlorine.'); }
  }
  paintAnswers(); paint(); mb.pick('m1');

  window.MK_TOY_TRENDS = {
    state: function () { return { view: st.view, sym: st.sym, pulled: st.pulled, active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    solve: function (id) {
      var m = MISSIONS.filter(function (x) { return x.id === (id || mb.active()); })[0]; mb.pick(m.id);
      if (m.ask === 'tight') { st.sel = ['Li', 'Na', 'K']; st.ans[m.id] = 'Li'; }
      else if (m.ask === 'across') { st.sel = ['Na', 'Mg', 'Al', 'Cl']; st.ans[m.id] = 'shrink'; }
      else { st.sym = m.sym; st.view = 'pull'; st.pulled = Math.min(SIE[m.sym].length, 6); st.ans[m.id] = String(jumpAfter(m.sym)); }
      paintAnswers(); paint(); judge();
    },
    fail: function () { mb.pick('m1'); st.ans.m1 = 'K'; paintAnswers(); judge(); }
  };
  MK_QZ.push({ id: 'trend-puller', tab: 'toy', title: 'TREND PULLER', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) {
    return { id: m.id, label: m.label, steps: m.steps, hook: 'MK_TOY_TRENDS', call: 'solve' };
  }) });
})();
