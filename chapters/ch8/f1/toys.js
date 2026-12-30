/* VIII.1 BENCH RUN · ELECTRON TRACKER. Track electrons moving between species and read oxidation states. */
(function () {
  var RXNS = {
    fecu: { eq: 'Fe + Cu²⁺ → Fe²⁺ + Cu',      l0: 'Fe (0)',   r0: 'Cu²⁺ (+2)', l1: 'Fe²⁺ (+2)', r1: 'Cu (0)',   ne: 2, ox: 'Fe',   red: 'Cu²⁺' },
    zncu: { eq: 'Zn + Cu²⁺ → Zn²⁺ + Cu',      l0: 'Zn (0)',   r0: 'Cu²⁺ (+2)', l1: 'Zn²⁺ (+2)', r1: 'Cu (0)',   ne: 2, ox: 'Zn',   red: 'Cu²⁺' },
    feag: { eq: 'Fe + 2 Ag⁺ → Fe²⁺ + 2 Ag',   l0: 'Fe (0)',   r0: '2 Ag⁺ (+1)',l1: 'Fe²⁺ (+2)', r1: '2 Ag (0)', ne: 2, ox: 'Fe',   red: 'Ag⁺'  },
    fe3:  { eq: 'Fe²⁺ → Fe³⁺ + e⁻',           l0: 'Fe²⁺ (+2)',r0: 'O₂ / taker',l1: 'Fe³⁺ (+3)', r1: 'reduced',  ne: 1, ox: 'Fe²⁺', red: 'O₂'   }
  };
  MKBench.run({
    id: 'electron-tracker', title: 'ELECTRON TRACKER', hook: 'MK_TOY_ELECTRON', aria: 'Electron tracker bench: move electrons from oxidised donor to reduced acceptor',
    start: { rxn: 'fecu', moved: 0 },
    legend: [['#F27430', 'oxidised (loses e⁻)'], ['#4FD1B5', 'reduced (gains e⁻)'], ['#5AA2E8', 'moving electrons']],
    controls: [
      { key: 'rxn', type: 'seg', label: 'Redox pair', items: [['fecu', 'Fe + Cu²⁺'], ['zncu', 'Zn + Cu²⁺'], ['feag', 'Fe + 2 Ag⁺'], ['fe3', 'Fe²⁺ → Fe³⁺']] },
      { key: 'moved', type: 'slider', label: 'Electrons transferred (0 to 3)', min: 0, max: 3, step: 1, digits: 0 },
      { key: 'ans', type: 'entry', label: 'Numeric answer (when asked)', step: 1, digits: 0 }
    ],
    draw: function (s) {
      var r = RXNS[s.rxn], matched = s.moved === r.ne;
      var out = '<rect x="20" y="54" width="560" height="306" rx="14" fill="#10262d" stroke="#2B4B57" stroke-width="3"/>';
      out += '<text x="300" y="38" font-size="24" font-weight="700" fill="#E5C06A" text-anchor="middle">' + r.eq + '</text>';
      out += '<circle cx="150" cy="205" r="76" fill="#16323d" stroke="#F27430" stroke-width="5"/>';
      out += '<text x="150" y="214" font-size="24" font-weight="700" fill="#ECF2F0" text-anchor="middle">' + (matched ? r.l1 : r.l0) + '</text>';
      out += '<circle cx="450" cy="205" r="76" fill="#16323d" stroke="#4FD1B5" stroke-width="5"/>';
      out += '<text x="450" y="214" font-size="24" font-weight="700" fill="#ECF2F0" text-anchor="middle">' + (matched ? r.r1 : r.r0) + '</text>';
      out += '<line x1="232" y1="205" x2="368" y2="205" stroke="#5AA2E8" stroke-width="5" stroke-dasharray="8 6"/>';
      for (var i = 0; i < s.moved; i++) {
        var cx = 250 + i * 50;
        out += '<circle cx="' + cx + '" cy="135" r="22" fill="#5AA2E8" stroke="#ECF2F0" stroke-width="3"/>';
        out += '<text x="' + cx + '" y="143" font-size="20" font-weight="700" fill="#060E11" text-anchor="middle">e⁻</text>';
      }
      out += '<text x="150" y="325" font-size="22" font-weight="700" fill="#F27430" text-anchor="middle">Oxidised (' + r.ox + ')</text>';
      out += '<text x="450" y="325" font-size="22" font-weight="700" fill="#4FD1B5" text-anchor="middle">Reduced (' + r.red + ')</text>';
      return out;
    },
    readout: function (s) {
      var r = RXNS[s.rxn];
      return [
        ['Moved e⁻', s.moved + ' (needed: ' + r.ne + ')'],
        ['Match', s.moved === r.ne ? 'Balanced ✓' : (s.moved < r.ne ? 'Too few e⁻' : 'Too many e⁻')],
        ['Pair', r.ox + ' oxidised · ' + r.red + ' reduced']
      ];
    },
    missions: [
      { id: 'm1', label: 'M1', text: 'Select <b>Fe + Cu²⁺</b> and transfer the exact electrons so the nail coats red.', steps: ['Pick Fe + Cu²⁺', 'Set electrons = 2', 'CHECK'], check: function (s) { return s.rxn === 'fecu' && s.moved === 2; }, set: { rxn: 'fecu', moved: 2 }, bad: { rxn: 'fecu', moved: 1 }, no: 'Each Fe atom hands 2 electrons to Cu²⁺ (set slider to 2).', yes: 'Fe → Fe²⁺ + 2e⁻ and Cu²⁺ + 2e⁻ → Cu balance cleanly.' },
      { id: 'm2', label: 'M2', text: 'Switch to <b>Fe + 2 Ag⁺</b> and match the electrons transferred.', steps: ['Pick Fe + 2 Ag⁺', 'Set electrons = 2', 'CHECK'], check: function (s) { return s.rxn === 'feag' && s.moved === 2; }, set: { rxn: 'feag', moved: 2 }, bad: { rxn: 'feag', moved: 3 }, no: 'Two Ag⁺ ions take 1 e⁻ each = 2 e⁻ total from one Fe.', yes: 'Multiplying the Ag⁺ half-equation by 2 cancels both electrons.' },
      { id: 'm3', label: 'M3', text: 'Switch to <b>Fe²⁺ → Fe³⁺</b> (rust step). Transfer the exact number of electrons.', steps: ['Pick Fe²⁺ → Fe³⁺', 'Set electrons = 1', 'CHECK'], check: function (s) { return s.rxn === 'fe3' && s.moved === 1; }, set: { rxn: 'fe3', moved: 1 }, bad: { rxn: 'fe3', moved: 2 }, no: 'Going from +2 to +3 peels off 1 more electron.', yes: 'Cold Case closed: Fe²⁺ loses one more electron to become rust-brown Fe³⁺.' },
      { id: 'm4', label: 'M4', text: 'What is the oxidation state of copper after <b>Cu²⁺ + 2e⁻ → Cu(s)</b>? Enter the number.', steps: ['Pure solid element Cu(s)', 'Oxidation state = 0', 'CHECK'], want: 0, tol: 0.01, no: 'Any pure neutral element has oxidation state 0.', yes: 'Copper drops from +2 to 0 (reduced).' },
      { id: 'm5', label: 'M5', bonus: true, text: 'In rust-like iron(III) oxide, <b>Fe₂O₃</b> (with O = −2), what is the oxidation state of each iron atom?', steps: ['3 × (−2) = −6', '2 Fe must sum to +6', 'Each Fe = +3'], want: 3, tol: 0.01, no: '3 oxygens give −6, so 2 irons share +6 → +3 each.', yes: 'Iron(III) has oxidation state +3.' }
    ]
  });
})();
