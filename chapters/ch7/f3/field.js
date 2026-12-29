/* VII.3 BATCH TEST · Four Jars. Place four jars on the strong/weak by dilute/concentrated grid + solve ethanoic pH. */
MKBench.test({
  id: 'four-jars', title: 'FOUR JARS', hook: 'MK_FIELD_JARS', button: 'CHECK THE FOUR JARS',
  brief: 'Place four bench jars on the <b>Strong / Weak × Concentrated / Dilute</b> grid:<br><b>Jar A:</b> 0.50 M HCl, blazing lamp, pH 0.30 &nbsp; <b>Jar B:</b> 0.001 M HCl, mid lamp, pH 3.00<br><b>Jar C:</b> 1.0 M ethanoic, dim lamp, pH 2.37 &nbsp; <b>Jar D:</b> 0.01 M ethanoic, faint lamp, pH 3.38<br>Also enter the pH of <b>0.10 M ethanoic acid</b> (Ka = 1.8 × 10⁻⁵).',
  start: { a: 'wd', b: 'sc', c: 'sd', d: 'wc' },
  controls: [
    { key: 'a', type: 'seg', label: 'Jar A (0.50 M HCl, pH 0.30)', items: [['sc', 'Strong + Conc.'], ['sd', 'Strong + Dilute'], ['wc', 'Weak + Conc.'], ['wd', 'Weak + Dilute']] },
    { key: 'b', type: 'seg', label: 'Jar B (0.001 M HCl, pH 3.00)', items: [['sc', 'Strong + Conc.'], ['sd', 'Strong + Dilute'], ['wc', 'Weak + Conc.'], ['wd', 'Weak + Dilute']] },
    { key: 'c', type: 'seg', label: 'Jar C (1.0 M ethanoic, pH 2.37)', items: [['sc', 'Strong + Conc.'], ['sd', 'Strong + Dilute'], ['wc', 'Weak + Conc.'], ['wd', 'Weak + Dilute']] },
    { key: 'd', type: 'seg', label: 'Jar D (0.01 M ethanoic, pH 3.38)', items: [['sc', 'Strong + Conc.'], ['sd', 'Strong + Dilute'], ['wc', 'Weak + Conc.'], ['wd', 'Weak + Dilute']] },
    { key: 'ph', type: 'entry', label: 'pH of 0.10 M ethanoic acid', step: 0.01, digits: 2 }
  ],
  readout: function (s) {
    var ok = (s.a === 'sc') + (s.b === 'sd') + (s.c === 'wc') + (s.d === 'wd');
    return [['Jars placed', ok + ' / 4'], ['Reminder', 'Strength = Ka; Concentration = mol/L']];
  },
  check: function (v) {
    if (v.a !== 'sc' || v.b !== 'sd' || v.c !== 'wc' || v.d !== 'wd') return 'Check each jar: HCl is strong, ethanoic is weak; ≥0.5 M is concentrated, ≤0.01 M is dilute.';
    if (!MKBench.near(v.ph, 2.87, 0.02)) return 'Jars right! Now solve Ka = 1.8×10⁻⁵ for 0.10 M ethanoic acid (pH ≈ 2.87).';
    return '';
  },
  yes: 'All four jars placed cleanly and 0.10 M ethanoic acid verified at pH 2.87.',
  answer: { a: 'sc', b: 'sd', c: 'wc', d: 'wd', ph: '2.87' },
  wrong: { a: 'wd', b: 'sc', c: 'sd', d: 'wc', ph: '1.00' },
  steps: ['A = Strong + Conc.', 'B = Strong + Dilute', 'C = Weak + Conc.', 'D = Weak + Dilute', '0.10 M ethanoic pH = 2.87']
});
