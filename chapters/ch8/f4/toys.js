/* VIII.4 BENCH RUN · PLATING BATH. Run electrolysis with Faraday's law: m = I·t·M / (z·F). */
(function () {
  var M = window.MK_CH8_MODEL;
  MKBench.run({
    id: 'plating-bath', title: 'PLATING BATH', hook: 'MK_TOY_PLATING', aria: 'Plating bath bench: set current and time to plate copper or split water',
    start: { mode: 'cu', current: 2.0, mins: 30 },
    legend: [['#E08952', 'copper plated on spoon'], ['#4FD1B5', 'H₂ (2 vol) at cathode'], ['#F27430', 'O₂ (1 vol) at anode']],
    controls: [
      { key: 'mode', type: 'seg', label: 'Bath', items: [['cu', 'Copper plating (Cu²⁺)'], ['water', 'Water split (2 H₂O)']] },
      { key: 'current', type: 'slider', label: 'Current I (A)', min: 0.5, max: 5.0, step: 0.5, unit: 'A', digits: 1 },
      { key: 'mins', type: 'slider', label: 'Time t (min)', min: 5, max: 60, step: 1, unit: 'min', digits: 0 },
      { key: 'ans', type: 'entry', label: 'Answer (g, C, or ratio)', step: 0.01, digits: 2 }
    ],
    draw: function (s) {
      var r = M.faraday(s.current, s.mins, 63.546, 2);
      var out = '<rect x="20" y="54" width="560" height="306" rx="14" fill="#10262d" stroke="#2B4B57" stroke-width="3"/>';
      if (s.mode === 'cu') {
        var coat = Math.min(28, Math.round(r.mass * 8));
        out += '<text x="300" y="38" font-size="24" font-weight="700" fill="#E5C06A" text-anchor="middle">Cu²⁺ + 2 e⁻ → Cu(s) · ' + r.mass.toFixed(2) + ' g plated</text>';
        out += '<rect x="60" y="130" width="250" height="200" rx="14" fill="#1F5B84" stroke="#9FC4CC" stroke-width="4"/>';
        out += '<rect x="98" y="102" width="28" height="175" rx="6" fill="#D47B46" stroke="#F2B88C" stroke-width="2"/>';
        out += '<rect x="235" y="102" width="12" height="130" fill="#B4C8D4"/>';
        out += '<ellipse cx="241" cy="252" rx="' + (20 + coat / 2) + '" ry="' + (34 + coat / 2) + '" fill="#D47B46" stroke="#FFE27A" stroke-width="3"/>';
        out += '<rect x="345" y="145" width="205" height="170" rx="12" fill="#0B181E" stroke="#4FD1B5" stroke-width="3"/>';
        out += '<text x="448" y="195" font-size="22" font-weight="700" fill="#99B3B8" text-anchor="middle">BALANCE</text>';
        out += '<text x="448" y="255" font-size="38" font-weight="700" fill="#4FD1B5" text-anchor="middle">' + r.mass.toFixed(2) + ' g</text>';
        out += '<text x="448" y="295" font-size="20" font-weight="700" fill="#E5C06A" text-anchor="middle">Q = ' + Math.round(r.Q) + ' C</text>';
      } else {
        var h2Vol = (r.ne / 2) * 24.5; // L at 25°C approx
        var o2Vol = (r.ne / 4) * 24.5;
        var hBar = Math.min(160, Math.max(24, Math.round(h2Vol * 180)));
        out += '<text x="300" y="38" font-size="24" font-weight="700" fill="#E5C06A" text-anchor="middle">2 H₂O → 2 H₂ + O₂ · 2 : 1 gas volume</text>';
        out += '<rect x="115" y="100" width="110" height="225" rx="12" fill="#0B181E" stroke="#9FC4CC" stroke-width="3"/>';
        out += '<rect x="121" y="106" width="98" height="' + hBar + '" rx="8" fill="#4FD1B5" fill-opacity="0.5"/>';
        out += '<text x="170" y="200" font-size="24" font-weight="700" fill="#ECF2F0" text-anchor="middle">H₂ (2)</text>';
        out += '<rect x="375" y="100" width="110" height="225" rx="12" fill="#0B181E" stroke="#9FC4CC" stroke-width="3"/>';
        out += '<rect x="381" y="106" width="98" height="' + Math.round(hBar / 2) + '" rx="8" fill="#F27430" fill-opacity="0.5"/>';
        out += '<text x="430" y="160" font-size="24" font-weight="700" fill="#ECF2F0" text-anchor="middle">O₂ (1)</text>';
        out += '<text x="300" y="350" font-size="22" font-weight="700" fill="#4FD1B5" text-anchor="middle">H₂ : O₂ = ' + (h2Vol / o2Vol).toFixed(1) + ' : 1</text>';
      }
      return out;
    },
    readout: function (s) {
      var r = M.faraday(s.current, s.mins, 63.546, 2);
      return [
        ['Charge Q = I·t', Math.round(r.Q) + ' C'],
        ['Moles of e⁻ (Q/F)', r.ne.toFixed(4) + ' mol'],
        [s.mode === 'cu' ? 'Plated Cu mass' : 'Gas ratio H₂:O₂', s.mode === 'cu' ? r.mass.toFixed(2) + ' g' : '2.0 : 1']
      ];
    },
    missions: [
      { id: 'm1', label: 'M1', text: 'Set <b>Copper plating</b> to <b>2.0 A</b> for <b>30 min</b>. Enter the plated copper mass (g).', steps: ['Mode = Cu', 'I = 2.0 A, t = 30 min', 'Enter 1.19'], need: { mode: 'cu', current: 2.0, mins: 30 }, setup: 'Set Copper plating, 2.0 A, 30 min.', want: 1.19, tol: 0.02, no: 'm = 3600 × 63.546 / (2 × 96485) = 1.19 g.', yes: '1.19 g of solid copper plated onto the spoon!' },
      { id: 'm2', label: 'M2', text: 'Still at <b>2.0 A × 30 min</b>, enter the total charge <b>Q</b> in coulombs (C).', steps: ['30 min = 1800 s', 'Q = 2.0 × 1800', 'Enter 3600'], need: { mode: 'cu', current: 2.0, mins: 30 }, setup: 'Keep 2.0 A and 30 min.', want: 3600, tol: 5, no: 'Q = 2.0 A × 1800 s = 3600 C.', yes: '3600 C — charge is always amps times seconds.' },
      { id: 'm3', label: 'M3', text: 'Dial current and time in <b>Copper plating</b> so the balance reads <b>2.00 g</b> (±0.05 g).', steps: ['Try 2.0 A × 51 min (2.01 g)', 'or 4.0 A × 25 min (1.98 g)', 'CHECK'], check: function (s) { var r = M.faraday(s.current, s.mins, 63.546, 2); return s.mode === 'cu' && Math.abs(r.mass - 2.00) <= 0.05; }, set: { mode: 'cu', current: 2.0, mins: 51 }, bad: { mode: 'cu', current: 2.0, mins: 30 }, no: 'Adjust I and t until plated Cu is within 0.05 g of 2.00 g (e.g. 2.0 A × 51 min).', yes: 'Spot on! You can trade higher current for shorter time as long as I·t matches.' },
      { id: 'm4', label: 'M4', text: 'Switch to <b>Water split</b> and enter the volume ratio of <b>H₂ to O₂</b>.', steps: ['Pick Water split', '2 H₂O → 2 H₂ + O₂', 'Enter 2'], need: { mode: 'water' }, setup: 'Switch to Water split mode first.', want: 2, tol: 0.02, no: '2 moles H₂ form for every 1 mole O₂ → ratio = 2.', yes: 'Batch I’s 2:1 ratio returns right in the electrolysis tubes.' },
      { id: 'm5', label: 'M5', bonus: true, text: 'At <b>3600 C</b> (2.0 A × 30 min), enter the moles of electrons <b>n(e⁻) = Q/F</b>.', steps: ['3600 / 96485', '≈ 0.0373 mol', 'Enter 0.0373'], need: { mode: 'cu', current: 2.0, mins: 30 }, setup: 'Set Copper plating, 2.0 A, 30 min.', want: 0.0373, tol: 0.001, no: 'n(e⁻) = 3600 / 96485 = 0.0373 mol.', yes: 'Every 96,485 C moves one mole of electrons.' }
    ]
  });
})();
