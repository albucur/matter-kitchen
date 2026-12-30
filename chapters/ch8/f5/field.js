/* VIII.5 BATCH TEST · Refit Plan (non-MC). */
MKBench.test({
  id: 'refit-plan', title: 'Refit Plan', hook: 'MK_FT_REFIT', button: 'APPROVE REFIT',
  brief: 'Refit the harbour boat hull to survive a <b>180-day season</b> even with a <b>dock scratch</b> (0.30 A) at minimum cost. Marine paint = 120 cr; each 1.5 kg zinc block = 45 cr.',
  start: { coat: 'bare', role: 'anode' },
  controls: [
    { key: 'coat', type: 'seg', label: '1. Hull coating choice', items: [['bare', 'Bare steel (0 cr, 0.60 A)'], ['painted', 'Marine paint (120 cr, 0.30 A scratched)']] },
    { key: 'role', type: 'seg', label: '2. Role of the steel hull once zinc is bolted on', items: [['cathode', 'Cathode (protected)'], ['anode', 'Anode (corroding)']] },
    { key: 'blocks', type: 'entry', label: '3. Minimum zinc blocks for ≥ 180 days on scratched painted hull', step: 1, digits: 0 },
    { key: 'kg', type: 'entry', label: '4. Total zinc mass (kg)', step: 0.5, digits: 1, unit: 'kg' },
    { key: 'cost', type: 'entry', label: '5. Total refit cost (cr)', step: 5, digits: 0, unit: 'cr' }
  ],
  readout: function (s) {
    return [['1 block (1.5 kg Zn)', '170.8 days at 0.30 A (short of 180 d)'], ['2 blocks (3.0 kg Zn)', '341.6 days at 0.30 A (season safe ✓)']];
  },
  check: function (v) {
    if (v.coat !== 'painted') return 'Select marine paint so the hull resists corrosion and cuts zinc consumption in half.';
    if (v.role !== 'cathode') return 'Zinc (−0.76 V) becomes the anode and forces the steel hull (−0.44 V) to be the cathode.';
    if (!MKBench.near(v.blocks, 2, 0.01)) return '1 block lasts 170.8 days (too short); 2 blocks last 341.6 days.';
    if (!MKBench.near(v.kg, 3.0, 0.05)) return '2 blocks × 1.5 kg = 3.0 kg of zinc.';
    if (!MKBench.near(v.cost, 210, 1)) return '120 cr (paint) + 2 × 45 cr (zinc) = 210 cr.';
    return '';
  },
  yes: 'Refit approved! Painted steel + 2 zinc blocks (3.0 kg, 210 cr) turns the hull into a protected cathode for 341.6 days.',
  answer: { coat: 'painted', role: 'cathode', blocks: '2', kg: '3.0', cost: '210' },
  wrong: { coat: 'bare', role: 'anode', blocks: '1', kg: '1.5', cost: '45' },
  steps: ['Marine paint', 'Steel becomes cathode', '2 zinc blocks', '3.0 kg Zn', '210 cr total']
});
