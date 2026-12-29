/* VII.4 BATCH TEST · Infirmary Buffer. Choose a pair and ratio to hold pH 7.40 through a 0.01 mol/L acid insult. */
MKBench.test({
  id: 'infirmary-buffer', title: 'INFIRMARY BUFFER', hook: 'MK_FIELD_BUFFER', button: 'TEST THE BUFFER',
  brief: 'Prepare a 1.0 L blood-style infirmary buffer at <b>pH 7.40</b> using the <b>Carbonic / bicarbonate</b> pair (effective pKa = 6.10). Set <b>[HA] = 0.02 mol/L</b> and choose the <b>[A⁻]</b> concentration that gives pH 7.40, then enter the base-to-acid ratio and the pH after a <b>+0.01 mol/L</b> acid insult.',
  start: { pair: 'acetic', a: 0.10 },
  controls: [
    { key: 'pair', type: 'seg', label: 'Buffer pair', items: [['acetic', 'Ethanoic (pKa 4.74)'], ['carbonic', 'Carbonic / HCO₃⁻ (pKa 6.10)']] },
    { key: 'a', type: 'slider', label: '[HCO₃⁻] with [HA] = 0.02 mol/L', min: 0.04, max: 0.40, step: 0.02, digits: 2, unit: 'mol/L' },
    { key: 'rat', type: 'entry', label: 'Required ratio [A⁻] / [HA]', step: 1, digits: 0 },
    { key: 'after', type: 'entry', label: 'pH after +0.01 mol/L acid insult', step: 0.01, digits: 2 }
  ],
  readout: function (s) {
    var r0 = MK_CH7_MODEL.bufferSolve(s.pair, 0.02, s.a, 0);
    var r1 = MK_CH7_MODEL.bufferSolve(s.pair, 0.02, s.a, 0.01);
    return [['Starting pH', r0.ph.toFixed(2)], ['After +0.01 M acid', r1.ph.toFixed(2)]];
  },
  check: function (v) {
    if (v.pair !== 'carbonic') return 'Select the Carbonic / HCO₃⁻ pair (pKa 6.10).';
    if (!MKBench.near(v.a, 0.40, 0.01)) return 'With [HA] = 0.02, set [HCO₃⁻] = 0.40 mol/L to reach pH 7.40.';
    if (!MKBench.near(v.rat, 20, 0.5)) return 'Ratio [A⁻]/[HA] = 0.40 / 0.02 = 20.';
    if (!MKBench.near(v.after, 7.21, 0.02)) return 'After +0.01 M acid: 6.10 + log₁₀(0.39 / 0.03) = 7.21.';
    return '';
  },
  yes: 'Infirmary buffer verified: 20:1 bicarbonate ratio holds pH 7.40 and stays at 7.21 through the acid shock!',
  answer: { pair: 'carbonic', a: 0.40, rat: '20', after: '7.21' },
  wrong: { pair: 'acetic', a: 0.10, rat: '5', after: '3.00' },
  steps: ['Pick Carbonic / HCO₃⁻', 'Set [HCO₃⁻] = 0.40 mol/L', 'Ratio = 20', 'After insult pH = 7.21']
});
