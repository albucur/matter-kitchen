/* VII.2 BENCH RUN · DILUTION LADDER. Serial 10x dilution with exact water term. */
(function () {
  var U = MKCH, M = MK_CH7_MODEL;
  function colForPH(ph) {
    if (ph < 3) return '#E0405A';
    if (ph < 5) return '#D97B48';
    if (ph < 6.5) return '#C9A83B';
    if (ph <= 7.5) return '#6A5ACD';
    if (ph < 10) return '#3895B8';
    if (ph < 12) return '#3BB273';
    return '#D4B830';
  }
  MKBench.run({
    id: 'dilution-ladder', title: 'DILUTION LADDER', hook: 'MK_TOY_LADDER', aria: 'Serial dilution test-tube rack with indicator colours and pH readout',
    start: { kind: 'acid', step: 1 },
    legend: [['#E0405A', 'acidic (pH < 5)'], ['#6A5ACD', 'neutral (pH 7)'], ['#3BB273', 'basic (pH > 10)']],
    controls: [
      { key: 'kind', type: 'seg', label: 'Strong solute', items: [['acid', 'HCl (acid)'], ['base', 'NaOH (base)']] },
      { key: 'step', type: 'slider', label: 'Dilution rung (10⁻ⁿ mol/L)', min: 1, max: 8, step: 1, digits: 0 },
      { key: 'ans', type: 'entry', label: 'Your answer', step: 0.1, digits: 2 }
    ],
    draw: function (s) {
      var out = '<rect x="20" y="54" width="560" height="306" rx="14" fill="#10262d" stroke="#2B4B57" stroke-width="3"/>';
      var cur = M.strongPH(s.kind, Math.pow(10, -s.step));
      out += '<text x="300" y="38" font-size="24" font-weight="700" fill="#E5C06A" text-anchor="middle">10⁻' + s.step + ' mol/L ' + (s.kind === 'acid' ? 'HCl' : 'NaOH') + ' · pH ' + U.fmt(cur.ph, 2) + '</text>';
      for (var k = 1; k <= 8; k++) {
        var r = M.strongPH(s.kind, Math.pow(10, -k));
        var x = 44 + (k - 1) * 66;
        var active = k === s.step;
        out += '<rect x="' + x + '" y="96" width="46" height="190" rx="22" fill="' + colForPH(r.ph) + '" fill-opacity="' + (active ? '0.95' : '0.45') + '" stroke="' + (active ? '#FFE27A' : '#9FC4CC') + '" stroke-width="' + (active ? '5' : '2') + '"/>';
        out += '<text x="' + (x + 23) + '" y="325" font-size="24" font-weight="700" fill="' + (active ? '#FFE27A' : '#9FC4CC') + '" text-anchor="middle">' + k + '</text>';
      }
      return out;
    },
    readout: function (s) {
      var c = Math.pow(10, -s.step), r = M.strongPH(s.kind, c);
      return [['pH', U.fmt(r.ph, 2)], ['pOH', U.fmt(r.poh, 2)], ['[H⁺] × [OH⁻]', '1.0 × 10⁻¹⁴']];
    },
    missions: [
      { id: 'm1', label: 'M1', text: 'Set <b>HCl</b> to rung <b>1</b> (0.10 mol/L). Enter its pH.', steps: ['Pick HCl', 'Rung 1', 'Enter pH', 'CHECK'], need: { kind: 'acid', step: 1 }, setup: 'Select HCl and rung 1 first.', want: 1.00, tol: 0.02, no: 'pH = −log₁₀(10⁻¹) = 1.00.', yes: '0.10 mol/L HCl sits at pH 1.00.' },
      { id: 'm2', label: 'M2', text: 'Dilute <b>HCl</b> two more rungs to rung <b>3</b> (10⁻³ mol/L). Enter its pH.', steps: ['HCl at rung 3', 'Enter pH', 'CHECK'], need: { kind: 'acid', step: 3 }, setup: 'Set HCl to rung 3 first.', want: 3.00, tol: 0.02, no: '10⁻³ mol/L gives pH 3.00.', yes: 'Two 10× dilutions raised pH by +2.' },
      { id: 'm3', label: 'M3', text: 'Switch to <b>NaOH</b> at rung <b>2</b> (10⁻² mol/L, like stinging soap). Enter its pH.', steps: ['Pick NaOH', 'Rung 2', 'pH = 14 − pOH', 'CHECK'], need: { kind: 'base', step: 2 }, setup: 'Select NaOH and rung 2 first.', want: 12.00, tol: 0.02, no: 'pOH = 2, so pH = 14 − 2 = 12.00.', yes: 'pH 12.00 — that is why unreacted lye stings.' },
      { id: 'm4', label: 'M4', text: 'Dilute <b>HCl</b> all the way to rung <b>8</b> (10⁻⁸ mol/L). Why does pH stay just under 7? Enter the pH (to 2 decimals).', steps: ['Pick HCl', 'Rung 8', 'Water adds 10⁻⁷ H⁺', 'CHECK'], need: { kind: 'acid', step: 8 }, setup: 'Set HCl to rung 8 first.', want: 6.98, tol: 0.03, no: 'Water autoionisation holds [H⁺] just above 10⁻⁷ (pH 6.98, never pH 8!).', yes: 'Diluting an acid with pure water can never cross pH 7!' },
      { id: 'm5', label: 'M5', text: 'Compare NaOH at rung <b>2</b> (pH 12) vs rung <b>5</b> (pH 9). By what factor did [OH⁻] fall?', steps: ['3 pH steps = 10³', 'Enter 1000', 'CHECK'], need: { kind: 'base', step: 5 }, setup: 'Move NaOH to rung 5 (pH 9) first.', want: 1000, tol: 1, no: 'Three pH steps down cuts [OH⁻] by 10³ = 1000×.', yes: '1000× less hydroxide — mild enough for skin.' }
    ]
  });
})();
