/* Matter Kitchen · Batch III answer keys for Bench Runs and Batch Tests (one table; tests/verify_ch3.py recomputes
   every value with SymPy and fails on drift). Rounded values are what the UI states and checks. */
window.MK_CH3_KEYS = {
  bondtug: { hh: 0.00, hcl: 0.96, nacl: 2.23, hf: 1.78, cutNonpolar: 0.4, cutIonic: 1.7 },
  rank: { order: ['H-H', 'C-H', 'H-Br', 'H-Cl', 'H-O', 'Na-Cl'], d: [0.00, 0.35, 0.76, 0.96, 1.24, 2.23], closest: [0.76, 0.96] },
  lattice: { mgcl2: [1, 2], fe2o3: [2, 3], caco3: [1, 1], al2o3: [2, 3] },
  jars: { formulas: ['MgCl2', 'Fe2O3', 'CaCO3', 'Al2O3'] },
  metal: { copperSlip: 70, bronze5: 150, bronze4: 134, bronze4cond: 82, steel1: 300 },
  glass: { pure: 1710, soda15lime10: 990, soda17lime12: 888, soda16lime10: 948, limit4: 1100, limit5: 1000, testLimit: 1050 },
  lewis: { HCl: 8, H2O: 8, CO2: 16, CH4: 8, H2: 2 },
  ledger: { hcl: { broken: 679, made: 862, dH: -183 }, water: { broken: 1370, made: 1852, dH: -482 },
            methane: { broken: 2648, made: 3450, dH: -802 }, propane: { broken: 6490, made: 8498, dH: -2008 },
            propaneCoef: [1, 5, 3, 4], waterCoef: [2, 1, 2] },
  fuel: { h2PerG: 119.5, propanePerG: 45.5, winner: 1, tol: 1.5 },
  stock: { ladle: [4, 5], fuse: [2], blade: [3] }
};
