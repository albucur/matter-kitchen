/* VIII.1 BATCH TEST · Balance the Traffic (non-MC). */
MKBench.test({
  id: 'balance-traffic', title: 'Balance the Traffic', hook: 'MK_FT_TRAFFIC', button: 'CHECK TRAFFIC',
  brief: 'In <b>Fe(s) + Cu²⁺(aq) → Fe²⁺(aq) + Cu(s)</b> and <b>Zn(s) + ? Ag⁺(aq) → Zn²⁺(aq) + ? Ag(s)</b>, identify who is oxidised, balance the electron counts, and read iron’s oxidation state in rust.',
  start: { ox: 'cu', red: 'fe' },
  controls: [
    { key: 'ox', type: 'seg', label: '1. Oxidised species in Fe + Cu²⁺', items: [['fe', 'Fe'], ['cu', 'Cu²⁺']] },
    { key: 'red', type: 'seg', label: '2. Reduced species in Fe + Cu²⁺', items: [['fe', 'Fe'], ['cu', 'Cu²⁺']] },
    { key: 'ne', type: 'entry', label: '3. Electrons transferred in Fe + Cu²⁺', step: 1, digits: 0 },
    { key: 'ag', type: 'entry', label: '4. Coefficient on Ag⁺ to balance Zn + ? Ag⁺ → Zn²⁺ + ? Ag', step: 1, digits: 0 },
    { key: 'fe3', type: 'entry', label: '5. Oxidation state of Fe in Fe₂O₃ (O = −2)', step: 1, digits: 0 }
  ],
  readout: function (s) {
    return [['Rule', 'Oxidation = loss of e⁻ · Reduction = gain of e⁻'], ['Selected', 'Ox: ' + s.ox.toUpperCase() + ' · Red: ' + s.red.toUpperCase()]];
  },
  check: function (v) {
    if (v.ox !== 'fe') return 'Iron goes 0 → +2 (loses 2 e⁻), so Fe is oxidised.';
    if (v.red !== 'cu') return 'Cu²⁺ goes +2 → 0 (gains 2 e⁻), so Cu²⁺ is reduced.';
    if (!MKBench.near(v.ne, 2, 0.01)) return 'Fe → Fe²⁺ + 2e⁻ and Cu²⁺ + 2e⁻ → Cu transfer 2 electrons.';
    if (!MKBench.near(v.ag, 2, 0.01)) return 'Zn gives 2 e⁻, and each Ag⁺ takes 1 e⁻, so you need 2 Ag⁺.';
    if (!MKBench.near(v.fe3, 3, 0.01)) return 'Three O (−2 each = −6) require two Fe at +3 each.';
    return '';
  },
  yes: 'All electron counts balanced and both iron oxidation states confirmed.',
  answer: { ox: 'fe', red: 'cu', ne: '2', ag: '2', fe3: '3' },
  wrong: { ox: 'cu', red: 'fe', ne: '1', ag: '1', fe3: '2' },
  steps: ['Fe oxidised', 'Cu²⁺ reduced', '2 e⁻ transferred', '2 Ag⁺ balances Zn', 'Fe = +3 in Fe₂O₃']
});
