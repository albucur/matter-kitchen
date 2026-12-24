/* IV.2 BENCH RUN · HEATING CURVE. Heat 500 g of ice from −10 °C toward steam. Slopes: q = m c ΔT; flats: q = m L,
   with c(ice) = 2.09, c(water) = 4.184 J/(g·°C), Lf = 334 J/g, Lv = 2257 J/g. The player works out the heat for each
   segment and adds it; the curve and the state of the sample follow the model. */
(function () {
  var U = MKCH, H = MK_CH4_HEAT, root = document.getElementById('toy-root');
  var MASS = 500;
  var SEG = [
    { name: 'Warm the ice from −10 °C to 0 °C', q: MASS * H.cIce * 10, kind: 'slope' },
    { name: 'Melt the ice at 0 °C', q: MASS * H.Lf, kind: 'flat' },
    { name: 'Warm the water from 0 °C to 100 °C', q: MASS * H.cWater * 100, kind: 'slope' },
    { name: 'Boil the water at 100 °C', q: MASS * H.Lv, kind: 'flat' }
  ];
  var TOTAL = SEG.reduce(function (t, s) { return t + s.q; }, 0);
  var MISSIONS = [
    { id: 'm1', label: 'M1', seg: 0, text: 'Work out the heat to <b>warm 500 g of ice from −10 °C to 0 °C</b>, enter it in joules and add it.', steps: ['q = 500 × 2.09 × 10 = 10,450 J', 'ADD THE HEAT'] },
    { id: 'm2', label: 'M2', seg: 1, text: 'Work out the heat to <b>melt the ice at 0 °C</b> and add it. Watch the flat step.', steps: ['q = 500 × 334 = 167,000 J', 'ADD THE HEAT'] },
    { id: 'm3', label: 'M3', seg: 2, text: 'Work out the heat to <b>warm the water from 0 °C to 100 °C</b> and add it.', steps: ['q = 500 × 4.184 × 100 = 209,200 J', 'ADD THE HEAT'] },
    { id: 'm4', label: 'M4', seg: 3, text: 'Work out the heat to <b>boil the water at 100 °C</b> and add it. Close the floating-ice case on the way.', steps: ['q = 500 × 2257 = 1,128,500 J', 'ADD THE HEAT'] },
    { id: 'm5', label: 'M5', bonus: true, seg: -1, text: 'BONUS: enter the <b>total heat</b> to turn 500 g of ice at −10 °C into steam at 100 °C, in kilojoules.', steps: ['Total 1,515,150 J = 1,515.15 kJ', 'ADD THE HEAT'] }
  ];
  var st = { added: 0, stage: 0 }, wrong = 0, mb, won = false;
  root.innerHTML = '<div class="mk-toy"><div class="mk-stage"><svg viewBox="0 0 600 380" class="mk-svg2" role="img" aria-label="Heating curve of water: temperature against heat added"></svg>' +
    '<div class="mk-legend"><span><i style="background:#5AA2E8"></i>ice</span><span><i style="background:#4FD1B5"></i>liquid water</span><span><i style="background:#E5A93B"></i>steam</span></div>' +
    '<div class="mk-ro2" aria-live="polite"></div></div><div class="mk-controls"></div></div><div class="mk-say-box" aria-live="polite"></div><div id="toy-result" hidden></div>';
  var svg = root.querySelector('svg'), ctl = root.querySelector('.mk-controls'), sayBox = root.querySelector('.mk-say-box'), ro = root.querySelector('.mk-ro2');
  var qin = U.entry({ label: 'Heat to add (J, or kJ for the bonus)', step: 100 });
  ctl.appendChild(qin);
  ctl.appendChild(U.button('ADD THE HEAT', 'mk-btn-hot', function () { judge(); }));
  ctl.appendChild(U.button('RESET THE SAMPLE', '', function () { st.added = 0; st.stage = 0; paint(); }));
  mb = U.missions(root.querySelector('.mk-toy'), MISSIONS, function (id) { var m = MISSIONS.filter(function (x) { return x.id === id; })[0]; U.say(sayBox, 'n', 'ORDER ' + m.label + ': ' + m.text); });

  // state at a given added heat: returns {T, state, frac}
  function stateAt(q) {
    var c = 0;
    if (q < SEG[0].q) return { T: -10 + 10 * q / SEG[0].q, state: 'ice' };
    c += SEG[0].q; if (q < c + SEG[1].q) return { T: 0, state: 'ice melting' };
    c += SEG[1].q; if (q < c + SEG[2].q) return { T: 100 * (q - c) / SEG[2].q, state: 'liquid water' };
    c += SEG[2].q; if (q < c + SEG[3].q) return { T: 100, state: 'water boiling' };
    return { T: 100, state: 'steam' };
  }
  function X(q) { return 80 + 480 * q / TOTAL; }
  function Y(T) { return 320 - (T + 20) * 260 / 140; }
  function paint() {
    var s = '';
    s += '<line x1="80" y1="320" x2="575" y2="320" stroke="#99B3B8" stroke-width="2"/><line x1="80" y1="30" x2="80" y2="320" stroke="#99B3B8" stroke-width="2"/>';
    [-10, 0, 50, 100].forEach(function (T) { s += '<line x1="74" y1="' + Y(T) + '" x2="80" y2="' + Y(T) + '" stroke="#99B3B8" stroke-width="2"/><text x="68" y="' + (Y(T) + 7) + '" text-anchor="end" font-size="20" fill="#99B3B8">' + T + '</text>'; });
    s += '<text x="20" y="24" font-size="20" fill="#99B3B8">°C</text><text x="560" y="352" text-anchor="end" font-size="20" fill="#99B3B8">heat added (kJ) →</text>';
    var pts = [[0, -10]], c = 0;
    c += SEG[0].q; pts.push([c, 0]); c += SEG[1].q; pts.push([c, 0]); c += SEG[2].q; pts.push([c, 100]); c += SEG[3].q; pts.push([c, 100]);
    s += '<polyline points="' + pts.map(function (p) { return X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1); }).join(' ') + '" fill="none" stroke="#2B4956" stroke-width="4"/>';
    // traced part
    var tr = [], qq = Math.min(st.added, TOTAL);
    for (var k = 0; k <= 80; k++) { var q = qq * k / 80; tr.push(X(q).toFixed(1) + ',' + Y(stateAt(q).T).toFixed(1)); }
    s += '<polyline points="' + tr.join(' ') + '" fill="none" stroke="#E5A93B" stroke-width="5"/>';
    var cur = stateAt(qq);
    s += '<circle cx="' + X(qq).toFixed(1) + '" cy="' + Y(cur.T).toFixed(1) + '" r="9" fill="#F27430"/>';
    var col = cur.state === 'ice' ? '#5AA2E8' : cur.state === 'steam' ? '#E5A93B' : '#4FD1B5';
    s += '<text x="330" y="40" text-anchor="middle" font-size="26" font-weight="600" fill="' + col + '">' + cur.state + ' · ' + cur.T.toFixed(1) + ' °C</text>';
    svg.innerHTML = s;
    ro.innerHTML = '<div><span>Sample</span><b>500 g of water</b></div><div><span>Heat added</span><b>' + U.fmt(st.added / 1000, 2) + ' kJ</b></div>' +
      '<div><span>State</span><b>' + cur.state + '</b></div><div><span>Segments done</span><b>' + st.stage + ' of 4</b></div>';
  }
  function curM() { return MISSIONS.filter(function (m) { return m.id === mb.active(); })[0]; }
  function stars() { return wrong <= 1 ? 3 : wrong <= 3 ? 2 : 1; }
  function finishIfDone() { if (mb.allCore() && !won) { won = true; MKCH.win(stars()); } else { var n = mb.next(); if (n) mb.pick(n); } }
  function judge() {
    var m = curM(); if (!m) return;
    var v = qin.get();
    if (!isFinite(v)) { U.say(sayBox, 'n', 'Enter the heat first.'); return; }
    if (m.seg >= 0) {
      if (m.seg !== st.stage) { U.say(sayBox, 'n', st.stage >= 4 ? 'All four segments are done. Try the bonus order.' : 'Finish the segments in order: next is “' + SEG[st.stage].name + '” (order M' + (st.stage + 1) + ').'); return; }
      var want = SEG[m.seg].q;
      if (Math.abs(v - want) > want * 0.01) {
        wrong++;
        U.say(sayBox, 'v', Math.abs(v * 1000 - want) <= want * 0.01 ? 'That looks like kilojoules. Enter joules for this order.' : 'Not yet. ' + (SEG[m.seg].kind === 'flat' ? 'On a flat step use q = mL.' : 'On a slope use q = mcΔT.') + ' Check the mass, 500 g.');
        return;
      }
      st.added += want; st.stage++; paint();
      mb.done(m.id);
      U.say(sayBox, 'v', SEG[m.seg].name + ': ' + U.fmt(want, 0) + ' J. ' + (SEG[m.seg].kind === 'flat' ? 'The temperature stays flat while attractions between molecules are broken.' : 'The temperature climbs along the slope.') + (m.seg === 1 ? ' Ice floats because hydrogen bonds hold it in an open frame.' : ''));
      finishIfDone();
    } else {
      if (st.stage < 4) { U.say(sayBox, 'n', 'Finish the four segments first.'); return; }
      if (Math.abs(v - TOTAL / 1000) > 1.0 && Math.abs(v - TOTAL) > TOTAL * 0.001) { wrong++; U.say(sayBox, 'v', 'Add the four segments and convert to kilojoules.'); return; }
      mb.done(m.id); MKCH.expert();
      U.say(sayBox, 'v', 'Total: 10.45 + 167 + 209.2 + 1,128.5 = 1,515.15 kJ. Boiling takes the biggest share by far.');
      finishIfDone();
    }
  }
  paint(); mb.pick('m1');
  window.MK_TOY_HEATCURVE = {
    state: function () { return { added: st.added, stage: st.stage, active: mb.active(), done: MISSIONS.map(function (m) { return mb.isDone(m.id); }) }; },
    solve: function (id) { var m = MISSIONS.filter(function (x) { return x.id === (id || mb.active()); })[0]; mb.pick(m.id); if (m.seg >= 0) { while (st.stage < m.seg) { st.added += SEG[st.stage].q; st.stage++; } } qin.set(String(m.seg >= 0 ? SEG[m.seg].q : TOTAL / 1000)); judge(); },
    fail: function () { var m = curM() || MISSIONS[0]; mb.pick(m.id); qin.set('1'); judge(); }
  };
  MK_QZ.push({ id: 'heating-curve', tab: 'toy', title: 'HEATING CURVE', active: function () { return mb.active(); }, missions: MISSIONS.map(function (m) { return { id: m.id, label: m.label, steps: m.steps, hook: 'MK_TOY_HEATCURVE', call: 'solve' }; }) });
})();
