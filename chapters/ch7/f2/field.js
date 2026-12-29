/* VII.2 BATCH TEST · Mild Enough. Repair the stinging colony soap batch from pH 12.0 to pH 9.0. */
MKBench.test({
  id: 'mild-enough', title: 'MILD ENOUGH', hook: 'MK_FIELD_SOAP', button: 'TEST THE SOAP BAR',
  brief: 'First colony soap tests at <b>pH 12.0</b> ([OH⁻] = 1.0 × 10⁻² mol/L) because unreacted lye remains. Add excess fat (superfat %) until the bar’s wash test sits in the safe skin band (<b>pH 9.0</b>), then state the safe pH and the factor by which [OH⁻] fell.',
  start: { fat: 0 },
  controls: [
    { key: 'fat', type: 'slider', label: 'Excess fat (superfat %)', min: 0, max: 10, step: 1, digits: 0, unit: '%' },
    { key: 'ph', type: 'entry', label: 'Repaired bar wash-test pH', step: 0.5, digits: 1 },
    { key: 'fac', type: 'entry', label: 'Factor by which [OH⁻] fell', step: 10, digits: 0, unit: '×' }
  ],
  readout: function (s) {
    var ph = Math.max(8.5, 12.0 - 0.5 * s.fat);
    var band = (ph >= 8.5 && ph <= 9.5) ? 'SAFE SKIN BAND' : 'STINGS (excess lye)';
    return [['Wash-test pH', ph.toFixed(1)], ['Status', band]];
  },
  check: function (v) {
    var ph = Math.max(8.5, 12.0 - 0.5 * v.fat);
    if (Math.abs(ph - 9.0) > 0.05) return 'Adjust excess fat until the wash test reads pH 9.0 (try 6%).';
    if (!MKBench.near(v.ph, 9.0, 0.1)) return 'Enter the repaired wash-test pH (9.0).';
    if (!MKBench.near(v.fac, 1000, 1)) return 'From pH 12.0 to pH 9.0 is 3 pH units: [OH⁻] falls by 10³ = 1000×.';
    return '';
  },
  yes: 'Cold case closed! At 6% excess fat the soap reads pH 9.0 — 1000× less hydroxide than the stinging batch.',
  answer: { fat: 6, ph: '9.0', fac: '1000' },
  wrong: { fat: 0, ph: '12.0', fac: '3' },
  steps: ['Set excess fat to 6% (wash test pH 9.0)', 'Enter pH 9.0', 'Enter 1000× hydroxide reduction']
});
