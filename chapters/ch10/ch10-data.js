/* Matter Kitchen · Finale · The Grand Batch shared data & models.
   Every numeric check is independently verified by tests/verify_ch10.py (SymPy). */
(function () {
  var RULES = {
    mass: {
      id: 'mass', name: 'Conservation of Mass', batch: 'Batch I',
      summary: 'Atoms are neither created nor destroyed in chemical reactions.',
      chain: ['Scale balance breaks', 'Recipe stoichiometry fails', 'Saline dose drifts', 'Hospital IV unsafe'],
      firstFail: 'Scale balance breaks', steps: 4, affectedZones: 5
    },
    shells: {
      id: 'shells', name: 'Electron Shell Filling', batch: 'Batch II',
      summary: 'Valence shells govern bonding count and periodic families.',
      chain: ['Noble-gas stability vanishes', 'Bond counts scramble', 'Water and glass collapse', 'Shelter & water fail'],
      firstFail: 'Noble-gas stability vanishes', steps: 4, affectedZones: 5
    },
    eneg: {
      id: 'eneg', name: 'Electronegativity Difference', batch: 'Batch III',
      summary: 'Unequal electron pull creates polar bonds and hydrogen bonding.',
      chain: ['Water loses polarity', 'Ice sinks & boiling drops', 'Salt will not dissolve', 'Saline & cells fail'],
      firstFail: 'Water loses polarity', steps: 4, affectedZones: 5
    },
    angles: {
      id: 'angles', name: 'Bond Angles & 3D Shape', batch: 'Batch III & IX',
      summary: 'VSEPR geometry shapes pockets, fibres, and water’s bent angle.',
      chain: ['Water straightens to 180°', 'Dipoles cancel out', 'Enzyme pockets lose lock-and-key', 'Medicine stops binding'],
      firstFail: 'Water straightens to 180°', steps: 4, affectedZones: 4
    },
    entropy: {
      id: 'entropy', name: 'Entropy & Energy Spread', batch: 'Batch V',
      summary: 'Spontaneous change spreads energy and matter unless work is supplied.',
      chain: ['Heat flows either way', 'Distillation & mixing stop obeying ΔG', 'Furnace balance breaks', 'Power & steel stall'],
      firstFail: 'Heat flows either way', steps: 4, affectedZones: 5
    },
    barrier: {
      id: 'barrier', name: 'Activation Barriers (Ea)', batch: 'Batch VI',
      summary: 'Energy hills keep stored fuels and living cells from reacting instantly.',
      chain: ['All exothermic reactions fire at once', 'Wood, food and cells oxidise instantly', 'No controlled catalysis', 'Colony burns at room temp'],
      firstFail: 'All exothermic reactions fire at once', steps: 4, affectedZones: 5
    },
    redox: {
      id: 'redox', name: 'Electron Transfer (Redox)', batch: 'Batch VIII',
      summary: 'Moving electrons powers batteries, smelting, and corrosion shields.',
      chain: ['Voltaic cells drop to 0.00 V', 'Radio & hospital lamp go dark', 'Iron smelting & plating halt', 'Power & hull fail'],
      firstFail: 'Voltaic cells drop to 0.00 V', steps: 4, affectedZones: 5
    }
  };

  /* Hospital Planner station models: chaining earlier checked Batch equations */
  var STATIONS = [
    { id: 'saline',     name: 'Saline IV (0.9% NaCl)',   batch: 'I & IV',  fuel: 12, timeMin: 20, prereq: null,     yieldLabel: '9.0 g NaCl / L' },
    { id: 'glass',      name: 'Borosilicate Vials',      batch: 'III & V', fuel: 22, timeMin: 35, prereq: null,     yieldLabel: '12 sealed vials' },
    { id: 'soap',       name: 'Surgical Soap',           batch: 'IV',      fuel: 10, timeMin: 25, prereq: null,     yieldLabel: 'pH-checked wash' },
    { id: 'steel',      name: 'Sterile Steel Tools',     batch: 'V',       fuel: 24, timeMin: 40, prereq: null,     yieldLabel: 'Fe + C blades' },
    { id: 'buffer',     name: 'Blood-Safe Buffer (pH 7.4)', batch: 'VII',  fuel: 8,  timeMin: 15, prereq: 'saline', yieldLabel: 'pH 7.40 ± 0.05' },
    { id: 'power',      name: 'Zn–Cu Cell Bank (4×)',    batch: 'VIII',    fuel: 6,  timeMin: 20, prereq: null,     yieldLabel: '4.40 V lamp & radio' },
    { id: 'medicine',   name: 'Purified Medicine Vial',  batch: 'IX',      fuel: 14, timeMin: 30, prereq: 'glass',  yieldLabel: '88.9% 2-wash yield' }
  ];

  /* Open problems for F.3 · Still on the Bench (all BONUS) */
  var OPEN_PROBLEMS = {
    nitrogen: {
      id: 'nitrogen', title: 'Gentle Nitrogen Fixation', batch: 'VI.5',
      known: 'Nitrogenase enzymes split N≡N (945 kJ/mol) at 25 °C and 1 atm using Fe–Mo clusters, while Haber–Bosch needs ~450 °C and 200 atm.',
      failed: 'Simple single-metal catalysts either bind N₂ too weakly to break the triple bond or hold NH₃ too tightly to release it.',
      firstTest: 'Measure N₂ binding and proton-coupled electron steps on a stepped Fe–Mo model surface at 1 atm.'
    },
    supercond: {
      id: 'supercond', title: 'Room-Temperature, Ambient-Pressure Superconductor', batch: 'III & VIII',
      known: 'Hydrides superconduct near room temperature only under crushing diamond-anvil pressures (>100 GPa); LK-99 (2023) failed replication due to Cu₂S impurities.',
      failed: 'Unreplicated resistance drops without true Meissner diamagnetism or zero-resistance four-probe curves.',
      firstTest: 'Run four-probe zero-resistance + Meissner flux-expulsion checks on single-phase purified crystals at 1 atm.'
    },
    co2fuel: {
      id: 'co2fuel', title: 'CO₂ Back to Fuel Without Energy Loss', batch: 'V, VI & VIII',
      known: 'CO₂ sits in a deep thermodynamic well (ΔH°f = −393.5 kJ/mol); reducing it to CH₃OH or hydrocarbons requires clean input energy plus selective catalysts.',
      failed: 'High overpotentials waste electricity as heat and make unwanted H₂ gas instead of C–C bonds.',
      firstTest: 'Compare Cu-based electrocatalyst Faradaic efficiency and overpotential in a two-compartment cell.'
    },
    plastics: {
      id: 'plastics', title: 'Plastics That Unmake Themselves on Cue', batch: 'IX.3',
      known: 'C–C backbones resist decay for centuries; reversible links (esters, acetals, dynamic covalent bonds) can unzip back to clean monomers.',
      failed: 'Weakening the chain enough to degrade often makes the rope or bottle too brittle or water-sensitive in use.',
      firstTest: 'Test tensile strength (MPa) before use and monomer recovery (%) after mild acid or enzyme trigger.'
    },
    resistance: {
      id: 'resistance', title: 'Medicines Germs Cannot Outrun', batch: 'IX.4 & IX.5',
      known: 'Surviving bacteria pass resistance mutations to offspring — chemistry meets evolution (Cold Case closed from IX.4).',
      failed: 'Single-target drugs select for single-point pocket mutations that raise germ K_d by 100×.',
      firstTest: 'Test a dual-pocket or conserved-active-site binder across 20 serial passages and track germ K_d drift.'
    }
  };

  var MODEL = {
    /* Hospital planner fuel & time ledger */
    planTotals: function (ids) {
      var fuel = 0, timeMin = 0, map = {};
      STATIONS.forEach(function (s) { map[s.id] = s; });
      ids.forEach(function (id) { if (map[id]) { fuel += map[id].fuel; timeMin += map[id].timeMin; } });
      return { fuel: fuel, timeMin: timeMin, count: ids.length };
    },
    /* Check prerequisite ordering: saline before buffer, glass before medicine */
    orderValid: function (order) {
      var pos = {};
      order.forEach(function (id, idx) { pos[id] = idx; });
      return STATIONS.every(function (s) {
        if (!s.prereq) return true;
        return pos[s.prereq] != null && pos[s.id] != null && pos[s.prereq] < pos[s.id];
      });
    },
    /* Cumulative chain calculations */
    salineGrams: function (litres) { return +(9.0 * litres).toFixed(2); },
    cellBankVoltage: function (cells) { return +(1.10 * cells).toFixed(2); },
    twoWashRecoveryPct: function (kd) { return +((1 - Math.pow(1 + kd / 2, -2)) * 100).toFixed(1); }
  };

  window.MK_CH10_RULES = RULES;
  window.MK_CH10_STATIONS = STATIONS;
  window.MK_CH10_OPEN = OPEN_PROBLEMS;
  window.MK_CH10_MODEL = MODEL;
})();
