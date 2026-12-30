/* IX.4 BENCH RUN · EXTRACTION FUNNEL & DOCKING BAY. Multi-wash partition plus selective receptor binding. */
(function () {
  var LIGS = {
    bulky: { name: 'Bulky methyl (−CH₃)', kdGerm: 45, kdHost: 50, col: '#F27430', note: 'Too bulky — weak on both' },
    polar: { name: 'Selective −OH lock',  kdGerm: 2,  kdHost: 40, col: '#4FD1B5', note: 'Tight germ grip, spares host!' },
    sticky:{ name: 'Over-charged + group',kdGerm: 3,  kdHost: 4,  col: '#E5C06A', note: 'Hits germ AND host (poor selectivity)' }
  };
  MKBench.run({
    id: 'extract-dock', title: 'EXTRACTION FUNNEL & DOCKING BAY', hook: 'MK_TOY_EXTRACT', aria: 'Extraction funnel and docking bay: compare multi-wash partition recovery and enzyme selectivity',
    start: { mode: 'extract', kd: 4, washes: 1, lig: 'bulky', conc: 10 },
    legend: [['#E5C06A', 'organic layer'], ['#5AA2E8', 'water layer'], ['#4FD1B5', 'selective fit']],
    controls: [
      { key: 'mode', type: 'seg', label: 'Station', items: [['extract', 'Extraction Funnel'], ['dock', 'Docking Bay']] },
      { key: 'kd', type: 'slider', label: 'Partition ratio K_D (1 to 6)', min: 1, max: 6, step: 1, digits: 0 },
      { key: 'washes', type: 'slider', label: 'Number of washes n (1 to 4)', min: 1, max: 4, step: 1, digits: 0 },
      { key: 'lig', type: 'seg', label: 'Docking candidate', items: [['bulky', 'Bulky −CH₃'], ['polar', 'Selective −OH'], ['sticky', 'Sticky +']] },
      { key: 'ans', type: 'entry', label: 'Numeric answer (when asked)', step: 0.1, digits: 1 }
    ],
    draw: function (s) {
      var out = '<rect x="16" y="48" width="568" height="316" rx="14" fill="#0B181E" stroke="#4FD1B5" stroke-width="3"/>';
      if (s.mode === 'extract') {
        var ex = window.MK_CH9_MODEL.extract(s.kd, s.washes, 1, 1);
        out += '<text x="300" y="84" font-size="24" font-weight="700" fill="#E5C06A" text-anchor="middle">EXTRACTION FUNNEL (V_o = V_w, Principle Only)</text>';
        out += '<rect x="84" y="114" width="200" height="84" rx="10" fill="#E5C06A" fill-opacity=".3" stroke="#E5C06A" stroke-width="3"/><text x="184" y="164" font-size="22" font-weight="700" fill="#E5C06A" text-anchor="middle">Organic: ' + ex.pctRec.toFixed(1) + '%</text>';
        out += '<rect x="84" y="202" width="200" height="84" rx="10" fill="#2A7EC2" fill-opacity=".35" stroke="#5AA2E8" stroke-width="3"/><text x="184" y="252" font-size="22" font-weight="700" fill="#7AC6E8" text-anchor="middle">Water: ' + (ex.fLeft * 100).toFixed(1) + '%</text>';
        out += '<text x="430" y="156" font-size="24" font-weight="700" fill="#4FD1B5" text-anchor="middle">K_D = ' + s.kd + ' · n = ' + s.washes + '</text>';
        out += '<text x="430" y="204" font-size="24" font-weight="700" fill="' + (ex.pctRec >= 85 ? '#4FD1B5' : '#F27430') + '" text-anchor="middle">' + (ex.pctRec >= 85 ? '≥ 85% TARGET MET' : 'Below 85% target') + '</text>';
        out += '<text x="300" y="336" font-size="22" font-weight="700" fill="#99B3B8" text-anchor="middle">f_left = (1 + K_D / n)⁻ⁿ · medicines from prescribers only</text>';
      } else {
        var L = LIGS[s.lig] || LIGS.bulky;
        var tg = window.MK_CH9_MODEL.bindTheta(s.conc, L.kdGerm) * 100;
        var th = window.MK_CH9_MODEL.bindTheta(s.conc, L.kdHost) * 100;
        out += '<text x="300" y="84" font-size="24" font-weight="700" fill="' + L.col + '" text-anchor="middle">DOCKING BAY · ' + L.name + '</text>';
        out += '<rect x="52" y="118" width="230" height="148" rx="12" fill="#102830" stroke="#4FD1B5" stroke-width="3"/><text x="167" y="156" font-size="22" font-weight="700" fill="#4FD1B5" text-anchor="middle">GERM ENZYME</text><text x="167" y="198" font-size="24" font-weight="700" fill="#ECF2F0" text-anchor="middle">K_d = ' + L.kdGerm + ' μM</text><text x="167" y="240" font-size="24" font-weight="700" fill="#E5C06A" text-anchor="middle">θ = ' + tg.toFixed(1) + '%</text>';
        out += '<rect x="318" y="118" width="230" height="148" rx="12" fill="#102830" stroke="#9FC4CC" stroke-width="3"/><text x="433" y="156" font-size="22" font-weight="700" fill="#9FC4CC" text-anchor="middle">HUMAN ENZYME</text><text x="433" y="198" font-size="24" font-weight="700" fill="#ECF2F0" text-anchor="middle">K_d = ' + L.kdHost + ' μM</text><text x="433" y="240" font-size="24" font-weight="700" fill="' + (th > 40 ? '#F27430' : '#4FD1B5') + '" text-anchor="middle">θ = ' + th.toFixed(1) + '%</text>';
        out += '<text x="300" y="324" font-size="22" font-weight="700" fill="#ECF2F0" text-anchor="middle">[L] = 10 μM · ' + L.note + '</text>';
      }
      return out;
    },
    readout: function (s) {
      var ex = window.MK_CH9_MODEL.extract(s.kd, s.washes, 1, 1);
      var L = LIGS[s.lig] || LIGS.bulky;
      var tg = window.MK_CH9_MODEL.bindTheta(s.conc, L.kdGerm) * 100;
      var th = window.MK_CH9_MODEL.bindTheta(s.conc, L.kdHost) * 100;
      return [['Recovered', ex.pctRec.toFixed(1) + '%'], ['Germ θ', tg.toFixed(1) + '%'], ['Host θ', th.toFixed(1) + '%']];
    },
    missions: [
      { id: 'm1', label: 'M1', text: 'In <b>Extraction Funnel</b> with <b>K_D = 4</b>, split into <b>2 washes</b> to beat 85% recovery.', steps: ['Station = Extraction Funnel', 'K_D = 4, Washes = 2 (88.9%)', 'CHECK'], check: function (s) { return s.mode === 'extract' && s.kd === 4 && s.washes === 2; }, set: { mode: 'extract', kd: 4, washes: 2 }, bad: { mode: 'extract', kd: 4, washes: 1 }, no: 'Set Extraction Funnel, K_D = 4, washes = 2.', yes: 'Two half-washes recover 88.9% vs 80.0% for one big wash!' },
      { id: 'm2', label: 'M2', text: 'Switch to <b>Docking Bay</b> and pick the candidate that binds ≥ 75% of germ enzyme while keeping host ≤ 25%.', steps: ['Station = Docking Bay', 'Select Selective −OH', 'CHECK'], check: function (s) { return s.mode === 'dock' && s.lig === 'polar'; }, set: { mode: 'dock', lig: 'polar' }, bad: { mode: 'dock', lig: 'bulky' }, no: 'Check germ θ and host θ for each candidate in Docking Bay.', yes: 'Selective −OH gives 83.3% germ binding and only 20.0% host binding.' },
      { id: 'm3', label: 'M3', text: 'Enter the % recovered by <b>2 half washes</b> when K_D = 4 and V_o = V_w (to 1 decimal).', steps: ['1 − (1 + 4/2)⁻² = 8/9 = 88.9%', 'Enter 88.9', 'CHECK'], want: 88.9, tol: 0.2, no: 'Compute (1 − (1 + 2)⁻²) × 100.', yes: '88.9% recovered.' },
      { id: 'm4', label: 'M4', text: 'Enter the germ bound fraction <b>θ (%)</b> when [L] = 10 μM and K_d = 2 μM (to 1 decimal).', steps: ['10 / (10 + 2) = 83.3%', 'Enter 83.3', 'CHECK'], want: 83.3, tol: 0.2, no: 'Use θ = [L] / ([L] + K_d) × 100.', yes: 'θ = 83.3%.' },
      { id: 'm5', label: 'M5', bonus: true, text: 'Enter the % recovered by <b>3 third washes</b> when K_D = 4 and V_o = V_w (to 1 decimal).', steps: ['1 − (1 + 4/3)⁻³ = 92.1%', 'Enter 92.1', 'CHECK'], want: 92.1, tol: 0.2, no: 'Compute (1 − (7/3)⁻³) × 100.', yes: '92.1% recovered with 3 washes.' }
    ]
  });
})();
