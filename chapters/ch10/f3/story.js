/* Matter Kitchen · Grand Batch Part 3 · Still on the Bench. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = {"crisis": "Which of these will someone solve first, and could it be you?"};
(function () {
  var A = '../../../assets/art/ch10/';
  function P(i, alt, lines) { return { img: A + 'f3-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, "Quiet dawn lab bench with an empty pinned card reading STILL OPEN beside the lit hospital window", [["n", "GRAND BATCH · PART 3 · STILL ON THE BENCH."], ["v", "The storm passed, {NAME}, and the hospital is steady. Before you pack up, look at the blank cards pinned at the far end of the bench."], ["a", "Wait — why are those five cards empty?"]]),
    P(2, "Ice hockey video room with a blank scouting screen labelled UNSCOUTED OPPONENT", [["v", "Because nobody in the world has solved them yet. Every problem here is still open."], ["a", "Like facing an unscouted ice hockey opponent — no game tape exists yet, you have to read the ice live."]]),
    P(3, "Open Problem 1: Nitrogenase Fe-Mo enzyme splitting N2 at 25 C beside a massive 450 C Haber-Bosch reactor", [["v", "Card 1 — Gentle Nitrogen Fixation (from VI.5). Soil bacteria crack N≡N (945 kJ/mol) at room temperature, while our plants need 450 °C and 200 atm."], ["a", "If we learn how their Fe–Mo pocket does it cheaply, fertiliser energy costs drop across the planet."]]),
    P(4, "Open Problem 2: Superconductor phase diagram showing diamond-anvil pressure vs 1 atm, with LK-99 2023 replication check", [["v", "Card 2 — Room-Temperature, Ambient-Pressure Superconductor. In 2023 LK-99 made headlines, then independent labs traced the signal to Cu₂S impurities."], ["a", "A claim is only real when other benches repeat it cleanly."]]),
    P(5, "Open Problem 3: CO2 thermodynamic well at -393.5 kJ/mol needing selective electrocatalysts to climb back to fuel", [["v", "Card 3 — Turning CO₂ Back into Fuel Without Wasting Energy. CO₂ sits at −393.5 kJ/mol; climbing back out without losing half the electricity as heat is still unsolved at scale."], ["a", "Thermodynamics sets the floor — catalysts decide how close we get."]]),
    P(6, "Open Problem 4: Polymer chain with reversible trigger links unzipping cleanly back into fresh monomers", [["v", "Card 4 — Plastics That Unmake Themselves on Cue. Today’s C–C chains last centuries; making a rope strong on the quay yet able to unzip cleanly back to monomer on cue is still wide open."], ["a", "Strong when you need it, recyclable to the last link when you don’t."]]),
    P(7, "Open Problem 5: Bacteria dividing under drug pressure, closing the IX.4 Cold Case on antibiotic resistance", [["v", "Card 5 — Medicines Germs Cannot Outrun. Remember the IX.4 Cold Case? Survivors breed and pass pocket mutations to the next generation — chemistry and evolution meet."], ["a", "COLD CASE CLOSED — and a frontier still wide open for dual-pocket designs."]]),
    P(8, "Lise Meitner and Otto Frisch walking in snowy Sweden 1938 working out nuclear fission — where chemistry hands off to physics", [["n", "KUNGÄLV · 1938 · LISE MEITNER & OTTO FRISCH."], ["v", "Some questions walk right past the edge of chemistry. When Meitner and Frisch explained why uranium yielded barium, the nucleus itself had split — that is physics’ bench, not ours."], ["a", "Knowing where your map ends is part of good science."]]),
    P(9, "Stratospheric ozone profile recovering after Molina and Rowland (1974) and the 1987 Montreal Protocol", [["n", "1974–1987 · MOLINA, ROWLAND & THE MONTREAL PROTOCOL."], ["v", "And remember this: when Molina and Rowland proved CFCs were eating the ozone layer, nations acted and the sky began to heal. Chemistry can undo damage too."], ["a", "First principles are not just for building — they are for protecting."]]),
    P(10, "Empty stamped bench card pinned under warm dawn light reading STILL OPEN beside the player's notebook", [["v", "Pick one open card on the bench, {NAME}, propose a falsifiable first experiment, and stamp it with your name."], ["n", "STILL OPEN."]])
  ];
  window.MK_NOTES = {
    lines: [
      { v: "F.3 · STILL ON THE BENCH" },
      { tag: "5 OPEN PROBLEMS", t: "Gentle N₂ fixation · Room-temp 1 atm superconductor · Low-loss CO₂-to-fuel · Self-unmaking plastics · Resistance-proof medicines." },
      { tag: "TESTING CLAIMS", t: "LK-99 (2023): replication caught Cu₂S impurities; extraordinary claims need four-probe + Meissner proof." },
      { tag: "BOUNDARY", t: "Meitner & Frisch (1938): nuclear fission crosses from chemistry into physics." },
      { tag: "HOPE", t: "Molina & Rowland (1974) → Montreal Protocol (1987): chemistry can repair global damage. STILL OPEN." }
    ],
    unlock: { title: "OPEN BENCH STAMPED", progress: "grand batch part 3 of 3", online: "Your first-experiment card is stamped and pinned to the open bench. STILL OPEN.", offline: "SEALED · finish F.3 to stamp your open-problem card." }
  };
})();
