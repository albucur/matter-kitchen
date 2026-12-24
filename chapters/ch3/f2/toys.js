/* III.2 BENCH RUN · LATTICE BENCH. Paint a checkerboard lattice of ions, strike a layer and watch like charges meet,
   test conduction of solid and dissolved salt, then build formula units by balancing charges. */
(function () {
  var U = MKCH, root = document.getElementById('toy-root');
  var N = 6, ROWS = 4;
  var CATS = { Na: { q: 1, label: 'Na⁺' }, Mg: { q: 2, label: 'Mg²⁺' }, Ca: { q: 2, label: 'Ca²⁺' }, Al: { q: 3, label: 'Al³⁺' }, Fe3: { q: 3, label: 'Fe³⁺', sym: 'Fe' } };
  var ANS = { Cl: { q: 1, label: 'Cl⁻' }, O: { q: 2, label: 'O²⁻' }, CO3: { q: 2, label: 'CO₃²⁻' }, OH: { q: 1, label: 'OH⁻' } };
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function sub(n) { return n > 1 ? String(n).replace(/\d/g, function (d) { return '₀₁₂₃₄₅₆₇₈₉'[+d]; }) : ''; }
  function formula(c, cn, a, an) { var cs = CATS[c].sym || c; var as = a.length > 2 || a === 'OH' || a === 'CO3' ? (an > 1 ? '(' + a + ')' : a) : a; return cs + sub(cn) + as + sub(an); }
  var MISSIONS = [
    { id: 'm1', label: 'M1', text: 'Build a <b>sodium chloride</b> lattice: every ion surrounded by ions of the opposite charge.', steps: ['Pick Na⁺ or Cl⁻', 'Paint a checkerboard: no two alike ions side by side', 'CHECK THE LATTICE'] },
    { id: 'm2', label: 'M2', text: '<b>Strike</b> the bottom layer sideways by one ion. Read what meets what.', steps: ['STRIKE THE LAYER', 'Read the contacts'] },
    { id: 'm3', label: 'M3', text: 'Test the <b>conductivity</b> of solid salt and of salt dissolved in water. Say which one lights the lamp and why.', steps: ['TEST SOLID', 'TEST DISSOLVED', 'Choose: dissolved salt conducts, because its ions are free to move'] },
    { id: 'm4', label: 'M4', text: 'Build the formula unit of <b>magnesium chloride</b>: snap ions together until the charge is zero.', steps: ['Choose Mg²⁺ and Cl⁻', 'Add 1 Mg²⁺ and 2 Cl⁻', 'SNAP'] },
    { id: 'm5', label: 'M5', bonus: true, text: 'BONUS: build <b>iron(III) oxide</b> and <b>calcium carbonate</b>.', steps: ['2 Fe³⁺ + 3 O²⁻ → Fe₂O₃', '1 Ca²⁺ + 1 CO₃²⁻ → CaCO₃'] }
  ];
  var grid = [], shift = 0, wrong = 0, mb, won = false, brush = 'Na', tested = { solid: false, dissolved: false }, why = null;
  var build = { c: 'Mg', a: 'Cl', nc: 0, na: 0 }, built = {};
  for (var i = 0; i < N * ROWS; i++) grid.push(null);
  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 600 330" class="mk-svg2" role="img" aria-label="Lattice bench: a grid of ions"></svg>' +
    '<div class="mk-legend"><span><i style="background:#7d5aa6"></i>positive ions</span><span><i style="background:#5f8a3a"></i>negative ions</span></div><div class="mk-ro2" aria-live="polite"></div></div><div class="mk-controls"></div></div>' +
    '<div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), ro = root.querySelector('.mk-ro2');
  function pickRow(label, items, get, set, attr) {
    var w = U.el('div', 'mk-ctl'); w.innerHTML = '<span class="mk-ctl-lab">' + label + '</span><div class="b3-picks" role="group" aria-label="' + label + '"></div>';
    items.forEach(function (it) { var b = U.el('button', 'mk-pick', it[1]); b.type = 'button'; b.setAttribute(attr, it[0]); b.onclick = function () { set(it[0]); paint(); }; w.querySelector('.b3-picks').appendChild(b); });
    w.paint = function () { w.querySelectorAll('.mk-pick').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute(attr) === get())); }); };
    return w;
  }
  var brushRow = pickRow('Ion to place', [['Na', 'Na⁺'], ['Cl', 'Cl⁻'], ['erase', 'Empty']], function () { return brush; }, function (v) { brush = v; }, 'data-brush');
  ctl.appendChild(brushRow);
  var row1 = U.el('div', 'mk-row'); row1.appendChild(U.button('CHECK THE LATTICE', 'mk-btn-hot', checkLattice)); row1.appendChild(U.button('STRIKE THE LAYER', '', strike)); ctl.appendChild(row1);
  var row2 = U.el('div', 'mk-row'); row2.appendChild(U.button('TEST SOLID', '', function () { test('solid'); })); row2.appendChild(U.button('TEST DISSOLVED', '', function () { test('dissolved'); })); ctl.appendChild(row2);
  var whyRow = pickRow('Which conducts, and why?', [['dissolved', 'Dissolved: ions free to move'], ['solid', 'Solid: ions free to move'], ['neither', 'Neither: salt has no charges']], function () { return why; }, function (v) { why = v; judgeWhy(); }, 'data-why');
  ctl.appendChild(whyRow);
  var catRow = pickRow('Positive ion', [['Mg', 'Mg²⁺'], ['Fe3', 'Fe³⁺'], ['Ca', 'Ca²⁺'], ['Na', 'Na⁺']], function () { return build.c; }, function (v) { build.c = v; }, 'data-cat');
  var anRow = pickRow('Negative ion', [['Cl', 'Cl⁻'], ['O', 'O²⁻'], ['CO3', 'CO₃²⁻'], ['OH', 'OH⁻']], function () { return build.a; }, function (v) { build.a = v; }, 'data-an');
  ctl.appendChild(catRow); ctl.appendChild(anRow);
  function counter(label, key) {
    var w = U.el('div', 'mk-ctl'); w.innerHTML = '<span class="mk-ctl-lab">' + label + '</span><div class="mk-ctl-row"><button type="button" class="mk-step" data-d="-1" aria-label="Remove one: ' + label + '">−</button><output class="mk-ctl-val"></output><button type="button" class="mk-step" data-d="1" aria-label="Add one: ' + label + '">+</button></div>';
    w.querySelectorAll('.mk-step').forEach(function (b) { b.onclick = function () { build[key] = Math.max(0, Math.min(6, build[key] + (+b.getAttribute('data-d')))); paint(); }; });
    w.out = w.querySelector('output'); w.key = key; return w;
  }
  var cc = counter('Positive ions', 'nc'), ca = counter('Negative ions', 'na');
  ctl.appendChild(cc); ctl.appendChild(ca);
  ctl.appendChild(U.button('SNAP THE IONS', 'mk-btn-hot', snap));
  mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) { var m = MISSIONS.filter(function (x) { return x.id === id; })[0]; U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text); });

  function isPos(x) { return x === 'Na'; }
  function latticeOk() {
    for (var j = 0; j < ROWS; j++) for (var i = 0; i < N; i++) {
      var v = grid[j * N + i]; if (!v) return false;
      if (i + 1 < N && grid[j * N + i + 1] === v) return false;
      if (j + 1 < ROWS && grid[(j + 1) * N + i] === v) return false;
    }
    return true;
  }
  function paint() {
    brushRow.paint(); whyRow.paint(); catRow.paint(); anRow.paint(); cc.out.textContent = build.nc; ca.out.textContent = build.na;
    var cell = 62, x0 = 90, y0 = 40, s = '';
    for (var j = 0; j < ROWS; j++) for (var i = 0; i < N; i++) {
      var v = grid[j * N + i], x = x0 + i * cell + (j === ROWS - 1 ? shift * cell : 0), y = y0 + j * cell;
      var fill = v === 'Na' ? '#7d5aa6' : v === 'Cl' ? '#5f8a3a' : '#12242C';
      s += '<g class="hit" data-cell="' + (j * N + i) + '"><rect x="' + x + '" y="' + y + '" width="' + (cell - 4) + '" height="' + (cell - 4) + '" rx="8" fill="' + fill + '" stroke="#2B4956" stroke-width="2"/>';
      if (v) s += '<text x="' + (x + (cell - 4) / 2) + '" y="' + (y + 37) + '" text-anchor="middle" font-size="24">' + (v === 'Na' ? 'Na⁺' : 'Cl⁻') + '</text>';
      s += '</g>';
    }
    if (shift) s += '<text x="300" y="322" text-anchor="middle" font-size="22" fill="#ffb4a6">struck: like charges now face each other</text>';
    svg.innerHTML = s;
    svg.querySelectorAll('[data-cell]').forEach(function (g) { g.addEventListener('click', function () { var k = +g.getAttribute('data-cell'); grid[k] = brush === 'erase' ? null : brush; shift = 0; paint(); }); });
    var q = build.nc * CATS[build.c].q - build.na * ANS[build.a].q;
    ro.innerHTML = '<div><span>Lattice</span><b>' + (latticeOk() ? 'checkerboard' : 'not yet') + '</b></div><div><span>Layer shift</span><b>' + shift + '</b></div>' +
      '<div><span>Solid salt lamp</span><b>' + (tested.solid ? 'dark' : 'not tested') + '</b></div><div><span>Dissolved salt lamp</span><b>' + (tested.dissolved ? 'lit' : 'not tested') + '</b></div>' +
      '<div><span>Charge balance</span><b class="' + (q === 0 && build.nc ? '' : 'bad') + '">' + (q > 0 ? '+' : '') + q + '</b></div>' +
      '<div><span>Formula</span><b>' + (build.nc && build.na ? formula(build.c, build.nc, build.a, build.na) : 'none') + '</b></div>';
  }
  function cur() { return MISSIONS.filter(function (m) { return m.id === mb.active(); })[0]; }
  function stars() { return wrong <= 1 ? 3 : wrong <= 3 ? 2 : 1; }
  function finishIfDone() { if (mb.allCore() && !won) { won = true; MKCH.win(stars()); } else { var n = mb.next(); if (n) mb.pick(n); } }
  function clear(id, msg) { if (!mb.isDone(id)) { mb.done(id); if (id === 'm5') MKCH.expert(); } U.say(sayBox, 'v', msg); finishIfDone(); }
  function checkLattice() {
    if (latticeOk()) { clear('m1', 'A checkerboard: every Na⁺ sits beside Cl⁻. Opposite charges attract, and the lattice holds.'); }
    else { wrong++; var empty = grid.some(function (v) { return !v; }); U.say(sayBox, 'v', empty ? 'Some places are empty. Fill every place, alternating Na⁺ and Cl⁻.' : 'Two ions of the same charge touch somewhere. Like charges repel: alternate them.'); }
  }
  function strike() {
    if (!latticeOk()) { wrong++; U.say(sayBox, 'v', 'Build the checkerboard first (order M1).'); return; }
    shift = 1; paint();
    clear('m2', 'Shifted by one ion, Na⁺ faces Na⁺ and Cl⁻ faces Cl⁻. Like charges repel, and the crystal splits along a flat plane.');
  }
  function test(kind) {
    tested[kind] = true; paint();
    U.say(sayBox, 'n', kind === 'solid' ? 'Solid salt: the lamp stays dark. The ions are charged but locked in place.' : 'Dissolved salt: the lamp lights. Water frees the ions, and moving ions carry current.');
  }
  function judgeWhy() {
    if (!tested.solid || !tested.dissolved) { U.say(sayBox, 'n', 'Test both solid and dissolved salt first.'); return; }
    if (why === 'dissolved') clear('m3', 'Right: only dissolved (or melted) salt conducts, because only then can the ions move.');
    else { wrong++; U.say(sayBox, 'v', 'Look at the lamps again. Solid salt has charges too, but they cannot move.'); }
  }
  function snap() {
    var C = CATS[build.c], A = ANS[build.a];
    if (!build.nc || !build.na) { U.say(sayBox, 'n', 'Add at least one ion of each kind.'); return; }
    var q = build.nc * C.q - build.na * A.q;
    if (q !== 0) { wrong++; U.say(sayBox, 'v', 'Charge is ' + (q > 0 ? '+' : '') + q + '. ' + (q > 0 ? 'Too much positive: add negative ions.' : 'Too much negative: add positive ions.')); return; }
    var g = gcd(build.nc, build.na);
    if (g !== 1) { wrong++; U.say(sayBox, 'v', 'Balanced, but not the simplest ratio. Divide both counts by ' + g + '.'); return; }
    var f = formula(build.c, build.nc, build.a, build.na);
    built[f] = true;
    if (f === 'MgCl₂') clear('m4', 'One Mg²⁺ and two Cl⁻: MgCl₂, magnesium chloride. The charges add to zero.');
    if (built['Fe₂O₃'] && built['CaCO3']) clear('m5', 'Fe₂O₃, iron(III) oxide, and CaCO₃, calcium carbonate. Charge balance gives both.');
    else if (f !== 'MgCl₂') U.say(sayBox, 'v', 'Balanced: ' + f + '. ' + (mb.active() === 'm5' ? 'Now build the other one: Fe₂O₃ and CaCO₃ are both needed.' : 'This order asks for magnesium chloride.'));
  }
  paint(); mb.pick('m1');
  window.MK_TOY_LATTICE = {
    state: function () { return { grid: grid.slice(), shift: shift, build: { c: build.c, a: build.a, nc: build.nc, na: build.na }, active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    setCell: function (k, v) { grid[k] = v; paint(); },
    setBuild: function (c, a, nc, na) { build.c = c; build.a = a; build.nc = nc; build.na = na; paint(); },
    solve: function (id) {
      var m = MISSIONS.filter(function (x) { return x.id === (id || mb.active()); })[0]; mb.pick(m.id);
      if (m.id === 'm1') { for (var j = 0; j < ROWS; j++) for (var i = 0; i < N; i++) grid[j * N + i] = (i + j) % 2 ? 'Cl' : 'Na'; shift = 0; paint(); checkLattice(); }
      else if (m.id === 'm2') { if (!latticeOk()) window.MK_TOY_LATTICE.solve('m1'); mb.pick('m2'); strike(); }
      else if (m.id === 'm3') { test('solid'); test('dissolved'); why = 'dissolved'; paint(); judgeWhy(); }
      else if (m.id === 'm4') { build.c = 'Mg'; build.a = 'Cl'; build.nc = 1; build.na = 2; paint(); snap(); }
      else if (m.id === 'm5') { build.c = 'Fe3'; build.a = 'O'; build.nc = 2; build.na = 3; paint(); snap(); mb.pick('m5'); build.c = 'Ca'; build.a = 'CO3'; build.nc = 1; build.na = 1; paint(); snap(); }
    },
    fail: function () { for (var k = 0; k < grid.length; k++) grid[k] = 'Na'; shift = 0; paint(); mb.pick('m1'); checkLattice(); }
  };
  MK_QZ.push({ id: 'lattice-bench', tab: 'toy', title: 'LATTICE BENCH', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) { return { id: m.id, label: m.label, steps: m.steps, hook: 'MK_TOY_LATTICE', call: 'solve' }; }) });
})();
