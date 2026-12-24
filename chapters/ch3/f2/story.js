/* Matter Kitchen · Bench File III.2 · Why Salt Cracks. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = { crisis: 'Tap a salt crystal and it splits flat. Tap copper and it dents. Both are built of tightly held particles. Why the difference?' };
(function () {
  var A = '../../../assets/art/ch3/';
  function P(i, alt, lines) { return { img: A + 'f2-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, 'A salt crystal split cleanly along a flat face, beside a copper pot dented by a hammer blow', [
      ['v', 'Salt splits. Copper dents. Both are held together tightly, {NAME}.'],
      ['a', 'So the difference is not how strong the glue is. It is what kind of glue.'],
      ['f', 'I tapped the salt jar. Now I have salt and a cracked jar.']
    ]),
    P(2, 'An isometric cube of a rock-salt lattice: alternating sodium and chloride ions', [
      ['v', 'Salt is a lattice: a repeating pattern of Na⁺ and Cl⁻, each ion surrounded by ions of the opposite charge.'],
      ['a', 'There is no single NaCl pair in there. Every sodium touches six chlorides.'],
      ['v', 'Right. NaCl is a formula unit, the simplest ratio, not a molecule.']
    ]),
    P(3, 'A salt lattice with its bottom layer shifted by half a step, so ions of the same charge face each other', [
      ['v', 'Now shove one layer half a step.'],
      ['a', 'Plus faces plus. Minus faces minus. Like a line of home and away players: shift it half a step and like meets like.'],
      ['v', 'Same charges repel. The layers fly apart along a flat plane. That is the clean split.']
    ]),
    P(4, 'A conductivity tester: dark lamp on a solid salt crystal, lit lamp in a beaker of dissolved salt', [
      ['v', 'Solid salt does not light the lamp. Dissolve it, and the lamp lights. Melted salt does too, on the Synthesizer screen only.'],
      ['a', 'The ions are charged, but in the solid they are locked in place.'],
      ['v', 'Current needs charged particles that can move. Free ions carry it; locked ions cannot.']
    ]),
    P(5, 'One magnesium ion beside two chloride ions, with their charges marked', [
      ['v', 'Magnesium forms Mg²⁺. Each chloride is Cl⁻. How many chlorides balance one magnesium?'],
      ['a', 'Two. Plus two and minus two make zero.'],
      ['v', 'So the formula is MgCl₂. Formulas of salts are charge balance, nothing to memorise.']
    ]),
    P(6, 'An X-ray beam passing through a salt crystal and making a pattern of spots on a film', [
      ['x', 'In 1913, William Henry Bragg and his son William Lawrence Bragg used X-rays to find the arrangement of ions in rock salt.'],
      ['x', 'There were no separate NaCl pairs. Fourteen years later the chemist Henry Armstrong was still protesting in print.'],
      ['v', 'Evidence beats habit, even when the habit is old.']
    ]),
    P(7, 'An isometric cube of a salt lattice with its top layer shifted', [
      ['v', 'Lattice strength depends on charge and size. Higher charges pull harder; bigger ions sit further apart and pull less.'],
      ['a', 'So MgO, with 2+ and 2−, holds much harder than NaCl.'],
      ['v', 'Yes: lattice energy grows with the charges and shrinks with the distance.']
    ]),
    P(8, 'Four storage jars with blank ruled labels on the bench', [
      ['f', 'I labelled the jars. One says MgCl. One says iron oxide. Help?'],
      ['v', 'Names follow charges too. Iron can be 2+ or 3+, so the name says which: iron(III) oxide is Fe₂O₃.'],
      ['a', 'And groups of atoms can act as one ion, like carbonate, CO₃²⁻. Calcium carbonate is CaCO₃.']
    ]),
    P(9, 'A clear cubic salt crystal on the bench', [
      ['n', 'RECIPE CARD PENDING: LATTICES, CHARGE BALANCE AND NAMES.'],
      ['v', 'The Lattice Bench is yours: build lattices, strike a layer, and balance charges into formulas.'],
      ['f', 'I will label carefully this time.']
    ]),
    P(10, 'A copper pot on the bench with a hammer raised above it', [
      ['a', 'Copper dents instead of splitting. Its particles are not plus and minus.'],
      ['v', 'No. Copper is one kind of atom throughout. What holds it, and lets it bend, is the next file.']
    ])
  ];
  window.MK_NOTES = {
    lines: [
      { v: 'III.2 · WHY SALT CRACKS' },
      { tag: 'NEW FEATURE', t: 'Ionic lattice: repeating ions held by attraction between opposite charges. No separate molecules.' },
      { tag: 'THE NUMBERS', t: 'Mg²⁺ with Cl⁻: one 2+ needs two 1−, so MgCl₂. Fe³⁺ with O²⁻: two 3+ and three 2−, so Fe₂O₃.' },
      { tag: 'KEPT / FIX', t: 'A shifted layer puts like charges face to face; they repel and the crystal splits. Copper has no such switch.' },
      { tag: 'LEDGER', t: 'Lattice energy U is proportional to q₊q₋ / r: bigger charges, smaller ions, stronger lattice.' },
      { tag: 'NEXT', t: 'III.3, why metal bends.' }
    ],
    unlock: { title: 'LATTICE BENCH ONLINE', progress: 'bench file progress 2 of 5', online: 'The Synthesizer can now build salt lattices and test how they split.', offline: 'SEALED · finish III.2 to open the lattice bench.' }
  };
})();
