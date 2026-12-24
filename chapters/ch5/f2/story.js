/* Matter Kitchen · Bench File V.2 · Keeping Score of Heat. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = { crisis: "Two fuels, same mass. One warms the pot far more. How would you prove it without trusting your hand?" };
(function () {
  var A = '../../../assets/art/ch5/';
  function P(i, alt, lines) { return { img: A + 'f2-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, "Two fuel samples of the same mass on a bench, a hand hovering above them", [["n","FORGE NOTE: TWO FUELS, SAME MASS. THE POT BOILS FASTER ON ONE."],["v","Two fuels, {NAME}, the same mass. One warms the pot far more."],["a","How would you prove it without trusting your hand?"]]),
    P(2, "A hand cannot measure heat reliably: the same warm water feels different to a cold and a warm hand", [["f","I touched both. This one felt hotter."],["v","The same warm water feels warm to a cold hand and cool to a warm hand. Feeling is not a measurement."],["a","So catch the heat somewhere we can measure."]]),
    P(3, "A coffee-cup calorimeter: a fuel burns under a cup of water and a thermometer reads the rise", [["v","Burn the fuel under a known mass of water. The water catches the heat, and a thermometer reads the rise."],["a","More heat, bigger rise. That we can read."]]),
    P(4, "System and surroundings: the burning fuel is the system, the water and cup are the surroundings", [["v","Call the fuel the system. The water, the cup and the air are the surroundings."],["a","Heat flows from the system to the surroundings when the fuel burns."],["v","Keeping score means following where the heat goes."]]),
    P(5, "Equation q = m c delta T: 200 g of water warmed by 15 K takes 12.5 kJ", [["v","Heat caught: q = m c ΔT. Here c is 4.184 J/(g·K) for water."],["a","200 g of water up 15 K: 200 × 4.184 × 15 = 12,552 J, about 12.5 kJ."],["v","That is the heat the fuel gave the water."]]),
    P(6, "Lavoisier and Laplace ice calorimeter: a warm sample inside melts ice, and the meltwater is weighed", [["n","FIELD NOTE: LAVOISIER AND LAPLACE, 1782 TO 1783."],["v","Before good thermometers, they measured heat by the ice it melted. More meltwater, more heat."],["a","Same idea: let the heat do something countable."]]),
    P(7, "An ice rink chiller moves heat out of the ice slab; cold is what is left", [["a","Like the rink chiller. It does nothing but move heat out of the slab."],["v","Cold is what is left when heat has gone. Heat is what moves."],["f","So the ice is not full of cold. It is empty of heat? Fine, I will say it your way."]]),
    P(8, "Sign convention: heat leaving the fuel means delta H is negative; heat taken in means positive", [["v","Enthalpy change, ΔH, is counted from the system’s point of view."],["a","Heat leaves the fuel, so ΔH is negative. Heat taken in, as when ice melts, makes ΔH positive."],["v","The sign says the direction."]]),
    P(9, "Temperature traces of two fuels in a calorimeter, one rising higher than the other", [["v","Real cups warm up too, and warm cups lose heat to the air. Read the highest rise, and add the heat the cup took."],["a","Then divide by the grams of fuel to compare per gram."]]),
    P(10, "Fuel trial card: two calorimeter traces to compare heat per gram", [["n","RECIPE CARD PENDING: MEASURE HEAT BY WHAT IT WARMS."],["v","The Calorimeter is yours: choose a fuel, ignite it, and read the live temperature trace."],["f","I will not touch anything hot. I will read it."]])
  ];
  window.MK_NOTES = {
    lines: [
      { v: 'V.2 · KEEPING SCORE OF HEAT' },
      { tag: 'NEW FEATURE', t: 'Measure heat by what it warms: a calorimeter catches heat in water.' },
      { tag: 'THE NUMBERS', t: 'q = m c ΔT: 200 g of water up 15 K takes 12.5 kJ.' },
      { tag: 'KEPT / FIX', t: 'ΔH is counted from the system’s point of view: negative when heat leaves.' },
      { tag: 'LEDGER', t: 'Account for the heat the cup takes and losses to the air.' },
      { tag: 'NEXT', t: 'V.3, every road, same height.' }
    ],
    unlock: { title: 'BENCH RUN ONLINE', progress: 'bench file progress 2 of 5', online: 'The bench can now work with this file’s idea.', offline: 'SEALED · finish V.2 to open its Bench Run.' }
  };
})();
