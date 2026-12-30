/* VIII.2 BENCH RUN · METAL LADDER. Dip metal strips into ion dishes and rank by standard reduction potential E°. */
(function () {
  var M = window.MK_CH8_MODEL, MET = window.MK_CH8_METALS;
  var LIST = ['zn', 'fe', 'cu', 'ag', 'au'];
  MKBench.run({
    id: 'metal-ladder', title: 'METAL LADDER', hook: 'MK_TOY_LADDER8', aria: 'Metal ladder bench: dip metal strips into ion solutions and read E0 gap',
    start: { strip: 'zn', ion: 'cu' },
    legend: [['#4FD1B5', 'coating forms (ΔE° > 0)'], ['#99B3B8', 'no reaction (ΔE° ≤ 0)'], ['#E5C06A', 'E° in volts']],
    controls: [
      { key: 'strip', type: 'seg', label: 'Metal strip', items: LIST.map(function (k) { return [k, MET[k].sym]; }) },
      { key: 'ion', type: 'seg', label: 'Solution ion', items: LIST.map(function (k) { return [k, MET[k].ion]; }) },
      { key: 'ans', type: 'entry', label: 'Potential / ΔE° (V)', step: 0.02, digits: 2 }
    ],
    draw: function (s) {
      var st = MET[s.strip], io = MET[s.ion], res = M.displaces(s.strip, s.ion);
      var out = '<rect x="20" y="54" width="560" height="306" rx="14" fill="#10262d" stroke="#2B4B57" stroke-width="3"/>';
      out += '<text x="300" y="38" font-size="24" font-weight="700" fill="#E5C06A" text-anchor="middle">' + st.sym + '(s) dipped in ' + io.ion + '(aq)</text>';
      // Dish & strip
      out += '<rect x="80" y="150" width="180" height="175" rx="14" fill="#1C465A" stroke="#9FC4CC" stroke-width="4"/>';
      out += '<rect x="150" y="95" width="40" height="190" rx="6" fill="' + st.col + '" stroke="#ECF2F0" stroke-width="2"/>';
      if (res.reacts) {
        out += '<rect x="146" y="185" width="48" height="104" rx="6" fill="' + io.col + '" stroke="#F27430" stroke-width="3"/>';
      }
      out += '<text x="170" y="350" font-size="22" font-weight="700" fill="' + (res.reacts ? '#4FD1B5' : '#99B3B8') + '" text-anchor="middle">' + (res.reacts ? 'COATS WITH ' + io.sym + '!' : 'NO REACTION') + '</text>';
      // Mini E° ladder on right
      out += '<line x1="340" y1="88" x2="340" y2="332" stroke="#4FD1B5" stroke-width="4"/>';
      LIST.slice().reverse().forEach(function (k, idx) {
        var m = MET[k], y = 104 + idx * 54;
        var hi = (k === s.strip || k === s.ion);
        out += '<rect x="358" y="' + (y - 20) + '" width="196" height="40" rx="8" fill="' + (hi ? '#1E3C4A' : '#0B181E') + '" stroke="' + (k === s.ion ? '#4FD1B5' : (k === s.strip ? '#F27430' : '#2B4B57')) + '" stroke-width="' + (hi ? 3 : 1.5) + '"/>';
        out += '<text x="372" y="' + (y + 8) + '" font-size="20" font-weight="700" fill="' + m.col + '">' + m.sym + '</text>';
        out += '<text x="542" y="' + (y + 8) + '" font-size="20" font-weight="700" fill="#ECF2F0" text-anchor="end">' + (m.e0 >= 0 ? '+' : '−') + Math.abs(m.e0).toFixed(2) + ' V</text>';
      });
      return out;
    },
    readout: function (s) {
      var st = MET[s.strip], io = MET[s.ion], res = M.displaces(s.strip, s.ion);
      return [
        ['Strip E°', (st.e0 >= 0 ? '+' : '−') + Math.abs(st.e0).toFixed(2) + ' V'],
        ['Ion E°', (io.e0 >= 0 ? '+' : '−') + Math.abs(io.e0).toFixed(2) + ' V'],
        ['ΔE° = E°(ion) − E°(strip)', (res.dE >= 0 ? '+' : '−') + Math.abs(res.dE).toFixed(2) + ' V · ' + (res.reacts ? 'Displaces ✓' : 'No reaction')]
      ];
    },
    missions: [
      { id: 'm1', label: 'M1', text: 'Dip <b>Zn</b> into <b>Fe²⁺</b> to confirm zinc sits below iron on the ladder.', steps: ['Pick Zn strip', 'Pick Fe²⁺ dish', 'CHECK'], check: function (s) { return s.strip === 'zn' && s.ion === 'fe'; }, set: { strip: 'zn', ion: 'fe' }, bad: { strip: 'fe', ion: 'zn' }, no: 'Select Zn strip and Fe²⁺ solution.', yes: 'Zn (−0.76 V) gives electrons to Fe²⁺ (−0.44 V), ΔE° = +0.32 V.' },
      { id: 'm2', label: 'M2', text: 'Dip <b>Zn</b> into <b>Cu²⁺</b> and enter the voltage gap <b>ΔE°</b> (V).', steps: ['Zn strip + Cu²⁺', 'ΔE° = +0.34 − (−0.76)', 'Enter 1.10'], need: { strip: 'zn', ion: 'cu' }, setup: 'Set strip = Zn and ion = Cu²⁺ first.', want: 1.10, tol: 0.02, no: '+0.34 − (−0.76) = 1.10 V.', yes: '1.10 V — the exact voltage of a zinc–copper cell!' },
      { id: 'm3', label: 'M3', text: 'Test <b>Fe</b> in <b>Cu²⁺</b> and enter <b>ΔE°</b> (V).', steps: ['Fe strip + Cu²⁺', 'ΔE° = +0.34 − (−0.44)', 'Enter 0.78'], need: { strip: 'fe', ion: 'cu' }, setup: 'Set strip = Fe and ion = Cu²⁺ first.', want: 0.78, tol: 0.02, no: '+0.34 − (−0.44) = 0.78 V.', yes: 'That 0.78 V pull is what coated the iron nail red in VIII.1.' },
      { id: 'm4', label: 'M4', text: 'Check <b>Au</b> in <b>Cu²⁺</b> to confirm gold does not react, then enter <b>E°(Au³⁺/Au)</b> (V).', steps: ['Au strip + Cu²⁺', 'Read Au E° = +1.50 V', 'Enter 1.50'], need: { strip: 'au', ion: 'cu' }, setup: 'Set strip = Au and ion = Cu²⁺ first.', want: 1.50, tol: 0.02, no: 'Gold sits at +1.50 V — above both Cu and dissolved O₂.', yes: 'Cold Case closed: gold (+1.50 V) refuses to yield electrons to air or copper.' },
      { id: 'm5', label: 'M5', bonus: true, text: 'Test <b>Zn</b> in <b>Ag⁺</b> and enter the voltage gap <b>ΔE°</b> (V).', steps: ['Zn strip + Ag⁺', 'ΔE° = +0.80 − (−0.76)', 'Enter 1.56'], need: { strip: 'zn', ion: 'ag' }, setup: 'Set strip = Zn and ion = Ag⁺ first.', want: 1.56, tol: 0.02, no: '+0.80 − (−0.76) = 1.56 V.', yes: 'Zinc–silver packs 1.56 V per cell — just like button batteries!' }
    ]
  });
})();
