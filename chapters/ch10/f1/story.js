/* Matter Kitchen · Grand Batch Part 1 · The Blank Run. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = {"crisis": "A chemist runs a 'blank' with one thing left out to see what it was really doing. Leave out one rule of nature. What fails first?"};
(function () {
  var A = '../../../assets/art/ch10/';
  function P(i, alt, lines) { return { img: A + 'f1-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, "Storm clouds over Saltmarsh Landing while Cass pins seven rule cards above the colony dependency map", [["n", "GRAND BATCH · PART 1 · THE BLANK RUN."], ["v", "A gale is closing on Saltmarsh Landing, {NAME}, and casualties are headed in from the outer reef. Before we fire the Field Hospital, we test the whole chain."], ["a", "How do you test nine Batches of chemistry at once?"]]),
    P(2, "Analytical bench showing a full sample flask beside an identical blank flask with one reagent left out", [["v", "In any real lab you run a blank — leave out one thing on purpose so you can see what it was actually holding up."], ["v", "Tonight our blank leaves out one rule of nature at a time. Predict which colony station falls first."]]),
    P(3, "Ice hockey rink diagram with the blue offside line erased, showing forwards camping in the crease as the game reorganises", [["a", "Like taking offside or icing out of ice hockey! Pull one rule out of the rink and every line changes how it plays."], ["f", "Same on drums — drop the downbeat and the whole groove collapses."]]),
    P(4, "Domino chain for Conservation of Mass: scale balance breaks, stoichiometry drifts, saline IV dose fails", [["v", "Pull Conservation of Mass from Batch I. First the balance stops meaning anything; next every mole ratio drifts; then saline IV bags cannot be trusted."], ["a", "Without mass balance, no recipe on the bench can be scaled."]]),
    P(5, "Domino chain for Electron Shell Filling and Electronegativity: water loses polarity, ice sinks, salt stops dissolving", [["v", "Switch off Electronegativity Difference from Batch III. Oxygen stops pulling harder than hydrogen, so water loses its dipole and hydrogen bonds."], ["a", "Water boils below room temperature, ice sinks, and salt will not dissolve into saline!"]]),
    P(6, "Domino chain for Bond Angles: water straightens to 180 degrees and enzyme lock-and-key pockets flatten", [["v", "Now switch off 3D Bond Angles. Water straightens to 180°, its dipoles cancel, and the shaped pockets from Batch IX lose their lock-and-key grip."], ["a", "Shape is not decoration — it decides what dissolves and what binds."]]),
    P(7, "Domino chain for Entropy and Activation Barriers: exothermic reactions fire at once without a hill to hold them back", [["v", "Drop Activation Barriers from Batch VI and every downhill reaction fires at once — wood, food, and living cells oxidise on the spot."], ["a", "The energy hill is what lets stored fuel wait until we strike a spark."]]),
    P(8, "Domino chain for Electron Transfer: voltaic cells read 0.00 V, radio and hospital lamp go dark, smelting stalls", [["v", "Switch off Electron Transfer from Batch VIII. Every voltaic pile drops to 0.00 V, the radio dies, and iron smelting halts."], ["a", "Every single Batch leans on the others like a row of dominoes."]]),
    P(9, "Vienna maternity clinic 1847: Ignaz Semmelweis introducing chlorinated-lime handwashing as a real-life blank run", [["n", "VIENNA · 1847 · IGNAZ SEMMELWEIS."], ["v", "A real-life blank run: deaths in one ward ran three times higher than in the midwives’ ward. Semmelweis changed one variable — chlorinated-lime handwashing — and deaths plunged."], ["a", "Change one thing, watch what moves, and defend the chain."]]),
    P(10, "Colony Domino Board ready with seven rule switches, three undo tokens, and a one-sentence defence slot", [["v", "Step to the Domino Board, {NAME}. Pick a rule to switch off, order the collapse, and lock your defence."], ["a", "Three undo tokens on the tray. Let’s run the blank."]])
  ];
  window.MK_NOTES = {
    lines: [
      { v: "F.1 · THE BLANK RUN" },
      { tag: "THE BLANK", t: "Leaving out one variable or rule reveals what depends on it." },
      { tag: "DOMINO CHAINS", t: "Mass (I) → recipes; Shells (II) → bonding; Electronegativity & angles (III) → water & pockets; Entropy (V) → direction; Barriers (VI) → stability; Redox (VIII) → power & metals." },
      { tag: "HISTORY", t: "Semmelweis (1847): one changed variable (chlorinated lime wash) cut ward mortality sharply." },
      { tag: "NEXT", t: "F.2, The Final Acid Test — bring the Field Hospital online." }
    ],
    unlock: { title: "DOMINO BOARD ONLINE", progress: "grand batch part 1 of 3", online: "Your own 'what depends on what' dependency map is filed to the Notebook.", offline: "SEALED · finish F.1 to file your dependency map." }
  };
})();
