/* Matter Kitchen · Batch VIII answer keys for Bench Runs and Batch Tests (one table; tests/verify_ch8.py recomputes
   every value with SymPy and fails on drift). Rounded values are what the UI states and checks. */
window.MK_CH8_KEYS = {
  redox:  { feCuE: 2, feOxAfter: 2, cuOxAfter: 0, fe3Cl: 3, oStateH2O: -2 },
  ladder: { eZn: -0.76, eFe: -0.44, eCu: 0.34, eAu: 1.50, dE_ZnCu: 1.10, dE_FeCu: 0.78, dE_ZnAg: 1.56 },
  pile:   { eZnCu: 1.10, dG_ZnCu: -212.27, radioCellsZnCu: 5, radioVZnCu: 5.50, radioCellsZnAg: 3, radioVZnAg: 4.68 },
  plate:  { F: 96485, cu30_Q: 3600, cu30_ne: 0.0373, cu30_g: 1.19, target2g_min: 50.6, h2oRatio: 2.0 },
  hull:   { znBlockKg: 1.5, paintedScratchA: 0.30, days1BlockScratch: 170.8, days2BlockScratch: 341.6, days1BlockClean: 569.4, seasonDays: 180 }
};
