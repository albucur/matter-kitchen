/* Matter Kitchen · Batch VIII constants and models. One source for Bench Runs, Batch Tests and SymPy answer-key checks. */
(function () {
  var F = 96485; // C / mol e-
  window.MK_CH8_F = F;

  // Standard reduction potentials E° (V vs SHE at 25 °C, 1 mol/L)
  window.MK_CH8_METALS = {
    mg: { sym: 'Mg', name: 'Magnesium', ion: 'Mg²⁺', e0: -2.37, z: 2, M: 24.305, col: '#B8C4CC' },
    al: { sym: 'Al', name: 'Aluminium', ion: 'Al³⁺', e0: -1.66, z: 3, M: 26.982, col: '#C9D4DA' },
    zn: { sym: 'Zn', name: 'Zinc',      ion: 'Zn²⁺', e0: -0.76, z: 2, M: 65.38,  col: '#96AAB4' },
    fe: { sym: 'Fe', name: 'Iron',      ion: 'Fe²⁺', e0: -0.44, z: 2, M: 55.845, col: '#8D8E92' },
    sn: { sym: 'Sn', name: 'Tin',       ion: 'Sn²⁺', e0: -0.14, z: 2, M: 118.71, col: '#A8B2B6' },
    pb: { sym: 'Pb', name: 'Lead',      ion: 'Pb²⁺', e0: -0.13, z: 2, M: 207.2,  col: '#6E7880' },
    h2: { sym: 'H₂', name: 'Hydrogen',  ion: 'H⁺',   e0:  0.00, z: 2, M: 2.016,  col: '#7FD1E8' },
    cu: { sym: 'Cu', name: 'Copper',    ion: 'Cu²⁺', e0:  0.34, z: 2, M: 63.546, col: '#D47B46' },
    ag: { sym: 'Ag', name: 'Silver',    ion: 'Ag⁺',  e0:  0.80, z: 1, M: 107.868,col: '#DCE6EC' },
    au: { sym: 'Au', name: 'Gold',      ion: 'Au³⁺', e0:  1.50, z: 3, M: 196.967,col: '#E5B94B' }
  };

  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function lcm(a, b) { return Math.abs(a * b) / gcd(a, b); }

  window.MK_CH8_MODEL = {
    // Does metal stripKey displace ionKey from solution?
    displaces: function (stripKey, ionKey) {
      var s = window.MK_CH8_METALS[stripKey], i = window.MK_CH8_METALS[ionKey];
      if (!s || !i || stripKey === ionKey) return { reacts: false, dE: 0 };
      var dE = i.e0 - s.e0;
      return { reacts: dE > 0.001, dE: dE };
    },
    // Galvanic cell built from two half-cells, optional salt bridge, stacked nCells in series
    cellSolve: function (anodeKey, cathodeKey, nCells, bridgeClosed) {
      var a = window.MK_CH8_METALS[anodeKey] || window.MK_CH8_METALS.zn;
      var c = window.MK_CH8_METALS[cathodeKey] || window.MK_CH8_METALS.cu;
      var count = Math.max(1, Math.round(nCells || 1));
      var eSingle = c.e0 - a.e0;
      var n = lcm(a.z, c.z);
      var open = !bridgeClosed;
      var vStack = open ? 0 : eSingle * count;
      var dG = -(n * F * eSingle) / 1000; // kJ per mol rxn (single cell)
      return {
        anode: a, cathode: c, n: n, count: count,
        eSingle: eSingle, vStack: vStack, dG: dG,
        bridgeOpen: open, spontaneous: eSingle > 0 && !open
      };
    },
    // Faraday electrolysis: current I (A), time tMin (min), molar mass M (g/mol), electron count z
    faraday: function (I, tMin, M, z) {
      var Q = I * tMin * 60;
      var ne = Q / F;
      var nm = ne / z;
      var mass = nm * M;
      return { Q: Q, ne: ne, nm: nm, mass: mass };
    },
    // Sacrificial zinc protection on steel hull
    // bare steel corrosion current ~ 0.60 A; good paint reduces exposed current by 85% (to 0.09 A);
    // scratched paint raises local current to 0.30 A (small anode/large cathode concentrates pit if unprotected)
    hullSolve: function (coat, scratch, znBlocks) {
      var blocks = Math.max(0, Math.round(znBlocks || 0));
      var znKg = blocks * 1.5; // 1.5 kg zinc per sacrificial block
      var baseA = coat === 'bare' ? 0.60 : (scratch ? 0.30 : 0.09);
      var znProtected = blocks > 0;
      var Qzn = (znKg * 1000 / 65.38) * 2 * F;
      var days = znProtected ? Qzn / (baseA * 86400) : 0;
      var steelSafe = znProtected && days >= 180;
      var cost = (coat === 'painted' ? 120 : 0) + blocks * 45;
      return {
        znKg: znKg, baseA: baseA, days: days,
        znProtected: znProtected, steelSafe: steelSafe, cost: cost,
        hullRole: znProtected ? 'Cathode (protected)' : 'Anode (corroding)'
      };
    }
  };
})();
