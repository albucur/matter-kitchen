/* VI.2 BENCH RUN · HILL AND HEAT. Arrhenius factor between T1 = 298 K and the chosen T, plus the energy curve. */
(function () {
  var U = MKCH, R = MK_CH6_R;
  function f(Ea, T1, T2) { return Math.exp(Ea * 1000 / R * (1 / T1 - 1 / T2)); }
  MKBench.run({
    id: 'hill-heat', title: 'HILL AND HEAT', hook: 'MK_TOY_HILL', aria: 'Energy hill and the spread of molecular energies',
    start: { Ea: 80, T: 298 },
    controls: [
      { key: 'Ea', type: 'slider', label: 'Hill height, Eₐ', min: 20, max: 150, step: 0.5, digits: 1, unit: 'kJ/mol' },
      { key: 'T', type: 'slider', label: 'Temperature', min: 288, max: 360, step: 1, digits: 0, unit: 'K' },
      { key: 'ans', type: 'entry', label: 'Your answer', step: 0.1, digits: 2 }
    ],
    draw: function (s) {
      var top = 230 - s.Ea * 1.2, out = '<path d="M30 230 L90 230 C170 230 180 ' + top + ' 230 ' + top + ' C280 ' + top + ' 300 330 380 330 L420 330" fill="none" stroke="#E2C275" stroke-width="5"/>';
      out += '<text x="30" y="262" font-size="22" fill="#ECF2F0">log + O₂</text><text x="320" y="366" font-size="22" fill="#ECF2F0">ash</text><text x="205" y="' + Math.max(28, top - 12) + '" font-size="24" font-weight="600" fill="#F27430">Eₐ ' + U.fmt(s.Ea, 1) + '</text>';
      var tall = 40 + (s.T - 288) * 0.9;
      out += '<path d="M440 330 C460 ' + (200 - (360 - s.T)) + ' 490 ' + (190 - (360 - s.T)) + ' 520 260 S570 320 590 ' + (330 - tall / 10) + '" fill="none" stroke="#99B3B8" stroke-width="4"/>';
      out += '<rect x="550" y="' + (330 - tall / 2) + '" width="40" height="' + tall / 2 + '" fill="#F27430" opacity=".7"/><text x="430" y="366" font-size="22" fill="#99B3B8">fast tail</text>';
      return out + '<text x="380" y="40" font-size="24" fill="#ECF2F0">' + U.fmt(s.T, 0) + ' K</text>';
    },
    readout: function (s) { return [['Rate compared with 298 K', U.fmt(f(s.Ea, 298, s.T), 2) + ' ×'], ['Rate gain for +10 K from 298 K', U.fmt(f(s.Ea, 298, 308), 2) + ' ×'], ['Arrhenius plot slope, −Eₐ/R', U.fmt(-s.Ea * 1000 / R, 0) + ' K']]; },
    missions: [
      { id: 'm1', label: 'M1', text: 'Find the <b>hill height</b> for which +10 K from 298 K <b>doubles</b> the rate.', steps: ['Move Eₐ', 'Watch the +10 K gain', 'Stop at 2.00 ×', 'CHECK'], check: function (s) { return Math.abs(s.Ea - 52.9) <= 0.6; }, set: { Ea: 53 }, bad: { Ea: 80 }, no: 'Not yet: the +10 K gain should read 2.00 ×.', yes: 'About 53 kJ/mol. The doubling rule belongs to that hill, not to every reaction.' },
      { id: 'm2', label: 'M2', text: 'With <b>Eₐ = 80 kJ/mol</b>, how many times faster at 308 K than at 298 K?', steps: ['Eₐ 80', 'Read the +10 K gain', 'CHECK'], need: { Ea: 80 }, setup: 'Set the hill to 80 kJ/mol first.', want: 2.85, tol: 0.03, no: 'Not yet. Read the +10 K gain.', yes: 'A taller hill gains more from the same warming.' },
      { id: 'm3', label: 'M3', text: 'For <b>Eₐ = 60 kJ/mol</b>, what is the slope of ln k against 1/T, in K? Include the sign.', steps: ['Eₐ 60', 'slope = −Eₐ/R', 'CHECK'], need: { Ea: 60 }, setup: 'Set the hill to 60 kJ/mol first.', want: -7216, tol: 8, no: 'Not yet. −60,000 J/mol ÷ 8.314 J/(mol·K).', yes: 'Slope −7,216 K.' },
      { id: 'm4', label: 'M4', text: 'The match: with <b>Eₐ = 120 kJ/mol</b>, find the temperature where the rate is at least <b>1,000 ×</b> the shelf rate at 298 K.', steps: ['Eₐ 120', 'Raise T', 'First reading over 1,000 ×', 'CHECK'], need: { Ea: 120 }, setup: 'Set the hill to 120 kJ/mol first.', check: function (s) { return s.T === 348 || s.T === 349; }, set: { T: 348 }, bad: { T: 298 }, no: 'Not yet: stop at the first temperature that passes 1,000 ×.', yes: 'About 348 K. A modest push, a thousand times the rate.' },
      { id: 'm5', label: 'M5', bonus: true, text: 'BONUS: a rate triples from 300 K to 320 K. What is <b>Eₐ</b> in kJ/mol?', steps: ['ln 3 = Eₐ/R (1/300 − 1/320)', 'CHECK'], want: 43.84, tol: 0.3, no: 'Not yet. Eₐ = R ln 3 ÷ (1/300 − 1/320).', yes: 'About 43.8 kJ/mol.' }
    ]
  });
})();
