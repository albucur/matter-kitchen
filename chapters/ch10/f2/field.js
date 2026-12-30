/* F.2 BATCH TEST · Emergency Ledger (non-MC). */
MKBench.test({
  id: 'emergency-ledger', title: 'Emergency Ledger', hook: 'MK_FT_LEDGER', button: 'CHECK HOSPITAL LEDGER',
  brief: 'Balance the <b>Saltmarsh Field Hospital</b> emergency ledger across all nine Batches: verify prerequisites, total fuel (≤ 100), saline salt mass for 3 L, 4-cell Zn–Cu voltage, and 2-wash medicine recovery.',
  start: { pre1: 'buffer', pre2: 'med' },
  controls: [
    { key: 'pre1', type: 'seg', label: '1. Which station MUST finish before Blood-Safe Buffer (pH 7.40)?', items: [['saline', 'Saline IV'], ['buffer', 'Buffer first']] },
    { key: 'pre2', type: 'seg', label: '2. Which station MUST finish before Purified Medicine Vial?', items: [['glass', 'Borosilicate Vials'], ['med', 'Medicine first']] },
    { key: 'fuel', type: 'entry', label: '3. Total fuel (units) for all 7 hospital stations', step: 1, digits: 0 },
    { key: 'volt', type: 'entry', label: '4. Voltage (V) of 4 Zn–Cu cells in series (1.10 V each)', step: 0.1, digits: 2 },
    { key: 'rec', type: 'entry', label: '5. Two-wash medicine recovery (%) at K_D = 4, V_o = V_w', step: 0.1, digits: 1 }
  ],
  readout: function (s) {
    return [['Prerequisites', s.pre1 + ' → Buffer · ' + s.pre2 + ' → Medicine']];
  },
  check: function (v) {
    if (v.pre1 !== 'saline') return 'Saline IV must finish before calibrating the pH 7.40 buffer.';
    if (v.pre2 !== 'glass') return 'Borosilicate glass vials must be blown before sealing purified medicine.';
    if (!MKBench.near(v.fuel, 96, 0.5)) return 'All 7 stations sum to 96 fuel units (leaving 4 in storm reserve).';
    if (!MKBench.near(v.volt, 4.40, 0.05)) return '4 × 1.10 V = 4.40 V.';
    if (!MKBench.near(v.rec, 88.9, 0.2)) return 'Two half-washes at K_D = 4 recover 1 − (1 + 2)⁻² = 88.9%.';
    return '';
  },
  yes: 'Hospital ledger balanced! All five Saltmarsh gauges light green.',
  answer: { pre1: 'saline', pre2: 'glass', fuel: '96', volt: '4.40', rec: '88.9' },
  wrong: { pre1: 'buffer', pre2: 'med', fuel: '110', volt: '1.10', rec: '80.0' },
  steps: ['Saline before Buffer', 'Glass before Medicine', '96 fuel units', '4.40 V', '88.9% recovery']
});
