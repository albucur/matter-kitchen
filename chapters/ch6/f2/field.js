/* VI.2 BATCH TEST · Cold Store. Two spoilage times give Ea; predict the cellar shelf life. */
MKBench.test({
  id: 'cold-store', title: 'COLD STORE', hook: 'MK_FIELD_COLD', button: 'CHECK THE STORE',
  brief: 'Seed mash spoils in <b>4.0 days at 298 K</b> and in <b>12.0 days at 285 K</b>. Spoiling time is inversely proportional to the rate. Find <b>Eₐ</b>, then the shelf life in the <b>cellar at 278 K</b>.',
  controls: [
    { key: 'ea', type: 'entry', label: 'Activation energy (kJ/mol)', step: 0.1, digits: 1 },
    { key: 'd', type: 'entry', label: 'Shelf life at 278 K (days)', step: 0.1, digits: 1 }
  ],
  check: function (v) {
    if (!MKBench.near(v.ea, 59.67, 0.7)) return 'First the hill: ln(12 ÷ 4) = Eₐ/R × (1/285 − 1/298). Give kJ/mol.';
    if (!MKBench.near(v.d, 22.62, 0.6)) return 'Hill right. Cellar: 4.0 × e^(Eₐ/R × (1/278 − 1/298)).';
    return '';
  },
  yes: 'Eₐ ≈ 59.7 kJ/mol, and the cellar keeps the mash about 23 days.',
  answer: { ea: '59.7', d: '22.6' }, wrong: { ea: '20', d: '8' },
  steps: ['Rate ratio 12 ÷ 4 = 3', 'Eₐ = R ln 3 ÷ (1/285 − 1/298) ≈ 59.7 kJ/mol', '278 K: about 22.6 days']
});
