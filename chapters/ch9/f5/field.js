/* IX.5 BATCH TEST · One Change at a Time (non-MC). */
MKBench.test({
  id: 'one-change', title: 'One Change at a Time', hook: 'MK_FT_DESIGN', button: 'CHECK DESIGN',
  brief: 'Solve Bragg’s law (<b>nλ = 2d sin θ</b>, Cu Kα λ = 1.542 Å), propose the next single-group analogue from the SAR table, and name the result that would prove your hypothesis wrong.',
  start: { next: 'all3', disprove: 'none' },
  controls: [
    { key: 'th1', type: 'entry', label: '1. NaCl 1st-order angle θ (°) for d = 2.82 Å', step: 0.1, digits: 1 },
    { key: 'd20', type: 'entry', label: '2. Plane spacing d (Å) giving n = 1 at θ = 20.0°', step: 0.01, digits: 2 },
    { key: 'next', type: 'seg', label: '3. Next analogue step after −OH lowered germ K_d', items: [['all3', 'Change 3 groups at once'], ['one', 'Keep −OH, tweak 1 ring group']] },
    { key: 'disprove', type: 'seg', label: '4. What result would disprove that −OH is the key contact?', items: [['none', 'Higher yield'], ['swap', 'Replacing −OH with −CH₃ leaves germ K_d still low']] }
  ],
  readout: function (s) {
    return [['Design rule', 'Change 1 group · State falsification test']];
  },
  check: function (v) {
    if (!MKBench.near(v.th1, 15.9, 0.2)) return 'sin θ = 1.542 / (2 × 2.82) → θ = 15.9°.';
    if (!MKBench.near(v.d20, 2.25, 0.04)) return 'd = 1.542 / (2 sin 20°) = 2.25 Å.';
    if (v.next !== 'one') return 'Change one group at a time so you know which change caused the effect.';
    if (v.disprove !== 'swap') return 'If removing −OH still leaves germ K_d low, then −OH was not the key contact.';
    return '';
  },
  yes: 'Bragg calculations verified and rational one-change-at-a-time design locked in.',
  answer: { th1: '15.9', d20: '2.25', next: 'one', disprove: 'swap' },
  wrong: { th1: '30.0', d20: '1.50', next: 'all3', disprove: 'none' },
  steps: ['NaCl θ = 15.9°', 'd(20°) = 2.25 Å', 'Change 1 group at a time', 'Falsification: −CH₃ still binds tightly']
});
