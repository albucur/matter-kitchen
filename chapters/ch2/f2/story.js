/* Matter Kitchen · Bench File II.2 · Fingerprints of Light. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = { crisis: 'A pinch of seawater salt turns a flame yellow. A grain from the rocks turns it violet. Can light tell you what a thing is made of, from across the room, or across 150 million km?' };
(function () {
  var A = '../../../assets/art/ch2/';
  function P(i, alt, lines) { return { img: A + 'f2-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, 'Two burner flames side by side on the bench: one yellow, one lilac-violet', [
      ['v', 'Two grains, two flames. The salt from the sea burns yellow. The grain from crate nine burns violet.'],
      ['a', 'So the colour is a clue to what is in the grain?'],
      ['v', 'Maybe. But lots of things look violet. Is a colour enough to name an element?']
    ]),
    P(2, 'A brass spectroscope on the bench beside a yellow flame, throwing a line spectrum onto a dark strip', [
      ['v', 'Spread the light with a prism or a grating. That instrument is a spectroscope.'],
      ['f', 'I expected a rainbow.'],
      ['v', 'Look again. Not a rainbow. A few thin bright lines on black.']
    ]),
    P(3, 'The sodium line spectrum: a close pair of bright yellow lines near 589 nm on a black strip', [
      ['a', 'Two yellow lines, almost touching.'],
      ['v', 'Sodium. Every sodium sample gives those same two lines, at 589.0 and 589.6 nm, wherever it comes from.'],
      ['n', 'LINE POSITIONS ARE FIXED. THE PATTERN BELONGS TO THE ELEMENT.']
    ]),
    P(4, 'Two line spectra stacked: sodium above with its yellow pair, potassium below with violet and deep red lines', [
      ['v', 'Potassium gives violet lines near 404 nm and deep red ones near 766 nm. No yellow pair.'],
      ['a', 'So each element has its own barcode.'],
      ['v', 'A good picture. The lines are a fingerprint, and no two elements share one.']
    ]),
    P(5, 'The hydrogen line spectrum: violet, blue, blue-green and red lines on black', [
      ['a', 'Why only certain lines? Why not every colour?'],
      ['v', 'Because electrons in an atom can only sit at certain energies. A ladder, not a ramp.'],
      ['v', 'When an electron drops from one rung to a lower one, it gives out one photon of one colour.']
    ]),
    P(6, 'A shaded shell model of a hydrogen atom: one proton and one electron in a shaded shell', [
      ['v', 'The bigger the drop, the more energy the photon carries, and the bluer its light.'],
      ['a', 'So the red line is a small drop and the violet lines are big ones.'],
      ['v', 'Yes. The energy of a photon is E = hc ÷ λ. For sodium’s yellow light, about 3.37 × 10⁻¹⁹ J per photon.']
    ]),
    P(7, 'A blended line spectrum from an unknown rock, with red, orange and blue lines', [
      ['f', 'Crate nine gives a mess of lines.'],
      ['v', 'A mess can be a blend. If every line belongs to one of two known fingerprints, the rock holds both elements.'],
      ['a', 'Like sorting two shuffled decks by their backs.']
    ]),
    P(8, 'The helium line spectrum, including its famous yellow line near 588 nm', [
      ['x', 'In 1868 a yellow line in sunlight matched nothing known on Earth. It was named helium, after the Sun.'],
      ['x', 'Helium stayed a solar rumour until William Ramsay released it from a uranium mineral in 1895.'],
      ['v', 'Light named an element before anyone could hold a jar of it.']
    ]),
    P(9, 'A glass discharge tube glowing red-orange, held in brass end caps', [
      ['v', 'A gas in a discharge tube glows with its own lines too. Neon glows red-orange.'],
      ['n', 'SURVEY LOG: FIRST TWO COLUMNS OF THE ELEMENT MAP DRAWN. ONE ARGON PUZZLE FLAGGED.'],
      ['v', 'Argon sits in the quiet column, yet by weight it should come after potassium. Keep that puzzle.']
    ]),
    P(10, 'Three burner flames: yellow, violet and green', [
      ['a', 'So the flame colour narrows it down, and the lines settle it.'],
      ['v', 'Right. The Spectrum Bench is ready. Light a sample, slide the reference lines over its spectrum, and name it.'],
      ['v', 'If lines can name a rock, could the list of elements itself have a hidden order?']
    ])
  ];
  window.MK_NOTES = {
    lines: [
      { v: 'II.2 · FINGERPRINTS OF LIGHT' },
      { tag: 'NEW FEATURE', t: 'Every element gives its own set of spectral lines. The same lines appear in emission and, as dark gaps, in absorption.' },
      { tag: 'THE NUMBERS', t: 'Photon energy E = hc ÷ λ. Sodium 589.3 nm: 6.626 × 10⁻³⁴ × 2.998 × 10⁸ ÷ 5.893 × 10⁻⁷ = 3.37 × 10⁻¹⁹ J.' },
      { tag: 'KEPT / FIX', t: 'Electrons sit at set energies. A line is one jump between two rungs of that ladder.' },
      { tag: 'SIDE EFFECT', t: 'Helium was found in the Sun by its lines in 1868, before it was found on Earth in 1895.' },
      { tag: 'NEXT', t: 'II.3, the gaps in the element cards that predicted new elements.' }
    ],
    unlock: { title: 'SPECTROSCOPE ONLINE', progress: 'bench file progress 2 of 5', online: 'The survey can name a rock from its light without breaking it open.', offline: 'SEALED · finish II.2 to bring the spectroscope online.' }
  };
})();
