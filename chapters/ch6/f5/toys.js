/* VI.5 BENCH RUN · PLANT BOARD. Equilibrium fit plus a rate factor and a recycle loop (model in ch6-data.js). */
(function () {
  var U = MKCH, M = MK_CH6_MODEL;
  function m(s) { return M.plant(s.T, s.P, s.r / 100); }
  function pct(x) { return U.fmt(100 * x, 1) + '%'; }
  function at(T, P, r) { return { T: T, P: P, r: r }; }
  MKBench.run({
    id: 'plant-board', title: 'PLANT BOARD', hook: 'MK_TOY_PLANT', aria: 'Plant flow diagram: compressor, catalyst bed, cooler and recycle loop',
    start: { T: 650, P: 100, r: 0 },
    controls: [
      { key: 'T', type: 'slider', label: 'Temperature', min: 600, max: 850, step: 10, digits: 0, unit: 'K' },
      { key: 'P', type: 'slider', label: 'Pressure', min: 50, max: 300, step: 10, digits: 0, unit: 'atm' },
      { key: 'r', type: 'slider', label: 'Unused gas recycled', min: 0, max: 98, step: 1, digits: 0, unit: '%' },
      { key: 'ans', type: 'entry', label: 'Your answer', step: 0.1, digits: 1 }
    ],
    draw: function (s) {
      var x = m(s), box = function (bx, label) { return '<rect x="' + bx + '" y="150" width="140" height="90" rx="12" fill="#14333b" stroke="#E5A93B" stroke-width="3"/><text x="' + (bx + 70) + '" y="202" font-size="22" text-anchor="middle" fill="#ECF2F0">' + label + '</text>'; };
      var out = box(20, 'compressor') + box(230, 'iron bed') + box(440, 'cooler');
      out += '<path d="M160 195 H230 M370 195 H440" stroke="#99B3B8" stroke-width="8"/><path d="M510 150 V90 H90 V150" fill="none" stroke="#99B3B8" stroke-width="' + (2 + s.r / 12) + '" stroke-dasharray="14 8"/>';
      out += '<text x="300" y="76" font-size="22" text-anchor="middle" fill="#99B3B8">recycle ' + U.fmt(s.r, 0) + '%</text>';
      out += '<path d="M510 240 V300" stroke="#E2C275" stroke-width="8"/><text x="580" y="336" font-size="24" text-anchor="end" fill="#E2C275">NH₃ ' + U.fmt(x.tonnes, 1) + ' t</text>';
      return out + '<text x="20" y="36" font-size="24" font-weight="600" fill="#E2C275">N₂ + 3 H₂ ⇌ 2 NH₃</text>';
    },
    readout: function (s) { var x = m(s); return [['Yield at equilibrium', pct(x.yeq)], ['Yield per pass', pct(x.pass)], ['Feed used with recycle', pct(x.overall)], ['Fuel units (limit 60)', U.fmt(x.fuel, 1)]]; },
    missions: [
      { id: 'm1', label: 'M1', text: 'Run at <b>700 K, 200 atm</b>, no recycle. What is the yield <b>per pass</b> (%)?', steps: ['700 K', '200 atm', 'Recycle 0', 'CHECK'], need: at(700, 200, 0), setup: 'Set 700 K, 200 atm, 0% recycle.', want: 28.4, tol: 0.2, no: 'Not yet. Read the per-pass yield.', yes: 'A bit over a quarter per pass.' },
      { id: 'm2', label: 'M2', text: 'Raise to <b>800 K</b>. What does the <b>equilibrium</b> yield fall to (%)?', steps: ['800 K', 'Read the equilibrium yield', 'CHECK'], need: at(800, 200, 0), setup: 'Set 800 K, 200 atm, 0% recycle.', want: 24.5, tol: 0.2, no: 'Not yet. Read the yield at equilibrium.', yes: 'Faster, and less of it to be had.' },
      { id: 'm3', label: 'M3', text: 'Now go cold: <b>600 K</b>. What is the yield <b>per pass</b> (%)?', steps: ['600 K', 'Read the per-pass yield', 'CHECK'], need: at(600, 200, 0), setup: 'Set 600 K, 200 atm, 0% recycle.', want: 7.1, tol: 0.2, no: 'Not yet. Per pass, not equilibrium.', yes: 'High equilibrium yield, but too slow to reach it.' },
      { id: 'm4', label: 'M4', text: 'At 700 K, 200 atm, recycle <b>95%</b>. What share of the feed is used (%)?', steps: ['700 K', 'Recycle 95%', 'CHECK'], need: at(700, 200, 95), setup: 'Set 700 K, 200 atm, 95% recycle.', want: 88.8, tol: 0.3, no: 'Not yet. Read the feed used with recycle.', yes: 'Recycling turns a bit over a quarter into most of it.' },
      { id: 'm5', label: 'M5', text: 'How much heat for <b>4 mol of NH₃</b>? Give ΔH in kJ, with its sign.', steps: ['−92 kJ makes 2 mol', 'Double it', 'CHECK'], want: -184, tol: 0.5, no: 'Not yet. −92 kJ goes with 2 mol of NH₃.', yes: '−184 kJ.' }
    ]
  });
})();
