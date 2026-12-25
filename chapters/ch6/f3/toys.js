/* VI.3 BENCH RUN · CATALYST RACK. Two-path comparison at 700 K, same A: speed-up = exp((100 - Ea)/RT) x share of free sites. */
(function () {
  var U = MKCH, S = MK_CH6_SURF, M = MK_CH6_MODEL;
  function sp(s) { return M.speedup(S[s.surf].Ea, 700, s.poison / 100); }
  MKBench.run({
    id: 'catalyst-rack', title: 'CATALYST RACK', hook: 'MK_TOY_RACK', aria: 'Catalyst surface with molecules and blocked sites, beside the two energy paths',
    start: { surf: 'none', poison: 0 },
    legend: [['#4f8fd6', 'N on a site'], ['#d8c23a', 'sulfur poison'], ['#8b939a', 'surface atom']],
    controls: [
      { key: 'surf', type: 'seg', label: 'Surface', items: [['none', 'None'], ['iron', 'Promoted iron'], ['nickel', 'Nickel']] },
      { key: 'poison', type: 'slider', label: 'Sites blocked by sulfur', min: 0, max: 90, step: 10, digits: 0, unit: '%' },
      { key: 'ans', type: 'entry', label: 'Your answer', step: 1, digits: 1 }
    ],
    draw: function (s) {
      var out = '', i, blocked = Math.round(s.poison / 10);
      for (i = 0; i < 10; i++) {
        var x = 36 + i * 24;
        out += '<circle cx="' + x + '" cy="290" r="12" fill="' + (s.surf === 'none' ? '#2b3b40' : '#8b939a') + '"/>';
        if (s.surf !== 'none') out += '<circle cx="' + x + '" cy="266" r="9" fill="' + (i < blocked ? '#d8c23a' : '#4f8fd6') + '"/>';
      }
      var top = 260 - S[s.surf].Ea * 2;
      out += '<path d="M310 230 C360 230 370 60 420 60 C470 60 480 290 560 290" fill="none" stroke="#99B3B8" stroke-width="3" stroke-dasharray="8 8"/>';
      out += '<path d="M310 230 C360 230 370 ' + top + ' 420 ' + top + ' C470 ' + top + ' 480 290 560 290" fill="none" stroke="#E2C275" stroke-width="5"/>';
      out += '<text x="360" y="44" font-size="22" fill="#99B3B8">no catalyst: 100</text><text x="360" y="340" font-size="22" fill="#E2C275">this path: ' + S[s.surf].Ea + ' kJ/mol</text>';
      return out + '<text x="30" y="340" font-size="22" fill="#ECF2F0">' + S[s.surf].name + '</text>';
    },
    readout: function (s) { return [['Speed-up at 700 K', U.fmt(sp(s), sp(s) < 10 ? 2 : 0) + ' ×'], ['ΔH, start to finish', '−92 kJ (same on every path)'], ['K at 700 K', 'the same with or without']]; },
    missions: [
      { id: 'm1', label: 'M1', text: 'Put the reaction on <b>promoted iron</b>, no poison. How many times faster at 700 K?', steps: ['Promoted iron', 'Poison 0%', 'Enter the speed-up', 'CHECK'], need: { surf: 'iron', poison: 0 }, setup: 'Choose promoted iron with 0% blocked first.', want: 5384, tol: 120, no: 'Not yet. Read the speed-up: e^(50,000 ÷ (8.314 × 700)).', yes: 'About 5,000 times, by halving the hill.' },
      { id: 'm2', label: 'M2', text: 'With iron in place, what is <b>ΔH</b> for N₂ + 3 H₂ → 2 NH₃, in kJ?', steps: ['Compare start and finish', 'CHECK'], need: { surf: 'iron' }, setup: 'Choose promoted iron first.', want: -92, tol: 0.5, no: 'Not yet. The catalyst changes the path, not the start or finish.', yes: 'Still −92 kJ.' },
      { id: 'm3', label: 'M3', text: 'Sulfur blocks <b>90%</b> of the iron sites. What speed-up remains?', steps: ['Iron', 'Poison 90%', 'Enter the speed-up', 'CHECK'], need: { surf: 'iron', poison: 90 }, setup: 'Iron with 90% blocked.', want: 538, tol: 12, no: 'Not yet. Only a tenth of the sites are working.', yes: 'A tenth of the sites, a tenth of the rate.' },
      { id: 'm4', label: 'M4', text: 'K with catalyst ÷ K without, at the same temperature = ?', steps: ['Same ΔG', 'Same K', 'CHECK'], want: 1, tol: 0.001, no: 'Not yet. Forward and reverse are both sped up.', yes: 'Exactly 1. A catalyst does not change K.' },
      { id: 'm5', label: 'M5', text: 'With <b>30%</b> of sites blocked, pick a surface that is still at least <b>1,000 ×</b> faster.', steps: ['Poison 30%', 'Try surfaces', 'CHECK'], need: { poison: 30 }, setup: 'Set 30% blocked first.', check: function (s) { return sp(s) >= 1000; }, set: { surf: 'iron' }, bad: { surf: 'nickel' }, no: 'Not fast enough yet.', yes: 'Promoted iron holds up.' },
      { id: 'm6', label: 'M6', bonus: true, text: 'BONUS: what Eₐ (kJ/mol) gives exactly a <b>100 ×</b> speed-up over a 100 kJ/mol hill at 700 K?', steps: ['100 − RT ln 100', 'CHECK'], want: 73.2, tol: 0.4, no: 'Not yet. Eₐ = 100 − (8.314 × 700 × ln 100) ÷ 1000.', yes: 'About 73 kJ/mol.' }
    ]
  });
})();
