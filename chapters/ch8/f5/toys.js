/* VIII.5 BENCH RUN · HULL BENCH. Protect the harbour steel hull for a 180-day season with coating + sacrificial zinc. */
(function () {
  var M = window.MK_CH8_MODEL;
  MKBench.run({
    id: 'hull-bench', title: 'HULL BENCH', hook: 'MK_TOY_HULL', aria: 'Hull bench: choose coating, scratch state and sacrificial zinc blocks to survive 180 days',
    start: { coat: 'bare', scratch: false, blocks: 0 },
    legend: [['#4FD1B5', 'cathode (steel protected)'], ['#E0405A', 'anode (steel corroding)'], ['#B4C8D4', 'sacrificial zinc blocks']],
    controls: [
      { key: 'coat', type: 'seg', label: 'Hull coating', items: [['bare', 'Bare steel (0 cr)'], ['painted', 'Marine paint (120 cr)']] },
      { key: 'scratch', type: 'toggle', label: 'Dock scratch (break-one-rule: test paint damage)' },
      { key: 'blocks', type: 'slider', label: 'Zinc blocks (1.5 kg, 45 cr each)', min: 0, max: 4, step: 1, digits: 0 },
      { key: 'ans', type: 'entry', label: 'Lifetime (days) or cost (cr)', step: 1, digits: 1 }
    ],
    draw: function (s) {
      var r = M.hullSolve(s.coat, s.scratch, s.blocks);
      var out = '<rect x="20" y="54" width="560" height="306" rx="14" fill="#10262d" stroke="#2B4B57" stroke-width="3"/>';
      out += '<text x="300" y="38" font-size="23" font-weight="700" fill="' + (r.steelSafe ? '#4FD1B5' : '#F27430') + '" text-anchor="middle">' + r.hullRole + ' · ' + (r.znProtected ? Math.round(r.days) + ' days' : 'NO ZINC') + '</text>';
      // Seawater backdrop
      out += '<rect x="36" y="190" width="528" height="154" rx="10" fill="#15445A"/>';
      // Steel hull bar
      out += '<rect x="64" y="150" width="472" height="90" rx="10" fill="#788088" stroke="' + (r.steelSafe ? '#4FD1B5' : '#E0405A') + '" stroke-width="4"/>';
      if (s.coat === 'painted') {
        out += '<rect x="64" y="138" width="472" height="16" rx="4" fill="#2A8094"/>';
        if (s.scratch) {
          out += '<rect x="282" y="136" width="36" height="22" fill="' + (r.znProtected ? '#788088' : '#C84B28') + '"/>';
          out += '<text x="300" y="126" font-size="20" font-weight="700" fill="#F27430" text-anchor="middle">SCRATCH</text>';
        }
      }
      // Rust spots if not protected
      if (!r.znProtected) {
        out += '<ellipse cx="180" cy="195" rx="34" ry="18" fill="#A6441E"/><ellipse cx="410" cy="195" rx="40" ry="20" fill="#A6441E"/>';
      }
      // Zinc blocks bolted below hull
      for (var i = 0; i < s.blocks; i++) {
        var bx = 110 + i * 105;
        out += '<rect x="' + bx + '" y="242" width="68" height="34" rx="6" fill="#B4C8D4" stroke="#4FD1B5" stroke-width="3"/>';
        out += '<text x="' + (bx + 34) + '" y="266" font-size="20" font-weight="700" fill="#060E11" text-anchor="middle">Zn</text>';
      }
      out += '<text x="300" y="324" font-size="22" font-weight="700" fill="#E5C06A" text-anchor="middle">Current: ' + r.baseA.toFixed(2) + ' A · Cost: ' + r.cost + ' cr · Goal: ≥ 180 d</text>';
      return out;
    },
    readout: function (s) {
      var r = M.hullSolve(s.coat, s.scratch, s.blocks);
      return [
        ['Steel hull role', r.hullRole],
        ['Zinc lifetime', r.znProtected ? r.days.toFixed(1) + ' days (' + r.znKg.toFixed(1) + ' kg Zn)' : '0 days (hull rusting!)'],
        ['Refit cost', r.cost + ' cr · ' + (r.steelSafe ? 'Season safe ✓' : 'Fails 180-day season')]
      ];
    },
    missions: [
      { id: 'm1', label: 'M1', text: 'Inspect <b>Painted + Scratch</b> with <b>0 zinc blocks</b> to see why paint alone fails at a dock scrape.', steps: ['Coat = Painted', 'Scratch = ON', 'Blocks = 0, CHECK'], check: function (s) { return s.coat === 'painted' && s.scratch === true && s.blocks === 0; }, set: { coat: 'painted', scratch: true, blocks: 0 }, bad: { coat: 'painted', scratch: false, blocks: 1 }, no: 'Set Painted, Scratch ON, and 0 zinc blocks.', yes: 'Without zinc, the bare scratch becomes a small anode and pits rapidly.' },
      { id: 'm2', label: 'M2', text: 'Bolt on <b>1 zinc block</b> to the <b>Painted + Scratch</b> hull and enter its lifetime (days).', steps: ['Keep Painted + Scratch', 'Set blocks = 1', 'Enter 170.8'], need: { coat: 'painted', scratch: true, blocks: 1 }, setup: 'Set Painted, Scratch ON, 1 zinc block.', want: 170.8, tol: 1.5, no: '1.5 kg Zn at 0.30 A lasts 170.8 days — just short of 180 days!', yes: '170.8 days is 10 days too short for a full 180-day season.' },
      { id: 'm3', label: 'M3', text: 'Protect the <b>Painted + Scratch</b> hull for ≥ 180 days at minimum cost.', steps: ['Painted + Scratch', 'Set blocks = 2 (342 d, 210 cr)', 'CHECK'], check: function (s) { return s.coat === 'painted' && s.scratch === true && s.blocks === 2; }, set: { coat: 'painted', scratch: true, blocks: 2 }, bad: { coat: 'bare', scratch: true, blocks: 3 }, no: '2 zinc blocks on painted+scratched steel give 342 days for 210 cr (cheaper than 3 blocks or bare steel).', yes: '342 days of cathodic protection at 210 cr — boat ready for the season!' },
      { id: 'm4', label: 'M4', text: 'Compare <b>Bare steel</b> with <b>3 zinc blocks</b>: enter the total refit cost (cr) — does it beat 180 days?', steps: ['Bare + 3 blocks → 256.2 d', '3 × 45 = 135 cr', 'Enter 135'], need: { coat: 'bare', blocks: 3 }, setup: 'Set Bare steel and 3 zinc blocks.', want: 135, tol: 1, no: '3 blocks × 45 cr = 135 cr (256.2 days, though bare steel draws 0.60 A and burns zinc twice as fast!).', yes: 'Bare steel eats zinc twice as fast — coating saves zinc mass over multi-season voyages.' },
      { id: 'm5', label: 'M5', bonus: true, text: 'Test <b>Intact paint (no scratch)</b> with <b>1 zinc block</b> (0.09 A). Enter its lifetime in days.', steps: ['Painted, Scratch OFF', 'Blocks = 1', 'Enter 569.4'], need: { coat: 'painted', scratch: false, blocks: 1 }, setup: 'Set Painted, Scratch OFF, 1 zinc block.', want: 569.4, tol: 2.0, no: 'At 0.09 A, 1.5 kg Zn lasts 569.4 days!', yes: 'Intact paint slashes current so one block lasts over a year and a half.' }
    ]
  });
})();
