/* Matter Kitchen · Bench File VII.2 · A Ladder of Tens. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = {"crisis": "One drop of lemon in a glass, then ten drops, then a hundred. Your tongue says 'more'. How much more?"};
(function () {
  var A = '../../../assets/art/ch7/';
  function P(i, alt, lines) { return { img: A + 'f2-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, "Three beakers with 1 drop, 10 drops, and 100 drops of lemon juice", [["n", "KITCHEN BENCH · THREE GLASSES OF LEMON WATER."], ["a", "One drop, then ten, then a hundred. My tongue just says 'more sour'. How do we put a number on it?"]]),
    P(2, "Five test tubes showing 10x serial dilution from pH 1 to pH 5", [["v", "Look, {NAME}: dilute a strong acid tenfold, and the colour steps one rung. Tenfold again, one more rung."], ["a", "Multiplying by ten each time, yet the rungs look evenly spaced."]]),
    P(3, "pH equals minus log base 10 of H+ concentration", [["v", "That is Sørensen’s 1909 trick: pH = −log₁₀[H⁺]. A logarithm just counts the powers of ten."], ["a", "10⁻¹ mol/L is pH 1; 10⁻⁴ is pH 4; 10⁻⁷ is pH 7."]]),
    P(4, "Drums loudness ladder of multiples: 1x, 10x, 100x, 1000x", [["a", "Just like drum loudness in decibels — equal steps on the dial mean multiples in reality."], ["v", "So pH 3 has 1000 times more H⁺ than pH 6, never 'twice as much'."]]),
    P(5, "Ice hockey trainer's sheet: blood pH 7.40 vs 7.10 doubles H+", [["v", "On an ice-hockey trainer’s sheet, a tiny 0.30 drop in blood pH means [H⁺] just doubled!"]]),
    P(6, "Water autoionisation Kw = 1.0 x 10^-14 and pH + pOH = 14", [["v", "Even pure water splits a little: Kw = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ at 25 °C, so pH + pOH = 14."], ["a", "Neutral pH 7 is not 'nothing' — it is 10⁻⁷ mol/L of each."]]),
    P(7, "Seesaw showing [H+] going up by 10x while [OH-] drops by 10x", [["v", "Push [H⁺] up tenfold and [OH⁻] drops tenfold so their product stays 10⁻¹⁴."]]),
    P(8, "Neutralisation diagram H+ + OH- -> H2O", [["v", "Mix an acid and a base and H⁺ + OH⁻ → H₂O cancels both out."]]),
    P(9, "First colony soap at pH 12.0 compared with repaired mild soap at pH 9.0", [["n", "BATCH IV COLD CASE, REOPENED: WHY DID THE FIRST COLONY SOAP STING?"], ["a", "The wash test reads pH 12.0 — unreacted strong base! Three pH steps down to pH 9.0 cuts [OH⁻] by 1000×."]]),
    P(10, "Cold Case Closed: stinging soap repaired with excess fat", [["n", "COLD CASE CLOSED."], ["v", "Add excess fat (principle only) so no free lye remains. Safe skin band reached."]])
  ];
  window.MK_NOTES = {
    lines: [
      { v: "VII.2 · A LADDER OF TENS" },
      { tag: "NEW FEATURE", t: "pH = −log₁₀[H⁺]; each pH step is a 10× change in [H⁺]." },
      { tag: "THE NUMBERS", t: "Kw = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴ at 25 °C; pH + pOH = 14." },
      { tag: "KEPT / FIX", t: "Neutral water still has 10⁻⁷ mol/L H⁺ and 10⁻⁷ mol/L OH⁻." },
      { tag: "LEDGER", t: "Cold case closed: colony soap pH 12 → pH 9 (1000× less OH⁻)." },
      { tag: "NEXT", t: "VII.3, strong is not concentrated." }
    ],
    unlock: { title: "BENCH RUN ONLINE", progress: "bench file progress 2 of 5", online: "Dilution Ladder dilutes by tens with the exact water term.", offline: "SEALED · finish VII.2 to open its Bench Run." }
  };
})();
