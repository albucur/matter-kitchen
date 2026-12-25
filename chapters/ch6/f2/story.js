/* Matter Kitchen · Bench File VI.2 · The Hill. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = {"crisis": "A log is downhill all the way to ash, yet it has sat on the shelf for a year beside an unlit match. What is holding it up?"};
(function () {
  var A = '../../../assets/art/ch6/';
  function P(i, alt, lines) { return { img: A + 'f2-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, "The patient log: a log lies on a shelf beside an unlit match", [["n", "BATCH I COLD CASE, REOPENED: WHY DOESN’T WOOD BURN ON THE SHELF?"], ["a", "It has sat there a year. With oxygen all around. What is stopping it?"]]),
    P(2, "The log is downhill all the way to ash: the products sit lower in energy than the log and oxygen", [["v", "Look, {NAME}: log plus oxygen sits high. Ash, carbon dioxide and water sit low. Downhill all the way."], ["a", "Downhill, and it still does not move."]]),
    P(3, "Draw the hill: an activation energy barrier stands between reactants and products even though the reaction is downhill", [["v", "Draw the path between them and there is a hill first."], ["f", "A downhill with a hill. Very rude design."]]),
    P(4, "Activation energy is the minimum energy a collision needs to get over the hill", [["v", "That height is the activation energy, Eₐ. Only collisions with at least that much can react."], ["a", "Like a flip pass over a stick: a little less lift and it never arrives."]]),
    P(5, "Maxwell-Boltzmann distribution: fraction of molecules against energy, with the tail beyond the activation energy shaded", [["v", "Molecules have a spread of energies. Most are slow. The shaded tail is fast enough."], ["a", "At room temperature that tail is tiny."]]),
    P(6, "Heat and watch the tail grow: the hotter distribution is lower and broader, and a larger shaded area lies beyond the activation energy", [["v", "Warm them and the tail grows much faster than the temperature does."]]),
    P(7, "Arrhenius equation: the rate constant k equals A times e to the power of minus Ea over RT", [["v", "Arrhenius: k = A e^(−Eₐ/RT). Bigger hill or colder, smaller k."], ["a", "Temperature in kelvin, hill in joules."]]),
    P(8, "Rule of thumb: near room temperature a rise of 10 K roughly doubles a rate when the activation energy is about 53 kJ per mol", [["v", "Near room temperature, +10 K roughly doubles a rate when Eₐ is about 53 kJ/mol. A rule of thumb, not a law."]]),
    P(9, "The Arrhenius plot: ln k against 1/T is a straight line with slope minus Ea over R", [["v", "Plot ln k against 1/T and you get a straight line with slope −Eₐ/R."], ["a", "Two temperatures are enough to find the hill."]]),
    P(10, "The match: a lit match beside the log, the small push that starts the log over the hill; cold case closed", [["n", "COLD CASE CLOSED."], ["a", "The match gives the first push. Then the burning pays for the next one."], ["v", "Favoured is not the same as fast. N≡N takes about 945 kJ/mol to break: a very big hill."]])
  ];
  window.MK_NOTES = {
  "lines": [
    {
      "v": "VI.2 · THE HILL"
    },
    {
      "tag": "NEW FEATURE",
      "t": "Activation energy Eₐ: the minimum a collision needs."
    },
    {
      "tag": "THE NUMBERS",
      "t": "k = A e^(−Eₐ/RT); ln k against 1/T has slope −Eₐ/R."
    },
    {
      "tag": "KEPT / FIX",
      "t": "Downhill still needs a push over the hill."
    },
    {
      "tag": "LEDGER",
      "t": "N≡N: about 945 kJ/mol."
    },
    {
      "tag": "NEXT",
      "t": "VI.3, a shortcut over the hill."
    }
  ],
  "unlock": {
    "title": "BENCH RUN ONLINE",
    "progress": "bench file progress 2 of 5",
    "online": "Hill and Heat can draw the barrier and heat the molecules.",
    "offline": "SEALED · finish VI.2 to open its Bench Run."
  }
};
})();
