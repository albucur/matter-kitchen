/* Matter Kitchen · Bench File VIII.4 · Running It Backwards. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = {"crisis": "Hydrogen and oxygen rolled downhill to make water. Can a power supply push the reaction back up — and how much metal does a given charge plate?"};
(function () {
  var A = '../../../assets/art/ch8/';
  function P(i, alt, lines) { return { img: A + 'f4-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, "Power supply wired to two electrodes in water, pushing electrons uphill against the natural direction", [["n", "ELECTROLYSIS BENCH · PUSHING UPHILL."], ["v", "In Batch I hydrogen and oxygen burned downhill into water. Wire a power supply across two electrodes and you can push it backwards."]]),
    P(2, "Ice hockey skater climbing uphill into a penalty kill with an energy cost meter", [["a", "Like skating uphill into a penalty kill: completely possible, and you pay for every single metre."], ["v", "That voltage bill is the exact mirror of ΔG = −nFE."]]),
    P(3, "Water electrolysis apparatus showing two volumes of hydrogen gas to one volume of oxygen gas", [["v", "Split water: 2 H₂O → 2 H₂ + O₂. Twice as much hydrogen gas collects at the cathode as oxygen at the anode — Batch I’s 2:1 ratio returns in living glass."]]),
    P(4, "Faraday's law ledger showing Q = I t and n_e = I t / F with F = 96,485 C/mol", [["v", "In 1833 Michael Faraday proved charge counts atoms. Total charge Q = I·t. Divide by Faraday’s constant, F = 96,485 C/mol, to get moles of electrons."], ["a", "No guessing: amps times seconds tells you how many moles of electrons crossed the bath."]]),
    P(5, "Copper plating bath plating a metal spoon at 2.0 A for 30 minutes, weighing 1.19 g on a balance", [["v", "Try a copper bath: 2.0 A for 30 minutes (1800 s) pushes 3600 C — about 0.0373 mol of electrons. Since Cu²⁺ needs 2 electrons per atom, that plates 1.19 g of copper."]]),
    P(6, "Historical diagram of Humphry Davy's 1807 battery splitting damp potash into potassium droplets with safety warning", [["v", "In 1807 Humphry Davy hooked a giant battery to damp potash and freed shiny droplets of potassium metal. Principle only — potassium reacts violently with water; never try this."]]),
    P(7, "Hall and Heroult 1886 electrolytic aluminium cell diagram with molten cryolite", [["v", "In 1886 Charles Hall in Ohio and Paul Héroult in France — both 22 — independently cracked aluminium by electrolysing alumina dissolved in molten cryolite. Julia Hall’s lab notes helped prove the date."]]),
    P(8, "Bar chart comparing electricity needed for fresh aluminium vs recycled aluminium", [["f", "Why does everyone recycle aluminium cans?"], ["v", "Al³⁺ takes three electrons per atom at −1.66 V. Smelting fresh aluminium carries a huge electricity bill; remelting scrap saves about 95% of that energy."]]),
    P(9, "Rechargeable battery switching between discharge downhill and recharge uphill arrows", [["a", "Wait — is charging a battery just electrolysis?"], ["v", "Exactly. Discharge runs downhill like a galvanic cell; the charger pushes electrons back uphill to rebuild the plates."]]),
    P(10, "Plating Bath bench preview with current slider, timer and digital balance", [["v", "Step to the Plating Bath: dial in current and time, and lay down an exact target mass of copper."], ["a", "Time to count electrons."]])
  ];
  window.MK_NOTES = {
    lines: [
      { v: "VIII.4 · RUNNING IT BACKWARDS" },
      { tag: "NEW FEATURE", t: "Electrolysis uses an external voltage to drive a non-spontaneous redox reaction." },
      { tag: "THE NUMBERS", t: "Q = It; n_e = It/F (F = 96,485 C/mol); m = ItM/(zF)." },
      { tag: "EXAMPLE", t: "2.0 A for 30 min plates 1.19 g Cu (z = 2, M = 63.55 g/mol)." },
      { tag: "SAFETY", t: "Davy’s alkali metals react violently with water — principle only, never try this." },
      { tag: "NEXT", t: "VIII.5, the sacrificial shield on the harbour hull." }
    ],
    unlock: { title: "BENCH RUN ONLINE", progress: "bench file progress 4 of 5", online: "Plating Bath lets you set current and time and weigh plated copper.", offline: "SEALED · finish VIII.4 to open its Bench Run." }
  };
})();
