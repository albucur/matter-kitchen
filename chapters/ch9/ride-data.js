/* Matter Kitchen · ACID TEST IX (CASS ASKS). 30 items across 4 tiers (8/8/8/6). */
window.MK_RIDE_DATA = {
  ch: 9,
  title: 'ACID TEST IX · CASS ASKS',
  tiers: [
    { id: 't1', name: 'Tier 1 · Kitchen Bench', pass: 6, note: 'Formulas, functional-group handles and monomers.' },
    { id: 't2', name: 'Tier 2 · Foundry',       pass: 6, note: 'Isomers, condensation products and partition.' },
    { id: 't3', name: 'Tier 3 · Refinery',      pass: 6, note: 'Structure to property, Bragg spacing and binding fraction.' },
    { id: 't4', name: 'Tier 4 · Kiln / Reactor',pass: 4, note: 'Design and defend a fibre or molecule against moving trade-offs.' }
  ],
  items: {
    t1: [
      { id: 'q1',  tag: 'isomers',  kind: 'num', q: 'How many covalent bonds does a neutral carbon atom normally form?', ans: 4, tol: 0.01, unit: 'bonds', exp: 'Carbon sits in column 14 with 4 valence electrons, forming 4 covalent bonds.' },
      { id: 'q2',  tag: 'isomers',  kind: 'num', q: 'How many distinct structural isomers does butane (C₄H₁₀) have?', ans: 2, tol: 0.01, unit: 'isomers', exp: 'Butane has 2 isomers: straight n-butane and branched isobutane.' },
      { id: 'q3',  tag: 'handles',  kind: 'mc',  q: 'Which functional-group handle makes a carbon chain act as a carboxylic acid (pH ~2.9)?', opts: ['−OH (hydroxyl)', '−COOH (carboxyl)', '−NH₂ (amine)', '−COO− (ester)'], ans: 1, exp: 'Carboxyl (−COOH) donates H⁺ because two oxygens share the resulting negative charge.' },
      { id: 'q4',  tag: 'handles',  kind: 'mc',  q: 'Which functional-group handle makes a carbon chain act as a weak base (pH ~11.4)?', opts: ['−NH₂ (amine)', '−COOH (carboxyl)', '−OH (alcohol)', '−COO− (ester)'], ans: 0, exp: 'The nitrogen lone pair in an amine (−NH₂) accepts a proton from water.' },
      { id: 'q5',  tag: 'polymers', kind: 'mc',  q: 'Polyethylene is made from ethene (CH₂=CH₂) with zero atoms lost. What polymerisation type is that?', opts: ['Addition polymerisation', 'Condensation polymerisation', 'Electrolysis', 'Extraction'], ans: 0, exp: 'Opening C=C double bonds to link monomers with no by-product is addition polymerisation.' },
      { id: 'q6',  tag: 'handles',  kind: 'mc',  q: 'Joining a carboxylic acid and an alcohol releases which small molecule?', opts: ['H₂O (water)', 'O₂ (oxygen)', 'H₂ (hydrogen)', 'CO₂'], ans: 0, exp: 'Ester condensation loses one H₂O per ester link.' },
      { id: 'q7',  tag: 'extract',  kind: 'mc',  q: 'In liquid–liquid extraction, K_D = c_org / c_aq measures what?', opts: ['How strongly a solute prefers the organic layer over water', 'The boiling point of water', 'The voltage of a cell', 'The X-ray wavelength'], ans: 0, exp: 'Partition coefficient K_D is the equilibrium ratio of organic to aqueous concentration.' },
      { id: 'q8',  tag: 'bragg',    kind: 'mc',  q: 'Why can visible light (4000–7000 Å) NOT resolve individual chemical bonds (~1.5 Å)?', opts: ['Its wavelength is thousands of times wider than a bond', 'Visible light cannot pass through air', 'Atoms have no electrons', 'Bonds only exist in the dark'], ans: 0, exp: 'Resolution requires waves comparable in length to the spacing — X-rays (~1.5 Å).' }
    ],
    t2: [
      { id: 'q9',  tag: 'isomers',  kind: 'num', q: 'How many distinct structural isomers does pentane (C₅H₁₂) have?', ans: 3, tol: 0.01, unit: 'isomers', exp: 'n-pentane, isopentane (2-methylbutane), and neopentane (2,2-dimethylpropane).' },
      { id: 'q10', tag: 'isomers',  kind: 'num', q: 'How many distinct structural isomers does hexane (C₆H₁₄) have?', ans: 5, tol: 0.01, unit: 'isomers', exp: 'C₆H₁₄ has 5 structural isomers.' },
      { id: 'q11', tag: 'isomers',  kind: 'mc',  q: 'Why is ethanol (CH₃CH₂OH, bp 78.4 °C) a liquid while dimethyl ether (CH₃OCH₃, bp −24 °C) is a gas?', opts: ['Ethanol has an O–H bond that forms strong intermolecular hydrogen bonds', 'Ethanol has more carbon atoms', 'Dimethyl ether is ionic', 'Ethanol has a higher molar mass'], ans: 0, exp: 'Both have formula C₂H₆O (same molar mass), but only ethanol has O–H for H-bonding.' },
      { id: 'q12', tag: 'handles',  kind: 'num', q: 'Acetic acid (60.05 g/mol) + ethanol (46.07 g/mol) ⇌ ethyl acetate + water (18.02 g/mol). Find ethyl acetate molar mass (g/mol).', ans: 88.1, tol: 0.2, unit: 'g/mol', exp: '60.05 + 46.07 − 18.02 = 88.10 g/mol.' },
      { id: 'q13', tag: 'polymers', kind: 'num', q: 'Calculate the molar mass (g/mol) of a 1,000-unit polyethylene chain (monomer M = 28.05 g/mol).', ans: 28050, tol: 15, unit: 'g/mol', exp: '1000 × 28.05 = 28,050 g/mol.' },
      { id: 'q14', tag: 'extract',  kind: 'num', q: 'With K_D = 4 and equal volumes (V_o = V_w), what % is extracted in 1 single wash?', ans: 80.0, tol: 0.2, unit: '%', exp: 'f_left = (1 + 4)⁻¹ = 0.20, so 80.0% is extracted.' },
      { id: 'q15', tag: 'extract',  kind: 'num', q: 'With K_D = 4 and the same total solvent split into 2 half-volume washes, what % is extracted?', ans: 88.9, tol: 0.2, unit: '%', exp: 'f_left = (1 + 4/2)⁻² = 1/9 = 11.1%, so 88.9% is extracted.' },
      { id: 'q16', tag: 'isomers',  kind: 'mc',  q: 'Who heated inorganic ammonium cyanate in 1828 to make urea, cracking the "life force" barrier?', opts: ['Friedrich Wöhler', 'Hermann Staudinger', 'Dorothy Hodgkin', 'Wallace Carothers'], ans: 0, exp: 'Wöhler’s 1828 urea synthesis showed organic molecules obey ordinary chemistry.' }
    ],
    t3: [
      { id: 'q17', tag: 'isomers',  kind: 'mc',  q: 'Rank the three C₅H₁₂ isomers from HIGHEST to LOWEST boiling point:', opts: ['n-pentane > isopentane > neopentane', 'neopentane > isopentane > n-pentane', 'isopentane > n-pentane > neopentane', 'All three boil at the exact same temperature'], ans: 0, exp: 'Straight n-pentane (36.1 °C) has the most surface contact; compact neopentane (9.5 °C) has the least.' },
      { id: 'q18', tag: 'polymers', kind: 'num', q: 'Calculate the molar mass (g/mol) of a 500-unit Nylon 6,6 chain (repeat unit 226.32 g/mol).', ans: 113160, tol: 30, unit: 'g/mol', exp: '500 × 226.32 = 113,160 g/mol.' },
      { id: 'q19', tag: 'polymers', kind: 'mc',  q: 'Why do heavily cross-linked thermosets char instead of melting when heated?', opts: ['Covalent bridges lock neighbouring chains so they cannot slide past one another', 'They contain no carbon atoms', 'They have zero molar mass', 'They dissolve into air'], ans: 0, exp: 'Covalent cross-links prevent chain sliding, so bonds break (char) before melting.' },
      { id: 'q20', tag: 'extract',  kind: 'num', q: 'Compute the bound fraction θ (%) when ligand concentration [L] = 10 μM and K_d = 2 μM.', ans: 83.3, tol: 0.2, unit: '%', exp: 'θ = 10 / (10 + 2) = 83.3%.' },
      { id: 'q21', tag: 'extract',  kind: 'num', q: 'At the same [L] = 10 μM, compute off-target human binding θ (%) if K_d = 40 μM.', ans: 20.0, tol: 0.2, unit: '%', exp: 'θ = 10 / (10 + 40) = 20.0%.' },
      { id: 'q22', tag: 'bragg',    kind: 'num', q: 'Cu Kα X-rays (λ = 1.542 Å) hit NaCl planes (d = 2.82 Å). Find 1st-order Bragg angle θ (°).', ans: 15.9, tol: 0.2, unit: '°', exp: 'sin θ = 1.542 / (2 × 2.82) = 0.2734 → θ = 15.9°.' },
      { id: 'q23', tag: 'bragg',    kind: 'num', q: 'An n = 1 X-ray spot (λ = 1.542 Å) appears at θ = 20.0°. Find plane spacing d (Å).', ans: 2.25, tol: 0.04, unit: 'Å', exp: 'd = 1.542 / (2 sin 20°) = 2.25 Å.' },
      { id: 'q24', tag: 'bragg',    kind: 'mc',  q: 'If crystal plane spacing d gets WIDER, what happens to the diffraction spots on the plate?', opts: ['They move closer together (smaller θ — reciprocal relation)', 'They spread farther apart', 'They disappear completely', 'They turn into visible green light'], ans: 0, exp: 'sin θ = nλ/(2d): larger d means smaller θ.' }
    ],
    t4: [
      { id: 'q25', tag: 'polymers', kind: 'mc',  q: 'Cass tightens the harbour rope spec: high tensile load AND no brittle snap under wave shock. Best strategy?', opts: ['High-n drawn, aligned H-bonded chains (Nylon 6,6 / aramid) with minimal cross-links', 'Short tangled polyethylene with maximum cross-links', 'Short unaligned chains with no intermolecular forces', 'Melt a thermoset into a new thread'], ans: 0, exp: 'Alignment + H-bonds deliver high strength while low cross-linking preserves toughness.' },
      { id: 'q26', tag: 'polymers', kind: 'mc',  q: 'Rubber bench gloves turned stiff and cracked along the knuckles. What chemical process closed this Cold Case?', opts: ['Slow oxidation cutting chains and forming brittle new cross-links', 'Pure distilled water dissolving carbon', 'Hydrogen bonds turning into helium', 'Freezing at room temperature'], ans: 0, exp: 'O₂ attacks C=C bonds in rubber, causing chain scission and rigid cross-linking.' },
      { id: 'q27', tag: 'extract',  kind: 'num', q: 'Cass halves your solvent budget per wash by splitting into 3 washes (K_D = 4, V_o = V_w total). What % do you recover?', ans: 92.1, tol: 0.2, unit: '%', exp: '1 − (1 + 4/3)⁻³ = 1 − (3/7)³ = 92.1%.' },
      { id: 'q28', tag: 'extract',  kind: 'mc',  q: 'Candidate X has germ K_d = 3 μM and host K_d = 4 μM. Candidate Y has germ K_d = 2 μM and host K_d = 40 μM. Which do you defend?', opts: ['Candidate Y — strong germ grip with 20× selectivity sparing the host', 'Candidate X — because both K_d values are nearly equal', 'Neither — high germ K_d is always better', 'Candidate X — because low host K_d means fewer side effects'], ans: 0, exp: 'Selectivity requires low germ K_d AND high host K_d so host enzymes are spared.' },
      { id: 'q29', tag: 'bragg',    kind: 'num', q: 'Find the 2nd-order (n = 2) Bragg angle θ (°) for NaCl (d = 2.82 Å, λ = 1.542 Å).', ans: 33.1, tol: 0.2, unit: '°', exp: 'sin θ = 2 × 1.542 / (2 × 2.82) = 0.5468 → θ = 33.1°.' },
      { id: 'q30', tag: 'bragg',    kind: 'mc',  q: 'In Elion & Hitchings’ rational design, you think an −OH handle is the key germ-pocket contact. Best next test & falsification?', opts: ['Swap ONLY −OH for −CH₃; if germ K_d stays low, the −OH hypothesis is disproved', 'Swap three handles at once and hope germ K_d drops', 'Never test a negative control', 'Discard X-ray structure data'], ans: 0, exp: 'Change one group at a time and state the result that would falsify your hypothesis.' }
    ]
  }
};
