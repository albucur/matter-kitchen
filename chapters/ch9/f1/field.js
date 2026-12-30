/* IX.1 BATCH TEST · All the Wirings (non-MC). */
MKBench.test({
  id: 'all-wirings', title: 'All the Wirings', hook: 'MK_FT_WIRINGS', button: 'CHECK WIRINGS',
  brief: 'Count the distinct structural isomers of <b>C₅H₁₂</b> (no duplicate rotations), rank their boiling points from highest to lowest, and confirm why <b>C₂H₆O</b> has one liquid and one gas.',
  start: { hi: 'neopentane', lo: 'npentane', hbond: 'ether' },
  controls: [
    { key: 'count', type: 'entry', label: '1. Number of distinct structural isomers of C₅H₁₂', step: 1, digits: 0 },
    { key: 'hi', type: 'seg', label: '2. Highest boiling point C₅H₁₂ isomer (36.1 °C)', items: [['npentane', 'n-Pentane'], ['isopentane', 'Isopentane'], ['neopentane', 'Neopentane']] },
    { key: 'lo', type: 'seg', label: '3. Lowest boiling point C₅H₁₂ isomer (9.5 °C)', items: [['npentane', 'n-Pentane'], ['isopentane', 'Isopentane'], ['neopentane', 'Neopentane']] },
    { key: 'hbond', type: 'seg', label: '4. C₂H₆O isomer that forms O–H hydrogen bonds', items: [['ethanol', 'Ethanol'], ['ether', 'Dimethyl ether']] },
    { key: 'c6', type: 'entry', label: '5. Number of structural isomers of C₆H₁₄', step: 1, digits: 0 }
  ],
  readout: function (s) {
    return [['Ranking', 'Highest: ' + s.hi + ' · Lowest: ' + s.lo], ['H-bonding C₂H₆O', s.hbond]];
  },
  check: function (v) {
    if (!MKBench.near(v.count, 3, 0.01)) return 'C₅H₁₂ has 3 distinct isomers: n-pentane, isopentane, and neopentane.';
    if (v.hi !== 'npentane') return 'Straight n-pentane has the widest surface contact and highest boiling point (36.1 °C).';
    if (v.lo !== 'neopentane') return 'Compact ball-like neopentane has the least contact and lowest boiling point (9.5 °C).';
    if (v.hbond !== 'ethanol') return 'Ethanol (CH₃CH₂OH) has an O–H bond for hydrogen bonding; dimethyl ether does not.';
    if (!MKBench.near(v.c6, 5, 0.01)) return 'C₆H₁₄ has 5 structural isomers.';
    return '';
  },
  yes: 'All C₅H₁₂ wirings counted without duplicates and ranked cleanly by shape.',
  answer: { count: '3', hi: 'npentane', lo: 'neopentane', hbond: 'ethanol', c6: '5' },
  wrong: { count: '4', hi: 'neopentane', lo: 'npentane', hbond: 'ether', c6: '3' },
  steps: ['3 isomers of C₅H₁₂', 'Highest bp: n-Pentane', 'Lowest bp: Neopentane', 'H-bonds: Ethanol', '5 isomers of C₆H₁₄']
});
