/* Matter Kitchen · Batch IV answer keys for Bench Runs and Batch Tests (one table; tests/verify_ch4.py recomputes
   every value with SymPy and fails on drift). Rounded values are what the UI states and checks. */
window.MK_CH4_KEYS = {
  pairs: { CO2: { domains: 2, angle: 180 }, BF3: { domains: 3, angle: 120 }, CH4: { domains: 4, angle: 109.5 },
           NH3: { domains: 4, angle: 107 }, H2O: { domains: 4, angle: 104.5 } },
  shapecall: { shapes: ['linear', 'trigonal planar', 'tetrahedral', 'trigonal pyramidal', 'bent'], angles: [180, 120, 109.5, 107, 104.5] },
  heat: { seg1: 10450, seg2: 167000, seg3: 209200, seg4: 1128500, total: 1515150, totalKJ: 1515.15, greediest: 4,
          iceFloat: 0.917, h2sBoil: -60, waterBoil: 100 },
  dissolve: { salt500: 0.200, sugarMoles: 0.1, dilution: 0.5 },
  saline: { moles: 0.308, grams: 18.0, tol: 0.1 },
  freeze: { salt1: 3.72, sugar1: 1.86, cacl2_1: 5.58, dose6: 94.3, dose6round: 94, dose25nacl: 392.7 },
  steps: { naclG: 94.3, cacl2G: 119.3, kclG: 120.2, failsAt: -25 },
  soap: { best: 100, hardUnsoftened: 70, shortTail: 40, neutralHead: 50 },
  scrub: { best: 100, veryhard: 30 }
};
