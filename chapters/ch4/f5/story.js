/* Matter Kitchen · Bench File IV.5 · Two-Faced Molecules. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = { crisis: 'Water alone will not lift grease. The colony needs a molecule that can shake hands with water and grease at the same time.' };
(function () {
  var A = '../../../assets/art/ch4/';
  function P(i, alt, lines) { return { img: A + 'f5-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, 'A greasy plate in a basin of water, grease spots floating on the surface', [
      ['v', 'Invent a molecule, {NAME}, that can shake hands with water and grease at the same time.'],
      ['a', 'Water and grease do not mix. We saw that in IV.3.'],
      ['f', 'I invented a sponge.']
    ]),
    P(2, 'A faint blue hologram figure of an eighteenth-century chemist beside a balance scale', [
      ['g', 'A reconstruction: I am Antoine Lavoisier, speaking only what the record supports.'],
      ['g', 'Before you claim a reaction, weigh what goes in and what comes out. Nothing is lost.'],
      ['v', 'The hologram insists on weighing the soap. Fair enough.']
    ]),
    P(3, 'A shallow kitchen trough of water with a thin film on the surface and a small button barrier', [
      ['x', 'Kept from university, Agnes Pockels studied surface films with a home-made trough while running the household.'],
      ['x', 'Her letter reached Nature in 1891, sent on by Lord Rayleigh.'],
      ['v', 'Surfaces can be measured with almost nothing.']
    ]),
    P(4, 'A soap ion: a charged round head and a long zigzag carbon tail', [
      ['v', 'Design: one end charged, a polar head that loves water. The other end a long nonpolar tail that avoids water.'],
      ['a', 'Two-faced. One hand in each world.'],
      ['v', 'Like washing the team’s gear: grease and sweat need something with one hand in each world.']
    ]),
    P(5, 'A micelle in cross-section: soap tails pointing inward around a grease drop, heads facing out to water', [
      ['v', 'In water, soap tails hide from water together. Around a grease drop, the tails point in and the heads face out.'],
      ['a', 'A micelle. The grease is wrapped and carried off by the water.'],
      ['v', 'And at the surface, soap weakens the skin of water: surface tension drops.']
    ]),
    P(6, 'A pot of fat beside a dish of pale soap bars and a small flask of glycerol', [
      ['v', 'Soap from fat and base: fat + 3 NaOH → glycerol + 3 soap.'],
      ['x', 'Chevreul took soaps apart and showed that fats are compounds of glycerol and fatty acids, so soap-making is a reaction, not a mixing.'],
      ['n', 'LYE BURNS SKIN AND EYES. NEVER TRY THIS. PRINCIPLE ONLY, INSIDE THE SYNTHESIZER.']
    ]),
    P(7, 'Hard water meeting soap, grey scum curds floating in the basin', [
      ['v', 'Hard water fights back. Calcium makes soap drop out as scum: 2 C₁₇H₃₅COO⁻ + Ca²⁺ → (C₁₇H₃₅COO)₂Ca(s).'],
      ['a', 'Cold Case closed: seawater soap leaves grey scum because calcium and magnesium precipitate the soap.'],
      ['v', 'Soften the water first, with washing soda, and the soap is free to work.']
    ]),
    P(8, 'A bar of soap beside a red, sore hand drawn as a simple skin patch, with a warning mark', [
      ['a', 'The first colony batch cleaned well. It also stung.'],
      ['v', 'Too much base left unreacted. A strong base bites skin.'],
      ['n', 'COLD CASE OPENED: WHY DID THE FIRST COLONY SOAP STING? IT WAITS FOR BATCH VII.']
    ]),
    P(9, 'Bars of pale soap curing on wooden racks, steam in the window', [
      ['n', 'MATERIAL UNLOCKED: SOAP.'],
      ['v', 'The Soap Bench is yours: tune tail length, head charge and water hardness, and clean a plate.'],
      ['f', 'I made soap. I also made the sink disappear under foam.']
    ]),
    P(10, 'A clipboard and a brass seal on the bench beside a bar of soap', [
      ['v', 'Cass is waiting with the Acid Test. Shapes, water, solutions, freezing and soap.'],
      ['a', 'Balanced equation or it didn’t happen.'],
      ['v', 'She says that. She is right.']
    ])
  ];
  window.MK_NOTES = {
    lines: [
      { v: 'IV.5 · TWO-FACED MOLECULES' },
      { tag: 'NEW FEATURE', t: 'Surfactants: a polar head that loves water and a long nonpolar tail that avoids it.' },
      { tag: 'THE NUMBERS', t: 'Fat + 3 NaOH → glycerol + 3 soap. 2 C₁₇H₃₅COO⁻ + Ca²⁺ → (C₁₇H₃₅COO)₂Ca(s), the scum.' },
      { tag: 'KEPT / FIX', t: 'Micelles wrap grease; soap lowers surface tension. Hard water is softened before washing.' },
      { tag: 'LEDGER', t: 'Lye burns skin and eyes: never try this; principle only. Cold Case opened: the stinging soap (Batch VII).' },
      { tag: 'NEXT', t: 'Acid Test IV · Cass asks.' }
    ],
    unlock: { title: 'SOAP', chapter: true, progress: 'bench file progress 5 of 5', online: 'Bars of pale colony soap cure on the racks. Colony HEALTH: rising.', offline: 'SEALED · finish all Batch IV Bench Files to unlock soap.' }
  };
})();
