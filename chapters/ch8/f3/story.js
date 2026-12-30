/* Matter Kitchen · Bench File VIII.3 · The Pile. Story panels and LAB NOTEBOOK. */
window.MK_LESSON_META = {"crisis": "If electrons jump from zinc to copper anyway, can we make them take the long way round and wake the dead radio?"};
(function () {
  var A = '../../../assets/art/ch8/';
  function P(i, alt, lines) { return { img: A + 'f3-p' + i + '.svg', alt: alt, lines: lines, hist: false }; }
  window.MK_STORY = [
    P(1, "Dead harbour radio on the bench beside a zinc strip and copper strip", [["n", "SALTMARSH RADIO BENCH · NO SIGNAL."], ["a", "If zinc hands electrons to copper in a beaker, all we get is warm water. How do we make them run the radio?"], ["v", "Force them to take the wire."]]),
    P(2, "Period diagram of Luigi Galvani's 1780s frog-leg wire experiment beside Alessandro Volta's note", [["g", "In the 1780s Luigi Galvani saw a frog’s leg twitch between two metals and proposed animal electricity. Alessandro Volta doubted it was the frog."], ["v", "Both had half the truth: nerves run on ions, and two different metals in salt water push current."]]),
    P(3, "Volta's 1800 stacked pile of zinc and copper discs with brine-soaked card throwing a crisp spark across two wires", [["v", "In 1800 Volta stacked zinc and copper discs with brine-soaked card between them. Touch the end wires and the pile throws a crisp spark — steady current on demand."]]),
    P(4, "Two separate beakers: zinc in Zn2+ on the left, copper in Cu2+ on the right, connected by an external wire", [["v", "Separate the two halves into two beakers. Put zinc in Zn²⁺, copper in Cu²⁺, and join the metal strips with a wire."], ["a", "Now electrons have to travel through the wire — wait, why did the meter drop to zero?"]]),
    P(5, "Salt bridge arc connecting the two beakers with K+ and NO3- ions balancing the charge", [["v", "Without a salt bridge, positive Zn²⁺ piles up on the left and negative ions pile up on the right. The bridge lets spectator ions drift so both beakers stay neutral."]]),
    P(6, "Galvanic cell labels: zinc anode losing electrons, copper cathode gaining electrons, wire arrow left to right", [["v", "Name the posts: oxidation happens at the anode (zinc loses e⁻); reduction happens at the cathode (Cu²⁺ gains e⁻). Electrons leave the anode through the wire."]]),
    P(7, "Cell voltage and free energy readout: E cell = 1.10 V and delta G = -212 kJ", [["v", "The meter reads E°cell = E°cathode − E°anode = +0.34 − (−0.76) = 1.10 V. Free energy is ΔG° = −nFE° = −212 kJ per mole."], ["a", "Negative ΔG means the electrons roll downhill on their own."]]),
    P(8, "Five zinc-copper cells wired in series delivering 5.50 V to the radio beside hockey skate sharpener and drum kit", [["a", "One cell gives 1.10 V, so five in series give 5.50 V — enough for a 4.5 V radio, a cordless skate sharpener, or an electronic drum kit."], ["v", "Every battery pack is just electron traffic, herded in series."]]),
    P(9, "Copper nail driven through a wet iron plank showing a rust halo around the iron", [["v", "Cold Case closed: the copper nail in the iron plank. Two different metals touching in damp wood made a galvanic cell by accident — iron became the anode and rotted fast."]]),
    P(10, "Cell Builder bench preview with two beakers, salt bridge switch and series stack counter", [["v", "Open the Cell Builder: pick your metals, close the salt bridge, and stack enough cells to wake the radio."], ["a", "Let’s wire it up."]])
  ];
  window.MK_NOTES = {
    lines: [
      { v: "VIII.3 · THE PILE" },
      { tag: "NEW FEATURE", t: "A galvanic cell splits oxidation (anode) and reduction (cathode) with a wire and salt bridge." },
      { tag: "THE NUMBERS", t: "Zn | Zn²⁺ || Cu²⁺ | Cu gives E°cell = 1.10 V; ΔG° = −nFE° = −212 kJ." },
      { tag: "COLD CASE", t: "CLOSED · The copper nail made an accidental cell that ate the iron plank." },
      { tag: "LEDGER", t: "Stack cells in series to add voltages; 5 Zn/Cu cells give 5.50 V (≥ 4.5 V)." },
      { tag: "NEXT", t: "VIII.4, running a cell backwards with a power supply." }
    ],
    unlock: { title: "BENCH RUN ONLINE", progress: "bench file progress 3 of 5", online: "Cell Builder lets you pair metals, toggle the salt bridge and stack cells.", offline: "SEALED · finish VIII.3 to open its Bench Run." }
  };
})();
