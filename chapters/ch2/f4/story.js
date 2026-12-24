/* Matter Kitchen · Bench File II.4 · Shell Stacker. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = { crisis: 'Why does element 3 react like element 11, and element 2 like nothing at all?' };
(function () {
  var A = '../../../assets/art/ch2/';
  function P(i, alt, lines) { return { img: A + 'f4-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, 'A shaded shell model of a lithium atom: two shells holding 2 and 1 electrons', [
      ['v', 'Lithium is element 3. It reacts fiercely with water. Sodium, element 11, does the same.'],
      ['a', 'They are in the same column, so maybe they have something in common inside?'],
      ['v', 'Count their electrons. Lithium has 3. Sodium has 11. Not the same count.']
    ]),
    P(2, 'A shaded shell model of a sodium atom: three shells holding 2, 8 and 1 electrons', [
      ['v', 'But look at the outer shell. Lithium: 2, then 1 outside. Sodium: 2, 8, then 1 outside.'],
      ['a', 'One outer electron each.'],
      ['v', 'The bench fills before the next bench opens, and only the players on the ice, the outer ones, make contact.']
    ]),
    P(3, 'A shaded shell model of a helium atom: one full shell holding 2 electrons', [
      ['v', 'Now element 2, helium. Two electrons, one full shell, and it reacts with nothing.'],
      ['f', 'I tried to make helium do something. It declined.'],
      ['v', 'A full outer shell is settled. Helium, neon and argon are the quiet ones.']
    ]),
    P(4, 'A shaded shell model of a neon atom: shells holding 2 and 8 electrons', [
      ['a', 'Neon has 10 electrons: 2 and 8. Full again.'],
      ['v', 'Shells hold up to 2n²: 2, then 8, then 18. But the third shell stops at 8 for now. Subshells explain why.'],
      ['n', 'FILLING FOR Z UP TO 20: 2, 8, 8, 2.']
    ]),
    P(5, 'A shaded shell model of a sodium ion: shells holding 2 and 8 electrons, the outer electron gone', [
      ['v', 'Sodium can lose its one outer electron. What is left?' ],
      ['a', '2 and 8, like neon. And one more proton than electron, so a charge of +1.'],
      ['v', 'Na⁺. Losing the outer electron leaves a settled shell underneath.']
    ]),
    P(6, 'A shaded shell model of a chloride ion: shells holding 2, 8 and 8 electrons', [
      ['v', 'Chlorine has 7 outer electrons. Easier to gain one than to lose seven.'],
      ['a', 'Gain one and the outer shell has 8. Cl⁻.'],
      ['v', 'And Na⁺ with Cl⁻ gives salt, one to one, because the charges balance.']
    ]),
    P(7, 'A shaded shell model of a magnesium atom: shells holding 2, 8 and 2 electrons', [
      ['f', 'Magnesium has two outer electrons. So Mg²⁺?'],
      ['v', 'Yes, for once you are ahead of me, Mo. Magnesium loses both, and pairs with two chlorides: MgCl₂.'],
      ['a', 'Oxygen has 6 outer electrons, so it gains two: O²⁻.']
    ]),
    P(8, 'A shaded shell model of an argon atom: shells holding 2, 8 and 8 electrons', [
      ['v', 'Argon: 2, 8, 8. Full outside, and the lamp gas that will not react.'],
      ['a', 'So the quiet column is the full-outer-shell column.'],
      ['v', 'And the column number, for these rows, tells you how many outer electrons an atom has.']
    ]),
    P(9, 'A glass discharge tube glowing violet, held in brass end caps', [
      ['n', 'SHELL STACKER READY: PLACE ELECTRONS, READ THE OUTER SHELL, FORECAST THE ION.'],
      ['v', 'Stack electrons into shells for any element up to 20, then say what ion it will form.'],
      ['v', 'Where the simple 2, 8, 8 rule stops is worth feeling for yourself.']
    ]),
    P(10, 'A shaded shell model of a calcium atom: four shells holding 2, 8, 8 and 2 electrons', [
      ['a', 'Calcium: 2, 8, 8, 2. Two outer electrons, like magnesium.'],
      ['v', 'Same column, same outer count, same kind of ion.'],
      ['v', 'One question left: why does sodium hold its outer electron less tightly than lithium does?']
    ])
  ];
  window.MK_NOTES = {
    lines: [
      { v: 'II.4 · SHELL STACKER' },
      { tag: 'NEW FEATURE', t: 'Electrons fill shells. For Z up to 20 the pattern is 2, 8, 8, 2; the outer-shell count repeats down a column.' },
      { tag: 'THE NUMBERS', t: 'A shell can hold up to 2n² electrons: 2, 8, 18, 32. Subshells s and p explain why the third row stops at 8 before the fourth shell starts.' },
      { tag: 'KEPT / FIX', t: 'Atoms lose, gain or share electrons to reach a settled outer shell: Na⁺, Mg²⁺, Cl⁻, O²⁻.' },
      { tag: 'LEDGER', t: 'Charges balance in a salt: Mg²⁺ needs two Cl⁻, so MgCl₂.' },
      { tag: 'NEXT', t: 'II.5, size and greed: how tightly atoms hold their outer electrons.' }
    ],
    unlock: { title: 'SHELL STACKER ONLINE', progress: 'bench file progress 4 of 5', online: 'The Synthesizer can forecast an ion from an element’s outer shell.', offline: 'SEALED · finish II.4 to bring the shell stacker online.' }
  };
})();
