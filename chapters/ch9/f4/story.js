/* Matter Kitchen · Bench File IX.4 · Lock and Key. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = {"crisis": "Willow bark eases pain and a mouldy dish clears a ring of germs. Out of thousands of molecules in each, how do you fish out the one — and how does it know what to hit?"};
(function () {
  var A = '../../../assets/art/ch9/';
  function P(i, alt, lines) { return { img: A + 'f4-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, "Petri dish with blue-green mould colony surrounded by a clear germ-free ring beside a willow-bark specimen", [["n", "SALTMARSH INFIRMARY · A WOUND INFECTION SPREADING."], ["a", "Willow bark eases pain and Fleming’s 1928 mould clears a ring of bacteria. How do you pull one healing molecule out of a broth of thousands?"], ["v", "{NAME}, two principles: separate by preference, then act by fit."]]),
    P(2, "Separating funnel showing water layer below and organic solvent layer above with partition ratio K_D = c_org / c_aq", [["v", "Different molecules prefer different solvents. The partition ratio K_D = c_org / c_aq tells how strongly a solute moves into the organic layer."], ["a", "If K_D = 4 and the two layers have equal volume, four parts move up for every one part left in water — 80% in one wash!"]]),
    P(3, "Comparison bar chart: one equal wash (K_D = 4) recovers 80.0%, while two half-volume washes recover 88.9%", [["v", "Here is Norman Heatley’s 1940 Oxford trick: split the same solvent into two half-volume washes instead of one big wash."], ["v", "With f_left = (1 + K_D V_o / (n V_w))⁻ⁿ, one wash leaves 20% (80% out); two half washes leave (1 + 2)⁻² = 1/9 ≈ 11.1% — 88.9% recovered!"]]),
    P(4, "pH switch diagram moving a weak-acid drug between neutral organic-soluble form (low pH) and charged water-soluble ion (high pH)", [["v", "Better still, a weak-acid molecule like penicillin switches coats with pH: neutral at low pH (moves into organic layer), charged ion at neutral pH (moves back into clean water)."], ["n", "SAFETY NOTE: Principle only — real medicines are purified in licensed labs and taken only from those who prescribe them."]]),
    P(5, "Oxford 1940 historical scene: Heatley’s extraction rigs and eight mice test where all four treated mice survived", [["n", "OXFORD · 25 MAY 1940 · FLOREY, CHAIN & HEATLEY."], ["v", "Heatley rigged counter-current extractors from bedpans and baths to gather enough penicillin for eight infected mice."], ["a", "By morning, all four untreated mice were gone — and all four given penicillin were alive."]]),
    P(6, "Ice hockey skate boot fitting cleanly versus a slightly wrong size pinching, illustrating 3D shape and contact points", [["a", "Once purified, how does a medicine hit the germ and spare our own cells? Like a hockey skate: one that almost fits is useless — fit is shape and contact points together."], ["v", "An enzyme’s active pocket matches both 3D geometry and positive/negative charge patches."]]),
    P(7, "Ligand docking into a bacterial enzyme pocket while failing to fit the differently shaped human enzyme pocket", [["v", "Penicillin’s strained four-atom ring mimics a piece of bacterial cell-wall builder and jams that enzyme shut."], ["a", "Human cells do not build bacterial cell walls, so the drug hits the germ and spares the patient — that is selectivity."]]),
    P(8, "Binding curve plotting bound fraction theta = [L] / ([L] + K_d) for a tight binder (K_d = 2) versus a weak binder (K_d = 40)", [["v", "Chemists measure grip with K_d — the concentration where half the pockets are filled. Bound fraction is θ = [L] / ([L] + K_d)."], ["a", "At [L] = 10, a tight binder (K_d = 2) fills 83.3% of germ pockets, while a weak off-target binder (K_d = 40) touches only 20.0%!"]]),
    P(9, "Bacterial colony evolving an enzyme that snips the antibiotic ring — OPEN CASE: antibiotic resistance", [["f", "Hold on — what if a few bacteria mutate an enzyme that cuts the medicine before it docks?"], ["v", "That is antibiotic resistance, and it is an OPEN CASE still on the world’s bench. That is why completing prescribed courses and discovering new targets matter."]]),
    P(10, "Extraction Funnel and Docking Bay bench overview showing wash planner and 2D pocket fit meter", [["v", "Run both stages on the bench: plan washes on the Extraction Funnel, then test selectivity in the Docking Bay."], ["a", "Let’s purify and fit."]])
  ];
  window.MK_NOTES = {
    lines: [
      { v: "IX.4 · LOCK AND KEY" },
      { tag: "PARTITION", t: "K_D = c_org / c_aq; f_left = (1 + K_D V_o / (n V_w))⁻ⁿ. With K_D = 4: 1 wash = 80.0%, 2 half washes = 88.9%." },
      { tag: "BINDING", t: "θ = [L] / ([L] + K_d). Lower K_d means tighter grip; selectivity spares host enzymes." },
      { tag: "SAFETY", t: "Extraction and pharmacology are covered in principle only — medicines come only from prescribers." },
      { tag: "OPEN CASE", t: "Antibiotic resistance — germs evolving ways to block or cut medicines." },
      { tag: "NEXT", t: "IX.5, seeing atoms with X-rays and designing one change at a time." }
    ],
    unlock: { title: "BENCH RUN ONLINE", progress: "bench file progress 4 of 5", online: "Extraction Funnel & Docking Bay model multi-wash partition and receptor selectivity.", offline: "SEALED · finish IX.4 to open its Bench Run." }
  };
})();
