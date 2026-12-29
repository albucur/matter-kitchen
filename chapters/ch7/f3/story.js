/* Matter Kitchen · Bench File VII.3 · Strong Is Not Concentrated. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = {"crisis": "Two acids at the same concentration. One lamp blazes, one barely glows. Same amount, so what differs?"};
(function () {
  var A = '../../../assets/art/ch7/';
  function P(i, alt, lines) { return { img: A + 'f3-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, "Two conductivity lamps in 0.10 M HCl (blazing) and 0.10 M ethanoic acid (dim)", [["n", "TWO JARS, BOTH 0.10 mol/L."], ["a", "Same concentration — yet the HCl lamp blazes at pH 1.00 while ethanoic acid barely glows at pH 2.87."]]),
    P(2, "Strong acid 100 percent split into ions versus weak acid about 1.3 percent split", [["v", "Conductivity counts free ions. HCl lets go of every proton; ethanoic acid holds onto almost 99% of them."]]),
    P(3, "Ice hockey analogy: eagerness to pass vs how many players are on the ice", [["a", "Strength is how eagerly a player passes the puck; concentration is how many players are on the ice."], ["v", "Two completely separate axes."]]),
    P(4, "2x2 grid of strong/weak by dilute/concentrated jars", [["v", "A dilute strong acid (0.001 M HCl, pH 3.00) can actually be less acidic than a concentrated weak acid (1.0 M ethanoic, pH 2.37)."]]),
    P(5, "Acid equilibrium expression Ka = [H+][A-]/[HA]", [["v", "Weak acids sit at equilibrium (Batch VI!): Ka = [H⁺][A⁻] / [HA]. Bigger Ka means a stronger acid."]]),
    P(6, "Solving Ka = 1.8 x 10^-5 for 0.10 M ethanoic acid gives pH 2.87", [["v", "For 0.10 mol/L ethanoic acid (Ka = 1.8 × 10⁻⁵), x² / (0.10 − x) = 1.8 × 10⁻⁵ gives [H⁺] ≈ 1.33 × 10⁻³ mol/L, pH 2.87."]]),
    P(7, "Small-x shortcut and the 5 percent rule", [["v", "The small-x shortcut x ≈ √(Ka·c) works when x/c < 5%. When it fails, solve the exact quadratic."]]),
    P(8, "Conjugate partners: Ka times Kb equals Kw", [["v", "For any conjugate pair, Ka × Kb = Kw = 1.0 × 10⁻¹⁴. Stronger acid means weaker conjugate base."]]),
    P(9, "Bar chart showing percent ionisation rises as a weak acid is diluted", [["a", "Diluting a weak acid raises the percent ionised — yet [H⁺] still drops so pH still rises."]]),
    P(10, "Preview of buffers: weak acid plus conjugate base waiting in reserve", [["v", "Notice how a weak acid keeps most protons in reserve while its partner waits to catch extras. Remember the sour-blood cold case?"]])
  ];
  window.MK_NOTES = {
    lines: [
      { v: "VII.3 · STRONG IS NOT CONCENTRATED" },
      { tag: "NEW FEATURE", t: "Strong = fully ionised; concentrated = many moles per litre." },
      { tag: "THE NUMBERS", t: "Ka = [H⁺][A⁻]/[HA]; ethanoic Ka = 1.8 × 10⁻⁵ (0.10 M → pH 2.87); Ka·Kb = Kw." },
      { tag: "KEPT / FIX", t: "Check x/c < 5% before trusting the small-x shortcut." },
      { tag: "LEDGER", t: "0.001 M HCl (pH 3.00) vs 1.0 M ethanoic (pH 2.37)." },
      { tag: "NEXT", t: "VII.4, the shock absorber." }
    ],
    unlock: { title: "BENCH RUN ONLINE", progress: "bench file progress 3 of 5", online: "Lamp Jars solves Ka quadratically and lights the conductivity lamp.", offline: "SEALED · finish VII.3 to open its Bench Run." }
  };
})();
