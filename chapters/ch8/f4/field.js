/* VIII.4 BATCH TEST · Plating Run (non-MC). */
MKBench.test({
  id: 'plating-run', title: 'Plating Run', hook: 'MK_FT_PLATING', button: 'CHECK PLATING',
  brief: 'Use Faraday’s law (<b>F = 96,485 C/mol</b>, <b>M(Cu) = 63.546 g/mol</b>, <b>z = 2</b>) to plan a copper plating run at <b>I = 2.0 A</b>.',
  start: { cath: 'ox' },
  controls: [
    { key: 'cath', type: 'seg', label: '1. Reaction at the spoon (cathode)', items: [['red', 'Cu²⁺ + 2 e⁻ → Cu(s)'], ['ox', 'Cu(s) → Cu²⁺ + 2 e⁻']] },
    { key: 'q30', type: 'entry', label: '2. Charge Q for 2.0 A × 30 min (C)', step: 10, digits: 0, unit: 'C' },
    { key: 'm30', type: 'entry', label: '3. Copper plated in 30 min at 2.0 A (g)', step: 0.01, digits: 2, unit: 'g' },
    { key: 't2g', type: 'entry', label: '4. Time at 2.0 A to plate 2.00 g Cu (min)', step: 0.2, digits: 1, unit: 'min' }
  ],
  readout: function () {
    return [['Formula', 'm = (I · t · M) / (z · F)'], ['Constants', 'F = 96,485 C/mol · M(Cu) = 63.546 g/mol · z = 2']];
  },
  check: function (v) {
    if (v.cath !== 'red') return 'Reduction happens at the cathode: Cu²⁺ gains 2 e⁻ to plate as solid Cu.';
    if (!MKBench.near(v.q30, 3600, 10)) return 'Q = 2.0 A × (30 × 60 s) = 3600 C.';
    if (!MKBench.near(v.m30, 1.19, 0.02)) return 'm = 3600 × 63.546 / (2 × 96485) = 1.19 g.';
    if (!MKBench.near(v.t2g, 50.6, 0.6)) return 't = (2.00 × 2 × 96485) / (63.546 × 2.0 × 60) = 50.6 min.';
    return '';
  },
  yes: 'Exact Faraday accounting: 3600 C plates 1.19 g Cu, and 2.00 g takes 50.6 min at 2.0 A.',
  answer: { cath: 'red', q30: '3600', m30: '1.19', t2g: '50.6' },
  wrong: { cath: 'ox', q30: '60', m30: '2.37', t2g: '30.0' },
  steps: ['Cathode reduces Cu²⁺', 'Q = 3600 C', 'm = 1.19 g', 't(2.00 g) = 50.6 min']
});
