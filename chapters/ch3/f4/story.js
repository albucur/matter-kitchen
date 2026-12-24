/* Matter Kitchen · Bench File III.4 · Sand Into Glass. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = { crisis: 'Sand melts only in a fire hotter than any you have. Yet people made glass thousands of years ago. What did they add?' };
(function () {
  var A = '../../../assets/art/ch3/';
  function P(i, alt, lines) { return { img: A + 'f4-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, 'A heap of pale beach sand on the shore', [
      ['n', 'STORES: SAND, PLENTY. JARS: NOT ENOUGH.'],
      ['v', 'Sand is mostly silica, SiO₂, {NAME}. Melt it and it can cool into glass.'],
      ['a', 'Then why is the beach not glass already?']
    ]),
    P(2, 'A crucible of sand over a hot flame, the sand unchanged', [
      ['v', 'Pure silica softens only near 1700 °C. A wood fire reaches nowhere near that. Everything here happens on the Synthesizer screen.'],
      ['f', 'I blew on the fire. It got hotter and then went out.'],
      ['v', 'Heat alone is not the answer. Something has to be added.']
    ]),
    P(3, 'A Lewis drawing of hydrogen chloride: H joined to Cl by one shared pair, with three lone pairs on Cl', [
      ['v', 'To see what to add, first learn to draw bonds. Count the outer electrons and share pairs until each atom is settled.'],
      ['a', 'Hydrogen needs two, chlorine needs eight. One shared pair does both.'],
      ['v', 'A line stands for a shared pair. Dots stand for lone pairs.']
    ]),
    P(4, 'A silica network: silicon atoms each joined through oxygen atoms to four neighbours, repeating', [
      ['v', 'In silica, every silicon shares with four oxygens, and every oxygen joins two silicons. The bonds go on and on.'],
      ['a', 'No separate molecules. One giant network.'],
      ['v', 'To melt it, many strong Si–O bonds must break. That is why it takes so much heat.']
    ]),
    P(5, 'A silica network with some links broken and sodium ions sitting in the gaps', [
      ['v', 'Add soda, sodium carbonate. It breaks some of the Si–O–Si links, and sodium ions sit in the gaps.'],
      ['a', 'Fewer links to hold the network rigid, so it softens at a lower temperature.'],
      ['v', 'An ingredient that lowers the melting point is a flux. Soda is the flux for glass.']
    ]),
    P(6, 'A glass jar standing in a beaker of water, the water turning cloudy', [
      ['f', 'I added lots of soda. The jar came out fine. Then I washed it. It started to dissolve.'],
      ['v', 'Too much soda leaves the network too broken, and water attacks it.'],
      ['a', 'So the flux helps melting and hurts durability.']
    ]),
    P(7, 'Chunks of pale limestone on the bench', [
      ['v', 'Add lime, from limestone. Calcium ions lock parts of the network and keep water out.'],
      ['a', 'Soda to melt it, lime to keep it. Soda-lime glass.'],
      ['v', 'Most window and bottle glass is made that way.']
    ]),
    P(8, 'A flat sheet of glass resting on a bath of molten metal', [
      ['x', 'Glass has order nearby but none far away: its atoms are jumbled, not stacked in a repeating lattice.'],
      ['v', 'Flat sheets are floated on molten metal, so the surface settles level.'],
      ['a', 'The glass around a rink must flex and take a puck, which is why it is often not ordinary glass at all.']
    ]),
    P(9, 'A glowing crucible of newly melted glass', [
      ['n', 'RECIPE CARD PENDING: LEWIS STRUCTURES, NETWORKS AND FLUX.'],
      ['v', 'The Flux Furnace is yours: set soda and lime to hit a melt limit and a durability limit.'],
      ['f', 'Less soda than last time. Noted.']
    ]),
    P(10, 'A shelf of clear glass vessels', [
      ['a', 'Glass breaks, but it holds water. One question left: where does the heat of a flame come from?'],
      ['v', 'Bonds store energy. Breaking them costs energy, making them pays it back. The last file keeps that ledger.']
    ])
  ];
  window.MK_NOTES = {
    lines: [
      { v: 'III.4 · SAND INTO GLASS' },
      { tag: 'NEW FEATURE', t: 'Lewis structures: dots for valence electrons, a line for each shared pair, lone pairs shown as dots.' },
      { tag: 'THE NUMBERS', t: 'Pure silica softens near 1700 °C. Soda-lime glass, about 15% soda and 10% lime, is worked near 1000 °C.' },
      { tag: 'KEPT / FIX', t: 'Flux breaks some Si–O–Si links and lowers the melt; too much soda makes glass water-soluble; lime protects it.' },
      { tag: 'LEDGER', t: 'Network solid: covalent bonds run through the whole crystal. Glass: ordered nearby, disordered far away.' },
      { tag: 'NEXT', t: 'III.5, the bond ledger.' }
    ],
    unlock: { title: 'FLUX FURNACE ONLINE', progress: 'bench file progress 4 of 5', online: 'The Synthesizer can now melt sand with soda and lime, on screen only.', offline: 'SEALED · finish III.4 to open the flux furnace.' }
  };
})();
