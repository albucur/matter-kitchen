/* VI.1 BENCH RUN · COLLISION CHAMBER. Rate relative to 1.00 mol/L, 300 K, one lump: conc x area x exp(-Ea/R (1/T - 1/300)). */
(function () {
  var U = MKCH, C = MK_CH6_COLL, R = MK_CH6_R;
  function rel(s) { return s.c * s.area * Math.exp(-C.Ea / R * (1 / s.T - 1 / 300)); }
  function hits(T) { return C.p * C.hits * Math.exp(-C.Ea / (R * T)); }
  MKBench.run({
    id: 'collision-chamber', title: 'COLLISION CHAMBER', hook: 'MK_TOY_COLLIDE', aria: 'Collision chamber: particles in a box with successful hits marked',
    start: { c: 1, T: 300, area: 1 },
    legend: [['#4f8fd6', 'nitrogen'], ['#e8eef0', 'hydrogen'], ['#F27430', 'successful hit']],
    controls: [
      { key: 'c', type: 'slider', label: 'Concentration', min: 0.5, max: 4, step: 0.5, digits: 1, unit: 'mol/L' },
      { key: 'T', type: 'slider', label: 'Temperature', min: 280, max: 340, step: 5, digits: 0, unit: 'K' },
      { key: 'area', type: 'slider', label: 'Surface area, times one lump', min: 1, max: 10, step: 1, digits: 0, unit: '×' },
      { key: 'ans', type: 'entry', label: 'Your answer', step: 0.1, digits: 2 }
    ],
    draw: function (s) {
      var out = '<rect x="30" y="50" width="540" height="300" rx="14" fill="#10262d" stroke="#E5A93B" stroke-width="3"/>', n = Math.round(14 * s.c), i;
      for (i = 0; i < n; i++) { var x = 55 + (i * 97) % 490, y = 75 + (i * 61) % 250, len = 8 + (s.T - 280) / 3; out += '<path d="M' + x + ' ' + y + 'l-' + len + ' 6" stroke="#99B3B8" stroke-width="2"/><circle cx="' + x + '" cy="' + y + '" r="' + (i % 4 ? 7 : 11) + '" fill="' + (i % 4 ? '#e8eef0' : '#4f8fd6') + '"/>'; }
      var w = Math.min(12, Math.round(rel(s)));
      for (i = 0; i < w; i++) out += '<circle cx="' + (80 + (i * 137) % 440) + '" cy="' + (100 + (i * 79) % 220) + '" r="16" fill="none" stroke="#F27430" stroke-width="4"/>';
      return out + '<text x="30" y="34" font-size="24" font-weight="600" fill="#E2C275">rate × ' + U.fmt(rel(s), 2) + ' of the starting rate</text>';
    },
    readout: function (s) { return [['Rate, relative', U.fmt(rel(s), 2) + ' ×'], ['Working hits per 10 billion', U.fmt(hits(s.T), 2)], ['Model barrier', '50 kJ/mol, 1 facing in 5']]; },
    missions: [
      { id: 'm1', label: 'M1', text: 'Double the concentration to <b>2.0 mol/L</b> at 300 K, one lump. By what factor does the rate change?', steps: ['Concentration 2.0', 'Read the rate', 'Enter the factor', 'CHECK'], need: { c: 2, T: 300, area: 1 }, setup: 'Set 2.0 mol/L, 300 K, area 1 first.', want: 2, tol: 0.01, no: 'Not yet. In this chamber, rate is proportional to concentration.', yes: 'Twice the crowding, twice the hits.' },
      { id: 'm2', label: 'M2', text: 'Go from 300 K to <b>310 K</b> at 1.0 mol/L. By what factor does the rate change?', steps: ['Temperature 310 K', 'Enter the factor', 'CHECK'], need: { c: 1, T: 310, area: 1 }, setup: 'Set 1.0 mol/L, 310 K, area 1 first.', want: 1.909, tol: 0.02, no: 'Not yet. Read the relative rate after warming.', yes: 'Ten degrees nearly doubles it with a 50 kJ/mol barrier.' },
      { id: 'm3', label: 'M3', text: 'At <b>300 K</b>, of 10 billion collisions, about how many succeed?', steps: ['Temperature 300 K', 'Read working hits', 'CHECK'], need: { T: 300 }, setup: 'Set 300 K first.', want: 3.93, tol: 0.06, no: 'Not yet. Read the working hits per 10 billion.', yes: 'About 4 in 10 billion. Collisions are cheap; successes are not.' },
      { id: 'm4', label: 'M4', text: 'A 1 cm lump is ground into 1 mm cubes. Set the area slider and enter how many times more surface there is.', steps: ['1000 cubes of 1 mm', 'Each has 6 mm²', 'Compare with 600 mm²', 'CHECK'], need: { area: 10 }, setup: 'Set the area slider to the factor first: compare 1000 × 6 mm² with 600 mm².', want: 10, tol: 0.01, no: 'Not yet. 1000 small cubes × 6 mm² ÷ 600 mm².', yes: 'Ten times the surface: powder beats lump.' },
      { id: 'm5', label: 'M5', text: 'Make the rate at least <b>8 times</b> the start without going above 320 K.', steps: ['Keep T ≤ 320 K', 'Raise concentration or area', 'CHECK'], check: function (s) { return s.T <= 320 && rel(s) >= 8; }, set: { c: 4, T: 320, area: 1 }, bad: { c: 1, T: 300, area: 1 }, no: 'Not yet: reach 8 × with T no higher than 320 K.', yes: 'Levers multiply.' }
    ]
  });
})();
