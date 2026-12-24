/* Matter Kitchen · Bench File V.5 · Stealing Oxygen. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = { crisis: "Charcoal and red ore sit together on the shelf for years and nothing happens. In the furnace the ore gives up its oxygen. What did temperature change?" };
(function () {
  var A = '../../../assets/art/ch5/';
  function P(i, alt, lines) { return { img: A + 'f5-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, "Charcoal and red ore sit together on a shelf for years and nothing happens", [["v","Charcoal and red ore sit together on the shelf for years, {NAME}, and nothing happens."],["a","In the furnace the ore gives up its oxygen. What did temperature change?"]]),
    P(2, "Two oxide lines on an Ellingham-style chart: iron oxide and carbon monoxide", [["v","Draw both sides as lines: the free energy of grabbing oxygen, against temperature. One line for iron, one for carbon making CO."],["a","The lower line holds oxygen less tightly. The one below can steal oxygen from the one above."]]),
    P(3, "The lines cross near 910 K: above the crossing carbon takes oxygen from iron", [["v","Fe₂O₃ + 3 C → 2 Fe + 3 CO has ΔH ≈ +493 kJ and ΔS ≈ +543 J/K, because solids become gas."],["a","The simple crossover is T = ΔH ÷ ΔS ≈ 910 K, about 635 °C."],["v","Above the crossing, carbon wins."]]),
    P(4, "Two hockey teams after one puck: changing the ice temperature changes which side is stronger", [["a","Two teams after one puck. Change the ice temperature and the stronger side changes."],["v","A picture only. The numbers are on the lines."]]),
    P(5, "In the furnace the ore gives up its oxygen to carbon", [["v","Temperature changes which side is downhill, and it also changes speed. Real furnaces run far hotter than 635 °C for speed and melting, and CO does much of the work."],["f","So the shelf was not too cold to be downhill only. It was too slow."]]),
    P(6, "Abraham Darby at Coalbrookdale, 1709: coke made from coal replaces charcoal", [["n","HOLO-RECORD: COKE AT COALBROOKDALE, 1709."],["v","Britain was short of wood for charcoal. Abraham Darby smelted iron with coke made from coal."],["a","Wider adoption took decades."]]),
    P(7, "Blast furnace section: ore, coke and limestone charged at the top, hot air blown in, iron and slag tapped at the bottom", [["v","Ore, coke and limestone go in at the top; hot air is blown in below. Limestone flux takes the rocky impurities into slag."],["n","SCREEN ONLY: CARBON MONOXIDE IS DEADLY AND UNSEEN. FURNACES ARE SHOWN ON SCREEN ONLY."]]),
    P(8, "Carbon content tunes iron: too much carbon cracks, too little bends", [["v","Iron from the furnace carries carbon. Too much carbon cracks; too little bends."],["a","Between about 0.05% and 2% carbon, iron is steel: tough, or hard enough for a blade."]]),
    P(9, "A side note: ammonia formation is downhill yet the mixture sits unchanged", [["n","SIDE NOTE: AMMONIA."],["v","Ammonia from nitrogen and hydrogen is downhill at room temperature, yet the mixture sits unchanged."],["a","Favoured is not fast. That is where Batch VI opens."]]),
    P(10, "First forged nails glowing down to grey on the anvil", [["n","MATERIAL UNLOCKED: IRON AND STEEL."],["v","First forged nails, glowing down to grey on the anvil. The shelter gets its nails and beams."],["f","I want a beam. And a drum stand. Mostly the beam."]])
  ];
  window.MK_NOTES = {
    lines: [
      { v: 'V.5 · STEALING OXYGEN' },
      { tag: 'NEW FEATURE', t: 'On an Ellingham chart, the lower oxide line can take oxygen from the higher.' },
      { tag: 'THE NUMBERS', t: 'Fe₂O₃ + 3 C → 2 Fe + 3 CO crosses over near 910 K (about 635 °C).' },
      { tag: 'KEPT / FIX', t: 'Real furnaces run hotter for speed and melting; CO does much of the work.' },
      { tag: 'LEDGER', t: 'Carbon content tunes iron into steel.' },
      { tag: 'NEXT', t: 'Acid Test V · Cass Asks.' }
    ],
    unlock: { title: 'BENCH RUN ONLINE', progress: 'bench file progress 5 of 5', online: 'The bench can now work with this file’s idea.', offline: 'SEALED · finish V.5 to open its Bench Run.' }
  };
})();
