/* V.5 BENCH RUN · FURNACE. Temperature, air and carbon sliders over a live Ellingham-style chart.
   Simple model: for Fe2O3 + 3 C -> 2 Fe + 3 CO, dG = dH - T dS with dH = 493 kJ and dS = 543 J/K, so the lines cross
   near 910 K. Carbon content sets the iron-carbon band (pure iron, steels, cast iron). Screen only. */
(function () {
  var U = MKCH, SM = MK_CH5_SMELT, BANDS = MK_CH5_STEEL, root = document.getElementById('toy-root');
  var MISSIONS = [
    { id: 'm1', label: 'M1', text: 'At <b>25 °C</b> (the shelf), give ΔG for Fe₂O₃ + 3 C → 2 Fe + 3 CO, in kJ.', steps: ['Temperature 25 °C', 'ΔG = ΔH − T ΔS', 'CHECK'], kind: 'G', T: 25 },
    { id: 'm2', label: 'M2', text: 'Give the <b>crossover temperature</b> in kelvin, where ΔG = 0.', steps: ['T = ΔH ÷ ΔS', 'CHECK'], kind: 'crossK' },
    { id: 'm3', label: 'M3', text: 'Set the furnace <b>above the crossover</b> with air on, then say who holds the oxygen.', steps: ['Temperature above 910 K', 'Air on', 'Carbon', 'CHECK'], kind: 'above' },
    { id: 'm4', label: 'M4', text: 'Set the <b>carbon</b> for a tough nail or beam: mild steel.', steps: ['Carbon in the mild steel band', 'CHECK'], kind: 'band', band: 'mild steel' },
    { id: 'm5', label: 'M5', text: 'Set the <b>carbon</b> for a blade that holds an edge: medium steel.', steps: ['Carbon in the medium steel band', 'CHECK'], kind: 'band', band: 'medium steel' },
    { id: 'm6', label: 'M6', bonus: true, text: 'BONUS: give the crossover in <b>°C</b>.', steps: ['K to °C', 'CHECK'], kind: 'crossC' }
  ];
  var st = { T: 25, air: true, carbon: 0.01, holder: null }, wrong = 0, mb, won = false;
  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 600 380" class="mk-svg2" role="img" aria-label="Furnace with a live Ellingham chart"></svg>' +
    '<div class="mk-legend"><span><i style="background:#F27430"></i>iron oxide line</span><span><i style="background:#4FD1B5"></i>carbon monoxide line</span></div>' +
    '<div class="mk-ro2" aria-live="polite"></div></div><div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), ro = root.querySelector('.mk-ro2');
  var tS = U.slider({ label: 'Furnace temperature', min: 0, max: 1600, step: 5, value: 25, digits: 0, unit: '°C', onInput: function (v) { st.T = v; paint(); } });
  var airT = U.toggle({ label: 'Air blast on', on: true, onChange: function (v) { st.air = v; paint(); } });
  var cS = U.slider({ label: 'Carbon in the iron', min: 0, max: 4.5, step: 0.01, value: 0.01, digits: 2, unit: '%', onInput: function (v) { st.carbon = v; paint(); } });
  ctl.appendChild(tS); ctl.appendChild(airT); ctl.appendChild(cS);
  var hold = U.seg({ label: 'Above the crossover, who takes the oxygen?', items: [['carbon', 'Carbon'], ['iron', 'Iron']], value: null, onChange: function (v) { st.holder = v; } });
  ctl.appendChild(hold);
  var ans = U.entry({ label: 'Your answer (M1, M2, bonus)', step: 0.1 });
  ctl.appendChild(ans);
  ctl.appendChild(U.button('CHECK', 'mk-btn-hot', function () { judge(); }));
  mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) { var m = MISSIONS.filter(function (x) { return x.id === id; })[0]; U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text); paint(); });

  function dG(Tc) { return SM.dH - (Tc + 273.15) * SM.dS / 1000; }
  function crossK() { return SM.dH * 1000 / SM.dS; }
  function band(c) { for (var i = 0; i < BANDS.length; i++) if (c <= BANDS[i].max) return BANDS[i]; return BANDS[BANDS.length - 1]; }
  function paint() {
    var TK = st.T + 273.15, hot = TK > crossK();
    var s = '<text x="20" y="34" font-size="26" font-weight="600" fill="#E2C275">FURNACE · ' + st.T + ' °C</text>';
    // furnace
    s += '<path d="M40 330 L55 110 L135 110 L150 330 Z" fill="#3b3a36" stroke="#E5A93B" stroke-width="3"/><path d="M75 330 L75 280 Q95 255 115 280 L115 330 Z" fill="' + (st.air && st.T > 300 ? '#F27430' : '#16191b') + '"/>';
    if (st.air && st.T > 300) s += '<ellipse cx="95" cy="290" rx="50" ry="40" fill="#F27430" opacity=".25"/>';
    // chart
    var x0 = 220, y0 = 320, x1 = 580, y1 = 60;
    s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x1 + '" y2="' + y0 + '" stroke="#99B3B8" stroke-width="2"/><line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + y1 + '" stroke="#99B3B8" stroke-width="2"/>';
    s += '<text x="' + x1 + '" y="' + (y0 + 26) + '" font-size="20" fill="#99B3B8" text-anchor="end">temperature (K)</text>';
    function X(K) { return x0 + (K - 200) / 1800 * (x1 - x0); }
    // lines in "dG of oxide formation" style: iron line rises gently, CO line falls; plotted so they cross at crossK
    function Yfe(K) { return 200 - (K - 200) * 0.035; }
    function Yco(K) { return Yfe(crossK()) - (crossK() - K) * 0.12; }
    s += '<line x1="' + X(200) + '" y1="' + Yfe(200) + '" x2="' + X(2000) + '" y2="' + Yfe(2000) + '" stroke="#F27430" stroke-width="4"/>';
    s += '<line x1="' + X(200) + '" y1="' + Yco(200) + '" x2="' + X(2000) + '" y2="' + Yco(2000) + '" stroke="#4FD1B5" stroke-width="4"/>';
    s += '<circle cx="' + X(crossK()) + '" cy="' + Yfe(crossK()) + '" r="7" fill="#E2C275"/>';
    var xm = Math.max(x0, Math.min(x1, X(TK)));
    s += '<line x1="' + xm + '" y1="' + y1 + '" x2="' + xm + '" y2="' + y0 + '" stroke="#ECF2F0" stroke-width="2" stroke-dasharray="6 6"/>';
    s += '<text x="' + (x0 + 10) + '" y="' + (y1 - 10) + '" font-size="20" fill="#99B3B8">ΔG per mol O₂</text>';
    svg.innerHTML = s;
    var b = band(st.carbon);
    ro.innerHTML = '<div><span>Temperature</span><b>' + st.T + ' °C = ' + U.fmt(TK, 0) + ' K</b></div><div><span>ΔG of smelting</span><b>' + U.fmt(dG(st.T), 1) + ' kJ · ' + (hot ? 'carbon can take the oxygen' : 'iron holds the oxygen') + '</b></div>' +
      '<div><span>Carbon</span><b>' + U.fmt(st.carbon, 2) + '% · ' + b.name + '</b></div><div><span>Air</span><b>' + (st.air ? 'on' : 'off') + '</b></div>';
  }
  function cur() { return MISSIONS.filter(function (m) { return m.id === mb.active(); })[0]; }
  function stars() { return wrong <= 1 ? 3 : wrong <= 3 ? 2 : 1; }
  function finishIfDone() { if (mb.allCore() && !won) { won = true; MKCH.win(stars()); } else { var n = mb.next(); if (n) mb.pick(n); } }
  function judge() {
    var o = cur(); if (!o) return;
    var v = ans.get(), good = false, msg = '';
    if (o.kind === 'G') {
      if (Math.abs(st.T - 25) > 2.5) { U.say(sayBox, 'n', 'Set the temperature to 25 °C.'); return; }
      good = isFinite(v) && Math.abs(v - dG(25)) <= 2; msg = 'Not yet. ΔG = 493 − T × 0.543, with T in kelvin.';
    } else if (o.kind === 'crossK') { good = isFinite(v) && Math.abs(v - crossK()) <= 5; msg = 'Not yet. T = ΔH ÷ ΔS = 493,000 J ÷ 543 J/K.'; }
    else if (o.kind === 'crossC') { good = isFinite(v) && Math.abs(v - (crossK() - 273.15)) <= 5; msg = 'Not yet. Change 910 K to °C.'; }
    else if (o.kind === 'above') {
      if (st.T + 273.15 <= crossK()) { U.say(sayBox, 'n', 'Heat the furnace above the crossover, about 635 °C.'); return; }
      if (!st.air) { U.say(sayBox, 'n', 'Turn the air blast on.'); return; }
      good = st.holder === 'carbon'; msg = 'Above the crossover the carbon monoxide line is lower: carbon takes the oxygen.';
    } else if (o.kind === 'band') { good = band(st.carbon).name === o.band; msg = 'Not yet. ' + (o.band === 'mild steel' ? 'Mild steel has about 0.05% to 0.3% carbon.' : 'Medium steel for blades has about 0.3% to 0.6% carbon.'); }
    if (!good) { wrong++; U.say(sayBox, 'v', msg); return; }
    if (mb.isDone(o.id)) { U.say(sayBox, 'n', 'Already cleared.'); return; }
    mb.done(o.id); if (o.bonus) MKCH.expert();
    U.say(sayBox, 'v', { G: 'ΔG at 25 °C ≈ +' + U.fmt(dG(25), 1) + ' kJ: not favoured on the shelf.', crossK: 'Crossover ≈ ' + U.fmt(crossK(), 0) + ' K.', crossC: 'About ' + U.fmt(crossK() - 273.15, 0) + ' °C.',
      above: 'Carbon takes the oxygen above the crossing.', band: 'Carbon ' + U.fmt(st.carbon, 2) + '%: ' + band(st.carbon).name + ', ' + band(st.carbon).use + '.' }[o.kind]);
    finishIfDone();
  }
  paint(); mb.pick('m1');
  window.MK_TOY_FURNACE = {
    state: function () { return { T: st.T, air: st.air, carbon: st.carbon, active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    dG: dG, crossK: crossK, band: function (c) { return band(c).name; },
    solve: function (id) {
      var o = MISSIONS.filter(function (x) { return x.id === (id || mb.active()); })[0]; mb.pick(o.id);
      if (o.kind === 'G') { tS.set(25); st.T = 25; ans.set(dG(25).toFixed(1)); }
      else if (o.kind === 'crossK') ans.set(crossK().toFixed(0));
      else if (o.kind === 'crossC') ans.set((crossK() - 273.15).toFixed(0));
      else if (o.kind === 'above') { tS.set(900); st.T = 900; airT.set(true); st.air = true; st.holder = 'carbon'; hold.set('carbon'); }
      else if (o.kind === 'band') { var c = o.band === 'mild steel' ? 0.15 : 0.45; cS.set(c); st.carbon = c; }
      paint(); judge();
    },
    fail: function () { var o = cur() || MISSIONS[0]; mb.pick(o.id); ans.set('-9999'); st.holder = 'iron'; hold.set('iron'); if (o.kind === 'above') { tS.set(100); st.T = 100; } if (o.kind === 'band') { cS.set(4); st.carbon = 4; } paint(); judge(); }
  };
  MK_QZ.push({ id: 'furnace', tab: 'toy', title: 'FURNACE', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) { return { id: m.id, label: m.label, steps: m.steps, hook: 'MK_TOY_FURNACE', call: 'solve' }; }) });
})();
