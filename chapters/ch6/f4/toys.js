/* VI.4 BENCH RUN · EQUILIBRIUM TANK. N2O4 <=> 2 NO2: predict the shift, then poke. Colour follows [NO2]. */
(function () {
  var U = MKCH, M = MK_CH6_MODEL;
  var BASE = M.tank(0.1, 1, 298);
  function now(s) {
    var total = 0.1, V = 1, T = 298;
    if (s.poke === 'add') total = 0.15;
    if (s.poke === 'remove') total = 0.07;
    if (s.poke === 'squeeze') V = 0.5;
    if (s.poke === 'heat') T = 350;
    return M.tank(total, V, T);
  }
  function need(poke, guess) { return { poke: poke, guess: guess }; }
  function mk(id, label, poke, words, right, yes, steps) {
    return { id: id, label: label, text: words + ' <b>Predict first</b>, then apply it.', steps: steps, need: { poke: poke }, setup: 'Apply that poke first.', check: function (s) { return s.guess === right; }, set: { guess: right }, bad: { guess: 'none' === right ? 'no2' : 'none' }, no: 'Not quite. The system partly undoes what you did.', yes: yes };
  }
  MKBench.run({
    id: 'equilibrium-tank', title: 'EQUILIBRIUM TANK', hook: 'MK_TOY_TANK', aria: 'Sealed flask whose brown colour follows the amount of nitrogen dioxide, with concentration bars',
    start: { poke: 'rest', guess: null },
    legend: [['#a8602c', 'NO₂ (brown)'], ['#c9d6d8', 'N₂O₄ (colourless)']],
    controls: [
      { key: 'guess', type: 'seg', label: 'My prediction: the mixture shifts', items: [['no2', 'Toward NO₂'], ['n2o4', 'Toward N₂O₄'], ['none', 'No shift']] },
      { key: 'poke', type: 'seg', label: 'Poke the flask', items: [['rest', 'At rest'], ['add', 'Add N₂O₄'], ['remove', 'Remove gas'], ['squeeze', 'Squeeze'], ['heat', 'Heat']] },
      { key: 'ans', type: 'entry', label: 'Your answer (M4, M6)', step: 0.01, digits: 2 }
    ],
    draw: function (s) {
      var m = now(s), a = Math.min(0.92, m.no2 * 12 + 0.05);
      var out = '<path d="M150 60 L210 60 L210 140 C290 170 300 330 180 345 C60 330 70 170 150 140 Z" fill="rgb(168,96,44)" fill-opacity="' + a.toFixed(2) + '" stroke="#9fc4cc" stroke-width="4"/>';
      var h1 = Math.min(250, m.no2 * 1800), h2 = Math.min(250, m.n2o4 * 1800);
      out += '<rect x="340" y="' + (320 - h1) + '" width="70" height="' + h1 + '" fill="#a8602c"/><rect x="460" y="' + (320 - h2) + '" width="70" height="' + h2 + '" fill="#c9d6d8"/>';
      out += '<text x="350" y="356" font-size="24" fill="#ECF2F0">NO₂</text><text x="465" y="356" font-size="24" fill="#ECF2F0">N₂O₄</text>';
      return out + '<text x="320" y="40" font-size="24" font-weight="600" fill="#E2C275">N₂O₄ ⇌ 2 NO₂</text>';
    },
    readout: function (s) { var m = now(s); return [['[NO₂]', m.no2.toFixed(4) + ' mol/L'], ['[N₂O₄]', m.n2o4.toFixed(4) + ' mol/L'], ['K', m.K.toExponential(2) + (s.poke === 'heat' ? ' (changed)' : '')], ['At rest K', BASE.K.toExponential(2)]]; },
    missions: [
      mk('m1', 'M1', 'add', 'Add more N₂O₄.', 'no2', 'More reactant, so some of it turns into NO₂.', ['Predict', 'Add N₂O₄', 'CHECK']),
      mk('m2', 'M2', 'squeeze', 'Squeeze the flask to half its volume.', 'n2o4', 'Fewer moles of gas wins: toward N₂O₄, though both concentrations rose.', ['Predict', 'Squeeze', 'CHECK']),
      mk('m3', 'M3', 'heat', 'Heat to 350 K. Making NO₂ takes heat in.', 'no2', 'Toward NO₂, and this time K itself changed.', ['Predict', 'Heat', 'CHECK']),
      { id: 'm4', label: 'M4', text: 'After a squeeze at 298 K, what is K(after) ÷ K(before)?', steps: ['Squeeze', 'Compare K', 'CHECK'], need: { poke: 'squeeze' }, setup: 'Squeeze the flask first.', want: 1, tol: 0.001, no: 'Not yet. Only temperature changes K.', yes: 'Exactly 1.' },
      mk('m5', 'M5', 'remove', 'Draw some gas out of the flask.', 'no2', 'Lower concentrations favour the side with more moles: toward NO₂.', ['Predict', 'Remove gas', 'CHECK']),
      { id: 'm6', label: 'M6', bonus: true, text: 'BONUS ICE table: H₂ + I₂ ⇌ 2 HI, K = 49, 1.00 mol/L each. <b>[HI]</b> at equilibrium?', steps: ['(2x)² ÷ (1 − x)² = 49', '2x ÷ (1 − x) = 7', 'CHECK'], want: 1.556, tol: 0.006, no: 'Not yet. Take the square root of both sides.', yes: '1.56 mol/L.' }
    ]
  });
})();
