/* VIII.2 BATCH TEST · Ladder Detective (non-MC). */
MKBench.test({
  id: 'ladder-detective', title: 'Ladder Detective', hook: 'MK_FT_LADDER8', button: 'FILE LADDER',
  brief: 'An unknown metal <b>M</b> coats red in <b>Cu²⁺</b> (+0.34 V), coats dark in <b>Pb²⁺</b> (−0.13 V), and shows <b>no reaction</b> in <b>Zn²⁺</b> (−0.76 V). Place <b>M</b> on the ladder and compute the Zn/Cu gap.',
  start: { slot: 'aboveCu', ag: 'no' },
  controls: [
    { key: 'slot', type: 'seg', label: '1. Where does M sit on the E° ladder?', items: [['belowZn', 'Below Zn (< −0.76 V)'], ['znPb', 'Between Zn and Pb (−0.76 to −0.13 V)'], ['pbCu', 'Between Pb and Cu (−0.13 to +0.34 V)'], ['aboveCu', 'Above Cu (> +0.34 V)']] },
    { key: 'ag', type: 'seg', label: '2. Will M displace Ag⁺ (+0.80 V)?', items: [['yes', 'Yes — coats with Ag'], ['no', 'No reaction']] },
    { key: 'dE', type: 'entry', label: '3. ΔE° between Zn (−0.76 V) and Cu (+0.34 V)', step: 0.02, digits: 2, unit: 'V' }
  ],
  readout: function (s) {
    return [['Clues', 'M coats in Pb²⁺ & Cu²⁺, not in Zn²⁺'], ['Placement', s.slot === 'znPb' ? 'Between Zn and Pb' : 'Check observations']];
  },
  check: function (v) {
    if (v.slot !== 'znPb') return 'M displaces Pb²⁺ (so M < −0.13 V) but not Zn²⁺ (so M > −0.76 V): between Zn and Pb.';
    if (v.ag !== 'yes') return 'Since M sits below −0.13 V, Ag⁺ (+0.80 V) pulls much harder and coats M.';
    if (!MKBench.near(v.dE, 1.10, 0.02)) return 'ΔE° = +0.34 − (−0.76) = 1.10 V.';
    return '';
  },
  yes: 'Mystery metal placed between Zn and Pb (right where iron sits!), Ag⁺ displacement predicted, and ΔE° = 1.10 V confirmed.',
  answer: { slot: 'znPb', ag: 'yes', dE: '1.10' },
  wrong: { slot: 'aboveCu', ag: 'no', dE: '0.42' },
  steps: ['M between Zn and Pb', 'M displaces Ag⁺', 'ΔE°(Zn/Cu) = 1.10 V']
});
