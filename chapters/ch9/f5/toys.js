/* IX.5 BENCH RUN · DIFFRACTION BENCH. Adjust crystal plane spacing d and order n to read Bragg spots. */
(function () {
  var LAM = window.MK_CH9_LAMBDA; // 1.542 A
  MKBench.run({
    id: 'diffraction-bench', title: 'DIFFRACTION BENCH', hook: 'MK_TOY_BRAGG', aria: 'Diffraction bench: change crystal spacing d and order n to see Bragg spots and angle theta',
    start: { d: 2.82, n: 1 },
    legend: [['#4FD1B5', 'crystal planes (d)'], ['#E5C06A', 'Bragg spots'], ['#F27430', 'X-ray beam (1.542 Å)']],
    controls: [
      { key: 'd', type: 'slider', label: 'Crystal plane spacing d (Å)', min: 1.80, max: 4.00, step: 0.02, digits: 2 },
      { key: 'n', type: 'seg', label: 'Diffraction order n', items: [[1, 'n = 1 (1st order)'], [2, 'n = 2 (2nd order)']] },
      { key: 'ans', type: 'entry', label: 'Numeric answer (when asked)', step: 0.1, digits: 1 }
    ],
    draw: function (s) {
      var th = window.MK_CH9_MODEL.braggThetaDeg(s.n, LAM, s.d);
      var out = '<rect x="16" y="48" width="568" height="316" rx="14" fill="#0B181E" stroke="#4FD1B5" stroke-width="3"/>';
      out += '<text x="300" y="84" font-size="24" font-weight="700" fill="#E5C06A" text-anchor="middle">BRAGG DIFFRACTION · λ = 1.542 Å (Cu Kα)</text>';
      // Left: crystal cell
      out += '<rect x="44" y="106" width="236" height="170" rx="10" fill="#10242C" stroke="#2B4B57" stroke-width="2"/>';
      var gap = Math.round(18 + (s.d - 1.8) * 18);
      for (var r = 0; r < 3; r++) {
        var yy = 142 + r * gap;
        if (yy < 262) {
          out += '<line x1="64" y1="' + yy + '" x2="260" y2="' + yy + '" stroke="#4FD1B5" stroke-width="2" stroke-dasharray="6 4"/>';
          [94, 162, 230].forEach(function (xx) { out += '<circle cx="' + xx + '" cy="' + yy + '" r="8" fill="#4FD1B5"/>'; });
        }
      }
      out += '<text x="162" y="264" font-size="22" font-weight="700" fill="#ECF2F0" text-anchor="middle">d = ' + s.d.toFixed(2) + ' Å</text>';
      // Right: reciprocal spot plate
      out += '<rect x="320" y="106" width="236" height="170" rx="10" fill="#071116" stroke="#E5C06A" stroke-width="2"/>';
      var sp = th !== null ? Math.min(84, Math.round(th * 2.1)) : 84;
      out += '<circle cx="438" cy="191" r="10" fill="#F27430"/>';
      if (th !== null) {
        [[438 - sp, 191], [438 + sp, 191], [438, 191 - Math.round(sp * 0.65)], [438, 191 + Math.round(sp * 0.65)]].forEach(function (pt) {
          out += '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="8" fill="#E5C06A"/>';
        });
      }
      out += '<text x="300" y="318" font-size="24" font-weight="700" fill="#4FD1B5" text-anchor="middle">' + (th !== null ? 'n = ' + s.n + ' · θ = ' + th.toFixed(1) + '°' : 'No diffraction (nλ ≥ 2d)') + '</text>';
      out += '<text x="300" y="350" font-size="22" font-weight="700" fill="#99B3B8" text-anchor="middle">Wider d → smaller θ (tighter spots)</text>';
      return out;
    },
    readout: function (s) {
      var th = window.MK_CH9_MODEL.braggThetaDeg(s.n, LAM, s.d);
      return [['λ (Cu Kα)', '1.542 Å'], ['Spacing d', s.d.toFixed(2) + ' Å'], ['Bragg θ', th !== null ? th.toFixed(1) + '°' : 'none']];
    },
    missions: [
      { id: 'm1', label: 'M1', text: 'Set salt’s plane spacing <b>d = 2.82 Å</b> at <b>n = 1</b> and read θ.', steps: ['d = 2.82 Å, n = 1', 'Read θ = 15.9°', 'CHECK'], check: function (s) { return Math.abs(s.d - 2.82) < 0.015 && s.n === 1; }, set: { d: 2.82, n: 1 }, bad: { d: 2.00, n: 1 }, no: 'Set d = 2.82 Å and n = 1.', yes: 'NaCl first-order Cu Kα spot sits at θ = 15.9°.' },
      { id: 'm2', label: 'M2', text: 'Keep <b>d = 2.82 Å</b> and switch to <b>2nd order (n = 2)</b>.', steps: ['Select n = 2', 'Read θ = 33.1°', 'CHECK'], check: function (s) { return Math.abs(s.d - 2.82) < 0.015 && s.n === 2; }, set: { d: 2.82, n: 2 }, bad: { d: 2.82, n: 1 }, no: 'Set d = 2.82 Å and n = 2.', yes: 'Second-order NaCl reflection sits at θ = 33.1°.' },
      { id: 'm3', label: 'M3', text: 'Demonstrate the <b>reciprocal rule</b>: widen d to ≥ 3.60 Å (n = 1) and watch the spots pull inward.', steps: ['Set n = 1 and d ≥ 3.60 Å', 'Notice θ drops below 12.4°', 'CHECK'], check: function (s) { return s.n === 1 && s.d >= 3.60; }, set: { d: 3.60, n: 1 }, bad: { d: 2.00, n: 1 }, no: 'Set n = 1 and slide d to 3.60 Å or wider.', yes: 'Wider real-space spacing gives tighter diffraction spots!' },
      { id: 'm4', label: 'M4', text: 'Enter the <b>1st-order Bragg angle θ (°)</b> for NaCl (d = 2.82 Å, λ = 1.542 Å) to 1 decimal.', steps: ['arcsin(1.542 / 5.64) = 15.9°', 'Enter 15.9', 'CHECK'], want: 15.9, tol: 0.2, no: 'Use sin θ = 1.542 / (2 × 2.82).', yes: 'θ = 15.9°.' },
      { id: 'm5', label: 'M5', bonus: true, text: 'A crystal gives an <b>n = 1</b> spot at <b>θ = 20.0°</b> with λ = 1.542 Å. Enter plane spacing <b>d (Å)</b> to 2 decimals.', steps: ['d = 1.542 / (2 sin 20°) = 2.25 Å', 'Enter 2.25', 'CHECK'], want: 2.25, tol: 0.04, no: 'Rearrange d = λ / (2 sin 20°).', yes: 'd = 2.25 Å.' }
    ]
  });
})();
