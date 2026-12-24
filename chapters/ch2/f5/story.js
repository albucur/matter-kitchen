/* Matter Kitchen · Bench File II.5 · Size and Greed (stretch). Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = { crisis: 'Sodium has more electrons than lithium. Is its outer one held more tightly, or less? Now go sideways across the row. Which way does the atom shrink, and why would adding electrons make it smaller?' };
(function () {
  var A = '../../../assets/art/ch2/';
  function P(i, alt, lines) { return { img: A + 'f5-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, 'Three atoms drawn to scale: lithium, sodium and potassium, each larger than the last', [
      ['v', 'Lithium, sodium, potassium. Down the column the atoms get bigger, and each has one outer electron.'],
      ['a', 'Bigger atom, outer electron further from the nucleus.'],
      ['v', 'Guess first: is sodium’s outer electron held more tightly than lithium’s, or less?']
    ]),
    P(2, 'Seven atoms of the third row drawn to scale, shrinking from sodium to chlorine', [
      ['v', 'Now across the row: sodium, magnesium, aluminium, silicon, phosphorus, sulfur, chlorine. The atoms shrink.'],
      ['a', 'Adding electrons makes them smaller? That is backwards.'],
      ['v', 'The new electrons join the same shell. Meanwhile the nucleus gains protons, so the pull on that shell grows.']
    ]),
    P(3, 'A bar chart of sodium’s successive ionisation energies, with a huge jump after the first electron', [
      ['v', 'Pull electrons off one at a time and measure the energy each one costs. Those are successive ionisation energies.'],
      ['a', 'Sodium: the first is small, the second is huge.'],
      ['v', 'A tether from the faceoff dot: the longer the rope and the more bodies in between, the easier to pull a skater away.']
    ]),
    P(4, 'A bar chart of magnesium’s successive ionisation energies, with a huge jump after the second electron', [
      ['v', 'Magnesium: two modest costs, then a wall.'],
      ['a', 'The wall comes after the outer electrons are gone, when you start digging into a full inner shell.'],
      ['v', 'So the position of the jump counts the outer electrons, and names the column.']
    ]),
    P(5, 'A bar chart of aluminium’s successive ionisation energies, with a huge jump after the third electron', [
      ['f', 'Aluminium: jump after three. So three outer electrons?'],
      ['v', 'Correct, Mo. Three outer electrons, and aluminium forms Al³⁺.'],
      ['n', 'JUMP AFTER n ELECTRONS: n OUTER ELECTRONS.']
    ]),
    P(6, 'The Element Map glowing on the Kitchen wall, first four rows', [
      ['v', 'Put the trends together and the map’s shape makes sense: left and low give electrons away, right and high take them.'],
      ['a', 'Except the far right column, which is full and takes nothing.'],
      ['v', 'Except those. Greed for electrons, electronegativity, grows towards fluorine.']
    ]),
    P(7, 'A shaded shell model of an iron atom with shells holding 2, 8, 14 and 2 electrons', [
      ['n', 'COLD CASE OPENED: IRON OFFERS TWO CHARGES, Fe²⁺ AND Fe³⁺.'],
      ['a', 'If outer electrons decide the ion, why does iron manage two different ones?'],
      ['v', 'Iron sits in the middle block, where an inner subshell joins in. The case stays open until Batch VIII.']
    ]),
    P(8, 'A yellow sodium flame on the bench', [
      ['v', 'Down a column, atoms lose electrons more easily. Potassium reacts more fiercely with water than sodium, and sodium more than lithium.'],
      ['f', 'I read that potassium is stored under oil. Now I know why nobody leaves it out.'],
      ['v', 'All reactions like that stay inside the Synthesizer screen. Never try them.']
    ]),
    P(9, 'Survey crates of rocks on the bench under the lamp', [
      ['v', 'The survey rocks are named, the shelter crew has its stone, and the map explains itself.'],
      ['n', 'MATERIAL UNLOCKED: THE ELEMENT MAP.'],
      ['a', 'From unnamed rocks to a map that predicts.']
    ]),
    P(10, 'The Element Map glowing on the Kitchen wall, first four rows', [
      ['v', 'The Trend Puller is ready. Pull electrons one by one, find the wall, and place the element.'],
      ['v', 'Then Cass will ask. She wants reasons, not just numbers.'],
      ['a', 'Balanced equation or it didn’t happen?'],
      ['v', 'And a reason, or it didn’t convince.']
    ])
  ];
  window.MK_NOTES = {
    lines: [
      { v: 'II.5 · SIZE AND GREED (STRETCH)' },
      { tag: 'NEW FEATURE', t: 'Atoms grow down a column and shrink across a row. The outer electron is held less tightly down a column.' },
      { tag: 'THE NUMBERS', t: 'Sodium ionisation energies: 496, 4562, 6912 … kJ/mol. The jump after the first shows one outer electron.' },
      { tag: 'KEPT / FIX', t: 'Left and low gives electrons; right and high takes them. The pull goes roughly as Z(effective) ÷ r², a guide, not a full model.' },
      { tag: 'SIDE EFFECT', t: 'Cold case: iron forms Fe²⁺ and Fe³⁺. Closed in Batch VIII.' },
      { tag: 'NEXT', t: 'Acid Test II · Cass asks.' }
    ],
    unlock: { chapter: true, title: 'THE ELEMENT MAP', progress: 'bench file progress 5 of 5', online: 'The Element Map glows on the Kitchen wall. Pass CASS ASKS tier 3 to seal Batch II.', offline: 'SEALED · finish all Batch II Bench Files to light the Element Map.' }
  };
})();
