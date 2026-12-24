/* Matter Kitchen · Batch V shared data: molar masses, the idealised smelting equation, calorimetry constants,
   Hess enthalpies, formation enthalpies, Gibbs sign cases and the iron-oxide / carbon-monoxide lines.
   Values are the rounded ones the screens show. tests/verify_ch5.py recomputes every key from these numbers. */
(function () {
  // molar masses g/mol
  window.MK_CH5_MM = { Fe: 55.845, O: 15.999, C: 12.011, Fe2O3: 159.687, CO: 28.010, CO2: 44.009 };
  // idealised smelting: 2 Fe2O3 + 3 C -> 4 Fe + 3 CO2 (coefficients)
  window.MK_CH5_EQ = { ore: 2, char: 3, iron: 4, co2: 3 };
  window.MK_CH5_MO = { oreKg: 16.0, charKg: 2.00 };
  // calorimetry: q = m c dT, water
  window.MK_CH5_CAL = { cWater: 4.184, cupJ: 150 };
  // fuels: stated heating values kJ/g (magnitudes released on burning)
  window.MK_CH5_FUELS = { char: { name: 'Char', hv: 30.0 }, coke: { name: 'Coke', hv: 28.0 }, wood: { name: 'Dry wood', hv: 15.0 } };
  // Fuel Trial: two traces. Fuel mass burned, water mass, temperature rise, and whether the cup is counted.
  window.MK_CH5_TRIAL = {
    A: { name: 'Fuel A · char', fuelG: 0.50, waterG: 200, dT: 17.0, cup: true },
    B: { name: 'Fuel B · dry wood', fuelG: 0.80, waterG: 250, dT: 11.0, cup: false }
  };
  // Hess: enthalpies kJ per equation as written
  window.MK_CH5_HESS = { cCO2: -393.5, coCO2: -283.0, cCO: -110.5 };
  // formation enthalpies kJ/mol
  window.MK_CH5_HF = { Fe2O3: -824.2, CO: -110.5, CO2: -393.5, Fe: 0, C: 0, O2: 0, H2O: -285.8, CH4: -74.8 };
  // Gibbs cases: dH kJ/mol, dS J/(mol·K)
  window.MK_CH5_GIBBS = {
    burn:  { name: 'Burning char', eq: 'C + O₂ → CO₂', dH: -393.5, dS: 2.9 },
    melt:  { name: 'Melting ice', eq: 'H₂O(s) → H₂O(l)', dH: 6.01, dS: 22.0 },
    freeze:{ name: 'Freezing water', eq: 'H₂O(l) → H₂O(s)', dH: -6.01, dS: -22.0 },
    split: { name: 'Splitting water', eq: '2 H₂O → 2 H₂ + O₂', dH: 571.6, dS: 326.4 },
    smelt: { name: 'Smelting with carbon', eq: 'Fe₂O₃ + 3 C → 2 Fe + 3 CO', dH: 493, dS: 543 }
  };
  // simple crossover model for the furnace lines (kJ and J/K per equation as written)
  window.MK_CH5_SMELT = { dH: 493, dS: 543 };
  // iron-carbon scale: stated property bands by carbon percent
  window.MK_CH5_STEEL = [
    { max: 0.02, name: 'pure iron', use: 'soft, bends easily' },
    { max: 0.3, name: 'mild steel', use: 'nails and beams: tough, bends before it breaks' },
    { max: 0.6, name: 'medium steel', use: 'blades: harder, holds an edge' },
    { max: 2.0, name: 'high-carbon steel', use: 'very hard, more brittle' },
    { max: 99, name: 'cast iron', use: 'too much carbon: hard but cracks' }
  ];
})();
