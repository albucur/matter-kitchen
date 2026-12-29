/* VII.1 BENCH RUN · PROTON PASS. Pass a proton between molecules and identify conjugate pairs. */
(function () {
  var RXNS = {
    hcl:   { eq: 'HCl + H₂O → H₃O⁺ + Cl⁻',       left: 'HCl',     right: 'H₂O',  pLeft: 'Cl⁻',      pRight: 'H₃O⁺',  donor: 'left',  dName: 'HCl',     aName: 'H₂O',  cBase: 'Cl⁻',      cAcid: 'H₃O⁺' },
    nh3:   { eq: 'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻',       left: 'NH₃',     right: 'H₂O',  pLeft: 'NH₄⁺',     pRight: 'OH⁻',   donor: 'right', dName: 'H₂O',     aName: 'NH₃',  cBase: 'OH⁻',      cAcid: 'NH₄⁺' },
    ac:    { eq: 'CH₃COOH + H₂O ⇌ H₃O⁺ + CH₃COO⁻', left: 'CH₃COOH', right: 'H₂O',  pLeft: 'CH₃COO⁻',  pRight: 'H₃O⁺',  donor: 'left',  dName: 'CH₃COOH', aName: 'H₂O',  cBase: 'CH₃COO⁻',  cAcid: 'H₃O⁺' },
    hco3:  { eq: 'HCO₃⁻ + H₂O ⇌ H₂CO₃ + OH⁻',    left: 'HCO₃⁻',   right: 'H₂O',  pLeft: 'H₂CO₃',    pRight: 'OH⁻',   donor: 'right', dName: 'H₂O',     aName: 'HCO₃⁻',cBase: 'OH⁻',      cAcid: 'H₂CO₃' }
  };
  MKBench.run({
    id: 'proton-pass', title: 'PROTON PASS', hook: 'MK_TOY_PROTON', aria: 'Proton pass bench: molecule donor passes H+ to acceptor',
    start: { rxn: 'hcl', pass: 0 },
    legend: [['#F27430', 'proton donor (acid)'], ['#5AA2E8', 'proton acceptor (base)'], ['#FFE27A', 'moving H⁺']],
    controls: [
      { key: 'rxn', type: 'seg', label: 'Reaction', items: [['hcl', 'HCl + H₂O'], ['nh3', 'NH₃ + H₂O'], ['ac', 'CH₃COOH + H₂O'], ['hco3', 'HCO₃⁻ + H₂O']] },
      { key: 'pass', type: 'slider', label: 'Pass proton (0 = before, 1 = passed)', min: 0, max: 1, step: 1, digits: 0 },
      { key: 'ans', type: 'entry', label: 'Charge change of donor (enter −1 or +1)', step: 1, digits: 0 }
    ],
    draw: function (s) {
      var r = RXNS[s.rxn], passed = s.pass === 1;
      var lCol = r.donor === 'left' ? '#F27430' : '#5AA2E8';
      var rCol = r.donor === 'right' ? '#F27430' : '#5AA2E8';
      var px = r.donor === 'left' ? (passed ? 410 : 190) : (passed ? 190 : 410);
      var out = '<rect x="20" y="54" width="560" height="306" rx="14" fill="#10262d" stroke="#2B4B57" stroke-width="3"/>';
      out += '<text x="300" y="38" font-size="24" font-weight="700" fill="#E5C06A" text-anchor="middle">' + r.eq + '</text>';
      out += '<circle cx="155" cy="205" r="76" fill="#16323d" stroke="' + lCol + '" stroke-width="5"/>';
      out += '<text x="155" y="214" font-size="26" font-weight="700" fill="#ECF2F0" text-anchor="middle">' + (passed ? r.pLeft : r.left) + '</text>';
      out += '<circle cx="445" cy="205" r="76" fill="#16323d" stroke="' + rCol + '" stroke-width="5"/>';
      out += '<text x="445" y="214" font-size="26" font-weight="700" fill="#ECF2F0" text-anchor="middle">' + (passed ? r.pRight : r.right) + '</text>';
      out += '<line x1="238" y1="205" x2="362" y2="205" stroke="#FFE27A" stroke-width="5" stroke-dasharray="8 6"/>';
      out += '<circle cx="' + px + '" cy="135" r="26" fill="#FFE27A" stroke="#0B1418" stroke-width="3"/>';
      out += '<text x="' + px + '" y="144" font-size="24" font-weight="700" fill="#0B1418" text-anchor="middle">H⁺</text>';
      out += '<text x="155" y="325" font-size="24" font-weight="600" fill="' + lCol + '" text-anchor="middle">' + (r.donor === 'left' ? (passed ? 'Conj. base' : 'Donor (acid)') : (passed ? 'Conj. acid' : 'Taker (base)')) + '</text>';
      out += '<text x="445" y="325" font-size="24" font-weight="600" fill="' + rCol + '" text-anchor="middle">' + (r.donor === 'right' ? (passed ? 'Conj. base' : 'Donor (acid)') : (passed ? 'Conj. acid' : 'Taker (base)')) + '</text>';
      return out;
    },
    readout: function (s) {
      var r = RXNS[s.rxn];
      return [['Proton donor (acid)', r.dName + ' → ' + r.cBase], ['Proton acceptor (base)', r.aName + ' → ' + r.cAcid], ['Status', s.pass ? 'Proton passed' : 'Before pass']];
    },
    missions: [
      { id: 'm1', label: 'M1', text: 'Select <b>HCl + H₂O</b> and pass the proton (slider = 1).', steps: ['Pick HCl + H₂O', 'Slide pass to 1', 'CHECK'], check: function (s) { return s.rxn === 'hcl' && s.pass === 1; }, set: { rxn: 'hcl', pass: 1 }, bad: { rxn: 'hcl', pass: 0 }, no: 'Select HCl + H₂O and slide pass to 1.', yes: 'HCl donated H⁺ to water, making H₃O⁺ and Cl⁻.' },
      { id: 'm2', label: 'M2', text: 'Select <b>NH₃ + H₂O</b> and pass the proton so water acts as the acid.', steps: ['Pick NH₃ + H₂O', 'Slide pass to 1', 'CHECK'], check: function (s) { return s.rxn === 'nh3' && s.pass === 1; }, set: { rxn: 'nh3', pass: 1 }, bad: { rxn: 'nh3', pass: 0 }, no: 'Pick NH₃ + H₂O and pass the proton to NH₃.', yes: 'Ammonia has no OH⁻ yet makes OH⁻ by taking H⁺ from water.' },
      { id: 'm3', label: 'M3', text: 'Select <b>CH₃COOH + H₂O</b> and pass the proton.', steps: ['Pick CH₃COOH + H₂O', 'Slide pass to 1', 'CHECK'], check: function (s) { return s.rxn === 'ac' && s.pass === 1; }, set: { rxn: 'ac', pass: 1 }, bad: { rxn: 'ac', pass: 0 }, no: 'Pick CH₃COOH + H₂O and pass the proton.', yes: 'Ethanoic acid gives H⁺ to form ethanoate, CH₃COO⁻.' },
      { id: 'm4', label: 'M4', text: 'Select <b>HCO₃⁻ + H₂O</b> and pass the proton so bicarbonate acts as a base.', steps: ['Pick HCO₃⁻ + H₂O', 'Slide pass to 1', 'CHECK'], check: function (s) { return s.rxn === 'hco3' && s.pass === 1; }, set: { rxn: 'hco3', pass: 1 }, bad: { rxn: 'hco3', pass: 0 }, no: 'Pick HCO₃⁻ + H₂O and slide pass to 1.', yes: 'Bicarbonate catches H⁺ to become carbonic acid, H₂CO₃.' },
      { id: 'm5', label: 'M5', text: 'When any acid HA loses one proton H⁺, by how much does its charge change? Enter the number.', steps: ['H⁺ carries +1', 'Losing +1 shifts charge by −1', 'CHECK'], want: -1, tol: 0.01, no: 'Losing one +1 proton lowers charge by 1 (enter −1).', yes: 'Every conjugate base has charge 1 lower than its acid.' }
    ]
  });
})();
