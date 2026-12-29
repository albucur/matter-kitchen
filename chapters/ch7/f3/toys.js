/* VII.3 BENCH RUN · LAMP JARS. Quadratic Ka solver with live conductivity lamp brightness. */
(function () {
  var U = MKCH, M = MK_CH7_MODEL;
  MKBench.run({
    id: 'lamp-jars', title: 'LAMP JARS', hook: 'MK_TOY_LAMPS', aria: 'Conductivity lamp over an acid jar showing ionisation and pH',
    start: { acid: 'hcl', c: 0.10 },
    legend: [['#FFE27A', 'lamp glow (ion count)'], ['#5AA2E8', 'intact HA molecules'], ['#F27430', 'free H⁺ ions']],
    controls: [
      { key: 'acid', type: 'seg', label: 'Acid in jar', items: [['hcl', 'HCl (strong)'], ['formic', 'Formic (Ka 1.8×10⁻⁴)'], ['acetic', 'Ethanoic (Ka 1.8×10⁻⁵)']] },
      { key: 'c', type: 'seg', label: 'Concentration (mol/L)', items: [['0.001', '0.001 M'], ['0.01', '0.01 M'], ['0.1', '0.10 M'], ['1', '1.0 M']] },
      { key: 'ans', type: 'entry', label: 'Your answer', step: 0.01, digits: 2 }
    ],
    draw: function (s) {
      var c = +s.c, r = M.acidSolve(s.acid, c);
      var out = '<rect x="20" y="54" width="560" height="306" rx="14" fill="#10262d" stroke="#2B4B57" stroke-width="3"/>';
      out += '<text x="300" y="38" font-size="24" font-weight="700" fill="#E5C06A" text-anchor="middle">pH ' + U.fmt(r.ph, 2) + ' · ' + U.fmt(r.pct, 2) + '% ionised</text>';
      out += '<circle cx="300" cy="130" r="' + (34 + 34 * r.glow).toFixed(0) + '" fill="#FFE27A" fill-opacity="' + (0.12 + 0.55 * r.glow).toFixed(2) + '"/>';
      out += '<circle cx="300" cy="130" r="30" fill="' + (r.glow > 0.6 ? '#FFE27A' : (r.glow > 0.25 ? '#C49A3B' : '#584B2A')) + '" stroke="#ECF2F0" stroke-width="3"/>';
      out += '<line x1="265" y1="160" x2="265" y2="275" stroke="#E5C06A" stroke-width="6"/><line x1="335" y1="160" x2="335" y2="275" stroke="#E5C06A" stroke-width="6"/>';
      out += '<rect x="190" y="210" width="220" height="130" rx="12" fill="#2A5E74" fill-opacity="0.5" stroke="#9FC4CC" stroke-width="4"/>';
      var nIons = Math.max(1, Math.min(10, Math.round(r.glow * 10)));
      for (var i = 0; i < nIons; i++) {
        out += '<circle cx="' + (215 + (i % 5) * 42) + '" cy="' + (245 + Math.floor(i / 5) * 48) + '" r="10" fill="#F27430"/>';
      }
      return out;
    },
    readout: function (s) {
      var r = M.acidSolve(s.acid, +s.c);
      return [['pH', U.fmt(r.ph, 2)], ['[H⁺] (mol/L)', r.h.toExponential(2)], ['% ionised', U.fmt(r.pct, 2) + '%']];
    },
    missions: [
      { id: 'm1', label: 'M1', text: 'Measure <b>0.10 M HCl</b>. Enter its pH.', steps: ['Pick HCl', 'Pick 0.10 M', 'Enter pH', 'CHECK'], need: { acid: 'hcl', c: '0.1' }, setup: 'Select HCl at 0.10 M first.', want: 1.00, tol: 0.02, no: '0.10 M HCl is 100% ionised → pH 1.00.', yes: 'Full ionisation: lamp blazes at pH 1.00.' },
      { id: 'm2', label: 'M2', text: 'Switch to <b>0.10 M Ethanoic acid</b> (same concentration!). Enter its pH.', steps: ['Pick Ethanoic', 'Pick 0.10 M', 'Enter pH', 'CHECK'], need: { acid: 'acetic', c: '0.1' }, setup: 'Select Ethanoic acid at 0.10 M first.', want: 2.87, tol: 0.02, no: 'Read the quadratic Ka result: pH 2.87.', yes: 'Same 0.10 M, yet nearly 100× fewer free protons!' },
      { id: 'm3', label: 'M3', text: 'Still on <b>0.10 M Ethanoic acid</b>, enter its percent ionisation (%).', steps: ['Keep Ethanoic 0.10 M', 'Read % ionised', 'CHECK'], need: { acid: 'acetic', c: '0.1' }, setup: 'Keep Ethanoic at 0.10 M.', want: 1.33, tol: 0.05, no: 'Read % ionised: about 1.33%.', yes: 'Only 1.33% let go — almost 99% stays intact HA.' },
      { id: 'm4', label: 'M4', text: 'Concentrate <b>Ethanoic acid</b> to <b>1.0 M</b>. Enter its pH.', steps: ['Ethanoic at 1.0 M', 'Enter pH', 'CHECK'], need: { acid: 'acetic', c: '1' }, setup: 'Set Ethanoic to 1.0 M.', want: 2.37, tol: 0.02, no: 'At 1.0 M, ethanoic acid reads pH 2.37.', yes: 'A concentrated weak acid beats a dilute strong acid in acidity!' },
      { id: 'm5', label: 'M5', text: 'Dilute <b>HCl</b> to <b>0.001 M</b>. Enter its pH.', steps: ['HCl at 0.001 M', 'Enter pH', 'CHECK'], need: { acid: 'hcl', c: '0.001' }, setup: 'Set HCl to 0.001 M.', want: 3.00, tol: 0.02, no: '0.001 M HCl gives pH 3.00.', yes: 'Dilute strong acid (pH 3.00) has higher pH than 1.0 M ethanoic (2.37)!' },
      { id: 'm6', label: 'M6', bonus: true, text: 'Test <b>Formic acid</b> at <b>0.01 M</b> (where small-x is ~13% off!). Enter the exact quadratic pH.', steps: ['Pick Formic', 'Pick 0.01 M', 'Enter exact pH', 'CHECK'], need: { acid: 'formic', c: '0.01' }, setup: 'Select Formic acid at 0.01 M.', want: 2.90, tol: 0.02, no: 'Exact quadratic gives [H⁺] = 1.25×10⁻³ M → pH 2.90.', yes: 'Quadratic caught what the small-x shortcut missed!' }
    ]
  });
})();
