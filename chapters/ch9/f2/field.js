/* IX.2 BATCH TEST · Guess the Handle (non-MC). */
MKBench.test({
  id: 'guess-handle', title: 'Guess the Handle', hook: 'MK_FT_HANDLE', button: 'CHECK HANDLES',
  brief: 'From solubility, pH and scent clues, attach the right functional group to each sample and verify the ester condensation water count and molar mass.',
  start: { acid: 'oh', base: 'oh', scent: 'cooh' },
  controls: [
    { key: 'acid', type: 'seg', label: '1. Vial A: water-soluble, pH 2.9, sharp vinegar smell', items: [['oh', '−OH'], ['cooh', '−COOH'], ['nh2', '−NH₂'], ['ester', '−COO−']] },
    { key: 'base', type: 'seg', label: '2. Vial B: water-soluble, pH 11.4, fishy smell', items: [['oh', '−OH'], ['cooh', '−COOH'], ['nh2', '−NH₂'], ['ester', '−COO−']] },
    { key: 'scent', type: 'seg', label: '3. Vial C: neutral pH 7.0, fruity pear scent', items: [['oh', '−OH'], ['cooh', '−COOH'], ['nh2', '−NH₂'], ['ester', '−COO−']] },
    { key: 'h2o', type: 'entry', label: '4. H₂O molecules lost per ester link formed', step: 1, digits: 0 },
    { key: 'mass', type: 'entry', label: '5. Molar mass of ethyl acetate CH₃COOC₂H₅ (g/mol)', step: 0.1, digits: 1 }
  ],
  readout: function (s) {
    return [['Assigned', 'A: ' + s.acid + ' · B: ' + s.base + ' · C: ' + s.scent]];
  },
  check: function (v) {
    if (v.acid !== 'cooh') return 'Vial A (pH 2.9, vinegar) is a carboxylic acid (−COOH).';
    if (v.base !== 'nh2') return 'Vial B (pH 11.4, fishy base) is an amine (−NH₂).';
    if (v.scent !== 'ester') return 'Vial C (neutral, fruity pear) is an ester (−COO−).';
    if (!MKBench.near(v.h2o, 1, 0.01)) return 'Condensation of one acid + one alcohol releases 1 H₂O.';
    if (!MKBench.near(v.mass, 88.1, 0.2)) return '60.05 + 46.07 − 18.02 = 88.1 g/mol for ethyl acetate.';
    return '';
  },
  yes: 'Every handle identified from its lab clues and ester condensation balanced.',
  answer: { acid: 'cooh', base: 'nh2', scent: 'ester', h2o: '1', mass: '88.1' },
  wrong: { acid: 'oh', base: 'oh', scent: 'cooh', h2o: '2', mass: '106.1' },
  steps: ['Vial A: −COOH', 'Vial B: −NH₂', 'Vial C: −COO−', '1 H₂O lost', 'Ethyl acetate = 88.1 g/mol']
});
