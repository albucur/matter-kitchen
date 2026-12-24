/* Matter Kitchen · Bench File IV.1 · Electron Pairs Push. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = { crisis: 'Sickness is moving through the colony. Clean hands need soap, and soap starts with the shape of a molecule. On paper, methane looks flat. Is it?' };
(function () {
  var A = '../../../assets/art/ch4/';
  function P(i, alt, lines) { return { img: A + 'f1-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, 'Iced steps outside the infirmary in a blue morning, a lamp glowing in the window', [
      ['n', 'INFIRMARY REPORT: THREE MORE BEDS TAKEN. SOAP STORES: LOW.'],
      ['v', 'Sickness is moving through the colony, {NAME}. Water alone will not lift grease from hands. We need soap.'],
      ['f', 'I washed with water. The grease washed with me.']
    ]),
    P(2, 'A flat drawing of methane: carbon in the centre with four hydrogens at 90 degrees, up, down, left and right', [
      ['v', 'Before soap, look at a molecule’s shape. Carbon holds four hydrogens. Drawn flat, they sit at 90°.'],
      ['a', 'Can they do better in space?'],
      ['v', 'Yes. Paper is flat. Molecules are not.']
    ]),
    P(3, 'Four shaded balloons tied at one point, pushing apart into a tetrahedral arrangement', [
      ['v', 'Each bond is a pair of electrons, a cloud of negative charge. Clouds repel each other.'],
      ['a', 'Like skaters spreading to cover the zone: as far apart as the space allows.'],
      ['v', 'Four pairs spread into three dimensions. That shape is a tetrahedron.']
    ]),
    P(4, 'A tetrahedral methane model: carbon in the centre, four hydrogens at the corners, the angle marked', [
      ['v', 'In a tetrahedron the angle between bonds is 109.5°, not 90°.'],
      ['a', 'So the flat drawing was a map, not the land.'],
      ['v', 'Exactly. Every flat drawing hides a shape.']
    ]),
    P(5, 'Carbon dioxide drawn straight: oxygen, carbon, oxygen in a line at 180 degrees', [
      ['v', 'Carbon dioxide has two double bonds and no lone pairs on carbon. Two clouds.'],
      ['a', 'Two clouds push to opposite sides: a straight line, 180°.'],
      ['v', 'Linear. Count the clouds around the central atom, and the shape follows.']
    ]),
    P(6, 'Boron trifluoride: boron with three fluorines in one plane at 120 degrees', [
      ['v', 'Boron trifluoride: three clouds, no lone pairs.'],
      ['a', 'Three clouds spread in a flat triangle, 120°.'],
      ['v', 'Trigonal planar. Two linear, three flat, four tetrahedral.']
    ]),
    P(7, 'Ammonia: nitrogen with three hydrogens and one lone pair shown as a shaded lobe on top', [
      ['v', 'Ammonia has three bonds and one lone pair. The lone pair is a cloud too, and it pushes harder.'],
      ['a', 'So the hydrogens are squeezed closer: about 107°, not 109.5°.'],
      ['v', 'Trigonal pyramidal. The lone pair counts for shape, even though no atom sits there.']
    ]),
    P(8, 'Water: oxygen with two hydrogens and two lone pairs, bent, the angle marked about 104.5 degrees', [
      ['v', 'Water: two bonds, two lone pairs. Squeezed twice.'],
      ['a', 'About 104.5°. Bent.'],
      ['v', 'Hold on to that bend. The next file depends on it.']
    ]),
    P(9, 'A brass bench with ball-and-stick models of carbon dioxide, methane, ammonia and water in a row', [
      ['n', 'RECIPE CARD PENDING: PAIRS GET AS FAR APART AS THEY CAN.'],
      ['v', 'The Pair Pusher is yours: set the pairs on a sphere, let them push, and read the angles.'],
      ['f', 'Can I push them back together? Asking for science.']
    ]),
    P(10, 'A bent water molecule beside a straight, imaginary water molecule drawn with dashed lines', [
      ['a', 'What if water were straight instead of bent?'],
      ['v', 'Then the sea might not be there at all. That is the next file: the weird water molecule.']
    ])
  ];
  window.MK_NOTES = {
    lines: [
      { v: 'IV.1 · ELECTRON PAIRS PUSH' },
      { tag: 'NEW FEATURE', t: 'VSEPR: electron pairs around a central atom spread as far apart as they can, and that sets the shape.' },
      { tag: 'THE NUMBERS', t: 'Two pairs: linear, 180°. Three: trigonal planar, 120°. Four: tetrahedral, 109.5°.' },
      { tag: 'KEPT / FIX', t: 'Lone pairs count as pairs and push harder: ammonia about 107°, water about 104.5°.' },
      { tag: 'LEDGER', t: 'Electron geometry counts all pairs; molecular shape names only where the atoms are.' },
      { tag: 'NEXT', t: 'IV.2, the weird water molecule.' }
    ],
    unlock: { title: 'PAIR PUSHER ONLINE', progress: 'bench file progress 1 of 5', online: 'The Synthesizer can now show the shape a molecule takes in space.', offline: 'SEALED · finish IV.1 to open the pair pusher.' }
  };
})();
