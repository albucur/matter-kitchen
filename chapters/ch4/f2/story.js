/* Matter Kitchen · Bench File IV.2 · The Weird Water Molecule. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = { crisis: 'The colony water tank holds ice that floats. Molecules as light as water should be a gas in the kitchen. Why is the sea still there?' };
(function () {
  var A = '../../../assets/art/ch4/';
  function P(i, alt, lines) { return { img: A + 'f2-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, 'An ice cube riding high in a glass of water on a stone bench', [
      ['v', 'Look at the tank, {NAME}. Ice floats. Most solids sink in their own liquid.'],
      ['a', 'And water is light. Molecules this light are usually gases.'],
      ['v', 'Hydrogen sulfide, H₂S, is heavier than water, yet it boils near −60 °C. Water boils at 100 °C.']
    ]),
    P(2, 'A bent water molecule with partial charges: oxygen slightly negative, hydrogens slightly positive', [
      ['v', 'Each O–H bond is polar: oxygen pulls the shared electrons closer.'],
      ['a', 'And the molecule is bent, so the pulls do not cancel.'],
      ['v', 'The oxygen side is slightly negative, the hydrogen side slightly positive. Water is a dipole.']
    ]),
    P(3, 'Hydrogen sulfide drawn bent, with sulfur in the middle and two hydrogens, charges faint', [
      ['v', 'Hydrogen sulfide is bent too, but sulfur pulls far less than oxygen.'],
      ['a', 'So its molecules are barely polar.'],
      ['v', 'And only hydrogen bonded to oxygen, nitrogen or fluorine makes the strongest pull between molecules.']
    ]),
    P(4, 'A cluster of water molecules joined by dashed hydrogen bonds between hydrogens and neighbouring oxygens', [
      ['v', 'The positive hydrogen of one water pulls on the negative oxygen of the next. A hydrogen bond.'],
      ['a', 'Weak alone, but every molecule makes several.'],
      ['v', 'Like the off-beat you feel but do not see: weak forces, many of them, carry the groove.']
    ]),
    P(5, 'A straight, imaginary water molecule with dashed bonds, the two bond pulls cancelling', [
      ['v', 'Thought experiment: make water linear. The two pulls would cancel.'],
      ['a', 'No dipole, no hydrogen bonds holding the molecules together.'],
      ['v', 'Linear water would boil far below room temperature. No oceans. Remember this for Cass.']
    ]),
    P(6, 'A heating curve: temperature against heat added, with two flat steps at melting and boiling', [
      ['v', 'Heat ice and the temperature climbs, then stops flat while it melts, climbs again, then stops flat while it boils.'],
      ['a', 'On the flats the heat goes into breaking attractions, not into warming.'],
      ['v', 'Slopes: q = mcΔT. Flats: q = mL. Melting takes 334 J per gram; boiling takes 2257.']
    ]),
    P(7, 'An open hexagonal frame of water molecules in ice, with empty spaces in the rings', [
      ['v', 'In ice, hydrogen bonds lock water into an open hexagonal frame.'],
      ['a', 'Open means gaps, and gaps mean less mass in the same space.'],
      ['v', 'Ice: 0.917 g/cm³. Liquid water: near 1.00. So ice floats.']
    ]),
    P(8, 'Liquid water with molecules packed closer, the open frame collapsed', [
      ['v', 'Melt the ice and the frame partly collapses. Molecules pack closer.'],
      ['a', 'Cold Case closed: ice floats because hydrogen bonds hold it in an open frame.'],
      ['v', 'The rink is resurfaced with hot water for the same reason: it freezes flatter and clearer.']
    ]),
    P(9, 'A beaker of ice on a hot plate beside a thermometer and a plotted curve', [
      ['n', 'RECIPE CARD PENDING: POLAR, BENT, HYDROGEN-BONDED.'],
      ['v', 'The Heating Curve is yours: add heat in steps and watch the slopes and flats.'],
      ['f', 'I added heat to the ice. It got warmer. Then it refused.']
    ]),
    P(10, 'A jar of salt beside a glass of water, salt crystals dissolving', [
      ['a', 'Water holds ice, and it also dissolves salt. Grease, though, just floats.'],
      ['v', 'Why one and not the other? Next file: like dissolves like.']
    ])
  ];
  window.MK_NOTES = {
    lines: [
      { v: 'IV.2 · THE WEIRD WATER MOLECULE' },
      { tag: 'NEW FEATURE', t: 'Intermolecular forces: London forces, dipole forces and hydrogen bonds hold molecules to each other.' },
      { tag: 'THE NUMBERS', t: 'H₂S boils near −60 °C; H₂O boils at 100 °C. Ice 0.917 g/cm³; water near 1.00 g/cm³.' },
      { tag: 'THE NUMBERS', t: 'Slopes: q = mcΔT. Flats: q = mL, with Lf = 334 J/g and Lv = 2257 J/g.' },
      { tag: 'LEDGER', t: 'Cold Case closed: ice floats because hydrogen bonds hold it in an open frame.' },
      { tag: 'NEXT', t: 'IV.3, like dissolves like.' }
    ],
    unlock: { title: 'HEATING CURVE ONLINE', progress: 'bench file progress 2 of 5', online: 'The Synthesizer can now trace ice to steam and show where the heat goes.', offline: 'SEALED · finish IV.2 to open the heating curve.' }
  };
})();
