/* Matter Kitchen · Bench File II.3 · The Gaps That Spoke. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = { crisis: 'You have cards for the known elements. Sort them by weight and the families almost line up, then break. Do you bend the facts, or leave a hole?' };
(function () {
  var A = '../../../assets/art/ch2/';
  function P(i, alt, lines) { return { img: A + 'f3-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, 'Two rows of parchment element cards: lithium to nitrogen above, sodium to phosphorus below', [
      ['v', 'Here are cards for the elements the survey has met. Lay them out by weight, lightest first.'],
      ['a', 'Lithium, then beryllium, boron, carbon, nitrogen… and under lithium, sodium.'],
      ['v', 'Sodium behaves like lithium. Magnesium behaves like beryllium. The columns start to look like families.']
    ]),
    P(2, 'Element cards laid in rows: fluorine, sodium, magnesium above, and chlorine, potassium, calcium below', [
      ['f', 'I put them in a neat row and the families drifted sideways.'],
      ['v', 'That happens when you force every card into the next slot. The pattern is real, but it is not perfectly regular.'],
      ['a', 'So do we bend the facts to keep the pattern?']
    ]),
    P(3, 'Parchment cards for silicon and tin with a dashed empty slot between them', [
      ['v', 'No. Leave a hole. If the families line up only when a card is missing, then a card is missing.'],
      ['a', 'An empty slot under silicon and above tin.'],
      ['v', 'A draft board with an empty slot: you know the position, and roughly what the player must do, before you know his name.']
    ]),
    P(4, 'Element cards around a gap: aluminium, silicon and phosphorus above, gallium, an empty slot and arsenic below', [
      ['v', 'Now predict the missing one from its neighbours: above, below, left and right.'],
      ['a', 'Average the four neighbours?' ],
      ['v', 'As a first guess, yes. Mendeleev did better than guessing: he predicted densities and oxides for elements nobody had found.']
    ]),
    P(5, 'Parchment cards for gallium and germanium beside indium and tin', [
      ['x', 'Mendeleev left gaps in his 1869 table. Gallium was found in 1875, scandium in 1879 and germanium in 1886.'],
      ['x', 'When gallium’s reported density looked too low, Mendeleev said so. Better purification raised it from 4.7 to about 5.9.'],
      ['v', 'He trusted the pattern enough to correct the discoverer. Not every one of his predictions came true.']
    ]),
    P(6, 'Survey crates of rocks on the bench under the lamp', [
      ['n', 'GERMANIUM: PREDICTED MASS ABOUT 72, DENSITY ABOUT 5.5. MEASURED MASS 72.63, DENSITY 5.32.'],
      ['a', 'Close. The hole spoke before anyone filled it.'],
      ['v', 'That is what makes a pattern worth trusting: it risks being wrong.']
    ]),
    P(7, 'Element cards for chlorine and argon above bromine and potassium', [
      ['v', 'Now the awkward pair. By weight, potassium (39.10) is lighter than argon (39.95).'],
      ['a', 'But potassium behaves like sodium, and argon behaves like neon.'],
      ['v', 'So Mendeleev swapped them, putting argon before potassium, against the order of weights.']
    ]),
    P(8, 'A dark spectrum strip with one sharp line from an element’s characteristic X-rays', [
      ['x', 'In 1913 Henry Moseley measured the X-rays each element gives off. Their frequencies climb in regular steps.'],
      ['x', 'The steps revealed a whole number for each element, and marked the holes where elements were still missing.'],
      ['v', 'That number is the proton number. Order by proton number, and argon comes before potassium with no swap needed.']
    ]),
    P(9, 'The Element Map glowing on the Kitchen wall, first four rows', [
      ['n', 'ELEMENT MAP: ORDERED BY PROTON NUMBER Z. COLUMNS ARE FAMILIES.'],
      ['a', 'Weight mostly follows, but proton number decides.'],
      ['v', 'Mostly. Isotopes are why weight can be out of step: argon has more heavy isotopes than potassium.']
    ]),
    P(10, 'Element cards with argon and potassium on one row, krypton and rubidium on the next', [
      ['v', 'The Card Table is laid out. Sort the cards, leave the gap, and predict what belongs there.'],
      ['a', 'And why do columns behave alike at all?'],
      ['v', 'Something inside the atoms must repeat. Hold that question for the next file.']
    ])
  ];
  window.MK_NOTES = {
    lines: [
      { v: 'II.3 · THE GAPS THAT SPOKE' },
      { tag: 'NEW FEATURE', t: 'Periodic law: order the elements by proton number and elements with similar behaviour fall into columns.' },
      { tag: 'THE NUMBERS', t: 'First guess for a gap: x ≈ (above + below + left + right) ÷ 4. Germanium mass: (28.085 + 118.71 + 69.723 + 74.922) ÷ 4 = 72.86.' },
      { tag: 'KEPT / FIX', t: 'Argon before potassium: ordered by proton number, 18 then 19, even though argon is heavier.' },
      { tag: 'LEDGER', t: 'Moseley: the square root of the X-ray frequency rises in step with Z − 1.' },
      { tag: 'NEXT', t: 'II.4, stacking electrons into shells.' }
    ],
    unlock: { title: 'CARD TABLE ONLINE', progress: 'bench file progress 3 of 5', online: 'The Element Map has its rows and columns, and its gaps are marked.', offline: 'SEALED · finish II.3 to lay out the card table.' }
  };
})();
