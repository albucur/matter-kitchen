/* Matter Kitchen · Bench File II.1 · Same Name, Different Weight. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = { crisis: 'Your map says chlorine weighs 35.45. No chlorine atom anywhere weighs 35.45. How can both be true?' };
(function () {
  var A = '../../../assets/art/ch2/';
  function P(i, alt, lines) { return { img: A + 'f1-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, 'Wooden crates of grey, rust and pale rocks from the survey crew, spread on the bench under a hanging lamp', [
      ['n', 'SURVEY CREW REPORT: FOURTEEN CRATES. LABELS: NONE. CONTENTS: ROCKS, PROBABLY.'],
      ['v', 'The shelter crew needs the right stone for the walls, {NAME}. First we have to know what these rocks are made of.'],
      ['f', 'I labelled them. Every crate says ROCK.']
    ]),
    P(2, 'A mass-spectrum trace with an empty stretch where a chlorine reading of 35.45 would sit', [
      ['v', 'The Element Map gives chlorine a mass of 35.45. The Synthesizer weighed the chlorine atoms one by one.'],
      ['a', 'And?'],
      ['v', 'Not one of them weighed 35.45. Some weighed about 35. The rest weighed about 37. Nothing in between.']
    ]),
    P(3, 'A shaded shell model of a chlorine-35 atom: 17 protons, 18 neutrons and three shells holding 2, 8 and 7 electrons', [
      ['a', 'So maybe the atoms are different kinds of chlorine?'],
      ['v', 'Test that idea. Build an atom from its three parts and watch what each part controls.'],
      ['n', 'PROTONS NAME IT. NEUTRONS WEIGH IT. ELECTRONS DO THE CHEMISTRY. OR SO THE RUMOUR GOES.']
    ]),
    P(4, 'A shaded shell model of a chlorine-37 atom: the same 17 protons, but 20 neutrons', [
      ['v', 'Add a proton and you no longer have chlorine. Add a neutron and it is still chlorine, just heavier.'],
      ['a', 'Same name, different weight. Like two jerseys with the same crest and different numbers.'],
      ['v', 'Atoms of one element with different numbers of neutrons are isotopes. Same place on the map, different mass.']
    ]),
    P(5, 'A mass-spectrum bar chart of chlorine: a tall bar near mass 35 and a shorter bar near mass 37', [
      ['v', 'The tall bar is chlorine-35. The short bar is chlorine-37. The heights tell you how many of each there are.'],
      ['a', 'About three quarters tall, one quarter short.'],
      ['v', 'So the map is not lying and the atoms are not lying. 35.45 is an average, weighted by how common each isotope is.']
    ]),
    P(6, 'A mass-spectrum bar chart of neon: a tall bar at mass 20 and a small bar at mass 22', [
      ['x', 'In 1913, the word isotope was suggested by Margaret Todd and used by Frederick Soddy. J. J. Thomson saw hints of two kinds of neon.'],
      ['x', 'In 1919, Francis Aston’s mass spectrograph separated neon into clean traces at masses 20 and 22.'],
      ['v', 'Neon on the map reads 20.180. Again, no single neon atom weighs that.']
    ]),
    P(7, 'A shaded shell model of a chloride ion: 17 protons and 18 electrons, with the outer shell full', [
      ['f', 'If I pull an electron off a chlorine atom, does it stop being chlorine?'],
      ['v', 'No. The name lives in the nucleus. Take an electron and you get a chloride ion, still chlorine, now charged.'],
      ['a', 'So protons decide the name, neutrons decide the mass, and electrons decide the charge.']
    ]),
    P(8, 'The chlorine mass spectrum with a brass marker at the weighted average, 35.45, between the two bars', [
      ['v', 'Here is the average on the chart. It sits between the bars, closer to the tall one, where no bar stands at all.'],
      ['a', 'Like a team’s average jersey number. It belongs to nobody on the ice.'],
      ['v', 'Exactly. Now the Isotope Sorter is yours: find the mix that lands on the map’s number.']
    ]),
    P(9, 'Survey crates of rocks on the bench under the lamp', [
      ['n', 'RECIPE CARD PENDING: ISOTOPES AND WEIGHTED AVERAGES.'],
      ['v', 'Once the card is filed, Cass has a question about copper. Copper reads 63.55 on the map. Guess what its atoms actually weigh.'],
      ['f', '63.55?']
    ]),
    P(10, 'A shaded shell model of a copper atom with its shells holding 2, 8, 18 and 1 electrons', [
      ['a', 'My guess: 63 and 65, mixed.'],
      ['v', 'Hold that guess for the Batch Test. One more thing to carry forward: isotopes of one element behave the same in chemistry.'],
      ['v', 'So if the chemistry is the same, how could light tell two rocks apart? That is the next file.']
    ])
  ];
  window.MK_NOTES = {
    lines: [
      { v: 'II.1 · SAME NAME, DIFFERENT WEIGHT' },
      { tag: 'NEW FEATURE', t: 'Proton number Z names the element. Mass number A = Z + N counts protons and neutrons.' },
      { tag: 'THE NUMBERS', t: 'Chlorine: 75.76% chlorine-35 (34.969) and 24.24% chlorine-37 (36.966). Average 0.7576 × 34.969 + 0.2424 × 36.966 = 35.45.' },
      { tag: 'KEPT / FIX', t: 'Isotopes of one element have the same chemistry, because they have the same electrons.' },
      { tag: 'LEDGER', t: 'Neon: about 90.6% neon-20 and 9.4% neon-22, average 20.180.' },
      { tag: 'NEXT', t: 'II.2, reading what a rock is made of from the colours of its light.' }
    ],
    unlock: { title: 'ISOTOPE LEDGER ONLINE', progress: 'bench file progress 1 of 5', online: 'The Synthesizer can now tell two atoms of the same element apart by mass.', offline: 'SEALED · finish II.1 to open the isotope ledger.' }
  };
})();
