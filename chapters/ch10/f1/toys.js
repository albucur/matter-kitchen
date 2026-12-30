/* F.1 BENCH RUN · DOMINO BOARD. Switch off one rule of nature, trace the collapse chain, keep 3 undo tokens. */
(function () {
  var R = window.MK_CH10_RULES;
  MKBench.run({
    id: 'domino-board', title: 'DOMINO BOARD', hook: 'MK_TOY_DOMINO', aria: 'Colony Domino Board: switch off one rule of nature and trace the chain of failures',
    start: { rule: 'mass', undos: 3 },
    legend: [['#F27430', 'rule switched off'], ['#E5C06A', 'first failure'], ['#4FD1B5', 'undo tokens']],
    controls: [
      { key: 'rule', type: 'seg', label: 'Rule to switch OFF', items: [['mass', 'Mass'], ['shells', 'Shells'], ['eneg', 'E-neg'], ['angles', 'Angles'], ['entropy', 'Entropy'], ['barrier', 'Barriers'], ['redox', 'Redox']] },
      { key: 'ans', type: 'entry', label: 'Numeric answer (when asked)', step: 1, digits: 0 }
    ],
    draw: function (s) {
      var r = R[s.rule] || R.mass;
      var out = '<rect x="16" y="44" width="568" height="320" rx="14" fill="#0B181E" stroke="#F27430" stroke-width="3"/>';
      out += '<text x="300" y="82" font-size="22" font-weight="700" fill="#F27430" text-anchor="middle">OFF: ' + r.name.toUpperCase() + ' (' + r.batch + ')</text>';
      r.chain.forEach(function (step, idx) {
        var y = 104 + idx * 54;
        var col = idx === 0 ? '#E5C06A' : (idx === 3 ? '#F27430' : '#4FD1B5');
        out += '<rect x="44" y="' + y + '" width="512" height="42" rx="10" fill="#102830" stroke="' + col + '" stroke-width="2.5"/>';
        out += '<text x="64" y="' + (y + 28) + '" font-size="20" font-weight="700" fill="' + col + '">' + (idx + 1) + '. ' + step + '</text>';
      });
      out += '<text x="300" y="348" font-size="20" font-weight="700" fill="#9FC4CC" text-anchor="middle">Undo tokens: ' + s.undos + ' · Zones hit: ' + r.affectedZones + ' / 5</text>';
      return out;
    },
    readout: function (s) {
      var r = R[s.rule] || R.mass;
      return [['Rule OFF', r.name], ['First failure', r.firstFail], ['Zones hit', r.affectedZones + ' of 5']];
    },
    missions: [
      { id: 'm1', label: 'M1', text: 'Switch off <b>Electronegativity Difference</b> and trace why water loses polarity and saline fails.', steps: ['Tap E-neg', 'Read the 4-step collapse chain', 'CHECK'], check: function (s) { return s.rule === 'eneg'; }, set: { rule: 'eneg' }, bad: { rule: 'mass' }, no: 'Select E-neg to test switching off electronegativity difference.', yes: 'Without electronegativity difference, water loses its dipole, ice sinks, and salt will not dissolve.' },
      { id: 'm2', label: 'M2', text: 'Switch off <b>Activation Barriers</b> and see why stored fuels and cells cannot wait.', steps: ['Tap Barriers', 'Read step 1 of collapse', 'CHECK'], check: function (s) { return s.rule === 'barrier'; }, set: { rule: 'barrier' }, bad: { rule: 'mass' }, no: 'Select Barriers to drop Ea to zero.', yes: 'Without activation barriers, every exothermic reaction fires at once.' },
      { id: 'm3', label: 'M3', text: 'Switch off <b>Electron Transfer (Redox)</b> and check what happens to the radio and hospital lamp.', steps: ['Tap Redox', 'Confirm voltaic cells drop to 0.00 V', 'CHECK'], check: function (s) { return s.rule === 'redox'; }, set: { rule: 'redox' }, bad: { rule: 'angles' }, no: 'Select Redox to switch off electron transfer.', yes: 'Every voltaic cell drops to 0.00 V and smelting halts.' },
      { id: 'm4', label: 'M4', text: 'How many core rules are on the colony <b>Domino Board</b>? Enter the count.', steps: ['Count the rule switches', 'Enter 7', 'CHECK'], want: 7, tol: 0.01, no: 'Count Mass, Shells, E-neg, Angles, Entropy, Barriers, Redox = 7.', yes: '7 core rules hold up the colony bench.' },
      { id: 'm5', label: 'M5', bonus: true, text: 'How many <b>undo tokens</b> are on the Blank Run tray?', steps: ['Read the tray readout', 'Enter 3', 'CHECK'], want: 3, tol: 0.01, no: 'The Blank Run gives 3 undo tokens.', yes: '3 undo tokens.' }
    ]
  });
})();
