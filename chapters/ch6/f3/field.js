/* VI.3 BATCH TEST · Pick the Catalyst. Rate after poisoning and cost, computed, then defended with the number. */
MKBench.test({
  id: 'pick-catalyst', title: 'PICK THE CATALYST', hook: 'MK_FIELD_PICK', button: 'DEFEND THE CHOICE',
  brief: 'At 700 K the uncatalysed hill is 100 kJ/mol. The plant needs at least <b>500 ×</b> speed <b>after trace poison</b>, at a cost of at most <b>10</b>.<br>' +
    '<b>W:</b> Eₐ 45, cost 90, loses 90% &nbsp; <b>X:</b> Eₐ 52, cost 2, loses 40%<br><b>Y:</b> Eₐ 78, cost 5, loses 20% &nbsp; <b>Z:</b> Eₐ 60, cost 8, loses 95%<br>Speed-up = e^((100 − Eₐ) × 1000 ÷ (R × 700)) × share kept. Choose one and defend it with its speed-up.',
  start: { s: 'W' },
  controls: [
    { key: 's', type: 'seg', label: 'Surface', items: [['W', 'W'], ['X', 'X'], ['Y', 'Y'], ['Z', 'Z']] },
    { key: 'v', type: 'entry', label: 'Its speed-up after poisoning (×)', step: 10, digits: 0 }
  ],
  check: function (v) {
    var t = MK_CH6_TRIAL[v.s], sp = MK_CH6_MODEL.speedup(t.Ea, 700, t.lost);
    if (!isFinite(v.v) || Math.abs(v.v - sp) > sp * 0.03) return 'Work out that surface first: the exponential, then multiply by the share it keeps.';
    if (sp < 500) return 'Your number is right, and it is below 500 ×. It cannot be defended.';
    if (t.cost > 10) return 'Fast enough, but cost ' + t.cost + ' is over the limit of 10.';
    return '';
  },
  yes: 'X: about 2,290 × after poisoning at cost 2. Lowest hill alone was not the answer.',
  answer: { s: 'X', v: '2289' }, wrong: { s: 'W', v: '1270' },
  steps: ['Compute each speed-up with the share kept', 'Drop the slow ones and the costly one', 'X, about 2,290 ×']
});
