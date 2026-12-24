/* Matter Kitchen · Bench File V.3 · Every Road, Same Height. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = { crisis: "You cannot burn carbon to carbon monoxide cleanly; some always runs on to carbon dioxide. So how does anyone know the heat of the first step?" };
(function () {
  var A = '../../../assets/art/ch5/';
  function P(i, alt, lines) { return { img: A + 'f3-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, "Carbon burning: some carbon monoxide always burns on to carbon dioxide", [["v","Carbon can burn to carbon monoxide, {NAME}. But some always runs on to carbon dioxide."],["a","You cannot burn it cleanly to CO, so you cannot measure that step alone."],["v","So how does anyone know its heat?"]]),
    P(2, "Three stepped stone ledges at different heights on a hillside", [["v","Think of enthalpy as height on an energy map. Each substance sits on a ledge."],["a","Going down a ledge releases heat. Going up takes heat in."]]),
    P(3, "Energy level diagram: C + O2 at the top, CO in the middle, CO2 at the bottom, with enthalpy drops of 393.5 and 283.0 kJ", [["v","C + O₂ sits high. CO₂ sits low: the drop is 393.5 kJ per mole. CO + ½ O₂ sits between them: down to CO₂ is 283.0 kJ."],["a","So the step from carbon to CO is the gap between those two drops."]]),
    P(4, "Hess ladder arithmetic: -393.5 minus (-283.0) gives -110.5 kJ for carbon to carbon monoxide", [["v","Flip CO + ½ O₂ → CO₂ to run backwards: the sign flips to +283.0 kJ. Add it to the full burn."],["a","−393.5 + 283.0 = −110.5 kJ."],["v","C + ½ O₂ → CO releases 110.5 kJ per mole. Measured without ever doing it cleanly."]]),
    P(5, "An ice rink map: from the bench to the far circle any skating route covers the same net distance", [["a","Like the rink map: from the bench to the far circle, any route covers the same net distance, however you skated it."],["v","Hess’s law: ΔH depends only on start and finish, so ΔH = Σ ΔH of the steps."]]),
    P(6, "Formation enthalpies: elements in their standard states are the zero level", [["v","Tabulate one height for each compound: its formation enthalpy from its elements. Elements in their standard states sit at zero."],["a","Then ΔH = Σ ΔHf(products) − Σ ΔHf(reactants)."]]),
    P(7, "Finding the hidden step: the unknown enthalpy is the difference between two measured steps", [["v","Any step you cannot measure is a missing rung on a ladder of steps you can."],["a","Add the rungs, flipping or scaling where needed, and the missing one appears."]]),
    P(8, "Applying Hess’s law to the ore: Fe2O3 + 3 CO gives 2 Fe + 3 CO2, about -25 kJ", [["v","In the furnace, carbon monoxide does much of the work: Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂."],["a","From formation enthalpies: 3 × (−393.5) − (−824.2 + 3 × (−110.5)) ≈ −24.8 kJ."],["v","About −25 kJ. Downhill, but gently."]]),
    P(9, "Germain Hess, 1840: the heat of a reaction depends only on start and finish", [["n","GERMAIN HESS · 1840."],["v","Hess found that the total heat of a reaction is constant, whatever route it takes."],["f","So I can take the long way and still owe the same heat. Noted."]]),
    P(10, "Missing rung puzzle: three reaction tiles to arrange", [["n","RECIPE CARD PENDING: ONLY START AND FINISH MATTER."],["v","The Hess Ladder is yours: flip and scale reaction tiles until they add up to the step you want."],["a","Then the missing rung."]])
  ];
  window.MK_NOTES = {
    lines: [
      { v: 'V.3 · EVERY ROAD, SAME HEIGHT' },
      { tag: 'NEW FEATURE', t: 'Hess’s law: ΔH depends only on start and finish.' },
      { tag: 'THE NUMBERS', t: 'Reverse a step, flip the sign; scale a step, scale ΔH; then add.' },
      { tag: 'KEPT / FIX', t: 'C + ½ O₂ → CO: −393.5 + 283.0 = −110.5 kJ.' },
      { tag: 'LEDGER', t: 'ΔH = Σ ΔHf(products) − Σ ΔHf(reactants); Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂ is about −25 kJ.' },
      { tag: 'NEXT', t: 'V.4, the messy side.' }
    ],
    unlock: { title: 'BENCH RUN ONLINE', progress: 'bench file progress 3 of 5', online: 'The bench can now work with this file’s idea.', offline: 'SEALED · finish V.3 to open its Bench Run.' }
  };
})();
