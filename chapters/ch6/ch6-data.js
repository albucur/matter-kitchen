/* Matter Kitchen · Batch VI constants and models. One source for Bench Runs, Batch Tests and the answer-key checks. */
(function () {
  var R = 8.314462618;
  window.MK_CH6_R = R;
  // Collision Chamber: idealised barrier and facing factor
  window.MK_CH6_COLL = { Ea: 50000, p: 0.2, hits: 1e10 };
  // Catalyst Rack and Pick the Catalyst: idealised surfaces, same A; Ea kJ/mol, cost units, share of rate lost to trace poison
  window.MK_CH6_SURF = { none: { name: 'No catalyst', Ea: 100 }, iron: { name: 'Promoted iron', Ea: 50 }, nickel: { name: 'Nickel', Ea: 75 } };
  window.MK_CH6_TRIAL = { W: { name: 'Surface W', Ea: 45, cost: 90, lost: 0.9 }, X: { name: 'Surface X', Ea: 52, cost: 2, lost: 0.4 }, Y: { name: 'Surface Y', Ea: 78, cost: 5, lost: 0.2 }, Z: { name: 'Surface Z', Ea: 60, cost: 8, lost: 0.95 } };
  // Equilibrium Tank: N2O4 <=> 2 NO2, Kc in mol/L at 298 K, dH J/mol
  window.MK_CH6_TANK = { K298: 4.6e-3, dH: 57200 };
  // Plant Board: N2 + 3H2 <=> 2NH3, ln Kp = -dH/RT + dS/R (atm^-2); rate factor referenced to 700 K
  window.MK_CH6_PLANT = { dH: -92200, dS: -198.7, Ea: 80000, k700: 1.2 };
  window.MK_CH6_MODEL = {
    speedup: function (Ea, T, lost) { return Math.exp((100 - Ea) * 1000 / (R * T)) * (1 - (lost || 0)); },
    tank: function (total, V, T) { var t = window.MK_CH6_TANK, K = t.K298 * Math.exp(-t.dH / R * (1 / T - 1 / 298)), C = total / V, y = (-K + Math.sqrt(K * K + 8 * K * C)) / 4; return { K: K, no2: y, n2o4: (C - y) / 2 }; },
    plant: function (T, P, r) {
      var p = window.MK_CH6_PLANT, Kp = Math.exp(-p.dH / (R * T) + p.dS / R), a = Math.sqrt(Kp * 27 / 256) * P;
      var yeq = (2 * a + 1 - Math.sqrt(4 * a + 1)) / (2 * a), speed = Math.exp(-p.Ea / R * (1 / T - 1 / 700)), pass = yeq * (1 - Math.exp(-p.k700 * speed));
      var overall = pass / (1 - r * (1 - pass)), fuel = 0.15 * P + 0.05 * (T - 600) + 2 * r / (1 - r);
      return { Kp: Kp, yeq: yeq, speed: speed, pass: pass, overall: overall, tonnes: 100 * overall, fuel: fuel };
    }
  };
})();
