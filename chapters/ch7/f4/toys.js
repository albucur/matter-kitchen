/* VII.4 BENCH RUN · BUFFER BATH. Henderson-Hasselbalch with live capacity and exhaustion. */
(function () {
  var U = MKCH, M = MK_CH7_MODEL;
  MKBench.run({
    id: 'buffer-bath', title: 'BUFFER BATH', hook: 'MK_TOY_BUFFER', aria: 'Buffer beaker showing HA and A- partner bars and pH after acid or base insult',
    start: { pair: 'carbonic', ha: 0.02, a: 0.40, insult: 0.00 },
    legend: [['#F27430', 'weak acid HA'], ['#3895B8', 'conjugate base A⁻'], ['#7ED99A', 'steady buffer']],
    controls: [
      { key: 'pair', type: 'seg', label: 'Buffer pair', items: [['acetic', 'Ethanoic (pKa 4.74)'], ['carbonic', 'Blood CO₂ (pKa 6.10)'], ['phosphate', 'Phosphate (pKa 7.21)']] },
      { key: 'ha', type: 'slider', label: 'Initial [HA] (mol/L)', min: 0.02, max: 0.40, step: 0.02, digits: 2 },
      { key: 'a', type: 'slider', label: 'Initial [A⁻] (mol/L)', min: 0.02, max: 0.40, step: 0.02, digits: 2 },
      { key: 'insult', type: 'slider', label: 'Strong acid added (mol/L, negative = base)', min: -0.10, max: 0.10, step: 0.01, digits: 2 },
      { key: 'ans', type: 'entry', label: 'Your answer', step: 0.01, digits: 2 }
    ],
    draw: function (s) {
      var r = M.bufferSolve(s.pair, s.ha, s.a, s.insult);
      var out = '<rect x="20" y="54" width="560" height="306" rx="14" fill="#10262d" stroke="' + (r.exhausted ? '#E0405A' : '#7ED99A') + '" stroke-width="3"/>';
      out += '<text x="300" y="38" font-size="24" font-weight="700" fill="' + (r.exhausted ? '#FF8A9E' : '#E5C06A') + '" text-anchor="middle">pH ' + U.fmt(r.ph, 2) + (r.exhausted ? ' · BUFFER EXHAUSTED!' : ' · ratio ' + U.fmt(r.ratio, 1) + ':1') + '</text>';
      var haH = Math.min(200, Math.round(r.ha * 450));
      var aH = Math.min(200, Math.round(r.a * 450));
      out += '<rect x="130" y="' + (300 - haH) + '" width="120" height="' + haH + '" rx="8" fill="#F27430"/>';
      out += '<text x="190" y="336" font-size="24" font-weight="700" fill="#F27430" text-anchor="middle">HA ' + U.fmt(r.ha, 2) + '</text>';
      out += '<rect x="350" y="' + (300 - aH) + '" width="120" height="' + aH + '" rx="8" fill="#3895B8"/>';
      out += '<text x="410" y="336" font-size="24" font-weight="700" fill="#7AC6E8" text-anchor="middle">A⁻ ' + U.fmt(r.a, 2) + '</text>';
      return out;
    },
    readout: function (s) {
      var r = M.bufferSolve(s.pair, s.ha, s.a, s.insult);
      return [['Buffer pH', U.fmt(r.ph, 2)], ['[A⁻] / [HA]', r.exhausted ? 'exhausted' : U.fmt(r.ratio, 2)], ['Status', r.exhausted ? 'Capacity exceeded' : 'Holding steady']];
    },
    missions: [
      { id: 'm1', label: 'M1', text: 'Set <b>Blood CO₂</b> (pKa 6.10) to <b>[HA] = 0.02</b>, <b>[A⁻] = 0.40</b> (20:1 ratio), insult 0. Enter the blood pH.', steps: ['Blood CO₂', 'HA 0.02, A⁻ 0.40', 'Insult 0', 'CHECK'], need: { pair: 'carbonic', ha: 0.02, a: 0.40, insult: 0 }, setup: 'Set Blood CO₂, HA 0.02, A⁻ 0.40, insult 0.', want: 7.40, tol: 0.02, no: '6.10 + log₁₀(20) = 7.40.', yes: 'Right on normal human blood pH: 7.40!' },
      { id: 'm2', label: 'M2', text: 'Switch to <b>Ethanoic</b> (pKa 4.74) with equal partners <b>[HA] = 0.20, [A⁻] = 0.20</b>, insult 0. Enter pH.', steps: ['Ethanoic', 'HA 0.20, A⁻ 0.20', 'CHECK'], need: { pair: 'acetic', ha: 0.20, a: 0.20, insult: 0 }, setup: 'Set Ethanoic, HA 0.20, A⁻ 0.20, insult 0.', want: 4.74, tol: 0.02, no: 'Equal partners give log₁₀(1) = 0 → pH = pKa = 4.74.', yes: 'When [A⁻] = [HA], pH equals pKa.' },
      { id: 'm3', label: 'M3', text: 'Add <b>0.04 mol/L strong acid</b> to that Ethanoic buffer (0.20 / 0.20). Enter the new pH.', steps: ['Keep Ethanoic 0.20/0.20', 'Insult +0.04', 'CHECK'], need: { pair: 'acetic', ha: 0.20, a: 0.20, insult: 0.04 }, setup: 'Set Ethanoic 0.20/0.20 and insult +0.04.', want: 4.56, tol: 0.02, no: '4.74 + log₁₀(0.16 / 0.24) = 4.56.', yes: 'Only 0.18 pH drop — water would have crashed to pH 1.4!' },
      { id: 'm4', label: 'M4', text: 'Exhaust a tiny buffer: set <b>Ethanoic</b> to <b>[HA] = 0.04, [A⁻] = 0.04</b> and add <b>+0.06 mol/L acid</b>.', steps: ['HA 0.04, A⁻ 0.04', 'Insult +0.06', 'CHECK'], check: function (s) { return s.pair === 'acetic' && M.bufferSolve(s.pair, s.ha, s.a, s.insult).exhausted; }, set: { pair: 'acetic', ha: 0.04, a: 0.04, insult: 0.06 }, bad: { pair: 'acetic', ha: 0.20, a: 0.20, insult: 0.01 }, no: 'Add enough acid to use up all A⁻ and exhaust the buffer.', yes: 'Once A⁻ runs out, pH plunges straight to strong-acid territory.' },
      { id: 'm5', label: 'M5', text: 'Now hit <b>Blood CO₂</b> (HA 0.02, A⁻ 0.40) with <b>+0.01 mol/L acid</b>. Enter the buffered pH.', steps: ['Blood CO₂ 0.02 / 0.40', 'Insult +0.01', 'CHECK'], need: { pair: 'carbonic', ha: 0.02, a: 0.40, insult: 0.01 }, setup: 'Set Blood CO₂, HA 0.02, A⁻ 0.40, insult +0.01.', want: 7.21, tol: 0.02, no: '6.10 + log₁₀(0.39 / 0.03) = 7.21.', yes: 'And breathing blows off the extra H₂CO₃ as CO₂ to pull pH back to 7.40.' },
      { id: 'm6', label: 'M6', bonus: true, text: 'Build a <b>Phosphate</b> buffer (pKa 7.21) with insult 0 that sits between <b>pH 7.35 and 7.45</b>.', steps: ['Pick Phosphate', 'Set A⁻ > HA near 1.5:1', 'CHECK'], check: function (s) { var r = M.bufferSolve(s.pair, s.ha, s.a, s.insult); return s.pair === 'phosphate' && s.insult === 0 && r.ph >= 7.35 && r.ph <= 7.45; }, set: { pair: 'phosphate', ha: 0.20, a: 0.30, insult: 0 }, bad: { pair: 'phosphate', ha: 0.40, a: 0.04, insult: 0 }, no: 'Use Phosphate with insult 0 and [A⁻]/[HA] near 1.5 to land in 7.35–7.45.', yes: 'Spot-on infirmary phosphate buffer!' }
    ]
  });
})();
