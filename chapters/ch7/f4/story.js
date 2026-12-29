/* Matter Kitchen · Bench File VII.4 · The Shock Absorber. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = {"crisis": "Add a drop of acid to pure water and pH plunges. Add the same drop to blood and it barely moves. Where did the protons go?"};
(function () {
  var A = '../../../assets/art/ch7/';
  function P(i, alt, lines) { return { img: A + 'f4-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, "Pure water plunging from pH 7.0 to 3.0 vs buffered blood staying near 7.40", [["n", "BATCH VI COLD CASE, REOPENED: WHY DOESN’T SOUR DRINK TURN BLOOD SOUR?"], ["a", "One drop of acid plunges pure water from pH 7 to 3. In blood, the meter barely twitches."]]),
    P(2, "Incoming H+ proton caught by bicarbonate ion HCO3- to form H2CO3", [["v", "Follow the proton: bicarbonate ion, HCO₃⁻, catches incoming H⁺ before it can stay free."]]),
    P(3, "Volleyball libero analogy: A- digs incoming H+ and HA digs incoming OH-", [["a", "Like a volleyball libero digging every spike — A⁻ digs H⁺, and HA digs OH⁻."], ["v", "A buffer needs both partners on court at once."]]),
    P(4, "Henderson-Hasselbalch equation pH = pKa + log10([A-]/[HA])", [["v", "Henderson–Hasselbalch: pH = pKa + log₁₀([A⁻]/[HA]). Equal amounts put pH right on pKa."]]),
    P(5, "Blood buffer 20 to 1 bicarbonate to carbonic acid ratio at pKa 6.10", [["v", "Blood uses carbonic acid / bicarbonate (effective pKa 6.10). At pH 7.40, log₁₀(20) = 1.30 gives a 20:1 base-to-acid ratio!"]]),
    P(6, "Mixing equal molarities of HA and A- to hit pH = pKa", [["a", "Pick a pair whose pKa sits near your target pH, then tune the ratio."]]),
    P(7, "Buffer capacity curve showing flat zone then sudden pH crash when A- runs out", [["v", "Every buffer has a capacity limit: once A⁻ runs out, the next drop of acid crashes the pH."]]),
    P(8, "Hard ice-hockey shift adding H+ and fast breathing blowing off CO2", [["a", "Hard skating floods blood with acid — so why do you breathe hard on the bench?"], ["v", "Exhaling blows off CO₂: H⁺ + HCO₃⁻ → H₂CO₃ → CO₂ + H₂O."]]),
    P(9, "Blood-breath equilibrium loop connecting muscles, lungs and blood", [["v", "Le Chatelier in a living body! Removing CO₂ pulls the equilibrium left and consumes extra H⁺."]]),
    P(10, "Cold Case Closed: sour blood solved by bicarbonate buffer and breathing", [["n", "COLD CASE CLOSED."], ["a", "Bicarbonate catches the protons, and the lungs vent the CO₂."]])
  ];
  window.MK_NOTES = {
    lines: [
      { v: "VII.4 · THE SHOCK ABSORBER" },
      { tag: "NEW FEATURE", t: "A buffer (weak acid HA + conjugate base A⁻) resists pH swings until exhausted." },
      { tag: "THE NUMBERS", t: "pH = pKa + log₁₀([A⁻]/[HA]); blood pKa 6.10, pH 7.40 → ~20:1 ratio." },
      { tag: "KEPT / FIX", t: "Buffer capacity grows with total concentration; best within pKa ± 1." },
      { tag: "LEDGER", t: "Cold case closed: blood buffer + breathing as Le Chatelier." },
      { tag: "NEXT", t: "VII.5, the turning point." }
    ],
    unlock: { title: "BENCH RUN ONLINE", progress: "bench file progress 4 of 5", online: "Buffer Bath tracks Henderson–Hasselbalch and capacity live.", offline: "SEALED · finish VII.4 to open its Bench Run." }
  };
})();
