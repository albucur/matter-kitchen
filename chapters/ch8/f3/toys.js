/* VIII.3 BENCH RUN · CELL BUILDER. Pair metals, close the salt bridge, and stack cells to wake the 4.5 V radio. */
(function () {
  var M = window.MK_CH8_MODEL;
  MKBench.run({
    id: 'cell-builder', title: 'CELL BUILDER', hook: 'MK_TOY_CELL', aria: 'Cell builder bench: pick anode and cathode, toggle salt bridge, stack cells in series',
    start: { anode: 'zn', cathode: 'cu', cells: 1, bridge: true },
    legend: [['#F27430', 'anode (oxidation)'], ['#4FD1B5', 'cathode / radio online'], ['#E5C06A', 'salt bridge']],
    controls: [
      { key: 'anode', type: 'seg', label: 'Anode (−)', items: [['mg', 'Mg (−2.37 V)'], ['zn', 'Zn (−0.76 V)'], ['fe', 'Fe (−0.44 V)']] },
      { key: 'cathode', type: 'seg', label: 'Cathode (+)', items: [['cu', 'Cu (+0.34 V)'], ['ag', 'Ag (+0.80 V)']] },
      { key: 'cells', type: 'slider', label: 'Cells in series', min: 1, max: 6, step: 1, digits: 0 },
      { key: 'bridge', type: 'toggle', label: 'Salt bridge closed (break-one-rule: turn off)' },
      { key: 'ans', type: 'entry', label: 'Voltage (V) or ΔG° (kJ)', step: 0.1, digits: 2 }
    ],
    draw: function (s) {
      var r = M.cellSolve(s.anode, s.cathode, s.cells, s.bridge);
      var radioOn = r.vStack >= 4.5;
      var out = '<rect x="20" y="54" width="560" height="306" rx="14" fill="#10262d" stroke="#2B4B57" stroke-width="3"/>';
      out += '<text x="300" y="38" font-size="24" font-weight="700" fill="#E5C06A" text-anchor="middle">' + s.cells + ' × (' + r.anode.sym + ' | ' + r.cathode.sym + ') · ' + r.vStack.toFixed(2) + ' V</text>';
      // Two beakers
      out += '<rect x="52" y="160" width="145" height="150" rx="12" fill="#1C465A" stroke="#9FC4CC" stroke-width="3"/>';
      out += '<rect x="92" y="128" width="28" height="140" rx="5" fill="' + r.anode.col + '" stroke="#F27430" stroke-width="3"/>';
      out += '<text x="124" y="336" font-size="20" font-weight="700" fill="#F27430" text-anchor="middle">Anode: ' + r.anode.sym + '</text>';
      out += '<rect x="255" y="160" width="145" height="150" rx="12" fill="#1F5B84" stroke="#9FC4CC" stroke-width="3"/>';
      out += '<rect x="336" y="128" width="28" height="140" rx="5" fill="' + r.cathode.col + '" stroke="#4FD1B5" stroke-width="3"/>';
      out += '<text x="328" y="336" font-size="20" font-weight="700" fill="#4FD1B5" text-anchor="middle">Cathode: ' + r.cathode.sym + '</text>';
      // Wire + voltmeter
      out += '<path d="M 106 128 L 106 86 L 350 86 L 350 128" fill="none" stroke="' + (r.bridgeOpen ? '#667B84' : '#F27430') + '" stroke-width="5"/>';
      out += '<rect x="178" y="64" width="100" height="44" rx="10" fill="#0B181E" stroke="' + (r.bridgeOpen ? '#E0405A' : '#4FD1B5') + '" stroke-width="3"/>';
      out += '<text x="228" y="94" font-size="22" font-weight="700" fill="' + (r.bridgeOpen ? '#E0405A' : '#4FD1B5') + '" text-anchor="middle">' + r.vStack.toFixed(2) + 'V</text>';
      // Salt bridge
      if (!r.bridgeOpen) {
        out += '<path d="M 164 235 L 164 150 Q 164 130 184 130 L 268 130 Q 288 130 288 150 L 288 235" fill="none" stroke="#E5C06A" stroke-width="14" stroke-linecap="round"/>';
      } else {
        out += '<text x="226" y="154" font-size="20" font-weight="700" fill="#E0405A" text-anchor="middle">BRIDGE OPEN</text>';
      }
      // Radio status panel
      out += '<rect x="424" y="110" width="136" height="200" rx="12" fill="#0B181E" stroke="' + (radioOn ? '#4FD1B5' : '#2B4B57') + '" stroke-width="4"/>';
      out += '<circle cx="492" cy="175" r="30" fill="' + (radioOn ? '#FFE27A' : '#1E323A') + '" stroke="' + (radioOn ? '#F27430' : '#4A626C') + '" stroke-width="4"/>';
      out += '<text x="492" y="242" font-size="20" font-weight="700" fill="' + (radioOn ? '#4FD1B5' : '#99B3B8') + '" text-anchor="middle">' + (radioOn ? 'RADIO ON' : 'RADIO OFF') + '</text>';
      out += '<text x="492" y="276" font-size="22" font-weight="700" fill="#E5C06A" text-anchor="middle">≥ 4.50 V</text>';
      return out;
    },
    readout: function (s) {
      var r = M.cellSolve(s.anode, s.cathode, s.cells, s.bridge);
      return [
        ['Single cell E°', r.eSingle.toFixed(2) + ' V'],
        ['Stack voltage', r.vStack.toFixed(2) + ' V (' + (r.vStack >= 4.5 ? 'Radio ON ✓' : 'Below 4.5 V') + ')'],
        ['Single cell ΔG°', r.dG.toFixed(1) + ' kJ/mol']
      ];
    },
    missions: [
      { id: 'm1', label: 'M1', text: 'Build 1 closed <b>Zn | Cu</b> cell and enter its voltage (V).', steps: ['Zn anode, Cu cathode', '1 cell, bridge ON', 'Enter 1.10'], need: { anode: 'zn', cathode: 'cu', cells: 1, bridge: true }, setup: 'Set Zn anode, Cu cathode, 1 cell, bridge ON.', want: 1.10, tol: 0.02, no: 'E°cell = +0.34 − (−0.76) = 1.10 V.', yes: '1.10 V — the classic Daniell cell.' },
      { id: 'm2', label: 'M2', text: 'Break one rule: open the <b>Salt Bridge</b> and verify the stack drops to 0.00 V.', steps: ['Toggle Salt bridge OFF', 'Check voltage = 0', 'CHECK'], check: function (s) { return s.bridge === false; }, set: { anode: 'zn', cathode: 'cu', cells: 1, bridge: false }, bad: { anode: 'zn', cathode: 'cu', cells: 1, bridge: true }, no: 'Toggle the salt bridge OFF to break the ionic circuit.', yes: 'Without spectator ions balancing charge, current stops at 0.00 V.' },
      { id: 'm3', label: 'M3', text: 'Close the bridge and stack <b>Zn | Cu</b> cells to wake the <b>4.5 V</b> radio with the fewest cells.', steps: ['Zn | Cu, bridge ON', 'Set cells = 5 (5.50 V)', 'CHECK'], check: function (s) { return s.anode === 'zn' && s.cathode === 'cu' && s.bridge === true && s.cells === 5; }, set: { anode: 'zn', cathode: 'cu', cells: 5, bridge: true }, bad: { anode: 'zn', cathode: 'cu', cells: 4, bridge: true }, no: '4 cells give 4.40 V (too low); 5 cells give 5.50 V.', yes: 'Radio lamp lit! Five Zn | Cu cells deliver 5.50 V.' },
      { id: 'm4', label: 'M4', text: 'For 1 <b>Zn | Cu</b> cell (n = 2, E° = 1.10 V), enter <b>ΔG°</b> in kJ/mol.', steps: ['ΔG° = −nFE° / 1000', '−2 × 96485 × 1.10 / 1000', 'Enter −212.3'], need: { anode: 'zn', cathode: 'cu', cells: 1, bridge: true }, setup: 'Set 1 closed Zn | Cu cell first.', want: -212.27, tol: 1.0, no: 'ΔG° = −2 × 96,485 × 1.10 / 1000 = −212.3 kJ/mol.', yes: 'Negative 212 kJ/mol drives the electrons downhill.' },
      { id: 'm5', label: 'M5', bonus: true, text: 'Switch to <b>Zn | Ag</b> (1.56 V/cell). Stack the fewest cells to hit ≥ 4.5 V and enter the stack voltage.', steps: ['Zn | Ag, bridge ON', '3 cells → 4.68 V', 'Enter 4.68'], need: { anode: 'zn', cathode: 'ag', cells: 3, bridge: true }, setup: 'Set Zn | Ag, 3 cells, bridge ON.', want: 4.68, tol: 0.03, no: '3 × 1.56 V = 4.68 V (2 cells give only 3.12 V).', yes: 'Higher E°cell means fewer cells in the battery pack!' }
    ]
  });
})();
