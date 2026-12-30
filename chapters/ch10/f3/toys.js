/* F.3 BENCH RUN · OPEN FRONTIER BENCH. Inspect 5 unsolved problems and stamp a first-experiment card. */
(function () {
  var OP = window.MK_CH10_OPEN;
  function wrapTwo(str, max) {
    var words = String(str || '').split(/\s+/), l1 = '', l2 = '';
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (!l1 || (l1.length + 1 + w.length <= max && !l2)) l1 = l1 ? l1 + ' ' + w : w;
      else if (!l2 || l2.length + 1 + w.length <= max) l2 = l2 ? l2 + ' ' + w : w;
      else { l2 = l2.replace(/\s+\S*$/, '') + '…'; break; }
    }
    return [l1, l2];
  }
  MKBench.run({
    id: 'open-frontier', title: 'OPEN FRONTIER BENCH', hook: 'MK_TOY_OPEN', aria: 'Open Frontier Bench: inspect five unsolved chemistry problems and stamp a first-experiment card',
    start: { prob: 'nitrogen', stamped: 0 },
    legend: [['#E5C06A', 'still open'], ['#4FD1B5', 'first experiment'], ['#5AA2E8', 'replication']],
    controls: [
      { key: 'prob', type: 'seg', label: 'Open problem card', items: [['nitrogen', 'N₂ Fixation'], ['supercond', 'Superconductor'], ['co2fuel', 'CO₂→Fuel'], ['plastics', 'Unmaking Plastic'], ['resistance', 'Anti-Resistance']] },
      { key: 'stamped', type: 'seg', label: 'Card status', items: [[0, 'Inspecting'], [1, 'STAMP: STILL OPEN']] },
      { key: 'ans', type: 'entry', label: 'Numeric answer (when asked)', step: 0.5, digits: 1 }
    ],
    draw: function (s) {
      var p = OP[s.prob] || OP.nitrogen;
      var col = s.stamped ? '#4FD1B5' : '#E5C06A';
      var lines = wrapTwo(p.firstTest, 44);
      var out = '<rect x="16" y="40" width="568" height="328" rx="14" fill="#0B181E" stroke="' + col + '" stroke-width="3"/>';
      out += '<text x="300" y="78" font-size="22" font-weight="700" fill="' + col + '" text-anchor="middle">' + p.title.toUpperCase() + '</text>';
      out += '<text x="300" y="114" font-size="21" font-weight="700" fill="#9FC4CC" text-anchor="middle">Linked to Batch ' + p.batch + ' · BONUS FRONTIER</text>';
      out += '<rect x="32" y="130" width="536" height="102" rx="10" fill="#102830" stroke="#5AA2E8" stroke-width="2"/>';
      out += '<text x="300" y="160" font-size="21" font-weight="700" fill="#5AA2E8" text-anchor="middle">FIRST EXPERIMENT TO RUN</text>';
      out += '<text x="300" y="190" font-size="21" font-weight="600" fill="#ECF2F0" text-anchor="middle">' + lines[0] + '</text>';
      if (lines[1]) out += '<text x="300" y="218" font-size="21" font-weight="600" fill="#ECF2F0" text-anchor="middle">' + lines[1] + '</text>';
      out += '<rect x="150" y="246" width="300" height="60" rx="12" fill="' + (s.stamped ? '#153E3A' : '#172A33') + '" stroke="' + col + '" stroke-width="3"/>';
      out += '<text x="300" y="284" font-size="24" font-weight="800" fill="' + col + '" text-anchor="middle">' + (s.stamped ? 'STAMPED · STILL OPEN' : 'UNSTAMPED CARD') + '</text>';
      out += '<text x="300" y="346" font-size="21" font-weight="700" fill="#9FC4CC" text-anchor="middle">N≡N = 945 kJ/mol · CO₂ ΔH°f = −393.5 kJ/mol</text>';
      return out;
    },
    readout: function (s) {
      var p = OP[s.prob] || OP.nitrogen;
      return [['Problem', p.title], ['Status', s.stamped ? 'STILL OPEN (stamped)' : 'Inspecting'], ['Open count', '5 cards']];
    },
    missions: [
      { id: 'm1', label: 'M1', text: 'Inspect <b>Room-Temperature Superconductor</b> (and why LK-99 failed replication).', steps: ['Tap Superconductor', 'Read 4-probe + Meissner test', 'CHECK'], check: function (s) { return s.prob === 'supercond'; }, set: { prob: 'supercond' }, bad: { prob: 'nitrogen' }, no: 'Select the Superconductor card.', yes: 'Extraordinary claims need independent replication: zero resistance AND Meissner flux expulsion.' },
      { id: 'm2', label: 'M2', text: 'Inspect <b>Medicines Germs Cannot Outrun</b> to close the IX.4 Cold Case.', steps: ['Tap Anti-Resistance', 'See how survivors breed mutations', 'CHECK'], check: function (s) { return s.prob === 'resistance'; }, set: { prob: 'resistance' }, bad: { prob: 'nitrogen' }, no: 'Select Anti-Resistance.', yes: 'Cold Case closed: surviving germs pass mutations on — dual-pocket designs are still open.' },
      { id: 'm3', label: 'M3', text: 'Choose any open problem and <b>stamp your card STILL OPEN</b>.', steps: ['Tap STAMP: STILL OPEN', 'CHECK'], check: function (s) { return s.stamped === 1; }, set: { stamped: 1 }, bad: { stamped: 0 }, no: 'Tap STAMP: STILL OPEN to pin your card to the bench.', yes: 'Card pinned to the open bench. STILL OPEN.' },
      { id: 'm4', label: 'M4', text: 'Enter the <b>N≡N triple-bond energy (kJ/mol)</b> that gentle nitrogen fixation must crack.', steps: ['Read 945 kJ/mol', 'Enter 945', 'CHECK'], want: 945, tol: 1, no: 'The N≡N bond energy is 945 kJ/mol.', yes: '945 kJ/mol — bacteria crack it at 25 °C!' },
      { id: 'm5', label: 'M5', bonus: true, text: 'Enter the magnitude of <b>CO₂ standard formation enthalpy |ΔH°f| (kJ/mol)</b>.', steps: ['|−393.5| = 393.5', 'Enter 393.5', 'CHECK'], want: 393.5, tol: 0.5, no: 'CO₂ sits 393.5 kJ/mol below C + O₂.', yes: '393.5 kJ/mol — the thermodynamic floor for CO₂-to-fuel.' }
    ]
  });
})();
