/* Matter Kitchen · Bench File VII.1 · What Makes It Sour? Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = {"crisis": "Vinegar, lemon and sour milk bite; ash water feels slippery. Lavoisier was sure oxygen made acids. Test him."};
(function () {
  var A = '../../../assets/art/ch7/';
  function P(i, alt, lines) { return { img: A + 'f1-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, "Seven test tubes of red cabbage juice sorted from red lemon juice through purple water to yellow ash lye", [["n", "INFIRMARY BENCH · SEVEN SAMPLES IN CABBAGE JUICE."], ["a", "Lemon, vinegar and sour milk turn bright red-pink. Ash water turns green-yellow and feels slippery."]]),
    P(2, "Lavoisier's 1770s oxygen claim: oxygen named acid-maker", [["v", "Lavoisier noticed oxygen in sulfuric, nitric and carbonic acid. He named oxygen 'acid-maker' and bet every acid had it."], ["a", "Good rule — if it survives a test."]]),
    P(3, "HCl molecule with zero oxygen, tested by Humphry Davy in 1810", [["v", "Humphry Davy tested muriatic acid — hydrochloric acid, HCl — in 1810. Zero oxygen inside. Just hydrogen and chlorine."], ["f", "One counterexample and the rule snaps cleanly in half."]]),
    P(4, "Arrhenius acid releasing H+ and base releasing OH- in water", [["v", "Arrhenius tried a better rule: in water, acids release H⁺ and bases release OH⁻."], ["a", "That fits HCl and NaOH. Done?"]]),
    P(5, "Ammonia NH3 turning cabbage juice green and making OH- in water without carrying any OH", [["v", "Not quite. Ammonia, NH₃, has no OH in its formula, yet it turns cabbage green and makes OH⁻ in water."], ["a", "Where did the OH⁻ come from?"], ["v", "Ammonia stole a proton from water!"]]),
    P(6, "Ice hockey pass diagram: donor passes the H+ puck to the acceptor", [["a", "Like an ice-hockey pass: you cannot pass a puck without a passer and a receiver."], ["v", "Brønsted and Lowry (1923): an acid is a proton donor, and a base is a proton acceptor."]]),
    P(7, "HCl donating a proton to H2O to form H3O+ and Cl-", [["v", "Watch HCl + H₂O → H₃O⁺ + Cl⁻. HCl passes H⁺; water catches it to become hydronium, H₃O⁺."]]),
    P(8, "NH3 taking a proton from H2O to form NH4+ and OH-", [["v", "Now watch NH₃ + H₂O ⇌ NH₄⁺ + OH⁻. Here water passes H⁺ and ammonia catches it."], ["a", "Water plays both positions depending on its partner."]]),
    P(9, "Conjugate pairs differing by exactly one H+", [["v", "Every acid becomes its conjugate base after losing one H⁺; every base becomes its conjugate acid after gaining one H⁺."]]),
    P(10, "Three models side by side: Arrhenius, Bronsted-Lowry, and Lewis electron-pair side note", [["v", "Arrhenius works in water, Brønsted–Lowry tracks the proton pass, and Lewis (1923) widened it to electron-pair takers and givers."], ["a", "Let’s run the Proton Pass bench."]])
  ];
  window.MK_NOTES = {
    lines: [
      { v: "VII.1 · WHAT MAKES IT SOUR?" },
      { tag: "NEW FEATURE", t: "Brønsted–Lowry: acids donate H⁺; bases accept H⁺." },
      { tag: "THE NUMBERS", t: "HCl + H₂O → H₃O⁺ + Cl⁻; NH₃ + H₂O ⇌ NH₄⁺ + OH⁻." },
      { tag: "KEPT / FIX", t: "Lavoisier’s oxygen rule failed on HCl; Arrhenius missed NH₃." },
      { tag: "LEDGER", t: "Conjugate pairs differ by one H⁺ (charge shifts by ±1)." },
      { tag: "NEXT", t: "VII.2, a ladder of tens." }
    ],
    unlock: { title: "BENCH RUN ONLINE", progress: "bench file progress 1 of 5", online: "Proton Pass lets you pass H⁺ and label conjugate pairs.", offline: "SEALED · finish VII.1 to open its Bench Run." }
  };
})();
