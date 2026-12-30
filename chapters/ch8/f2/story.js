/* Matter Kitchen · Bench File VIII.2 · Who Wants Them More? Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = {"crisis": "Four metals, four solutions. Which coats which? Run the fewest head-to-head tests that settle the whole order."};
(function () {
  var A = '../../../assets/art/ch8/';
  function P(i, alt, lines) { return { img: A + 'f2-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, "Four metal strips (zinc, iron, copper, gold) lined up beside four labelled solution dishes", [["n", "BENCH EIGHT · FOUR METALS, FOUR DISHES."], ["v", "{NAME}, iron gave electrons to copper. What if we dip copper into iron solution? Does it run backwards?"], ["a", "Not by itself. One metal pulls harder."]]),
    P(2, "Ice hockey head-to-head standings table showing how rankings come from matchups", [["a", "Like ice-hockey standings: you build the ladder from head-to-head games, not reputations."], ["v", "And you do not need every possible matchup if you pick smart tests."]]),
    P(3, "Zinc strip coated dark in iron solution and red in copper solution; copper uncoated in iron solution", [["v", "Dip zinc in Fe²⁺: zinc coats. Dip iron in Cu²⁺: iron coats. Dip copper in Zn²⁺ or Fe²⁺: nothing happens."], ["a", "So Cu²⁺ pulls hardest, then Fe²⁺, then Zn²⁺."]]),
    P(4, "Four-rung activity ladder ordered from zinc at the bottom to gold at the top", [["v", "Three clean tests settle all four metals: zinc gives up electrons most easily; gold clings to them hardest."]]),
    P(5, "Standard reduction potential vertical scale anchored at hydrogen 0.00 V", [["v", "Now put numbers on the rungs. Chemists measure every half-cell against the hydrogen reference, defined as 0.00 V."], ["a", "A vertical scoreboard in volts."]]),
    P(6, "Standard reduction potential values: Zn -0.76 V, Fe -0.44 V, Cu +0.34 V, Ag +0.80 V, Au +1.50 V", [["v", "Read the rungs: Zn²⁺/Zn is −0.76 V, Fe²⁺/Fe is −0.44 V, Cu²⁺/Cu is +0.34 V, Ag⁺/Ag is +0.80 V, and Au³⁺/Au sits way up at +1.50 V."]]),
    P(7, "Gap arrow between Zn at -0.76 V and Cu at +0.34 V showing delta E of 1.10 V", [["v", "Rule of the ladder: the higher E° grabs electrons from the lower E°. The voltage gap is E°(taker) − E°(giver)."], ["a", "Copper minus zinc gives +0.34 − (−0.76) = 1.10 V."]]),
    P(8, "Standard conditions placard: 25 degrees C, 1 mol/L ions, 1 atm gas", [["f", "What does the little circle on E° mean?"], ["v", "Standard conditions: 25 °C, 1 mol/L dissolved ions, 1 atm gas. Change concentration and the voltage nudges slightly."]]),
    P(9, "Gold coin resting bright in wet sea air beside oxygen potential line at +1.23 V", [["v", "Cold Case closed: why sunken gold comes up bright after centuries. Even oxygen in wet air cannot reach gold’s +1.50 V hold on its electrons."], ["a", "Iron sits at −0.44 V, so oxygen strips it easily. Gold sits above the thief."]]),
    P(10, "Metal Ladder bench preview with four strips, voltmeter and ranking slots", [["v", "Take the Metal Ladder bench: dip strips, read the reactions, and place a mystery metal from three clues."], ["a", "Ready."]])
  ];
  window.MK_NOTES = {
    lines: [
      { v: "VIII.2 · WHO WANTS THEM MORE?" },
      { tag: "NEW FEATURE", t: "Standard reduction potential E° ranks how strongly a species pulls electrons." },
      { tag: "THE NUMBERS", t: "Zn −0.76 V · Fe −0.44 V · H₂ 0.00 V · Cu +0.34 V · Ag +0.80 V · Au +1.50 V." },
      { tag: "COLD CASE", t: "CLOSED · Bright gold (+1.50 V sits above oxygen’s pull in water)." },
      { tag: "LEDGER", t: "Higher E° oxidises lower E°; ΔE° = E°(cathode) − E°(anode) > 0." },
      { tag: "NEXT", t: "VIII.3, the pile — routing electrons through a wire." }
    ],
    unlock: { title: "BENCH RUN ONLINE", progress: "bench file progress 2 of 5", online: "Metal Ladder lets you test metal-ion pairs and read E° gaps.", offline: "SEALED · finish VIII.2 to open its Bench Run." }
  };
})();
