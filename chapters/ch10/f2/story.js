/* Matter Kitchen · Grand Batch Part 2 · The Final Acid Test. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = {"crisis": "The hospital needs saline, soap, glass vials, steel, fertiliser, buffer, power and a medicine. In what order, with what you have?"};
(function () {
  var A = '../../../assets/art/ch10/';
  function P(i, alt, lines) { return { img: A + 'f2-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, "Field hospital floor plan on the Saltmarsh bench with seven empty supply slots and a 100-unit fuel gauge", [["n", "GRAND BATCH · PART 2 · THE FINAL ACID TEST."], ["v", "The storm boat is two hours out, {NAME}. The Field Hospital needs saline, glass vials, soap, steel tools, buffer, power, and purified medicine."], ["a", "All nine Batches on one bench — and we have a 100-unit fuel cap."]]),
    P(2, "Ice hockey full-game bench chart and drum kit without a click track illustrating full-course synthesis", [["a", "This is a full ice hockey game with all four lines rolling — no drills, just the real clock."], ["f", "Like playing a whole song on drums with no click track — you hold the tempo yourself."]]),
    P(3, "Dependency arrows showing Saline IV must precede Blood-Safe Buffer, and Borosilicate Vials must precede Medicine", [["v", "Order matters. You cannot calibrate the pH 7.40 buffer before clean saline is ready, and you cannot seal purified medicine before the borosilicate vials are blown."], ["a", "Saline before buffer, glass before medicine — lock the prerequisites first."]]),
    P(4, "Saline IV mixing tank: 9.0 g NaCl per litre giving 27.0 g NaCl for 3.0 L of sterile 0.9% solution", [["v", "Station 1: Saline IV from Batches I and IV. Physiological saline is 9.0 g NaCl per litre — so 3.0 L needs exactly 27.0 g of purified salt."], ["a", "Weighed on a zeroed balance, units checked."]]),
    P(5, "Borosilicate kiln and steel hearth running side by side under the 100-unit colony fuel ledger", [["v", "Glass vials (22 fuel) and sterile steel tools (24 fuel) take the biggest heat load from Batches III and V. Surgical soap (10 fuel) rides the waste heat."], ["a", "That leaves room in the 100-unit budget for buffer, power, and medicine."]]),
    P(6, "pH 7.40 buffer meter beside a 4-cell Zn-Cu voltaic bank reading 4.40 V for the hospital lamp and radio", [["v", "Batch VII’s Henderson–Hasselbalch buffer locks pH at 7.40. Batch VIII’s four Zn–Cu cells in series deliver 4 × 1.10 V = 4.40 V for the lamp and radio."], ["a", "Clean voltage, steady pH, zero guesswork."]]),
    P(7, "Two-wash extraction funnel recovering 88.9% of selective medicine into sterile glass vials", [["v", "Batch IX closes the chain: two half-washes at K_D = 4 recover 88.9% of the selective medicine, sealed straight into our fresh borosilicate vials."], ["a", "Total fuel across all seven stations: 96 of 100 units — 4 units in reserve!"]]),
    P(8, "Cass standing by the clipboard for the four-tier cumulative Final Acid Test: Kitchen Bench, Foundry, Refinery, Kiln", [["v", "The Hospital Planner is your rehearsal. Right beside it waits the Final Acid Test — four tiers, seeded numbers, units required, drawing from every Batch."], ["a", "Kitchen Bench, Foundry, Refinery, and Kiln. Bring it on."]]),
    P(9, "All five Saltmarsh colony gauges — Water, Food, Shelter, Power, Health — glowing bright green at dawn", [["n", "ALL FIVE GAUGES ONLINE."], ["a", "Look at the wall — Water, Food, Shelter, Power, and Health are all lit!"], ["f", "Every jar on the shelf is full."]]),
    P(10, "Cass lowering her clipboard with one rare, genuine full smile beside the lit Saltmarsh Field Hospital", [["v", "You built a hospital out of rock, air, and seawater, {NAME}. Not bad at all."], ["n", "CASS GIVES HER ONE FULL SMILE."]])
  ];
  window.MK_NOTES = {
    lines: [
      { v: "F.2 · THE FINAL ACID TEST" },
      { tag: "ORDER", t: "Saline (I/IV) before Buffer (VII); Glass vials (III/V) before Medicine (IX)." },
      { tag: "LEDGER", t: "7 stations = 96 fuel (≤ 100 budget), 185 min total; 3 L saline = 27.0 g NaCl; 4× Zn–Cu = 4.40 V; 2-wash K_D=4 = 88.9%." },
      { tag: "FINAL ACID TEST", t: "30 cumulative items across 4 tiers (8 / 8 / 8 / 6); passing Tier 3 seals the Grand Batch and lights all 5 gauges." },
      { tag: "NEXT", t: "F.3, Still on the Bench — the open questions nobody has solved yet." }
    ],
    unlock: { title: "HOSPITAL PLANNER ONLINE", progress: "grand batch part 2 of 3", online: "All 7 hospital stations balanced within the 100-unit fuel budget.", offline: "SEALED · finish F.2 to unlock the full hospital ledger." }
  };
})();
