/* Matter Kitchen · Bench File IX.5 · Seeing, Then Designing. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = {"crisis": "A molecule is far smaller than the light you see by. How could anyone draw its shape, atom by atom — and then design a better one?"};
(function () {
  var A = '../../../assets/art/ch9/';
  function P(i, alt, lines) { return { img: A + 'f5-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, "Scale bar comparing visible light wavelength (5000 Å) against a chemical bond (1.5 Å) and copper X-rays (1.542 Å)", [["n", "BENCH NINE · TOO SMALL FOR VISIBLE LIGHT."], ["a", "A carbon–carbon bond is about 1.5 ångströms across, while visible light waves are 4,000 to 7,000 ångströms long!"], ["v", "{NAME}, you cannot feel a grain of sand with a hockey stick. To resolve atoms, you need waves as short as bonds — X-rays."]]),
    P(2, "Two parallel X-ray waves bouncing off crystal planes separated by spacing d, showing extra path 2d sin(theta)", [["v", "Fire copper X-rays (λ = 1.542 Å) at a crystal. Waves reflecting off stacked atom planes travel an extra distance 2d sin θ."], ["v", "When that extra path equals a whole number of wavelengths — nλ = 2d sin θ (Bragg’s law) — crests add up into a bright diffraction spot."]]),
    P(3, "Bragg calculation for salt crystal (d = 2.82 Å, λ = 1.542 Å, n = 1) giving first-order spot at theta = 15.9 degrees", [["a", "Plug in table salt’s plane spacing d = 2.82 Å and λ = 1.542 Å: sin θ = 1.542 / (2 × 2.82) = 0.2734, so θ ≈ 15.9°!"], ["v", "Notice the reciprocal rule: wider plane spacing d squeezes the spots closer together; tighter spacing spreads them wide."]]),
    P(4, "Ice hockey skate marks on fresh ice and volleyball court landing map showing how patterns reconstruct positions", [["a", "Like reading where skaters stood from the carve marks left on fresh ice — or a volleyball coach rebuilding the whole play from where the ball landed."], ["v", "Crystallographers mathematically turn the spot pattern back into an electron-density contour map — and trace every atom."]]),
    P(5, "Dorothy Crowfoot Hodgkin (Oxford, 1945–1969) inspecting X-ray diffraction plates and electron-density contours of penicillin", [["n", "OXFORD · 1945 TO 1969 · DOROTHY CROWFOOT HODGKIN."], ["v", "Using X-ray diffraction, Dorothy Hodgkin solved the 3D structure of penicillin in 1945 — proving its strained four-atom ring — then vitamin B₁₂, then insulin after thirty years of work."], ["a", "Nobel Prize in 1964, and she proved you can see a molecule’s exact shape before trying to copy or improve it."]]),
    P(6, "Gertrude Elion and George Hitchings (from 1944) designing targeted analogues by changing one handle at a time", [["n", "NEW YORK · FROM 1944 · GERTRUDE ELION & GEORGE HITCHINGS."], ["v", "Instead of guessing blindly among thousands of plants, Gertrude Elion and George Hitchings changed one group at a time on molecules germs and cancers need to copy DNA."], ["a", "Each trial tested a clear hypothesis — rational drug design, Nobel Prize 1988."]]),
    P(7, "Structure-activity table of three analogues showing how swapping one handle improves germ binding while keeping host binding low", [["v", "Look at a structure-activity table: Trial 1 fits poorly (too bulky). Trial 2 adds a polar −OH that grabs the germ pocket. Trial 3 tweaks charge to raise selectivity."], ["a", "Change ONE group at a time — if you change three at once, you never know which change worked!"]]),
    P(8, "Falsification check card showing what experimental result would prove the next analogue hypothesis wrong", [["v", "Good design always states what result would prove you wrong before you run the test."], ["a", "If the new analogue binds the human enzyme just as tightly, or fails to lower germ K_d, our pocket hypothesis is wrong and we rethink."]]),
    P(9, "Saltmarsh infirmary shelf with coiled synthetic rope and stoppered medicine vial — MATERIAL UNLOCKED: FIBRES AND MEDICINE", [["n", "MATERIAL UNLOCKED · FIBRES AND MEDICINE."], ["v", "Strong aligned rope on the quay, and the principles of selective, structure-guided medicine in the infirmary ledger."], ["a", "All nine Batches built — only the Grand Batch Finale stands ahead!"]]),
    P(10, "Diffraction Bench overview showing crystal cell spacing slider, live Bragg spot pattern, and electron-density sketch", [["v", "Step to the Diffraction Bench: shift the crystal spacing, watch the reciprocal spot pattern move, and solve the structure."], ["a", "Let’s read the spots."]])
  ];
  window.MK_NOTES = {
    lines: [
      { v: "IX.5 · SEEING, THEN DESIGNING" },
      { tag: "BRAGG’S LAW", t: "nλ = 2d sin θ. Cu X-rays (1.542 Å) on NaCl (d = 2.82 Å, n = 1) give θ ≈ 15.9°." },
      { tag: "RECIPROCAL", t: "Wider plane spacing d → smaller diffraction angle θ (tighter spots)." },
      { tag: "HISTORY", t: "Dorothy Hodgkin (penicillin, B₁₂, insulin, Nobel 1964); Gertrude Elion & George Hitchings (rational design, Nobel 1988)." },
      { tag: "UNLOCKED", t: "FIBRES AND MEDICINE — ready for Acid Test IX and the Grand Batch Finale." }
    ],
    unlock: { title: "BENCH RUN ONLINE", progress: "bench file progress 5 of 5", online: "Diffraction Bench links crystal spacing d to Bragg angle θ and spot geometry.", offline: "SEALED · finish IX.5 to open its Bench Run." }
  };
})();
