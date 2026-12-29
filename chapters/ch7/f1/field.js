/* VII.1 BATCH TEST · Donor and Taker. Identify the proton donor and conjugate pair in four reactions. */
MKBench.test({
  id: 'donor-taker', title: 'DONOR AND TAKER', hook: 'MK_FIELD_DONOR', button: 'CHECK ALL FOUR',
  brief: 'Label the <b>proton donor (acid)</b> in four reactions:<br><b>1.</b> HCl + H₂O → H₃O⁺ + Cl⁻ &nbsp; <b>2.</b> NH₃ + H₂O ⇌ NH₄⁺ + OH⁻<br><b>3.</b> CH₃COOH + H₂O ⇌ H₃O⁺ + CH₃COO⁻ &nbsp; <b>4.</b> HCO₃⁻ + H₂O ⇌ H₂CO₃ + OH⁻<br>Then state how many oxygen atoms are in HCl.',
  start: { r1: 'h2o', r2: 'nh3', r3: 'h2o', r4: 'hco3' },
  controls: [
    { key: 'r1', type: 'seg', label: '1. Donor in HCl + H₂O', items: [['hcl', 'HCl'], ['h2o', 'H₂O']] },
    { key: 'r2', type: 'seg', label: '2. Donor in NH₃ + H₂O', items: [['nh3', 'NH₃'], ['h2o', 'H₂O']] },
    { key: 'r3', type: 'seg', label: '3. Donor in CH₃COOH + H₂O', items: [['ac', 'CH₃COOH'], ['h2o', 'H₂O']] },
    { key: 'r4', type: 'seg', label: '4. Donor in HCO₃⁻ + H₂O', items: [['hco3', 'HCO₃⁻'], ['h2o', 'H₂O']] },
    { key: 'ox', type: 'entry', label: 'Oxygen atoms in HCl', step: 1, digits: 0 }
  ],
  readout: function (s) {
    var score = (s.r1 === 'hcl') + (s.r2 === 'h2o') + (s.r3 === 'ac') + (s.r4 === 'h2o');
    return [['Reactions labelled', score + ' / 4'], ['Amphoteric partner', 'H₂O donates in 2 & 4, accepts in 1 & 3']];
  },
  check: function (v) {
    if (v.r1 !== 'hcl') return 'In reaction 1, HCl loses H⁺ to become Cl⁻, so HCl is the donor.';
    if (v.r2 !== 'h2o') return 'In reaction 2, H₂O gives H⁺ to NH₃ to leave OH⁻, so H₂O is the donor.';
    if (v.r3 !== 'ac') return 'In reaction 3, CH₃COOH donates H⁺ to become CH₃COO⁻.';
    if (v.r4 !== 'h2o') return 'In reaction 4, H₂O gives H⁺ to HCO₃⁻ to make H₂CO₃ + OH⁻.';
    if (!MKBench.near(v.ox, 0, 0.01)) return 'Check HCl: Davy found zero oxygen atoms.';
    return '';
  },
  yes: 'All four proton passes labelled and Lavoisier’s oxygen rule busted (0 oxygen in HCl).',
  answer: { r1: 'hcl', r2: 'h2o', r3: 'ac', r4: 'h2o', ox: '0' },
  wrong: { r1: 'h2o', r2: 'nh3', r3: 'h2o', r4: 'hco3', ox: '1' },
  steps: ['1: HCl donates', '2: H₂O donates', '3: CH₃COOH donates', '4: H₂O donates', '0 oxygen atoms in HCl']
});
