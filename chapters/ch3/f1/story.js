/* Matter Kitchen · Bench File III.1 · The Tug-of-War. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = { crisis: 'The sealed lamp from Batch II holds a gas that reacts with nothing. Every other element grabs or gives electrons. Why does this one refuse?' };
(function () {
  var A = '../../../assets/art/ch3/';
  function P(i, alt, lines) { return { img: A + 'f1-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, 'Broken glass jars scattered on the beach at first light', [
      ['n', 'WATER STORE REPORT: NINE JARS. INTACT: FOUR.'],
      ['v', 'We need vessels that hold water, {NAME}. The beach is all sand. Before we can make glass, we need to know what holds atoms together at all.'],
      ['f', 'I glued one jar. It holds water. It also holds glue.']
    ]),
    P(2, 'A sealed glass discharge tube glowing pale violet, holding the lamp gas argon', [
      ['v', 'Remember the sealed lamp from Batch II? Its gas, argon, reacts with nothing. Sodium reacts with almost everything.'],
      ['a', 'So what does sodium have that argon does not?'],
      ['v', 'An outer electron it can lose. Argon’s outer shell is full. Hold that thought.']
    ]),
    P(3, 'Two hydrogen nuclei inside one evenly spread electron cloud', [
      ['v', 'Start with two hydrogen atoms. Each has one electron and wants two in its shell.'],
      ['a', 'Neither can take from the other. They pull equally.'],
      ['v', 'So they share. The shared pair sits between them and belongs to both. That is a covalent bond.']
    ]),
    P(4, 'A hydrogen and a chlorine nucleus with the electron cloud leaning toward the chlorine', [
      ['v', 'Now hydrogen meets chlorine. Chlorine pulls harder on shared electrons.'],
      ['a', 'The cloud leans toward the chlorine. Like two players on one puck, and one is stronger.'],
      ['v', 'Still shared, but not evenly. The chlorine end is slightly negative, the hydrogen end slightly positive. A polar covalent bond.']
    ]),
    P(5, 'A sodium and a chlorine nucleus with the electron cloud pulled right over to the chlorine, charges marked', [
      ['v', 'Sodium meets chlorine. The mismatch is huge. Chlorine takes the electron outright.'],
      ['a', 'No sharing left. Sodium is Na⁺, chlorine is Cl⁻.'],
      ['v', 'A transfer. Opposite charges pull together: an ionic bond.']
    ]),
    P(6, 'A brass scale of electronegativity difference from 0 to 3.5, with three clouds leaning more and more', [
      ['v', 'Linus Pauling gave every element a number for how hard it pulls on shared electrons: electronegativity.'],
      ['a', 'So the difference decides: small means shared, large means transferred.'],
      ['v', 'Yes. But the change is a slide, not a step. The lines drawn at 0.4 and 1.7 are guides, not walls.']
    ]),
    P(7, 'Lewis’s 1902 sketch of an atom as a cube with electrons at the corners', [
      ['x', 'In 1902, Gilbert Lewis sketched atoms as cubes with electrons at the corners, to explain why atoms share electrons.'],
      ['x', 'The cube was wrong. The idea that a bond is a shared pair survived, and it is still how bonds are drawn.'],
      ['v', 'A wrong model can carry a right idea. You will draw those pairs in III.4.']
    ]),
    P(8, 'A hydrogen and a fluorine nucleus with the electron cloud leaning strongly toward the fluorine', [
      ['f', 'So argon bonds with nothing because its outer shell is full?'],
      ['v', 'It has no reason to share or take. Bonding happens when it lowers the energy of the pair.'],
      ['a', 'Cold Case closed: the lamp gas is quiet because it is already settled.']
    ]),
    P(9, 'Broken jars on the beach beside a glowing crucible', [
      ['n', 'RECIPE CARD PENDING: BOND TYPE FROM THE PULL DIFFERENCE.'],
      ['v', 'The Bond Tug is yours: pick two atoms and watch the cloud lean. Then predict the type before you check.'],
      ['f', 'Can I pick argon twice?']
    ]),
    P(10, 'A flat layer of a salt lattice: alternating sodium and chloride ions', [
      ['a', 'One more thing. If sodium gives its electron to chlorine, what holds a whole crystal together?'],
      ['v', 'Every ion pulls on all its neighbours. That is the next file: why salt cracks.']
    ])
  ];
  window.MK_NOTES = {
    lines: [
      { v: 'III.1 · THE TUG-OF-WAR' },
      { tag: 'NEW FEATURE', t: 'Electronegativity χ: how strongly an atom pulls on the electrons of a bond (Pauling scale).' },
      { tag: 'THE NUMBERS', t: 'H–H: Δχ = 0.00, shared evenly. H–Cl: 3.16 − 2.20 = 0.96, polar covalent. Na–Cl: 3.16 − 0.93 = 2.23, ionic.' },
      { tag: 'KEPT / FIX', t: 'Guides, not walls: below about 0.4 nonpolar covalent, 0.4 to 1.7 polar covalent, above about 1.7 ionic.' },
      { tag: 'LEDGER', t: 'Noble gases have full outer shells, so bonding would not lower their energy.' },
      { tag: 'NEXT', t: 'III.2, why salt cracks: lattices of ions.' }
    ],
    unlock: { title: 'BOND TUG ONLINE', progress: 'bench file progress 1 of 5', online: 'The Synthesizer can now show which way a bond’s electrons lean.', offline: 'SEALED · finish III.1 to open the bond tug.' }
  };
})();
