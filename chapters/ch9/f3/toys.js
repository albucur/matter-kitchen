/* IX.3 BENCH RUN · CHAIN LOOM. Tune monomer, chain length, alignment, and cross-links (trend model). */
(function () {
  MKBench.run({
    id: 'chain-loom', title: 'CHAIN LOOM', hook: 'MK_TOY_LOOM', aria: 'Chain loom: adjust monomer, chain length, alignment and cross-links for rope strength and stretch',
    start: { mono: 'pe', n: 500, align: 30, xl: 0 },
    legend: [['#4FD1B5', 'aligned chains'], ['#E5C06A', 'H-bond / cross-link'], ['#F27430', 'brittle warning']],
    controls: [
      { key: 'mono', type: 'seg', label: 'Monomer family', items: [['pe', 'Polyethylene'], ['nylon', 'Nylon 6,6'], ['aramid', 'Aramid']] },
      { key: 'n', type: 'slider', label: 'Chain length n (repeat units)', min: 100, max: 2000, step: 100, digits: 0 },
      { key: 'align', type: 'slider', label: 'Fibre alignment (%)', min: 0, max: 100, step: 10, digits: 0 },
      { key: 'xl', type: 'slider', label: 'Cross-link density (0 to 5)', min: 0, max: 5, step: 1, digits: 0 },
      { key: 'ans', type: 'entry', label: 'Numeric answer (when asked)', step: 10, digits: 0 }
    ],
    draw: function (s) {
      var p = window.MK_CH9_MODEL.polymer(s.mono, s.n, s.align, s.xl);
      var pass = p.strength >= 450 && p.stretch <= 18 && !p.brittle;
      var col = p.brittle ? '#F27430' : (pass ? '#4FD1B5' : '#E5C06A');
      var out = '<rect x="16" y="48" width="568" height="316" rx="14" fill="#0B181E" stroke="' + col + '" stroke-width="3"/>';
      out += '<text x="300" y="84" font-size="23" font-weight="700" fill="' + col + '" text-anchor="middle">' + p.mono.name + ' (' + p.mono.type + ' · Trend Model)</text>';
      var wav = Math.round((100 - s.align) * 0.28);
      for (var i = 0; i < 4; i++) {
        var y = 128 + i * 34;
        out += '<path d="M70,' + y + ' Q185,' + (y - wav) + ' 300,' + y + ' T530,' + y + '" fill="none" stroke="' + (s.mono === 'aramid' ? '#E5C06A' : (s.mono === 'nylon' ? '#4FD1B5' : '#9FC4CC')) + '" stroke-width="6"/>';
      }
      for (var k = 0; k < s.xl; k++) {
        var x = 140 + k * 80;
        out += '<line x1="' + x + '" y1="128" x2="' + x + '" y2="230" stroke="#F27430" stroke-width="4" stroke-dasharray="6 4"/>';
      }
      out += '<text x="300" y="286" font-size="24" font-weight="700" fill="' + col + '" text-anchor="middle">Load: ' + Math.round(p.strength) + ' MPa · Stretch: ' + p.stretch.toFixed(1) + '%</text>';
      out += '<text x="300" y="324" font-size="22" font-weight="700" fill="#ECF2F0" text-anchor="middle">M = ' + Math.round(p.M).toLocaleString() + ' g/mol · ' + (p.brittle ? 'BRITTLE!' : (pass ? 'ROPE SPEC PASSED' : 'Need ≥450 MPa & ≤18%')) + '</text>';
      return out;
    },
    readout: function (s) {
      var p = window.MK_CH9_MODEL.polymer(s.mono, s.n, s.align, s.xl);
      return [['Molar mass M', Math.round(p.M) + ' g/mol'], ['Strength (trend)', Math.round(p.strength) + ' MPa'], ['Stretch', p.stretch.toFixed(1) + '%'], ['State', p.brittle ? 'Brittle' : 'Tough']];
    },
    missions: [
      { id: 'm1', label: 'M1', text: 'Build <b>Polyethylene</b> with <b>n = 1000</b> and read its molar mass.', steps: ['Monomer = Polyethylene', 'Set n = 1000', 'CHECK'], check: function (s) { return s.mono === 'pe' && s.n === 1000; }, set: { mono: 'pe', n: 1000 }, bad: { mono: 'pe', n: 500 }, no: 'Select Polyethylene and set n = 1000.', yes: '1000 × 28.05 = 28,050 g/mol.' },
      { id: 'm2', label: 'M2', text: 'Switch to <b>Nylon 6,6</b> and align chains to at least <b>80%</b> with <b>0 cross-links</b>.', steps: ['Monomer = Nylon 6,6', 'Alignment ≥ 80%, Cross-links = 0', 'CHECK'], check: function (s) { return s.mono === 'nylon' && s.align >= 80 && s.xl === 0; }, set: { mono: 'nylon', align: 90, xl: 0 }, bad: { mono: 'nylon', align: 30, xl: 0 }, no: 'Use Nylon 6,6, alignment ≥ 80%, cross-links = 0.', yes: 'Aligned amide H-bonds multiply strength while staying tough.' },
      { id: 'm3', label: 'M3', text: 'Meet the harbour <b>Rope Spec</b>: strength ≥ 450 MPa, stretch ≤ 18%, and NOT brittle.', steps: ['Try Aramid or high-n aligned Nylon', 'Keep cross-links low so it stays non-brittle', 'CHECK'], check: function (s) { var p = window.MK_CH9_MODEL.polymer(s.mono, s.n, s.align, s.xl); return p.strength >= 450 && p.stretch <= 18 && !p.brittle; }, set: { mono: 'aramid', n: 1000, align: 90, xl: 0 }, bad: { mono: 'pe', n: 500, align: 30, xl: 0 }, no: 'Need ≥ 450 MPa, ≤ 18% stretch, and not brittle.', yes: 'Harbour rope spec passed!' },
      { id: 'm4', label: 'M4', text: 'Enter the molar mass (g/mol) of a <b>1000-unit polyethylene</b> chain (monomer 28.05 g/mol).', steps: ['1000 × 28.05 = 28050', 'Enter 28050', 'CHECK'], want: 28050, tol: 10, no: 'Multiply 1000 by 28.05 g/mol.', yes: 'M = 28,050 g/mol.' },
      { id: 'm5', label: 'M5', bonus: true, text: 'Enter the molar mass (g/mol) of a <b>500-unit Nylon 6,6</b> chain (repeat unit 226.32 g/mol).', steps: ['500 × 226.32 = 113160', 'Enter 113160', 'CHECK'], want: 113160, tol: 20, no: 'Multiply 500 by 226.32 g/mol.', yes: 'M = 113,160 g/mol.' }
    ]
  });
})();
