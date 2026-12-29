/* VI.5 BATCH TEST · Run the Plant. Meet the season's order inside the fuel and vessel limits. */
MKBench.test({
  id: 'run-plant', title: 'RUN THE PLANT', hook: 'MK_FIELD_PLANT', button: 'RUN THE SEASON',
  brief: 'The fields need <b>80 t</b> of ammonia this season from a feed that could make 100 t. Fuel may not pass <b>60 units</b> and the vessel is rated to <b>250 atm</b>. Set temperature, pressure and recycle.',
  start: { T: 750, P: 100, r: 50 },
  controls: [
    { key: 'T', type: 'slider', label: 'Temperature', min: 600, max: 850, step: 10, digits: 0, unit: 'K' },
    { key: 'P', type: 'slider', label: 'Pressure', min: 50, max: 300, step: 10, digits: 0, unit: 'atm' },
    { key: 'r', type: 'slider', label: 'Unused gas recycled', min: 0, max: 98, step: 1, digits: 0, unit: '%' }
  ],
  readout: function (s) { var x = MK_CH6_MODEL.plant(s.T, s.P, s.r / 100); return [['Ammonia', x.tonnes.toFixed(1) + ' t (need 80)'], ['Fuel', x.fuel.toFixed(1) + ' (limit 60)'], ['Vessel', s.P + ' atm (limit 250)']]; },
  check: function (v) {
    var x = MK_CH6_MODEL.plant(v.T, v.P, v.r / 100);
    if (v.P > 250) return 'The vessel is rated to 250 atm. Bring the pressure down.';
    if (x.fuel > 60) return 'Over the fuel limit: pressure and very high recycle both cost fuel.';
    if (x.tonnes < 80) return 'Short of 80 t. Balance speed against yield, then recycle more.';
    return '';
  },
  yes: 'Season met inside the limits. A compromise of speed, yield and cost.',
  answer: { T: 700, P: 220, r: 90 }, wrong: { T: 850, P: 300, r: 0 },
  steps: ['Temperature near 700 K', 'Pressure about 220 atm', 'Recycle about 90%']
});
