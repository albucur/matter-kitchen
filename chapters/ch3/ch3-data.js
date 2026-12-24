/* Matter Kitchen · Batch III shared data: Pauling electronegativities, average bond energies (kJ/mol), ion charges,
   Lewis valence-electron counts, and the stylised (stated) models of the Metal Press and the Flux Furnace.
   Values are the rounded ones the screens show. tests/verify_ch3.py recomputes every key from these numbers. */
(function () {
  // Pauling electronegativity
  window.MK_CH3_EN = { H: 2.20, Li: 0.98, Be: 1.57, B: 2.04, C: 2.55, N: 3.04, O: 3.44, F: 3.98, Na: 0.93, Mg: 1.31, Al: 1.61,
    Si: 1.90, P: 2.19, S: 2.58, Cl: 3.16, K: 0.82, Ca: 1.00, Br: 2.96, I: 2.66, Ar: null, Ne: null };
  window.MK_CH3_NAME = { H: 'Hydrogen', Li: 'Lithium', C: 'Carbon', N: 'Nitrogen', O: 'Oxygen', F: 'Fluorine', Na: 'Sodium', Mg: 'Magnesium',
    Al: 'Aluminium', Si: 'Silicon', P: 'Phosphorus', S: 'Sulfur', Cl: 'Chlorine', K: 'Potassium', Ca: 'Calcium', Br: 'Bromine', I: 'Iodine', Ar: 'Argon', Ne: 'Neon' };
  // cut-offs are a teaching guide, not walls (said on screen)
  window.MK_CH3_CUT = { nonpolar: 0.4, ionic: 1.7 };
  window.MK_CH3_NOBLE = ['He', 'Ne', 'Ar'];
  // average bond energies, kJ/mol
  window.MK_CH3_BE = { 'H-H': 436, 'Cl-Cl': 243, 'H-Cl': 431, 'Br-Br': 193, 'H-Br': 366, 'O=O': 498, 'O-H': 463, 'C-H': 413, 'C-C': 348,
    'C=O': 799, 'N-H': 391, 'N≡N': 941, 'C=C': 614, 'H-F': 567, 'F-F': 155, 'Si-O': 452 };
  // ions for formulas and names
  window.MK_CH3_CATIONS = { Na: { q: 1, name: 'sodium' }, K: { q: 1, name: 'potassium' }, Mg: { q: 2, name: 'magnesium' }, Ca: { q: 2, name: 'calcium' },
    Al: { q: 3, name: 'aluminium' }, Fe2: { q: 2, name: 'iron(II)', sym: 'Fe' }, Fe3: { q: 3, name: 'iron(III)', sym: 'Fe' }, Cu2: { q: 2, name: 'copper(II)', sym: 'Cu' } };
  window.MK_CH3_ANIONS = { Cl: { q: -1, name: 'chloride' }, Br: { q: -1, name: 'bromide' }, F: { q: -1, name: 'fluoride' }, O: { q: -2, name: 'oxide' },
    S: { q: -2, name: 'sulfide' }, OH: { q: -1, name: 'hydroxide' }, CO3: { q: -2, name: 'carbonate' }, SO4: { q: -2, name: 'sulfate' }, NO3: { q: -1, name: 'nitrate' } };
  // valence electrons for Lewis structures
  window.MK_CH3_VALENCE = { H: 1, C: 4, N: 5, O: 6, F: 7, Si: 4, P: 5, S: 6, Cl: 7, Br: 7 };
  // Metal Press: stylised slip model (stated on screen). slip stress = base + k × alloy % ; conductivity falls with alloy %
  window.MK_CH3_METALS = {
    copper: { name: 'Copper', base: 70, k: 0, ck: 0, cond: 100, melt: 1085 },
    bronze: { name: 'Bronze (copper + tin)', base: 70, k: 16, ck: 4.5, cond: 100, melt: 950 },
    brass: { name: 'Brass (copper + zinc)', base: 70, k: 11, ck: 2.6, cond: 100, melt: 930 },
    steel: { name: 'Steel (iron + carbon)', base: 180, k: 120, ck: 3.0, cond: 18, melt: 1450 },
    aluminium: { name: 'Aluminium', base: 55, k: 0, ck: 0, cond: 61, melt: 660 }
  };
  // Flux Furnace: stylised melt and durability curves (stated on screen), fitted to published ranges:
  // pure silica softens near 1700 °C; soda-lime glass (about 15% soda, 10% lime) is worked near 1000 °C.
  window.MK_CH3_GLASS = { silicaMelt: 1710, sodaDrop: 42, limeDrop: 9, solubleAbove: 20, limeGuard: 0.5, minLime: 5 };
})();
