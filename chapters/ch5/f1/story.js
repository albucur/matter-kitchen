/* Matter Kitchen · Bench File V.1 · Who Runs Out First. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = { crisis: "The shelter needs nails and beams. The cliff has red ore and the forest has char. Mo loads 16.0 kg of ore and 2.00 kg of char into the plan. The furnace stops with something left over. What, and how much iron did he get?" };
(function () {
  var A = '../../../assets/art/ch5/';
  function P(i, alt, lines) { return { img: A + 'f1-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, "A half-built timber shelter beside a red cliff with red ore and a stack of charred timber", [["n","SHELTER REPORT: NO NAILS, NO BEAMS. THE FRAME IS HALF UP."],["v","The shelter needs iron, {NAME}. The cliff has red ore and the forest has char. Put them together in a furnace and iron comes out."],["f","Easy. More ore, more iron. I will load the cart."]]),
    P(2, "A furnace plan: 16.0 kg of red ore and 2.00 kg of char loaded, with leftover material beside the furnace", [["n","MO’S PLAN: 16.0 KG ORE, 2.00 KG CHAR."],["v","Mo loaded 16.0 kg of ore and 2.00 kg of char. The furnace stopped with something left over."],["a","What was left, and how much iron did he get?"]]),
    P(3, "The balanced equation 2 Fe2O3 + 3 C gives 4 Fe + 3 CO2, shown as particle groups in the ratio 2 to 3 to 4 to 3", [["v","Here is the idealised equation: 2 Fe₂O₃ + 3 C → 4 Fe + 3 CO₂."],["a","So the coefficients are particle ratios: two crates of ore for every three of char."],["v","Exactly. Kilograms are not crates. Count particles, not mass."]]),
    P(4, "Masses turned into moles: 16.0 kg of ore is about 100 mol, 2.00 kg of char is about 167 mol", [["v","Turn each mass into moles. Ore: 16,000 g ÷ 159.69 g/mol ≈ 100.2 mol. Char: 2,000 g ÷ 12.01 g/mol ≈ 166.5 mol."],["a","Char has more moles, so is char the one that runs out?"],["v","Not yet. Each reaction uses two ore but three char."]]),
    P(5, "Ratio test: ore divided by 2 gives about 50, char divided by 3 gives about 55.5, so the ore runs out first", [["v","Divide each amount by its coefficient. Ore: 100.2 ÷ 2 ≈ 50.1. Char: 166.5 ÷ 3 ≈ 55.5."],["a","The smaller one runs out first: the ore."],["v","The limiting reagent. The char is in excess."]]),
    P(6, "Ice hockey picture: many hockey sticks in a bag but only two goalies, so only two teams can be formed", [["a","Like a rink with forty sticks in the bag but only two goalies."],["v","One goalie per team. Forty sticks do not make a third team. The scarce piece sets the count."],["f","I brought forty sticks. Still two teams. Rude."]]),
    P(7, "Iron produced at best: 11.19 kg, with about 0.195 kg of char left over", [["v","With 50.1 rounds of the equation, iron made: 4 × 50.1 mol × 55.845 g/mol ≈ 11.19 kg at best."],["a","And the char left: 166.5 − 3 × 50.1 ≈ 16.2 mol, about 0.195 kg."],["v","Mo’s leftover is char."]]),
    P(8, "Batch I manifest callback: the ledger shows Mo planned by mass, not by moles", [["n","BATCH I MANIFEST, REOPENED."],["v","Back in Batch I, Mo wrote the manifest by mass. Here the same habit returns."],["a","He compared 16 kg with 2 kg, but the furnace compares moles by the ratio 2 to 3."],["f","I planned by the heavier pile. It was the wrong pile."]]),
    P(9, "Percent yield: theoretical iron 11.19 kg against a real 9.5 kg, about 85 percent", [["v","Real furnaces lose some iron in slag and spills. Percent yield = actual ÷ theoretical × 100%."],["a","If Mo collects 9.51 kg, the yield is about 85%."],["v","The theoretical amount is the ceiling set by the limiting reagent."]]),
    P(10, "A nail order sheet beside iron nails and the limiting line bench run", [["n","RECIPE CARD PENDING: THE ONE THAT RUNS OUT FIRST SETS THE AMOUNT MADE."],["v","The Limiting Line is yours: slide ore and char, watch the crates empty in step, and see who runs out first."],["f","Then I order nails. Seven hundred kilograms. No pressure."]])
  ];
  window.MK_NOTES = {
    lines: [
      { v: 'V.1 · WHO RUNS OUT FIRST' },
      { tag: 'NEW FEATURE', t: 'Coefficients are particle ratios: compare moles, not masses.' },
      { tag: 'THE NUMBERS', t: 'Divide each reactant’s moles by its coefficient; the smallest marks the limiting reagent.' },
      { tag: 'KEPT / FIX', t: 'Theoretical yield is the amount the limiting reagent allows; percent yield = actual ÷ theoretical × 100%.' },
      { tag: 'LEDGER', t: 'Mo’s load: ore limits, 11.19 kg iron at best, about 0.195 kg char left.' },
      { tag: 'NEXT', t: 'V.2, keeping score of heat.' }
    ],
    unlock: { title: 'BENCH RUN ONLINE', progress: 'bench file progress 1 of 5', online: 'The bench can now work with this file’s idea.', offline: 'SEALED · finish V.1 to open its Bench Run.' }
  };
})();
