/* IX.4 BATCH TEST · Purify and Fit (non-MC). */
MKBench.test({
  id: 'purify-fit', title: 'Purify and Fit', hook: 'MK_FT_PURIFY', button: 'CHECK PURIFY & FIT',
  brief: 'Plan washes with <b>K_D = 4</b> (equal total solvent) to recover at least <b>85%</b>, compute the binding fraction <b>θ = [L]/([L]+K_d)</b>, and pick the candidate that hits the germ enzyme while sparing the human enzyme.',
  start: { washes: '1', cand: 'bulky' },
  controls: [
    { key: 'washes', type: 'seg', label: '1. Minimum washes (K_D = 4, V_o = V_w) to beat 85%', items: [['1', '1 wash (80.0%)'], ['2', '2 half washes (88.9%)']] },
    { key: 'rec2', type: 'entry', label: '2. % recovered with 2 half washes (K_D = 4)', step: 0.1, digits: 1 },
    { key: 'theta', type: 'entry', label: '3. Germ bound fraction θ (%) at [L]=10, K_d=2', step: 0.1, digits: 1 },
    { key: 'cand', type: 'seg', label: '4. Selective candidate (low germ K_d, high host K_d)', items: [['bulky', 'Bulky −CH₃'], ['polar', 'Selective −OH'], ['sticky', 'Sticky +']] }
  ],
  readout: function (s) {
    return [['Plan', s.washes + ' wash(es) · Candidate: ' + s.cand]];
  },
  check: function (v) {
    if (v.washes !== '2') return 'One equal wash gives only 80.0%; two half-volume washes give 88.9% (≥ 85%).';
    if (!MKBench.near(v.rec2, 88.9, 0.2)) return 'With K_D = 4 and n = 2, recovery is 1 − (1 + 2)⁻² = 8/9 = 88.9%.';
    if (!MKBench.near(v.theta, 83.3, 0.2)) return 'θ = 10 / (10 + 2) = 83.3%.';
    if (v.cand !== 'polar') return 'Selective −OH binds 83.3% of germ pockets while touching only 20.0% of human pockets.';
    return '';
  },
  yes: 'Extraction recovery ≥ 85% and selective lock-and-key candidate confirmed.',
  answer: { washes: '2', rec2: '88.9', theta: '83.3', cand: 'polar' },
  wrong: { washes: '1', rec2: '80.0', theta: '50.0', cand: 'bulky' },
  steps: ['2 half washes (88.9%)', 'Recovery = 88.9%', 'Germ θ = 83.3%', 'Pick Selective −OH']
});
