/* Matter Kitchen · Batch IV shared data: VSEPR shapes, heating-curve constants, solubility table, molar masses,
   freezing-point constants, and the stated rule-based Soap Bench cleaning model.
   Values are the rounded ones the screens show. tests/verify_ch4.py recomputes every key from these numbers. */
(function () {
  // VSEPR: bonding pairs (electron domains used by bonds) and lone pairs on the central atom
  window.MK_CH4_VSEPR = {
    CO2: { name: 'Carbon dioxide', f: 'CO₂', bp: 2, lp: 0, eg: 'linear', shape: 'linear', angle: 180 },
    BF3: { name: 'Boron trifluoride', f: 'BF₃', bp: 3, lp: 0, eg: 'trigonal planar', shape: 'trigonal planar', angle: 120 },
    CH4: { name: 'Methane', f: 'CH₄', bp: 4, lp: 0, eg: 'tetrahedral', shape: 'tetrahedral', angle: 109.5 },
    NH3: { name: 'Ammonia', f: 'NH₃', bp: 3, lp: 1, eg: 'tetrahedral', shape: 'trigonal pyramidal', angle: 107 },
    H2O: { name: 'Water', f: 'H₂O', bp: 2, lp: 2, eg: 'tetrahedral', shape: 'bent', angle: 104.5 },
    SO2: { name: 'Sulfur dioxide', f: 'SO₂', bp: 2, lp: 1, eg: 'trigonal planar', shape: 'bent', angle: 119 },
    BeCl2: { name: 'Beryllium chloride', f: 'BeCl₂', bp: 2, lp: 0, eg: 'linear', shape: 'linear', angle: 180 },
    PCl3: { name: 'Phosphorus trichloride', f: 'PCl₃', bp: 3, lp: 1, eg: 'tetrahedral', shape: 'trigonal pyramidal', angle: 100 }
  };
  // heating curve of water, per gram
  window.MK_CH4_HEAT = { cIce: 2.09, cWater: 4.184, cSteam: 2.01, Lf: 334, Lv: 2257, iceDensity: 0.917, waterDensity: 1.00 };
  // molar masses g/mol
  window.MK_CH4_MM = { NaCl: 58.44, CaCl2: 110.98, KCl: 74.55, MgCl2: 95.21, sugar: 342.30, glycerol: 92.09 };
  // like dissolves like: solubility table (1 dissolves, 0 does not), and whether the solution conducts (electrolyte)
  window.MK_CH4_SOLUTES = {
    salt:  { name: 'Salt (sodium chloride)', polar: 'ionic', conducts: 1, i: 2 },
    sugar: { name: 'Sugar', polar: 'polar', conducts: 0, i: 1 },
    grease:{ name: 'Grease', polar: 'nonpolar', conducts: 0, i: 1 },
    oil:   { name: 'Olive oil', polar: 'nonpolar', conducts: 0, i: 1 },
    cacl2: { name: 'Calcium chloride', polar: 'ionic', conducts: 1, i: 3 }
  };
  window.MK_CH4_SOLVENTS = { water: { name: 'Water', polar: 'polar' }, hexane: { name: 'Hexane', polar: 'nonpolar' }, oil: { name: 'Oil', polar: 'nonpolar' } };
  window.MK_CH4_DISSOLVE = {
    salt:  { water: 1, hexane: 0, oil: 0 },
    sugar: { water: 1, hexane: 0, oil: 0 },
    grease:{ water: 0, hexane: 1, oil: 1 },
    oil:   { water: 0, hexane: 1, oil: 1 },
    cacl2: { water: 1, hexane: 0, oil: 0 }
  };
  // freezing point depression: ΔTf = i Kf m
  window.MK_CH4_FREEZE = { Kf: 1.86, Kb: 0.512 };
  window.MK_CH4_SALTS = {
    nacl:  { name: 'Sodium chloride', i: 2, M: 58.44 },
    kcl:   { name: 'Potassium chloride', i: 2, M: 74.55 },
    cacl2: { name: 'Calcium chloride', i: 3, M: 110.98 },
    sugar: { name: 'Sugar', i: 1, M: 342.30 }
  };
  // Soap Bench: stated rule-based cleaning score (0 to 100).
  // score = tail × head × water, tail = 1.0 for 12–18 carbons, 0.6 for 8–11, 0.4 for 4–7;
  // head = 1.0 charged (–COO⁻ or –SO₃⁻), 0.5 uncharged; water = 1.0 soft, 0.7 hard, 0.3 very hard (unless softened: then 1.0).
  window.MK_CH4_SOAP = { tailGood: [12, 18], tailMid: [8, 11], tailShort: [4, 7], tailF: [1.0, 0.6, 0.4], headCharged: 1.0, headNeutral: 0.5,
    water: { soft: 1.0, hard: 0.7, veryhard: 0.3 }, softened: 1.0, clean: 70 };
})();
