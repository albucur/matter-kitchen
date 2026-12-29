/* Matter Kitchen · Bench File VII.5 · The Turning Point. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = {"crisis": "How sour is the colony vinegar, as a number, if you cannot taste it and have no meter?"};
(function () {
  var A = '../../../assets/art/ch7/';
  function P(i, alt, lines) { return { img: A + 'f5-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, "Beaker of 25.0 mL unknown colony vinegar on the bench", [["n", "COLONY KITCHEN · UNKNOWN VINEGAR BATCH."], ["a", "No tasting, and the pH meter is out. How do we get an exact concentration?"]]),
    P(2, "Burette dripping 0.100 M NaOH into a conical flask turning pale pink", [["v", "Titrate it: drip known 0.100 mol/L NaOH from a burette until one drop flips the indicator."]]),
    P(3, "Ice hockey overtime analogy: steep equivalence cliff where one drop flips pH", [["a", "Like overtime in hockey — one drop ends it, and overshooting misses the turn."]]),
    P(4, "Equivalence calculation: 20.8 mL of 0.100 M NaOH for 25.0 mL vinegar gives 0.0832 M", [["v", "At equivalence, n(acid) = n(base): 20.8 mL of 0.100 mol/L NaOH neutralises 25.0 mL vinegar → 0.0832 mol/L."]]),
    P(5, "Why weak acid titration finishes above pH 7 due to conjugate base hydrolysis", [["v", "Notice the equivalence pH lands near 8.7, not 7.0 — because ethanoate ion reacts with water to make OH⁻."]]),
    P(6, "Half-equivalence point at 10.4 mL where pH equals pKa = 4.74", [["v", "Half-way to equivalence (10.4 mL), [A⁻] = [HA], so pH = pKa = 4.74 — naming the acid as ethanoic acid!"]]),
    P(7, "Comparing methyl orange, bromothymol blue, and phenolphthalein indicator ranges", [["v", "Match the indicator to the cliff: phenolphthalein (8.2–10.0) catches weak-acid equivalence cleanly."]]),
    P(8, "Fermentation equations: yeast makes ethanol and CO2; bacteria make vinegar", [["v", "Where did the vinegar come from? Yeast ferments glucose (C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂); Buchner (1897) showed cell-free yeast enzymes still work!"]]),
    P(9, "New Cold Case: a copper nail stayed bright while the iron nail beside it was eaten in brine", [["n", "NEW COLD CASE OPENED."], ["a", "Wait — look in the brine ferment tub. The copper nail is gleaming, and the iron nail beside it is half eaten!"], ["v", "Hold that for Batch VIII: Electron Traffic."]]),
    P(10, "Material unlocked: skin-safe soap and kitchen ferments", [["n", "MATERIAL UNLOCKED · SKIN-SAFE SOAP & KITCHEN FERMENTS."], ["a", "Mild soap, rising dough, and measured vinegar — ready for Cass Asks!"]])
  ];
  window.MK_NOTES = {
    lines: [
      { v: "VII.5 · THE TURNING POINT" },
      { tag: "NEW FEATURE", t: "Titration counts moles of base to find unknown acid concentration." },
      { tag: "THE NUMBERS", t: "n(acid) = n(base); 20.8 mL × 0.100 M / 25.0 mL = 0.0832 M; ½ Veq gives pH = pKa." },
      { tag: "KEPT / FIX", t: "Weak acid + strong base finishes above pH 7 → use phenolphthalein." },
      { tag: "LEDGER", t: "Fermentation: C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂. New cold case: copper vs iron nail." },
      { tag: "NEXT", t: "Acid Test VII · Cass Asks." }
    ],
    unlock: { title: "MATERIAL UNLOCKED", progress: "bench file progress 5 of 5", online: "Titration Stand runs exact charge-balance curves live.", offline: "SEALED · finish VII.5 to unlock Acid Test VII." }
  };
})();
