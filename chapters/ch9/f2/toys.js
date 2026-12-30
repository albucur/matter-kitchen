/* IX.2 BENCH RUN · HANDLE SNAP. Attach functional groups to a carbon backbone and read pH, solubility, and scent. */
(function () {
  var H = window.MK_CH9_HANDLES;
  MKBench.run({
    id: 'handle-snap', title: 'HANDLE SNAP', hook: 'MK_TOY_HANDLE', aria: 'Handle snap bench: swap functional groups on a carbon backbone',
    start: { grp: 'oh', condense: 0 },
    legend: [['#4FD1B5', 'neutral / H-bond'], ['#F27430', 'acidic (−COOH)'], ['#5AA2E8', 'basic (−NH₂)']],
    controls: [
      { key: 'grp', type: 'seg', label: 'Functional group handle', items: [['oh', '−OH'], ['cooh', '−COOH'], ['nh2', '−NH₂'], ['ester', '−COO−'], ['amide', '−CONH−']] },
      { key: 'ans', type: 'entry', label: 'Numeric answer (when asked)', step: 0.1, digits: 1 }
    ],
    draw: function (s) {
      var h = H[s.grp] || H.oh;
      var col = s.grp === 'cooh' ? '#F27430' : (s.grp === 'nh2' ? '#5AA2E8' : (s.grp === 'ester' ? '#E5C06A' : '#4FD1B5'));
      var out = '<rect x="16" y="48" width="568" height="316" rx="14" fill="#0B181E" stroke="' + col + '" stroke-width="3"/>';
      out += '<text x="300" y="90" font-size="26" font-weight="700" fill="' + col + '" text-anchor="middle">' + h.family.toUpperCase() + ' (' + h.group + ')</text>';
      out += '<rect x="76" y="132" width="190" height="84" rx="14" fill="#17323D" stroke="#9FC4CC" stroke-width="3"/><text x="171" y="183" font-size="26" font-weight="700" fill="#ECF2F0" text-anchor="middle">R (backbone)</text>';
      out += '<line x1="266" y1="174" x2="334" y2="174" stroke="#E5C06A" stroke-width="8"/>';
      out += '<rect x="334" y="132" width="190" height="84" rx="14" fill="#102830" stroke="' + col + '" stroke-width="4"/><text x="429" y="183" font-size="26" font-weight="700" fill="' + col + '" text-anchor="middle">' + h.group + '</text>';
      out += '<text x="300" y="266" font-size="22" font-weight="700" fill="#ECF2F0" text-anchor="middle">' + h.example + '</text>';
      out += '<text x="300" y="304" font-size="22" font-weight="700" fill="#E5C06A" text-anchor="middle">pH ' + h.pH.toFixed(1) + ' · ' + h.smell + ' · bp ' + h.bp + ' °C</text>';
      out += '<text x="300" y="340" font-size="22" font-weight="700" fill="#99B3B8" text-anchor="middle">Water solubility: ' + h.sol + '</text>';
      return out;
    },
    readout: function (s) {
      var h = H[s.grp] || H.oh;
      return [['Family', h.family], ['pH (aq)', h.pH.toFixed(1)], ['Smell', h.smell], ['bp', h.bp + ' °C']];
    },
    missions: [
      { id: 'm1', label: 'M1', text: 'Snap on the handle that turns the chain into a <b>sour acid (pH ~2.9)</b>.', steps: ['Tap −COOH', 'Confirm pH 2.9 & vinegar smell', 'CHECK'], check: function (s) { return s.grp === 'cooh'; }, set: { grp: 'cooh' }, bad: { grp: 'oh' }, no: 'Carboxylic acids (−COOH) donate H⁺ and smell like vinegar.', yes: 'Carboxyl (−COOH) gives acetic acid at pH 2.9.' },
      { id: 'm2', label: 'M2', text: 'Snap on the handle that acts as a <b>weak base (pH ~11.4)</b>.', steps: ['Tap −NH₂', 'Confirm amine pH 11.4', 'CHECK'], check: function (s) { return s.grp === 'nh2'; }, set: { grp: 'nh2' }, bad: { grp: 'oh' }, no: 'Amines (−NH₂) accept H⁺ from water using nitrogen’s lone pair.', yes: 'Amine (−NH₂) raises pH to ~11.4.' },
      { id: 'm3', label: 'M3', text: 'Snap on the handle formed when <b>acetic acid + ethanol</b> condense and lose water.', steps: ['Tap −COO− (Ester)', 'Confirm fruity pear ethyl acetate', 'CHECK'], check: function (s) { return s.grp === 'ester'; }, set: { grp: 'ester' }, bad: { grp: 'oh' }, no: 'Carboxylic acid + alcohol ⇌ ester + H₂O.', yes: 'Ethyl acetate (−COO−) smells of pear drops.' },
      { id: 'm4', label: 'M4', text: 'How many <b>H₂O molecules</b> are released per ester link in CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + ? H₂O?', steps: ['One −OH plus one −H = 1 H₂O', 'Enter 1', 'CHECK'], want: 1, tol: 0.01, no: 'Each condensation link loses exactly 1 water molecule.', yes: '1 molecule of H₂O is lost per ester link.' },
      { id: 'm5', label: 'M5', bonus: true, text: 'Enter the molar mass of <b>ethyl acetate</b> (CH₃COOC₂H₅) in g/mol (acetic 60.05 + ethanol 46.07 − water 18.02).', steps: ['60.05 + 46.07 − 18.02 = 88.10', 'Enter 88.1', 'CHECK'], want: 88.1, tol: 0.15, no: 'Subtract water (18.02) from 60.05 + 46.07.', yes: 'Ethyl acetate molar mass is 88.11 g/mol.' }
    ]
  });
})();
