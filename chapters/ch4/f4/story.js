/* Matter Kitchen · Bench File IV.4 · The Crowd Changes the Rules. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = { crisis: 'It is 6 degrees below zero and the salted steps are wet. The salt brought no heat. So who is melting the ice?' };
(function () {
  var A = '../../../assets/art/ch4/';
  function P(i, alt, lines) { return { img: A + 'f4-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, 'A salted icy step with wet patches where the salt lies, frost on the edges', [
      ['n', 'COLD CASE FROM BATCH I: WHY DOES SALT MELT THE RINK STEPS?'],
      ['v', 'It is −6 °C, {NAME}. The salted steps are wet. The salt was as cold as the ice.'],
      ['a', 'So the salt brought no heat. Who is melting the ice?']
    ]),
    P(2, 'The surface of ice with water molecules leaving and joining, arrows both ways', [
      ['v', 'At the surface, water molecules leave the ice and join it, all the time.'],
      ['a', 'At 0 °C the two rates balance.'],
      ['v', 'Below 0 °C, joining wins and ice grows.']
    ]),
    P(3, 'Dissolved ions crowded among water molecules at the ice surface, blocking some from joining the ice', [
      ['v', 'Dissolve salt and its ions crowd the water at the surface.'],
      ['a', 'Water can still leave the ice, but fewer water molecules are free to join it.'],
      ['v', 'Only one direction slows. The ice loses more than it gains, below 0 °C.']
    ]),
    P(4, 'A balance comparing one sugar molecule with two ions from one salt unit', [
      ['v', 'What matters is how many particles are dissolved, not how many grams.'],
      ['a', 'Sugar dissolves as one particle. Salt splits into two ions.'],
      ['v', 'So salt beats sugar, gram for gram and mole for mole. Calcium chloride splits into three.']
    ]),
    P(5, 'A graph of freezing point against molality for sugar, salt and calcium chloride, three falling lines', [
      ['v', 'Freezing-point lowering: ΔTf = i Kf m, with Kf = 1.86 K·kg/mol.'],
      ['a', 'i counts the particles per unit: 1 for sugar, 2 for salt, 3 for calcium chloride.'],
      ['v', 'One mole of salt per kilogram of water: 2 × 1.86 = 3.72, so it freezes near −3.7 °C.']
    ]),
    P(6, 'Old laboratory notes beside a dish of ice and a salt solution', [
      ['x', 'Early experimenters saw that dissolved salt lowers water’s freezing point, and Blagden found the lowering grows with the amount.'],
      ['x', 'Raoult’s careful measurements across many solutes showed that what matters is how many particles are dissolved.'],
      ['v', 'Count particles, not names.']
    ]),
    P(7, 'Wet salted steps beside a clear ice rink with no salt on it', [
      ['a', 'Cold Case closed: dissolved particles lower the freezing point, so the ice melts below zero.'],
      ['v', 'And that is why salt goes on the steps but never on the playing sheet.'],
      ['f', 'I salted the rink once. The puck learned to swim.']
    ]),
    P(8, 'Two clear liquids poured together, a cloudy white solid forming', [
      ['v', 'Now a different crowd effect. Mix two clear solutions and sometimes a solid appears.'],
      ['a', 'Hard water and soap: grey scum.'],
      ['v', 'Some ion pairs lock together and drop out. A precipitate.']
    ]),
    P(9, 'An equation with spectator ions struck through, leaving calcium and carbonate forming calcium carbonate', [
      ['v', 'Write only the ions that react: Ca²⁺(aq) + CO₃²⁻(aq) → CaCO₃(s).'],
      ['a', 'The ions that watch and do nothing are spectators.'],
      ['v', 'Net ionic equations keep only the action. The scum itself waits for the next file.']
    ]),
    P(10, 'A bar of pale soap beside a greasy plate and a bowl of water', [
      ['n', 'RECIPE CARD PENDING: MORE DISSOLVED PARTICLES, LOWER FREEZING POINT.'],
      ['v', 'The Freeze Steps are yours: choose a salt and a dose, and hold the steps wet.'],
      ['f', 'And then, soap. I have been greasy since panel one.']
    ])
  ];
  window.MK_NOTES = {
    lines: [
      { v: 'IV.4 · THE CROWD CHANGES THE RULES' },
      { tag: 'NEW FEATURE', t: 'Colligative properties: dissolved particles lower the freezing point and raise the boiling point, by how many particles, not which.' },
      { tag: 'THE NUMBERS', t: 'ΔTf = i Kf m, Kf = 1.86 K·kg/mol. 1.0 mol/kg salt: about −3.7 °C (ideal).' },
      { tag: 'KEPT / FIX', t: 'Real solutions fall a little short of the ideal i, because ions pair up now and then.' },
      { tag: 'LEDGER', t: 'Net ionic equations keep only reacting ions: Ca²⁺(aq) + CO₃²⁻(aq) → CaCO₃(s). Cold Case closed: the rink steps.' },
      { tag: 'NEXT', t: 'IV.5, two-faced molecules.' }
    ],
    unlock: { title: 'FREEZE STEPS ONLINE', progress: 'bench file progress 4 of 5', online: 'The Synthesizer can now work out how much salt keeps the steps wet.', offline: 'SEALED · finish IV.4 to open the freeze steps.' }
  };
})();
