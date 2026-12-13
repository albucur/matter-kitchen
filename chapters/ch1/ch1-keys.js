/* Matter Kitchen · Chapter I answer keys for toys and Batch Tests (one table; tests/verify_answers.py recomputes
   every value from tests/constants.json and fails on drift). Rounded values are what the UI states and checks. */
window.MK_CH1_KEYS = {
  sealed: { tol: 0.05, mg: 2.43, mgo: 4.03, flask: 212.40, wool: 1.117, flaskOpen: 212.88, fe: 5.585, rust: 7.98, jar: 150.00, dome: 350.00, chip: 1.62, grate: 0.00 },
  still: { mjPerKgWood: 15, toPot: 0.25, mjPerL: 2.59, saltPerL: 35.9, panDepthL: 10, m1: { water: 1.0, wood: 1.0 }, m2: { water: 4.0, salt: 140, wood: 3.0, minWood: 2.76 }, m3: { hours: 6, brineTol: 0.05, wood: 2.9 }, m4: { water: 0.5, hours: 8 }, solarKwPerM2: 0.12 },
  forge: { tol: 0.02, m1: { fe: 7.00, s: 4.02, product: 11.02 }, m2: { fe: 10.0, s: 4.02, left: 3.00 }, m3: { h: 1.008, o: 8.00, water: 9.01, ratio: 7.94 }, m4: { cu: 10.0, oBlack: 2.52, oRed: 1.26 } },
  moles: { tol: 0.01, m1: { fe: 27.92 }, m2: { c: 6.01, cu: 31.77 }, m3: { nacl: 6.00, units: 6.18e22 }, m4: { fe: 27.92, c: 6.01 } },
  balloon: { tol: 0.02, vm25: 24.47, m1: { N2: 28.01, O2: 32.00, CO2: 44.01 }, m2: { v: 0.80 }, m3: { v: 4.50 }, m4: { lift: 10.2 } },
  ledger: { tol: 0.03, co2: 14.0, soda: 26.7, leakStep: 3 },
  ration: { people: 12, perPerson: 3.0, litres: 36, mj: 93.2, wood: 24.9, bundleKg: 5, potKw: 4, hours: 6, saltKg: 1.31 },
  glaze: { tol: 0.03, cu: 25.0, o: 6.29 },
  cargo: { tol: 0.03, cap: 50.0, fe: 41.15, c: 8.85, moRatio: 4.65 },
  signal: { tol: 0.0, load: 3.0, rhoOut: 1.225, rhoIn: 0.946, liftPerM3: 0.279, vMin: 10.75, vMax3: 12.0, tOut: 15, tIn: 100 }
};
