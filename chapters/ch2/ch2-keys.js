/* Matter Kitchen · Batch II answer keys for Bench Runs and Batch Tests (one table; tests/verify_answers.py recomputes
   every value with SymPy and fails on drift). Rounded values are what the UI states and checks. */
window.MK_CH2_KEYS = {
  h: 6.62607015e-34, c: 299792458,
  isotope: { cl35: 34.969, cl37: 36.966, clAvg: 35.45, cl35pct: 75.76, ne20: 19.992, ne22: 21.991, neAvg: 20.180, ne20pct: 90.6,
             tolBuild: 0, tolPct: 1.0 },
  spectrum: { naNm: 589.3, naE: 3.371e-19, tolNm: 3, tolE: 0.02 },
  cards: { tol: 0.02, ekaSi: { mass: 72.86, density: 5.32, oxide: 'GeO2' }, ekaAl: { mass: 68.0, density: 5.9 } },
  shells: { caps: [2, 8, 8, 2], ions: { Na: 1, Mg: 2, Al: 3, O: -2, F: -1, Cl: -1, S: -2, N: -3 } },
  trends: { jumps: { Li: 1, Na: 1, K: 1, Mg: 2, Ca: 2, Al: 3, Si: 4 }, tol: 0 },
  copper: { avg: 63.55, cu63: 62.93, cu65: 64.93, cu63pct: 69.0, tolPct: 1.0 },
  rockname: { blend: ['Sr', 'Na'], strongestNm: 460.7, strongestE: 4.312e-19, tolNm: 3, tolE: 0.02 },
  missing: { mass: 72.63, density: 5.32, oxide: 'GeO2', tolMass: 0.03, tolDensity: 0.05 },
  forecast: { pairs: ['MgCl2', 'CaO', 'Na2O', 'AlF3', 'LiCl', 'K2S', 'CaCl2', 'Al2O3'], need: 3 },
  jumps: { mystery: 'Mg', group: 2, chloride: 'MgCl2' }
};
