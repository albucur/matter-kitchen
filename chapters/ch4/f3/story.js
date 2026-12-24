/* Matter Kitchen · Bench File IV.3 · Like Dissolves Like. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = { crisis: 'Salt vanishes in water; grease sits on top, unbothered. "Water dissolves things" is clearly not the rule. What is?' };
(function () {
  var A = '../../../assets/art/ch4/';
  function P(i, alt, lines) { return { img: A + 'f3-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, 'A glass beaker with a layer of oil floating over salt water', [
      ['v', 'Two beakers, {NAME}. Salt stirred into water disappears. Oil poured on water stays on top.'],
      ['a', 'So "water dissolves things" is not the rule.'],
      ['v', 'No. Something about salt and oil is different. Find it.']
    ]),
    P(2, 'A sodium ion surrounded by water molecules with their oxygen ends turned toward it', [
      ['v', 'Salt is made of ions. Water molecules are polar: negative oxygen ends, positive hydrogen ends.'],
      ['a', 'Water turns its oxygen ends toward Na⁺ and its hydrogen ends toward Cl⁻.'],
      ['v', 'Each ion gets wrapped in water. NaCl(s) → Na⁺(aq) + Cl⁻(aq).']
    ]),
    P(3, 'Oil molecules drawn as long chains with no charged ends, clustered together away from water', [
      ['v', 'Oil molecules are long chains with no charged ends. Nonpolar.'],
      ['a', 'Water holds on to itself with hydrogen bonds and leaves the oil out.'],
      ['v', 'Like hockey players who stick with those who play their game: the odd one out floats to the boards.']
    ]),
    P(4, 'Sugar crystals dissolving in water, each sugar molecule with many OH groups', [
      ['f', 'Sugar is not a salt, but it dissolves in water too.'],
      ['v', 'Sugar has many O–H groups. It makes hydrogen bonds with water.'],
      ['a', 'Polar with polar. Nonpolar with nonpolar. Like dissolves like.']
    ]),
    P(5, 'A conductivity lamp circuit: a bulb glowing when the probes dip into salt water', [
      ['v', 'Dip the conductivity lamp into salt water: it lights. Into sugar water: it stays dark.'],
      ['a', 'Salt splits into ions that carry charge. Sugar dissolves as whole molecules.'],
      ['v', 'Salt water is an electrolyte. Sugar water is not.']
    ]),
    P(6, 'An old thesis page and a lamp circuit, with charged particles drawn in the solution', [
      ['x', 'In 1884 Svante Arrhenius argued that salts split into charged particles in water even with no current flowing.'],
      ['x', 'His examiners gave the thesis a low mark. In 1903 the same work won him the Nobel Prize.'],
      ['v', 'A low mark is not a verdict on an idea.']
    ]),
    P(7, 'A volumetric flask with a marked line, a balance and a small scoop of salt', [
      ['v', 'How much is dissolved matters. Concentration: c = n ÷ V, moles per litre.'],
      ['a', '5.85 g of salt is 0.100 mol. In 500 mL, that is 0.200 mol/L.'],
      ['v', 'The infirmary cannot guess doses. It measures them.']
    ]),
    P(8, 'Two flasks, a concentrated one being diluted with more water into a larger flask', [
      ['v', 'Add water and the moles stay the same, but the volume grows. The concentration falls.'],
      ['a', 'c₁V₁ = c₂V₂.'],
      ['v', 'Dilution is bookkeeping: count the moles, share them over more litres.']
    ]),
    P(9, 'Three beakers: salt in water, oil on water, oil in hexane', [
      ['n', 'RECIPE CARD PENDING: LIKE ATTRACTS LIKE.'],
      ['v', 'The Dissolve Tank is yours: pick a solute and a solvent, and see if they mix.'],
      ['f', 'I tried to dissolve the beaker.']
    ]),
    P(10, 'Icy steps sprinkled with salt crystals, small puddles forming', [
      ['a', 'The rink steps are iced again. The crew salts them, and the ice goes wet below zero.'],
      ['v', 'The salt brought no heat. So who melts the ice? Next file: the crowd changes the rules.']
    ])
  ];
  window.MK_NOTES = {
    lines: [
      { v: 'IV.3 · LIKE DISSOLVES LIKE' },
      { tag: 'NEW FEATURE', t: 'Dissolving is a contest of attractions: polar and ionic substances dissolve in polar solvents; nonpolar in nonpolar.' },
      { tag: 'THE NUMBERS', t: 'Molarity c = n ÷ V. 5.85 g NaCl = 0.100 mol; in 0.500 L that is 0.200 mol/L.' },
      { tag: 'KEPT / FIX', t: 'Dilution: c₁V₁ = c₂V₂. Electrolytes (ions) conduct; sugar water does not.' },
      { tag: 'LEDGER', t: 'NaCl(s) → Na⁺(aq) + Cl⁻(aq): each ion is hydrated by water molecules.' },
      { tag: 'NEXT', t: 'IV.4, the crowd changes the rules.' }
    ],
    unlock: { title: 'DISSOLVE TANK ONLINE', progress: 'bench file progress 3 of 5', online: 'The Synthesizer can now test what dissolves in what and measure concentration.', offline: 'SEALED · finish IV.3 to open the dissolve tank.' }
  };
})();
