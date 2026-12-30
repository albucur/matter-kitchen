/* IX.1 BENCH RUN · ISOMER BUILDER. Compare C2H6O and C5H12 wirings, spot rotations, rank boiling points. */
(function () {
  var SHAPES = {
    ethanol:    { set: 'C₂H₆O', name: 'Ethanol (CH₃CH₂OH)',             bp: 78.4,  note: 'O–H hydrogen bonds → liquid',      dup: false },
    ether:      { set: 'C₂H₆O', name: 'Dimethyl ether (CH₃OCH₃)',        bp: -24.0, note: 'No O–H bond → gas at 20 °C',      dup: false },
    npentane:   { set: 'C₅H₁₂', name: 'n-Pentane (straight)',            bp: 36.1,  note: '0 branches · wide contact',        dup: false },
    isopentane: { set: 'C₅H₁₂', name: 'Isopentane (2-methylbutane)',     bp: 27.8,  note: '1 branch · medium contact',        dup: false },
    isoflip:    { set: 'C₅H₁₂', name: 'Flipped 2-methylbutane (SAME!)',  bp: 27.8,  note: 'Duplicate rotation of isopentane', dup: true  },
    neopentane: { set: 'C₅H₁₂', name: 'Neopentane (2,2-dimethylpropane)',bp: 9.5,   note: '2 branches · compact ball',        dup: false }
  };
  MKBench.run({
    id: 'isomer-builder', title: 'ISOMER BUILDER', hook: 'MK_TOY_ISOMER', aria: 'Isomer builder: compare C2H6O and C5H12 carbon wirings and boiling points',
    start: { shape: 'ethanol', rot: 0 },
    legend: [['#4FD1B5', 'distinct isomer'], ['#F27430', 'oxygen / branch'], ['#E5C06A', 'boiling point']],
    controls: [
      { key: 'shape', type: 'seg', label: 'Molecule wiring', items: [['ethanol', 'Ethanol'], ['ether', 'Ether'], ['npentane', 'n-Pentane'], ['isopentane', 'Isopentane'], ['isoflip', 'Flipped Iso'], ['neopentane', 'Neopentane']] },
      { key: 'ans', type: 'entry', label: 'Numeric answer (when asked)', step: 0.1, digits: 1 }
    ],
    draw: function (s) {
      var m = SHAPES[s.shape] || SHAPES.ethanol;
      var col = m.dup ? '#F27430' : '#4FD1B5';
      var out = '<rect x="16" y="48" width="568" height="316" rx="14" fill="#0B181E" stroke="' + col + '" stroke-width="3"/>';
      out += '<text x="300" y="88" font-size="24" font-weight="700" fill="' + col + '" text-anchor="middle">' + m.name + '</text>';
      if (s.shape === 'ethanol') {
        out += '<line x1="150" y1="190" x2="430" y2="190" stroke="#9FC4CC" stroke-width="6"/>';
        out += '<circle cx="150" cy="190" r="26" fill="#37474F" stroke="#ECF2F0" stroke-width="2"/><text x="150" y="198" font-size="22" font-weight="700" fill="#ECF2F0" text-anchor="middle">CH₃</text>';
        out += '<circle cx="250" cy="190" r="26" fill="#37474F" stroke="#ECF2F0" stroke-width="2"/><text x="250" y="198" font-size="22" font-weight="700" fill="#ECF2F0" text-anchor="middle">CH₂</text>';
        out += '<circle cx="350" cy="190" r="26" fill="#D9534F" stroke="#ECF2F0" stroke-width="2"/><text x="350" y="198" font-size="22" font-weight="700" fill="#ECF2F0" text-anchor="middle">O</text>';
        out += '<circle cx="430" cy="190" r="22" fill="#DCE6EC" stroke="#ECF2F0" stroke-width="2"/><text x="430" y="198" font-size="22" font-weight="700" fill="#0B181E" text-anchor="middle">H</text>';
      } else if (s.shape === 'ether') {
        out += '<line x1="180" y1="190" x2="420" y2="190" stroke="#9FC4CC" stroke-width="6"/>';
        out += '<circle cx="180" cy="190" r="26" fill="#37474F" stroke="#ECF2F0" stroke-width="2"/><text x="180" y="198" font-size="22" font-weight="700" fill="#ECF2F0" text-anchor="middle">CH₃</text>';
        out += '<circle cx="300" cy="190" r="26" fill="#D9534F" stroke="#ECF2F0" stroke-width="2"/><text x="300" y="198" font-size="22" font-weight="700" fill="#ECF2F0" text-anchor="middle">O</text>';
        out += '<circle cx="420" cy="190" r="26" fill="#37474F" stroke="#ECF2F0" stroke-width="2"/><text x="420" y="198" font-size="22" font-weight="700" fill="#ECF2F0" text-anchor="middle">CH₃</text>';
      } else if (s.shape === 'npentane') {
        out += '<line x1="120" y1="195" x2="480" y2="195" stroke="#9FC4CC" stroke-width="6"/>';
        [120, 210, 300, 390, 480].forEach(function (x) {
          out += '<circle cx="' + x + '" cy="195" r="22" fill="#37474F" stroke="#4FD1B5" stroke-width="2"/><text x="' + x + '" y="203" font-size="22" font-weight="700" fill="#ECF2F0" text-anchor="middle">C</text>';
        });
      } else if (s.shape === 'isopentane' || s.shape === 'isoflip') {
        var bx = s.shape === 'isopentane' ? 240 : 360;
        out += '<line x1="150" y1="220" x2="450" y2="220" stroke="#9FC4CC" stroke-width="6"/><line x1="' + bx + '" y1="220" x2="' + bx + '" y2="140" stroke="#F27430" stroke-width="6"/>';
        [150, 240, 360, 450].forEach(function (x) {
          out += '<circle cx="' + x + '" cy="220" r="22" fill="#37474F" stroke="#ECF2F0" stroke-width="2"/><text x="' + x + '" y="228" font-size="22" font-weight="700" fill="#ECF2F0" text-anchor="middle">C</text>';
        });
        out += '<circle cx="' + bx + '" cy="140" r="22" fill="#F27430" stroke="#ECF2F0" stroke-width="2"/><text x="' + bx + '" y="148" font-size="22" font-weight="700" fill="#0B181E" text-anchor="middle">C</text>';
      } else {
        out += '<line x1="210" y1="195" x2="390" y2="195" stroke="#9FC4CC" stroke-width="6"/><line x1="300" y1="125" x2="300" y2="265" stroke="#F27430" stroke-width="6"/>';
        [[300,195],[210,195],[390,195],[300,125],[300,265]].forEach(function (pt, idx) {
          out += '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="22" fill="' + (idx > 2 ? '#F27430' : '#37474F') + '" stroke="#ECF2F0" stroke-width="2"/><text x="' + pt[0] + '" y="' + (pt[1] + 8) + '" font-size="22" font-weight="700" fill="' + (idx > 2 ? '#0B181E' : '#ECF2F0') + '" text-anchor="middle">C</text>';
        });
      }
      out += '<text x="300" y="308" font-size="24" font-weight="700" fill="#E5C06A" text-anchor="middle">Formula ' + m.set + ' · bp = ' + m.bp.toFixed(1) + ' °C</text>';
      out += '<text x="300" y="344" font-size="22" font-weight="700" fill="#ECF2F0" text-anchor="middle">' + m.note + '</text>';
      return out;
    },
    readout: function (s) {
      var m = SHAPES[s.shape] || SHAPES.ethanol;
      return [['Formula', m.set], ['Boiling point', m.bp.toFixed(1) + ' °C'], ['Status', m.dup ? 'DUPLICATE ROTATION' : 'Distinct isomer']];
    },
    missions: [
      { id: 'm1', label: 'M1', text: 'Inspect <b>Dimethyl ether</b> (C₂H₆O) and see why it is a gas at room temperature.', steps: ['Tap Ether', 'Read bp = −24.0 °C', 'CHECK'], check: function (s) { return s.shape === 'ether'; }, set: { shape: 'ether' }, bad: { shape: 'ethanol' }, no: 'Select Ether to inspect CH₃OCH₃.', yes: 'Dimethyl ether has no O–H hydrogen bond, so it boils at −24.0 °C.' },
      { id: 'm2', label: 'M2', text: 'Select the <b>C₅H₁₂</b> isomer with the highest boiling point.', steps: ['Compare n-Pentane, Isopentane, Neopentane', 'Pick n-Pentane (36.1 °C)', 'CHECK'], check: function (s) { return s.shape === 'npentane'; }, set: { shape: 'npentane' }, bad: { shape: 'neopentane' }, no: 'The straightest chain has the widest London contact and highest boiling point.', yes: 'n-Pentane boils highest at 36.1 °C.' },
      { id: 'm3', label: 'M3', text: 'Spot the <b>duplicate rotation</b> among the C₅H₁₂ buttons.', steps: ['Select Flipped Iso', 'Confirm it is identical to Isopentane', 'CHECK'], check: function (s) { return s.shape === 'isoflip'; }, set: { shape: 'isoflip' }, bad: { shape: 'isopentane' }, no: 'Look for the flipped drawing of 2-methylbutane.', yes: 'Rotating 2-methylbutane on paper does not break any bonds — still 3 isomers total.' },
      { id: 'm4', label: 'M4', text: 'How many distinct structural isomers does <b>C₅H₁₂</b> have? Enter the number.', steps: ['n-pentane, isopentane, neopentane', 'Enter 3', 'CHECK'], want: 3, tol: 0.01, no: 'Count only distinct skeletons: straight, 1-branch, 2-branch.', yes: 'C₅H₁₂ has exactly 3 structural isomers.' },
      { id: 'm5', label: 'M5', bonus: true, text: 'How many structural isomers does <b>C₆H₁₄</b> have? Enter the number.', steps: ['From story IX.1', 'Enter 5', 'CHECK'], want: 5, tol: 0.01, no: 'C₄H₁₀ has 2, C₅H₁₂ has 3, C₆H₁₄ has 5.', yes: 'C₆H₁₄ has 5 structural isomers.' }
    ]
  });
})();
