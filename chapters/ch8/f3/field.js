/* VIII.3 BATCH TEST · Wake the Radio (non-MC). */
MKBench.test({
  id: 'wake-radio', title: 'Wake the Radio', hook: 'MK_FT_RADIO', button: 'POWER RADIO',
  brief: 'Wire a <b>Zn | Cu</b> series battery pack (E° = 1.10 V per cell) to deliver at least <b>4.50 V</b> to the Saltmarsh harbour radio using the fewest cells.',
  start: { anode: 'cu', bridge: 'open' },
  controls: [
    { key: 'anode', type: 'seg', label: '1. Which metal is the anode (oxidised)?', items: [['zn', 'Zinc (−0.76 V)'], ['cu', 'Copper (+0.34 V)']] },
    { key: 'bridge', type: 'seg', label: '2. Salt bridge state', items: [['closed', 'Closed'], ['open', 'Open']] },
    { key: 'cells', type: 'entry', label: '3. Minimum Zn | Cu cells in series for ≥ 4.50 V', step: 1, digits: 0 },
    { key: 'volts', type: 'entry', label: '4. Resulting stack voltage (V)', step: 0.1, digits: 2, unit: 'V' }
  ],
  readout: function (s) {
    return [['Cell pair', 'E°(Cu) − E°(Zn) = 1.10 V'], ['Radio threshold', '≥ 4.50 V DC']];
  },
  check: function (v) {
    if (v.anode !== 'zn') return 'Zinc (−0.76 V) has the lower E°, so zinc is the anode (loses e⁻).';
    if (v.bridge !== 'closed') return 'The salt bridge must be closed or charge stalls at 0 V.';
    if (!MKBench.near(v.cells, 5, 0.01)) return '4 × 1.10 V = 4.40 V (too low); you need 5 cells.';
    if (!MKBench.near(v.volts, 5.50, 0.03)) return '5 cells × 1.10 V = 5.50 V.';
    return '';
  },
  yes: 'Harbour radio online at 5.50 V! Five Zn | Cu cells in series with a closed salt bridge.',
  answer: { anode: 'zn', bridge: 'closed', cells: '5', volts: '5.50' },
  wrong: { anode: 'cu', bridge: 'open', cells: '4', volts: '4.40' },
  steps: ['Zn is anode', 'Salt bridge closed', '5 cells minimum', 'Stack = 5.50 V']
});
