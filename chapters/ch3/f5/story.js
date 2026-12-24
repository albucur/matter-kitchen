/* Matter Kitchen · Bench File III.5 · The Bond Ledger (stretch). Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = { crisis: 'Burning hydrogen gives out heat. But breaking bonds costs energy. So where does the heat come from?' };
(function () {
  var A = '../../../assets/art/ch3/';
  function P(i, alt, lines) { return { img: A + 'f5-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, 'A pale blue hydrogen flame beside an open bond ledger', [
      ['v', 'Hydrogen burns and gives out heat, {NAME}. Yet to burn, the H–H bonds must first be broken, and breaking costs energy.'],
      ['a', 'So the heat cannot come from breaking.'],
      ['f', 'I checked the ledger. It says heat out. It does not say from where.']
    ]),
    P(2, 'Ball models: a hydrogen molecule and a chlorine molecule, an arrow, and two hydrogen chloride molecules', [
      ['v', 'Take hydrogen and chlorine making hydrogen chloride. First, count atoms.'],
      ['a', 'Two H and two Cl on the left. So two HCl on the right.'],
      ['v', 'Balance by changing how many molecules, never by changing a formula.']
    ]),
    P(3, 'An open ledger with ruled columns', [
      ['v', 'Now the energy ledger. Left column: bonds broken, energy paid in. Right column: bonds made, energy paid out.'],
      ['a', 'Like a trade: give up two players, sign two better ones. The net is what counts.'],
      ['v', 'And every touch must be accounted for before the point is scored.']
    ]),
    P(4, 'A bar chart of bond energies: two bars for bonds broken and one taller bar for bonds made', [
      ['v', 'H–H costs 436 kJ/mol to break, Cl–Cl costs 243. Two H–Cl bonds pay back 431 each.'],
      ['a', '436 + 243 = 679 in. 862 out. The difference, 183, is released.'],
      ['v', 'ΔH ≈ bonds broken − bonds made = −183 kJ. Negative means energy leaves: exothermic.']
    ]),
    P(5, 'A pale blue hydrogen flame and an orange flame side by side', [
      ['v', 'If the bonds made are stronger than the bonds broken, the reaction gives out heat.'],
      ['a', 'If they are weaker, it takes heat in: endothermic.'],
      ['v', 'Predict the sign before you compute it.']
    ]),
    P(6, 'A slab of ice floating at the surface of the colony water tank', [
      ['f', 'Why does ice float on the colony tank? Everything else solid sinks in its own liquid.'],
      ['a', 'Good question. Nothing we know yet explains it.'],
      ['v', 'Cold Case opened. It closes in Batch IV, with the shape of the water molecule.']
    ]),
    P(7, 'An open ledger beside a small orange flame', [
      ['v', 'Bond energies are averages, taken from many molecules. So the ledger gives an estimate, not an exact measurement.'],
      ['a', 'Close enough to rank fuels.'],
      ['v', 'For fuels, what matters in a tank is heat per gram.']
    ]),
    P(8, 'A ball-and-stick model of propane: three carbon atoms in a chain with eight hydrogen atoms', [
      ['v', 'Propane, C₃H₈, burns in oxygen: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O.'],
      ['a', 'Three carbons, eight hydrogens, ten oxygens on each side.'],
      ['v', 'Count every atom before you trust any energy number.']
    ]),
    P(9, 'A shelf of clear glass vessels', [
      ['n', 'RECIPE CARD PENDING: BALANCING AND BOND ENERGY LEDGERS.'],
      ['v', 'The Bond Ledger is yours: balance reactions, break and make bonds, and read the net.'],
      ['f', 'I will not change any subscripts. Promise.']
    ]),
    P(10, 'A slab of ice floating at the surface of the colony water tank', [
      ['n', 'MATERIAL UNLOCKED: GLASS.'],
      ['v', 'Five files done, {NAME}. Cass is waiting with Acid Test III.'],
      ['a', 'And the ice is still floating.']
    ])
  ];
  window.MK_NOTES = {
    lines: [
      { v: 'III.5 · THE BOND LEDGER' },
      { tag: 'NEW FEATURE', t: 'Balance equations by changing coefficients only; every atom on the left must appear on the right.' },
      { tag: 'THE NUMBERS', t: 'H₂ + Cl₂ → 2HCl: broken 436 + 243 = 679; made 2 × 431 = 862; ΔH ≈ 679 − 862 = −183 kJ.' },
      { tag: 'KEPT / FIX', t: 'Negative ΔH: exothermic, bonds made are stronger. Positive: endothermic.' },
      { tag: 'LEDGER', t: 'Cold Case opened: why does ice float on the colony tank? Closes in IV.2.' },
      { tag: 'NEXT', t: 'Acid Test III · Cass asks. Then Batch IV, Shape Is Everything.' }
    ],
    unlock: { chapter: true, title: 'GLASS', progress: 'bench file progress 5 of 5', online: 'Clear colony-made vessels stand on the Kitchen shelf.', offline: 'SEALED · finish all Batch III Bench Files to unlock glass.' }
  };
})();
