/* Matter Kitchen · Bench File V.4 · The Messy Side. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = { crisis: "Ice melts on the bench by taking in heat. If downhill means giving out heat, why does it go?" };
(function () {
  var A = '../../../assets/art/ch5/';
  function P(i, alt, lines) { return { img: A + 'f4-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, "Ice melting on a warm bench, taking in heat as it melts", [["v","Ice melts on the bench, {NAME}, by taking in heat."],["a","If downhill means giving out heat, why does it go?"]]),
    P(2, "If downhill means giving out heat, why does melting go?", [["f","Maybe ice is secretly warm."],["v","No. Heat is only half of the story. There is a messy side."]]),
    P(3, "Particles in an ordered lattice compared with the same particles scattered", [["v","Count arrangements. In ice, molecules sit in a fixed frame: few arrangements. In liquid water they move and swap places: many more."],["a","Shuffle particles and count the ways they can be arranged."]]),
    P(4, "Boltzmann: entropy S = k ln W, where W is the number of arrangements", [["n","LUDWIG BOLTZMANN."],["v","Entropy S = k ln W. W is the number of arrangements."],["a","More arrangements, larger entropy. Gases and mixtures count for much."]]),
    P(5, "Opening faceoff on an ice rink: one formation, then players scattered", [["a","At the opening faceoff there is one formation. A minute later there are thousands of ways to be scattered."],["v","And almost none of them looks like the faceoff. Scatter is favoured by counting."]]),
    P(6, "A drum roll: evenly spaced beats drift out of time; order takes work", [["f","My drum roll starts perfect. Leave it alone and it drifts out of time."],["v","Order takes work. Disorder arrives by itself, because there are so many ways to be disordered."]]),
    P(7, "Heat and arrangements trade through temperature: T delta S", [["v","Heat and arrangements trade, and temperature sets the exchange rate. The entropy term enters as T ΔS."],["a","Warm enough, and more arrangements can outweigh heat taken in."]]),
    P(8, "Gibbs free energy: delta G = delta H − T delta S; favoured when delta G is below zero", [["n","JOSIAH WILLARD GIBBS."],["v","Gibbs put both sides into one number: ΔG = ΔH − T ΔS."],["a","Favoured when ΔG is below zero."],["v","For ice at room temperature, ΔH is positive but T ΔS wins: ΔG is negative, so it melts."]]),
    P(9, "Sign table for delta H and delta S: always, never, or depending on temperature", [["v","The sign table: ΔH negative and ΔS positive, favoured at every temperature. The reverse, never. The mixed cases flip at T = ΔH ÷ ΔS."],["a","Ice melts above 0 °C, where T = 6.01 kJ ÷ 22.0 J/K ≈ 273 K."]]),
    P(10, "Burning wood is downhill: half of the phlogiston question closed", [["n","COLD CASE: WHERE DID THE PHLOGISTON GO? HALF CLOSED."],["v","Back to the log: burning gives out heat and makes gases, so it is downhill on both counts."],["a","But charcoal and ore sit together on the shelf and do nothing."],["v","Favoured says nothing about speed. That half waits for the barrier, in Batch VI."]])
  ];
  window.MK_NOTES = {
    lines: [
      { v: 'V.4 · THE MESSY SIDE' },
      { tag: 'NEW FEATURE', t: 'Entropy counts arrangements: S = k ln W.' },
      { tag: 'THE NUMBERS', t: 'ΔG = ΔH − T ΔS; favoured when ΔG is below zero.' },
      { tag: 'KEPT / FIX', t: 'Crossover temperature T = ΔH ÷ ΔS: ice melts above 273 K.' },
      { tag: 'LEDGER', t: 'Favoured says nothing about speed.' },
      { tag: 'NEXT', t: 'V.5, stealing oxygen.' }
    ],
    unlock: { title: 'BENCH RUN ONLINE', progress: 'bench file progress 4 of 5', online: 'The bench can now work with this file’s idea.', offline: 'SEALED · finish V.4 to open its Bench Run.' }
  };
})();
