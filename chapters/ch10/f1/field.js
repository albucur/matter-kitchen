/* F.1 BATCH TEST · Order of Collapse (non-MC). */
MKBench.test({
  id: 'order-collapse', title: 'Order of Collapse', hook: 'MK_FT_COLLAPSE', button: 'CHECK COLLAPSE ORDER',
  brief: 'Switch off <b>3D Bond Angles</b> (a rule you did not start on): order the causal collapse from water flattening to medicine failing, and verify the core blank-run counts.',
  start: { first: 'med', second: 'med', last: 'angle' },
  controls: [
    { key: 'first', type: 'seg', label: '1. First failure when 3D bond angles switch off', items: [['angle', 'Water straightens to 180°'], ['dipole', 'Dipoles cancel out'], ['med', 'Medicine stops binding']] },
    { key: 'second', type: 'seg', label: '2. Immediate consequence of 180° linear water', items: [['angle', 'Water straightens to 180°'], ['dipole', 'Dipoles cancel out'], ['med', 'Medicine stops binding']] },
    { key: 'last', type: 'seg', label: '3. Downstream Batch IX casualty when 3D pockets flatten', items: [['angle', 'Water straightens to 180°'], ['dipole', 'Dipoles cancel out'], ['med', 'Medicine stops binding']] },
    { key: 'steps', type: 'entry', label: '4. Total failures ordered in a full Order of Collapse chain', step: 1, digits: 0 },
    { key: 'rules', type: 'entry', label: '5. Number of nature rules on the colony Domino Board', step: 1, digits: 0 }
  ],
  readout: function (s) {
    return [['1st → 2nd → Last', s.first + ' → ' + s.second + ' → ' + s.last]];
  },
  check: function (v) {
    if (v.first !== 'angle') return 'First, water loses its 104.5° bent angle and straightens to 180°.';
    if (v.second !== 'dipole') return 'Linear O=H–H symmetry makes bond dipoles cancel out.';
    if (v.last !== 'med') return 'Flattened 3D pockets break lock-and-key binding so medicine fails.';
    if (!MKBench.near(v.steps, 6, 0.01)) return 'Order of Collapse arranges 6 failures in causal order.';
    if (!MKBench.near(v.rules, 7, 0.01)) return 'There are 7 core rules on the Domino Board.';
    return '';
  },
  yes: 'Causal order locked: geometry drives polarity, solubility, and lock-and-key binding.',
  answer: { first: 'angle', second: 'dipole', last: 'med', steps: '6', rules: '7' },
  wrong: { first: 'med', second: 'angle', last: 'dipole', steps: '4', rules: '5' },
  steps: ['1st: Water straightens to 180°', '2nd: Dipoles cancel', 'Last: Medicine stops binding', '6 collapse steps', '7 rules']
});
