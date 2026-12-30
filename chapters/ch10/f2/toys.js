/* F.2 BENCH RUN · HOSPITAL PLANNER. Order 7 stations within the 100-unit fuel cap and verify yields. */
(function () {
  var ST = window.MK_CH10_STATIONS, M = window.MK_CH10_MODEL;
  MKBench.run({
    id: 'hospital-planner', title: 'HOSPITAL PLANNER', hook: 'MK_TOY_HOSPITAL', aria: 'Field Hospital Planner: order stations, allot fuel within 100 units, and verify yields',
    start: { order: 'bad', cells: 2, litres: 1 },
    legend: [['#4FD1B5', 'valid order'], ['#E5C06A', 'fuel ledger'], ['#F27430', 'prerequisite block']],
    controls: [
      { key: 'order', type: 'seg', label: 'Station sequence', items: [['bad', 'Buffer→Saline (blocked)'], ['good', 'Saline→Buffer & Glass→Med']] },
      { key: 'cells', type: 'slider', label: 'Zn–Cu cells in series (1 to 6)', min: 1, max: 6, step: 1, digits: 0 },
      { key: 'litres', type: 'slider', label: 'Saline IV volume (1 to 5 L)', min: 1, max: 5, step: 1, digits: 0 },
      { key: 'ans', type: 'entry', label: 'Numeric answer (when asked)', step: 0.1, digits: 1 }
    ],
    draw: function (s) {
      var okOrd = s.order === 'good';
      var tot = M.planTotals(ST.map(function (x) { return x.id; }));
      var col = okOrd ? '#4FD1B5' : '#F27430';
      var out = '<rect x="16" y="44" width="568" height="320" rx="14" fill="#0B181E" stroke="' + col + '" stroke-width="3"/>';
      out += '<text x="300" y="84" font-size="23" font-weight="700" fill="' + col + '" text-anchor="middle">' + (okOrd ? 'ALL 7 STATIONS VALID · 5 GAUGES READY' : 'PREREQUISITE BLOCK: SALINE BEFORE BUFFER!') + '</text>';
      out += '<rect x="44" y="108" width="246" height="96" rx="12" fill="#102830" stroke="#E5C06A" stroke-width="3"/>';
      out += '<text x="167" y="148" font-size="21" font-weight="700" fill="#E5C06A" text-anchor="middle">FUEL LEDGER</text>';
      out += '<text x="167" y="186" font-size="24" font-weight="700" fill="#ECF2F0" text-anchor="middle">' + tot.fuel + ' / 100 units</text>';
      out += '<rect x="310" y="108" width="246" height="96" rx="12" fill="#102830" stroke="#5AA2E8" stroke-width="3"/>';
      out += '<text x="433" y="148" font-size="21" font-weight="700" fill="#5AA2E8" text-anchor="middle">POWER BANK</text>';
      out += '<text x="433" y="186" font-size="24" font-weight="700" fill="#ECF2F0" text-anchor="middle">' + M.cellBankVoltage(s.cells).toFixed(2) + ' V (' + s.cells + '×)</text>';
      out += '<text x="300" y="256" font-size="22" font-weight="700" fill="#4FD1B5" text-anchor="middle">Saline (' + s.litres + ' L): ' + M.salineGrams(s.litres).toFixed(1) + ' g NaCl · 2-wash med: 88.9%</text>';
      out += '<text x="300" y="302" font-size="20" font-weight="700" fill="#9FC4CC" text-anchor="middle">Total time: ' + tot.timeMin + ' min · Buffer target: pH 7.40</text>';
      return out;
    },
    readout: function (s) {
      var tot = M.planTotals(ST.map(function (x) { return x.id; }));
      return [['Order', s.order === 'good' ? 'VALID' : 'BLOCKED'], ['Total fuel', tot.fuel + ' / 100'], ['Bank V', M.cellBankVoltage(s.cells).toFixed(2) + ' V'], ['NaCl', M.salineGrams(s.litres).toFixed(1) + ' g']];
    },
    missions: [
      { id: 'm1', label: 'M1', text: 'Fix the <b>station sequence</b> so Saline precedes Buffer and Glass precedes Medicine.', steps: ['Tap Saline→Buffer & Glass→Med', 'Confirm VALID', 'CHECK'], check: function (s) { return s.order === 'good'; }, set: { order: 'good' }, bad: { order: 'bad' }, no: 'Switch to the valid prerequisite sequence.', yes: 'Prerequisites satisfied: all 7 stations run cleanly.' },
      { id: 'm2', label: 'M2', text: 'Set the <b>Zn–Cu cell bank</b> to deliver <b>4.40 V</b> for the hospital lamp and radio.', steps: ['Slide cells to 4', 'Read 4.40 V', 'CHECK'], check: function (s) { return s.cells === 4; }, set: { cells: 4 }, bad: { cells: 2 }, no: 'Each Zn–Cu cell gives 1.10 V, so 4 cells give 4.40 V.', yes: '4 × 1.10 V = 4.40 V — hospital lamp and radio online!' },
      { id: 'm3', label: 'M3', text: 'Dial the <b>Saline IV tank</b> to <b>3 L</b> and read the exact NaCl mass needed.', steps: ['Slide volume to 3 L', 'Read 27.0 g NaCl', 'CHECK'], check: function (s) { return s.litres === 3; }, set: { litres: 3 }, bad: { litres: 1 }, no: 'Set Saline volume to 3 L.', yes: '3 L × 9.0 g/L = 27.0 g NaCl.' },
      { id: 'm4', label: 'M4', text: 'Enter the <b>total fuel</b> (units) required by all 7 hospital stations.', steps: ['12+22+10+24+8+6+14 = 96', 'Enter 96', 'CHECK'], want: 96, tol: 0.5, no: 'Read the fuel ledger: 96 of 100 units.', yes: '96 fuel units — 4 units kept in storm reserve!' },
      { id: 'm5', label: 'M5', bonus: true, text: 'Enter the <b>NaCl mass (g)</b> for 3.0 L of 0.9% physiological saline (9.0 g/L).', steps: ['3.0 × 9.0 = 27.0', 'Enter 27.0', 'CHECK'], want: 27.0, tol: 0.1, no: 'Multiply 3.0 L by 9.0 g/L.', yes: '27.0 g NaCl weighed on a zeroed balance.' }
    ]
  });
})();
