/* III.5 BENCH RUN · BOND LEDGER. Balance equations by changing coefficients only (never subscripts), then keep the
   energy ledger: ΔH ≈ Σ(bonds broken) − Σ(bonds made), using average bond energies. */
(function () {
  var U = MKCH, BE = MK_CH3_BE, root = document.getElementById('toy-root');
  var RX = {
    hcl: { name: 'Hydrogen chloride', left: [['H2', { H: 2 }], ['Cl2', { Cl: 2 }]], right: [['HCl', { H: 1, Cl: 1 }]], ans: [1, 1, 2],
      broken: [['H-H', 1], ['Cl-Cl', 1]], made: [['H-Cl', 2]] },
    water: { name: 'Water from hydrogen', left: [['H2', { H: 2 }], ['O2', { O: 2 }]], right: [['H2O', { H: 2, O: 1 }]], ans: [2, 1, 2],
      broken: [['H-H', 2], ['O=O', 1]], made: [['O-H', 4]] },
    methane: { name: 'Methane burning', left: [['CH4', { C: 1, H: 4 }], ['O2', { O: 2 }]], right: [['CO2', { C: 1, O: 2 }], ['H2O', { H: 2, O: 1 }]], ans: [1, 2, 1, 2],
      broken: [['C-H', 4], ['O=O', 2]], made: [['C=O', 2], ['O-H', 4]] },
    propane: { name: 'Propane burning', left: [['C3H8', { C: 3, H: 8 }], ['O2', { O: 2 }]], right: [['CO2', { C: 1, O: 2 }], ['H2O', { H: 2, O: 1 }]], ans: [1, 5, 3, 4],
      broken: [['C-C', 2], ['C-H', 8], ['O=O', 5]], made: [['C=O', 6], ['O-H', 8]] }
  };
  function sum(list, co) { return list.reduce(function (t, b, i) { return t + BE[b[0]] * (co ? co[i] : b[1]); }, 0); }
  function dH(rx, cb, cm) { return sum(rx.broken, cb) - sum(rx.made, cm); }
  var MISSIONS = [
    { id: 'm1', label: 'M1', text: 'Balance <b>H₂ + Cl₂ → HCl</b> by changing coefficients only.', rx: 'hcl', kind: 'balance', steps: ['Coefficients 1, 1, 2', 'CHECK THE BALANCE'] },
    { id: 'm2', label: 'M2', text: 'Balance <b>C₃H₈ + O₂ → CO₂ + H₂O</b>.', rx: 'propane', kind: 'balance', steps: ['Coefficients 1, 5, 3, 4', 'CHECK THE BALANCE'] },
    { id: 'm3', label: 'M3', text: 'Keep the ledger for <b>H₂ + Cl₂ → 2HCl</b>: enter the bonds broken and made, then say if it gives out heat.', rx: 'hcl', kind: 'ledger', steps: ['Broken: 1 H–H, 1 Cl–Cl', 'Made: 2 H–Cl', 'Predict: gives out heat', 'CHECK THE LEDGER'] },
    { id: 'm4', label: 'M4', text: 'Burning hydrogen: <b>2H₂ + O₂ → 2H₂O</b>. Breaking bonds costs energy, so where does the heat come from? Balance the ledger.', rx: 'water', kind: 'ledger', steps: ['Broken: 2 H–H, 1 O=O', 'Made: 4 O–H', 'Predict: gives out heat', 'CHECK THE LEDGER'] },
    { id: 'm5', label: 'M5', bonus: true, text: 'BONUS: the ledger for <b>methane burning</b>, CH₄ + 2O₂ → CO₂ + 2H₂O.', rx: 'methane', kind: 'ledger', steps: ['Broken: 4 C–H, 2 O=O', 'Made: 2 C=O, 4 O–H', 'CHECK THE LEDGER'] }
  ];
  var st = { rx: 'hcl', co: [1, 1, 1, 1], cb: [], cm: [], guess: null }, wrong = 0, mb, won = false;
  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 600 330" class="mk-svg2" role="img" aria-label="Bond ledger: equation balance and energy columns"></svg>' +
    '<div class="mk-ro2" aria-live="polite"></div></div><div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), ro = root.querySelector('.mk-ro2');
  var rxRow = U.seg({ label: 'Reaction', items: [['hcl', 'H₂ + Cl₂'], ['water', '2H₂ + O₂'], ['methane', 'CH₄ + O₂'], ['propane', 'C₃H₈ + O₂']], value: 'hcl', onChange: function (v) { st.rx = v; reset(); } });
  ctl.appendChild(rxRow);
  var coBox = U.el('div', 'mk-ctl'); ctl.appendChild(coBox);
  ctl.appendChild(U.button('CHECK THE BALANCE', 'mk-btn-hot', checkBalance));
  var ledBox = U.el('div', 'mk-ctl'); ctl.appendChild(ledBox);
  var guessRow = U.el('div', 'mk-ctl'); guessRow.innerHTML = '<span class="mk-ctl-lab">Prediction</span><div class="b3-picks" role="group" aria-label="Prediction"></div>';
  [['exo', 'Gives out heat'], ['endo', 'Takes in heat']].forEach(function (it) { var b = U.el('button', 'mk-pick', it[1]); b.type = 'button'; b.setAttribute('data-guess', it[0]); b.onclick = function () { st.guess = it[0]; paint(); }; guessRow.querySelector('.b3-picks').appendChild(b); });
  ctl.appendChild(guessRow);
  ctl.appendChild(U.button('CHECK THE LEDGER', 'mk-btn-hot', checkLedger));
  mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) { var m = MISSIONS.filter(function (x) { return x.id === id; })[0]; rxRow.set(m.rx); U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text); });

  function species(rx) { return rx.left.concat(rx.right); }
  function reset() { var rx = RX[st.rx]; st.co = species(rx).map(function () { return 1; }); st.cb = rx.broken.map(function () { return 0; }); st.cm = rx.made.map(function () { return 0; }); st.guess = null; buildControls(); paint(); }
  function stepper(label, get, set, attr) {
    var w = U.el('div', 'mk-ctl'); w.innerHTML = '<span class="mk-ctl-lab">' + label + '</span><div class="mk-ctl-row"><button type="button" class="mk-step" data-d="-1" aria-label="Less: ' + label + '">−</button><output class="mk-ctl-val"></output><button type="button" class="mk-step" data-d="1" aria-label="More: ' + label + '">+</button></div>';
    w.querySelectorAll('.mk-step').forEach(function (b) { b.onclick = function () { set(Math.max(attr === 'co' ? 1 : 0, Math.min(12, get() + (+b.getAttribute('data-d'))))); paint(); }; });
    w.out = w.querySelector('output'); w.get = get; return w;
  }
  var coSteps = [], ledSteps = [];
  function buildControls() {
    var rx = RX[st.rx], sp = species(rx);
    coBox.innerHTML = '<span class="mk-ctl-lab">Coefficients (drag or step)</span>'; coSteps = [];
    sp.forEach(function (s, i) { var w = stepper(pretty(s[0]), function () { return st.co[i]; }, function (v) { st.co[i] = v; }, 'co'); coBox.appendChild(w); coSteps.push(w); });
    ledBox.innerHTML = '<span class="mk-ctl-lab">Ledger: how many of each bond</span>'; ledSteps = [];
    rx.broken.forEach(function (b, i) { var w = stepper('Broken: ' + b[0], function () { return st.cb[i]; }, function (v) { st.cb[i] = v; }); ledBox.appendChild(w); ledSteps.push(w); });
    rx.made.forEach(function (b, i) { var w = stepper('Made: ' + b[0], function () { return st.cm[i]; }, function (v) { st.cm[i] = v; }); ledBox.appendChild(w); ledSteps.push(w); });
  }
  function pretty(f) { return f.replace(/(\d)/g, function (d) { return '₀₁₂₃₄₅₆₇₈₉'[+d]; }); }
  function counts(rx) {
    var L = {}, R = {};
    rx.left.forEach(function (s, i) { for (var e in s[1]) L[e] = (L[e] || 0) + s[1][e] * st.co[i]; });
    rx.right.forEach(function (s, i) { for (var e in s[1]) R[e] = (R[e] || 0) + s[1][e] * st.co[rx.left.length + i]; });
    return { L: L, R: R };
  }
  function balanced(rx) { var c = counts(rx), els = {}; for (var e in c.L) els[e] = 1; for (var f in c.R) els[f] = 1; return Object.keys(els).every(function (e) { return (c.L[e] || 0) === (c.R[e] || 0); }); }
  function eqText(rx) {
    function side(list, off) { return list.map(function (s, i) { var c = st.co[off + i]; return (c > 1 ? c : '') + pretty(s[0]); }).join(' + '); }
    return side(rx.left, 0) + ' → ' + side(rx.right, rx.left.length);
  }
  function paint() {
    var rx = RX[st.rx];
    coSteps.forEach(function (w) { w.out.textContent = w.get(); }); ledSteps.forEach(function (w) { w.out.textContent = w.get(); });
    guessRow.querySelectorAll('.mk-pick').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-guess') === st.guess)); });
    var c = counts(rx), els = {}; for (var e in c.L) els[e] = 1; for (var f in c.R) els[f] = 1;
    var s = '<text x="300" y="44" text-anchor="middle" font-size="32">' + eqText(rx) + '</text>';
    var keys = Object.keys(els), x0 = 300 - keys.length * 60;
    keys.forEach(function (e, i) {
      var x = x0 + i * 120, ok = (c.L[e] || 0) === (c.R[e] || 0);
      s += '<rect x="' + x + '" y="70" width="108" height="80" rx="8" fill="#12242C" stroke="' + (ok ? '#4FD1B5' : '#c2563f') + '" stroke-width="3"/>';
      s += '<text x="' + (x + 54) + '" y="100" text-anchor="middle" font-size="24">' + e + '</text><text x="' + (x + 54) + '" y="136" text-anchor="middle" font-size="26" fill="' + (ok ? '#4FD1B5' : '#ffb4a6') + '">' + (c.L[e] || 0) + ' | ' + (c.R[e] || 0) + '</text>';
    });
    var eb = sum(rx.broken, st.cb), em = sum(rx.made, st.cm), mx = Math.max(eb, em, 1);
    s += '<text x="170" y="190" text-anchor="middle" font-size="22">BONDS BROKEN</text><text x="430" y="190" text-anchor="middle" font-size="22">BONDS MADE</text>';
    s += '<rect x="100" y="' + (310 - 100 * eb / mx).toFixed(1) + '" width="140" height="' + (100 * eb / mx).toFixed(1) + '" fill="#c2412c" opacity=".85"/>';
    s += '<rect x="360" y="' + (310 - 100 * em / mx).toFixed(1) + '" width="140" height="' + (100 * em / mx).toFixed(1) + '" fill="#4FD1B5" opacity=".85"/>';
    s += '<line x1="60" y1="310" x2="540" y2="310" stroke="#99B3B8" stroke-width="3"/>';
    svg.innerHTML = s;
    var dh = eb - em;
    ro.innerHTML = '<div><span>Balanced?</span><b class="' + (balanced(rx) ? '' : 'bad') + '">' + (balanced(rx) ? 'yes' : 'not yet') + '</b></div><div><span>Broken (kJ)</span><b>' + eb + '</b></div>' +
      '<div><span>Made (kJ)</span><b>' + em + '</b></div><div><span>ΔH ≈ broken − made</span><b>' + (dh > 0 ? '+' : '') + dh + ' kJ</b></div>';
  }
  function cur() { return MISSIONS.filter(function (m) { return m.id === mb.active(); })[0]; }
  function stars() { return wrong <= 1 ? 3 : wrong <= 3 ? 2 : 1; }
  function finishIfDone() { if (mb.allCore() && !won) { won = true; MKCH.win(stars()); } else { var n = mb.next(); if (n) mb.pick(n); } }
  function clear(id, msg) { if (!mb.isDone(id)) { mb.done(id); if (id === 'm5') MKCH.expert(); } U.say(sayBox, 'v', msg); finishIfDone(); }
  function checkBalance() {
    var m = cur(), rx = RX[st.rx];
    if (!m || m.kind !== 'balance') { U.say(sayBox, 'n', balanced(rx) ? 'Balanced.' : 'Not balanced yet.'); return; }
    if (st.rx !== m.rx) { U.say(sayBox, 'v', 'This order uses ' + RX[m.rx].name + '. Switch the reaction.'); return; }
    if (!balanced(rx)) { wrong++; var c = counts(rx); U.say(sayBox, 'v', 'Not balanced: ' + Object.keys(c.L).concat(Object.keys(c.R)).filter(function (e, i, a) { return a.indexOf(e) === i && (c.L[e] || 0) !== (c.R[e] || 0); }).map(function (e) { return e + ' ' + (c.L[e] || 0) + ' vs ' + (c.R[e] || 0); }).join(', ') + '. Change coefficients, never subscripts.'); return; }
    var g = st.co.reduce(function (a, b) { return gcd(a, b); });
    if (g !== 1) { wrong++; U.say(sayBox, 'v', 'Balanced, but not in the smallest whole numbers. Divide every coefficient by ' + g + '.'); return; }
    clear(m.id, 'Balanced: ' + eqText(rx) + '. Every atom on the left appears on the right.');
  }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function checkLedger() {
    var m = cur(), rx = RX[st.rx];
    if (!m || m.kind !== 'ledger') { U.say(sayBox, 'n', 'Pick a ledger order first (M3, M4 or M5).'); return; }
    if (st.rx !== m.rx) { U.say(sayBox, 'v', 'This order uses ' + RX[m.rx].name + '. Switch the reaction.'); return; }
    var bOk = rx.broken.every(function (b, i) { return st.cb[i] === b[1]; }), mOk = rx.made.every(function (b, i) { return st.cm[i] === b[1]; });
    if (!bOk || !mOk) { wrong++; U.say(sayBox, 'v', 'Count the bonds in the balanced equation. ' + (!bOk ? 'Check the bonds broken on the left.' : 'Check the bonds made on the right.')); return; }
    var dh = dH(rx), sign = dh < 0 ? 'exo' : 'endo';
    if (!st.guess) { U.say(sayBox, 'n', 'Predict first: does it give out heat or take it in?'); return; }
    if (st.guess !== sign) { wrong++; U.say(sayBox, 'v', 'The ledger gives ΔH ≈ ' + dh + ' kJ. ' + (dh < 0 ? 'Negative: it gives out heat.' : 'Positive: it takes in heat.')); return; }
    clear(m.id, 'Broken ' + sum(rx.broken) + ' kJ, made ' + sum(rx.made) + ' kJ: ΔH ≈ ' + dh + ' kJ. ' + (dh < 0 ? 'The bonds made are stronger than the bonds broken, so the difference comes out as heat.' : 'Endothermic.'));
  }
  reset(); mb.pick('m1');
  window.MK_TOY_LEDGER = {
    state: function () { return { rx: st.rx, co: st.co.slice(), cb: st.cb.slice(), cm: st.cm.slice(), guess: st.guess, active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    setCo: function (arr) { st.co = arr.slice(); paint(); },
    solve: function (id) {
      var m = MISSIONS.filter(function (x) { return x.id === (id || mb.active()); })[0]; mb.pick(m.id);
      var rx = RX[m.rx];
      st.co = rx.ans.slice();
      if (m.kind === 'balance') { paint(); checkBalance(); }
      else { st.cb = rx.broken.map(function (b) { return b[1]; }); st.cm = rx.made.map(function (b) { return b[1]; }); st.guess = dH(rx) < 0 ? 'exo' : 'endo'; paint(); checkLedger(); }
    },
    fail: function () { mb.pick('m1'); rxRow.set('hcl'); st.co = [1, 1, 1]; paint(); checkBalance(); }
  };
  MK_QZ.push({ id: 'bond-ledger', tab: 'toy', title: 'BOND LEDGER', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) { return { id: m.id, label: m.label, steps: m.steps, hook: 'MK_TOY_LEDGER', call: 'solve' }; }) });
})();
