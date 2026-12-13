<!-- Markdown text export of m0-proposal.docx, generated Dec 13, 2026 for the zero-start handover. The .docx is the formatted original. -->

**MATTER KITCHEN**

*A first-principles chemistry adventure*

**Milestone 0 Proposal: Concept, Cast, Chapter Map, Checkrides and Open Questions**

| Item | Detail |
|---|---|
| Prepared for | Gerry Hendley (owner and director) |
| Learner | Avram, 14 |
| Sister apps | Build the Suit (physics) and Keep It Alive (biology) |
| Date | Sunday, Dec 13, 2026 (ET) |
| Status | Draft for approval. No chapter content, code or art is written until Gerry approves this proposal. |
| How to reply | Answer the Open Questions in Part 9 by number. Silence on a question means the stated default is used. |

## 1. At a Glance

Matter Kitchen is a complete, deep chemistry course dressed as a survival adventure. Avram and Cass are stranded at Saltmarsh Landing with rock, air, seawater, sunlight and fire. Each chapter, the colony hits a real survival or engineering wall, and Avram derives the chemistry that lets the Matter Synthesizer make the missing material from scratch. Nothing is memorised for its own sake: every fact arrives as the answer to a question he can feel.

| Decision | Proposal |
|---|---|
| Unifying artifact | The Matter Synthesizer at Saltmarsh Landing: one MATERIAL UNLOCKED card per chapter, shown on a glowing shelf in the hub (THE KITCHEN) beside a colony status board (water, food, shelter, power, health). |
| Scope | 9 chapters plus a Finale; 5 lessons ("files") per chapter (45 lessons), one marked STRETCH in each chapter. |
| Arc | Mass and atoms → shells and the Element Map → bonds → shape and water → energy and entropy → rates and equilibrium → redox → carbon chains → molecules that heal → Finale. |
| Cast | Cass (examiner, about 17), Mo Larr (intern, about 19), Antoine Lavoisier's hologram (ghost, enters in Ch IV), four troublemakers (Baron Rust, Flashpoint, Count Equilibrium, The Sludge), Avram, and Cubey the hidden salt crystal. |
| Lesson loop | STORY · TOY · RECIPE CODE · Batch Test · BATCH NOTES, plus STOREROOM records and a CASS ASKS checkride per chapter. |
| Checkride ladder | Kitchen Bench → Foundry → Refinery → Kiln / Reactor (tier 4 CLOAKED until a perfect tier-3 run). |
| Platform | Static, offline-first HTML / CSS / JS for iPad Safari; KaTeX with mhchem vendored locally; zero CDN calls; Service Worker cache mk-vN. |
| Quality gates | Python answer-key gate (SymPy) must exit 0; Playwright QA at four viewports; every new screen looked at. |
| Repo and hosting | albucur/matter-kitchen, public, served by GitHub Pages from main (not Vercel). Nothing is pushed without Gerry's OK. |
| Anchor text | Recommended: no single anchor book as the spine; The Disappearing Spoon as a source for STOREROOM stories. BONUS: is the only cue for extra material. |

| WHAT GERRY IS APPROVING IN M0 The concept and unifying artifact, the cast, the chapter map with its lesson list, the toy and Batch Test concepts, the checkride tier ladder and splash, the anchor-text choice and the repo slug. On approval, Milestone 1 begins with the style swatch (for Gerry's OK first), cast model sheets, the core engine and Chapter I. |
|---|

## 2. Concept and Unifying Artifact

### 2.1 The pitch

A storm leaves Avram and Cass at Saltmarsh Landing, a stranded colony on a rocky coast. There is no shop and no rescue date. There is rock, air, seawater, sunlight, fire and one strange machine in the old workshop: the **Matter Synthesizer** . It can make anything, but only if someone tells it exactly why the chemistry works. The console has opinions (SYNTHESIZER STATUS: ONLINE. INGREDIENTS: ROCK. MOOD: OPTIMISTIC.).

Chemistry is framed as outer-shell physics running downhill in energy: what the outermost electrons do when atoms meet, and whether the energy and entropy ledger says the reaction will go. That keeps Matter Kitchen on one science stack with Build the Suit below it and Keep It Alive above it.

### 2.2 How each chapter unlocks a material

Every chapter opens on a colony crisis with a hard constraint: a temperature the fire cannot reach, an ingredient the colony lacks, a fuel budget, a deadline at sundown. The toys let Avram discover the pattern, the RECIPE CODE card names it afterwards, and the MATERIAL UNLOCKED card is the payoff.

| Ch | Material unlocked | The constraint that forces the chemistry | Status board |
|---|---|---|---|
| I | Clean water and salt | The rain tank cracked and the only water is the sea. | Water |
| II | The Element Map (derived, never memorised) | The rock survey returns a jumble of elements. | Shelter (safe ingredients) |
| III | Glass | The colony needs a watertight, heat-proof container. | Shelter / Water storage |
| IV | Soap | Grease, fish oil and infected scrapes: water alone will not lift fat off hands or tools. | Health |
| V | Iron and steel | The colony's tools are wearing out. | Shelter / Tools |
| VI | Ammonia and fertiliser | The crops are nitrogen-starved. | Food |
| VII | Batteries | The wind turbine charges nothing at night, and Baron Rust is eating every tool left out in the salt air. | Power |
| VIII | Polymers and fibres | A storm shredded the fishing nets and plant-fibre rope rots in seawater within weeks. | Food (nets) / Shelter |
| IX | Medicine | A colonist has an infected wound. | Health |
| Finale | Field hospital (all materials) | Rebuild a field hospital from rock, air and seawater; then switch off one rule and watch the colony fail. | All five |

### 2.3 THE KITCHEN (hub)

- A workshop shelf of material jars and devices, one per MATERIAL UNLOCKED card, glowing as each goes online.

- A colony status board (water, food, shelter, power, health) that visibly improves with every unlock; BATCH CERTIFIED stamps for passed checkrides.

- Chapter tiles below; buttons in this order: ALL TOYS & BATCH TESTS, ALL CHECKRIDES, RECIPE CODE, STOREROOM, SAVE / RESTORE, WATCH INTRO, DEMO MODE; the small build label sits in a corner.

- Lessons open in any order inside a chapter; stars and OVERCLOCK missions are optional; the vault and STOREROOM are rewards, never gates.

### 2.4 One science stack

Every chapter carries explicit STACK LINK lines on its RECIPE CODE cards, so Avram feels one subject, not three.

| Ch | Build the Suit (physics) link | Keep It Alive (biology) link |
|---|---|---|
| I | Latent heat and Joule's energy bookkeeping (Ch IV); kinetic theory of gases | Water as the solvent of life |
| II | Bohr's energy levels (Ch VII); spectra as fingerprints (IV.5); the nucleus (Ch VIII) | Which elements life is built from, and why |
| III | Bond energies and heat (Ch IV); Coulomb attraction (Ch V) | Bones and shells as ionic lattices |
| IV | Electric dipoles (Ch V) | Soap micelles and cell membranes are the same trick |
| V | Carnot, Joule and the second law (Ch IV) | Life as a fight against entropy |
| VI | Kinetic theory and molecular speeds (Ch IV) | Enzymes are catalysts shaped by evolution |
| VII | Volta's pile and Faraday's electrolysis (Ch V) | Respiration as controlled electron traffic; nerves are electric |
| VIII | Tension and material strength | Proteins, starch and DNA are polymers |
| IX | X-ray crystallography as wave interference (Young, Ch III) | Resistance as evolution under selection pressure |
| Finale | Isotopes and the nucleus (Ch VIII): the place where the kitchen ends | The field hospital hands off to biology |

## 3. Cast and Running Gag

Names are proposals; Gerry may confirm or replace any of them. Every cast member gets a four-view model sheet (reference only, no text in the image) before any panel is drawn.

| Role | Name and persona | Speaker |
|---|---|---|
| Examiner and lab partner | Cass (about 17), colony quartermaster. "As in catalyst: she speeds things up and is never consumed by your nonsense." Dry, exact, singed apron over a dark tee, goggles pushed up, a tablet showing a spectrum. Examiner look on CASS ASKS only: glasses low, hair pinned up, clipboard. Catchphrase: "Balanced equation or it didn't happen." | v |
| Intern | Mo Larr (about 19): oversized lab coat, mismatched gloves, sticky-note labels on everything. Mixes up moles and grams, counts electrons on the wrong atom, and the batch visibly fizzles. Lovable, never mocked cruelly; now and then he is right and Cass admits it. | f |
| Ghost guide | Antoine (Lavoisier's hologram): elegant, precise, obsessed with weighing everything; glitches for about 300 ms into an 18th-century powdered wig when he jokes (reduced-motion safe). Recommended entrance in Ch IV.5, arriving to defend his word "oxygen" ("acid-maker") and conceding to Davy's evidence. Alternative: Dorothy Hodgkin (see Open Question 2). | g |
| Troublemaker | Baron Rust: a slow, smug oxidiser who eats every metal left out in the rain. Embodies redox. Home turf: Ch V and VII. | — |
| Troublemaker | Flashpoint: a hyperactive firebug who wants every reaction to go NOW. Embodies kinetics and runaway reactions. Home turf: Ch V and VI. | — |
| Troublemaker | Count Equilibrium: a courtly fencer who pushes back against every push (Le Chatelier). Home turf: Ch VI. | — |
| Troublemaker | The Sludge: a gloopy mixture that refuses to separate. Embodies the entropy of mixing. Home turf: Ch I, V and IX. | — |
| Player | Avram (14): swagger, self-deprecation, drum and volleyball analogies. The hero who solves things, never the audience for a lecture. | a |
| Lab console | The Synthesizer: short, a little ironic, all capitals. | n |
| Running gag | Cubey: a tiny salt-crystal mascot. Cubey first crystallises in the Chapter I salt pan, then hides in one panel of every chapter (the Build the Suit duck tradition). | — |

### 3.1 Cast rules

- Cass is a teen peer and teen-appropriate always: never romantic, flirty or sexualised, and no bedroom or intimate settings. She uses her full range of expressions (eye-roll, stern, sceptical, facepalm, smug, tick of approval).

- Cass's arc: an always-right gatekeeper; a first personal line mid-game; a first "...Huh." when the science surprises even her (planned for Ch V, when an endothermic reaction runs by itself); a rare half-smile at the end of each chapter; exactly one full smile at the very end of the Finale.

- Troublemakers live mostly in checkrides and Batch Tests, with original names and a comic-book tone; no franchise names or look-alikes.

- Historical figures are real people with real stakes. Deaths are told calmly in one caption, with no gore and no mobs. Jokes about history must be obviously jokes; uncertain facts stay out of captions.

### 3.2 Model-sheet prompts (text only; generated in M1 after the swatch is approved)

| Sheet | Prompt summary |
|---|---|
| Cass | Four-view character model sheet of a 17-year-old girl, colony quartermaster, singed canvas apron over a dark t-shirt, safety goggles pushed up on her hair, holding a tablet; dry, confident expression; second row: examiner look with glasses low on the nose, hair pinned up, clipboard; painted anime / game-cinematic style; plain background; absolutely no text, labels or letters. |
| Mo Larr | Four-view model sheet of a 19-year-old young man, a person not an animal, oversized white lab coat, mismatched gloves (one yellow, one blue), sticky notes on his sleeves, friendly and slightly flustered; same painted style; no text. |
| Antoine (hologram) | Four-view model sheet of an elegant 18th-century French gentleman as a translucent cyan-gold hologram, dark coat, lace cuffs, holding a precision balance; variant with a powdered wig for the glitch frame; historical-only sheet, no modern people, no teenagers; no text. |
| Avram (lab look) | Generated only with Gerry's canonical Avram reference images attached; never redrawn from words. Lab look: rolled sleeves, goggles round the neck, drumsticks in a back pocket. |
| Troublemakers | One four-view sheet each: Baron Rust (a stout, flaking orange-brown baron with a monocle of tarnish), Flashpoint (a wiry flame-haired sprite in a burnt jumpsuit), Count Equilibrium (a courtly fencer in balanced black-and-white), The Sludge (a grinning grey-green gloop with suspended specks). Comic-book city tone; no text. |
| Cubey | A tiny cubic salt crystal with two dot eyes and a small smile, translucent white with a faint blue glint; four views at 64 px scale; no text. |

## 4. Chapter Map

Nine chapters and a Finale. Each chapter has five lessons that open in any order (callbacks are fine, prerequisites are not); one lesson per chapter is marked STRETCH and stays required unless Gerry moves it to the optional shelf. Every lesson has its own toy; the signature toys below are described in detail, and the rest are specified in each chapter script.

| Ch | Title | Unlocks | Anchor people | Lessons |
|---|---|---|---|---|
| I | What Is Stuff? | Clean water and salt | Lavoisier and Marie-Anne Paulze Lavoisier, Dalton, Avogadro | 5 |
| II | The Outer Shell | The Element Map (derived, never memorised) | Bunsen and Kirchhoff, Mendeleev, Moseley | 5 |
| III | Sticking Together | Glass | Lewis, Pauling, Davy | 5 |
| IV | Shape Is Everything | Soap | Gillespie and Nyholm, Pockels, Arrhenius | 5 |
| V | Downhill | Iron and steel | Gibbs, Darby, Ellingham | 5 |
| VI | Speed Limits | Ammonia and fertiliser | Haber, Bosch, Le Chatelier | 5 |
| VII | Electron Traffic | Batteries | Galvani, Volta, Davy, Faraday | 5 |
| VIII | Long Chains | Polymers and fibres | Wöhler, Staudinger, Carothers, Kwolek | 5 |
| IX | Molecules That Heal | Medicine | Fleming, Florey and Chain, Hodgkin, Elion | 5 |
| Finale | The All-Up | Field hospital | Lise Meitner (archive record), every earlier figure | 3 events |

| DESIGN CHOICES IN THIS MAP (CHANGES FROM THE STARTER ARC) Moles and gases arrive in Chapter I (I.4 Counting by Weighing, I.5 Air Has Weight) so every later chapter can use real stoichiometry. Acids, bases and pH live in Chapter IV (IV.5 The Lye Problem), because ash-lye soap is a base and the skin-safe pH window is a real constraint. This is also where the ghost enters. Spectra open Chapter II so the Element Map is derived from evidence (fingerprints, then patterns, then proton counts, then shells). Limiting reagent and percent yield sit in Chapter V, where the tool quota makes them matter. The nucleus stays at the edge: isotopes, fission and Lise Meitner appear only as STOREROOM records, stack links and the cloaked Kiln / Reactor tier. |
|---|

### Chapter I · What Is Stuff?

| Field | Detail |
|---|---|
| Material unlocked | Clean water and salt |
| Colony crisis and constraint | The rain tank cracked and the only water is the sea. The colony has a pot, a fire, driftwood fuel and a few hours of daylight. Make drinking water and salt before sundown, and account for every gram. |
| Historical figures and stakes | Antoine Lavoisier and Marie-Anne Paulze Lavoisier (the sealed-vessel scale that killed phlogiston; she drew the apparatus and ran the notebooks; his execution in 1794 told in one calm caption) · Joseph Priestley (isolated oxygen, then explained it with the wrong theory) · John Dalton (atoms and fixed ratios; colour-blind; insisted water was HO) · Amedeo Avogadro (equal volumes, equal counts; ignored for fifty years until Cannizzaro revived him in 1860) |
| Stack links | Build the Suit: latent heat and Joule's energy bookkeeping (Ch IV); kinetic theory of gases. Keep It Alive: water as the solvent of life. |

#### Lessons (files)

| File | Lesson | The question Avram feels | What he derives | Toy |
|---|---|---|---|---|
| I.1 | The Sealed Scale | Burnt wood gets lighter and rusted iron gets heavier. Where does the mass go, and where does it come from? | Conservation of mass | SEALED SCALE |
| I.2 | Seawater Is a Crowd | How do you pull drinkable water and salt out of the same bucket with only heat and a cold surface? | Mixtures vs compounds; separation by boiling point and solubility; density | STILL & PAN |
| I.3 | Fixed Ratios | Why does water always come out 8 g of oxygen per 1 g of hydrogen, never 7 or 9? | Dalton's atoms; definite proportions; formulas as counts | RATIO FORGE |
| I.4 | Counting by Weighing | How do you count atoms you cannot see when all you own is a balance? | The mole; molar mass; Avogadro's number (flagged heavy: powers of ten) | MOLE COUNTER |
| I.5 | Air Has Weight (STRETCH) | Why do equal balloons of different gases hold the same number of particles? | Avogadro's hypothesis; PV = nRT | BALLOON BENCH |

#### Signature toys (challenging, failable, direct manipulation)

| Toy | Mission goal that can be failed | Break one rule |
|---|---|---|
| SEALED SCALE | Burn, rust and dissolve things in open and sealed vessels; predict the final mass to the gram before weighing. Par: 4 predictions within tolerance. | Let mass vanish when things burn: the ledger stops balancing and every later recipe drifts. |
| STILL & PAN | Set flame, pan area and condenser cooling to collect a water quota and a salt quota before the fuel and daylight run out. | Let salt boil off with the water: the fresh water comes out salty and the colony status board drops. |
| RATIO FORGE | Combine element beads by mass to make a target compound with zero leftovers; the hidden quantity is the combining ratio. | Allow any ratio: compounds stop having fixed formulas and nothing can be reproduced. |
| MOLE COUNTER | Fill crates of salt, iron and charcoal to an exact atom count using only the balance and the Element Map masses. | Make every atom weigh the same: counting by weighing fails for mixed cargo. |

#### Batch Tests (no multiple choice)

- **Sundown Ration:**  plan fuel, pan size and run time to give 12 colonists their daily water, given the energy to boil a litre (STACK LINK: latent heat).

- **The Leaky Ledger:**  a smudged lab ledger loses 14 g somewhere; reconstruct the sealed and open steps and find where the leak happened.

- **Cargo Manifest:**  load the supply boat by moles, not mass, to deliver equal atom counts of two ingredients.

#### Key RECIPE CODE and DEPRECATED cards

**RECIPE CODE:**  Conservation of mass; Law of definite proportions; Dalton's atomic model; The mole and molar mass (n = m / M); Avogadro's hypothesis; Ideal gas law (PV = nRT).

**DEPRECATED and friends:**  DEPRECATED: The four elements (earth, water, air, fire); DEPRECATED: Phlogiston (things that burn gain weight; the theory said they lose it); ROLLED BACK: Dalton's water as HO (fixed by Avogadro and Cannizzaro).

**STOREROOM seeds:**  COLD CASE: "Where did the phlogiston go?" opened here, closed in Ch V when Gibbs explains why burning goes downhill. Cubey first crystallises in the I.2 salt pan.

### Chapter II · The Outer Shell

| Field | Detail |
|---|---|
| Material unlocked | The Element Map (derived, never memorised) |
| Colony crisis and constraint | The rock survey returns a jumble of elements. Some will burn your hand, some are inert, some are the metal the colony needs. Predict which is which before anyone touches them, and build the Synthesizer's ingredient index. |
| Historical figures and stakes | Robert Bunsen and Gustav Kirchhoff (flame spectra as fingerprints; found caesium and rubidium) · Dmitri Mendeleev (left gaps and predicted gallium, scandium and germanium) · Henry Moseley (X-ray atomic numbers fixed the order; killed at Gallipoli at 27) · Niels Bohr (stack link only) |
| Stack links | Build the Suit: Bohr's energy levels (Ch VII); spectra (IV.5); isotopes and the nucleus (Ch VIII, archive and stack link only). |

#### Lessons (files)

| File | Lesson | The question Avram feels | What he derives | Toy |
|---|---|---|---|---|
| II.1 | Fingerprints of Light | How do you tell what a rock is made of without dissolving it? | Line spectra identify elements | SPECTRUM SLEUTH |
| II.2 | Mendeleev's Gaps | If you sort elements by how they behave, what does the pattern say about elements nobody has found? | Periodic law; prediction from patterns | GAP HUNTER |
| II.3 | Moseley's Numbers | Why does sorting by mass put tellurium and iodine in the wrong families? | Atomic number = proton count | MOSELEY LADDER |
| II.4 | Shell Stacker | Why do sodium and potassium behave like twins, and why does chlorine want exactly one more electron? | Shell filling, valence electrons, ion charges | SHELL STACKER |
| II.5 | Size and Greed (STRETCH) | Why do atoms shrink across a row and grow down a column? | Shielding, atomic radius, ionisation energy | TREND RACER |

#### Signature toys (challenging, failable, direct manipulation)

| Toy | Mission goal that can be failed | Break one rule |
|---|---|---|
| SPECTRUM SLEUTH | Match noisy line spectra to identify the three elements in an ore sample within a limited number of scans. | Give every element the same lines: the fingerprints vanish and the assay is guesswork. |
| GAP HUNTER | Arrange element cards by behaviour, leave the right gaps and predict a missing element's mass and density within tolerance (Mendeleev's eka-silicon challenge). | Sort by mass only: two families swap and the predictions fail. |
| SHELL STACKER | Add protons and electrons; predict reactivity and ion charge for unknown atoms; par is three correct predictions in a row. | Let shells hold unlimited electrons: the families dissolve into one grey list. |
| TREND RACER | Rank mystery atoms by how hard it is to pull off an electron, using shielding arguments before the meter reveals the truth. | Switch off shielding: every outer electron feels the full nucleus. |

#### Batch Tests (no multiple choice)

- **Ore Assay:**  identify the metals in a beach rock from spectrum and reactivity clues, then order them by how hard they will be to extract.

- **The Washed-Off Label:**  a crate label is gone; deduce the element's family, likely ion charge and safe handling from three measurements.

#### Key RECIPE CODE and DEPRECATED cards

**RECIPE CODE:**  Line spectra as element fingerprints; Periodic law; Atomic number; Shell capacity and valence electrons (DEEP CODE: s, p and d sub-shells); Ion charge from shell filling; Ionisation energy and atomic radius trends.

**DEPRECATED and friends:**  DEPRECATED: The plum-pudding atom; ROLLED BACK: Ordering the table by atomic mass; KEPT / FIX: Prout's idea that everything is built from hydrogen (wrong as stated, right in spirit: protons).

**STOREROOM seeds:**  MYTH BUSTED: Mendeleev saw the table in a dream (UNSURE). HOLO-RECORD: Moseley. COLD CASE: "Why is helium so lazy?" closed in Ch III.

### Chapter III · Sticking Together

| Field | Detail |
|---|---|
| Material unlocked | Glass |
| Colony crisis and constraint | The colony needs a watertight, heat-proof container. Beach sand is almost pure silica, but silica melts near 1,700 °C and the best wood fire tops out near 1,100 °C. Find a way to make sand melt at a temperature you can reach, without making glass that dissolves in the rain. |
| Historical figures and stakes | Gilbert N. Lewis (the shared electron pair; nominated for the Nobel dozens of times, never won) · Linus Pauling (electronegativity; two unshared Nobel Prizes) · Humphry Davy (electricity pulls salts apart; isolated sodium and potassium in 1807) |
| Stack links | Build the Suit: bond energies and heat (Ch IV, Joule); Coulomb attraction from electricity (Ch V). |

#### Lessons (files)

| File | Lesson | The question Avram feels | What he derives | Toy |
|---|---|---|---|---|
| III.1 | The Tug-of-War | When two atoms meet, who gets the electrons? | Electronegativity difference sets bond type | BOND TUG-OF-WAR |
| III.2 | Why Salt Cracks | Why does a salt crystal shatter under a hammer but dissolve in water? | Ionic lattices | HAMMER TEST |
| III.3 | Why Metal Bends | Why does copper bend, conduct and shine? | Metallic bonding, electron sea | ELECTRON SEA |
| III.4 | Sand Into Glass | How do you melt a solid that should need 1,700 °C with a 1,100 °C fire? | Network solids, amorphous glass, fluxes | GLASS FURNACE |
| III.5 | The Bond Ledger (STRETCH) | Why does burning wood release energy if breaking bonds costs energy? | Bond energies: break costs, make pays | BOND LEDGER |

#### Signature toys (challenging, failable, direct manipulation)

| Toy | Mission goal that can be failed | Break one rule |
|---|---|---|
| BOND TUG-OF-WAR | Pick two atoms, predict the bond type, then hammer, melt and dissolve the product; stars for correct predictions before testing. | Make all atoms equally greedy: salt stops being salt and the sea turns to a soup of molecules. |
| GLASS FURNACE | Blend sand, soda ash and lime so the melt flows below the fire's maximum while the finished glass survives a rain test. Too much soda and the jar dissolves. | Remove the flux: the furnace never gets hot enough and the colony stays without jars. |
| BOND LEDGER | Balance bond energies broken and formed to predict whether a reaction heats or cools the room; the thermometer reveals the truth. | Make every bond equally strong: no reaction ever releases heat. |

#### Batch Tests (no multiple choice)

- **Rain Tank:**  pick a container material from what the colony has to meet heat, brittleness and water-resistance specs, and justify the composition.

- **Wire or Not:**  choose a conductor and an insulator for the radio line from mystery solids, using bonding clues only.

#### Key RECIPE CODE and DEPRECATED cards

**RECIPE CODE:**  Electronegativity; Ionic bonding and lattices; Covalent bond (the shared pair); Metallic bonding; Network solids and glass; Bond energy and reaction heat (ΔH ≈ bonds broken − bonds formed).

**DEPRECATED and friends:**  DEPRECATED: Hooked atoms (ancient idea that atoms latch on with tiny hooks); MYTH BUSTED: Old windows are thicker at the bottom because glass flows.

**STOREROOM seeds:**  RIVALRY FILE: Lewis vs Langmuir over credit for the shared pair. FIELD NOTE: why helium is lazy (closes the Ch II cold case).

### Chapter IV · Shape Is Everything

| Field | Detail |
|---|---|
| Material unlocked | Soap |
| Colony crisis and constraint | Grease, fish oil and infected scrapes: water alone will not lift fat off hands or tools. The colony has tallow and wood ash. Make a soap that cleans without burning skin, which means controlling how alkaline it is. |
| Historical figures and stakes | Ronald Gillespie and Ronald Nyholm (electron-pair repulsion model, 1957) · Agnes Pockels (kitchen-sink surface science; her letter to Lord Rayleigh was published in 1891) · Michel Eugène Chevreul (fats split into fatty acids and glycerol; lived to 102) · Svante Arrhenius (acids and bases as ions; his thesis nearly failed, then won a Nobel) · Lavoisier, as the ghost, for his wrong idea about acids |
| Stack links | Keep It Alive: soap micelles and cell membranes are the same two-faced trick. Build the Suit: electric dipoles (Ch V). |

#### Lessons (files)

| File | Lesson | The question Avram feels | What he derives | Toy |
|---|---|---|---|---|
| IV.1 | Electron Pairs Push | Why does methane spread its four bonds into a 3D tetrahedron instead of a flat cross? | Electron-pair repulsion sets molecular shape | SHAPE SHIFTER |
| IV.2 | The Weird Water Molecule | Why does ice float and why does water boil so high for such a small molecule? | Bent shape, polarity, hydrogen bonds | BOILING LADDER |
| IV.3 | Like Dissolves Like | Why does salt dissolve in water but oil does not? | Polarity and solubility; concentration and dilution | SOLUBILITY SORTER |
| IV.4 | Two-Faced Molecules | How can one molecule hold grease and water at the same time? | Surfactants and micelles | SOAP DESIGNER |
| IV.5 | The Lye Problem | How alkaline is too alkaline, and why is the scale counted in powers of ten? | Acids, bases, pH (flagged heavy: logarithms), neutralisation | LYE TITRATOR |

#### Signature toys (challenging, failable, direct manipulation)

| Toy | Mission goal that can be failed | Break one rule |
|---|---|---|
| SHAPE SHIFTER | Drag electron pairs around a central atom to minimise repulsion; predict the angle before the snap. | Make water linear: polarity disappears and the oceans boil away at room temperature. |
| BOILING LADDER | Predict boiling points of a family of small molecules; spot the outlier and explain it with hydrogen bonds. | Switch off hydrogen bonds: water joins its cousins as a gas. |
| SOAP DESIGNER | Choose tail length and head type to lift grease off a plate within a rinse budget, without leaving scum in salty water. | Remove the water-loving head: the soap becomes more grease. |
| LYE TITRATOR | Add acid or base drop by drop to land the soap batch inside a skin-safe pH window on a log scale. | Make the scale linear: one drop swings the batch from useless to caustic and the meter is unreadable. |

#### Batch Tests (no multiple choice)

- **Field Clinic Wash:**  formulate a hand wash for the clinic that hits a pH window and a cleaning target using colony ingredients.

- **Oil in the Cistern:**  separate a fish-oil spill from the drinking water using polarity and density alone.

#### Key RECIPE CODE and DEPRECATED cards

**RECIPE CODE:**  Electron-pair repulsion (shapes); Bond polarity and dipoles (VECTOR badge applies); Hydrogen bonding; Like dissolves like; Concentration (c = n / V) and dilution; Surfactants and micelles; pH = −log₁₀[H⁺]; Neutralisation.

**DEPRECATED and friends:**  DEPRECATED: Every acid contains oxygen (Lavoisier's naming error, rolled back by Davy with hydrochloric acid).

**STOREROOM seeds:**  HOLO-RECORD: the ghost's entrance (Lavoisier arrives to defend the word "oxygen" and has to concede). FIELD NOTE: Pockels' kitchen trough. Safety: lye is told as principle only, with "never try this".

### Chapter V · Downhill

| Field | Detail |
|---|---|
| Material unlocked | Iron and steel |
| Colony crisis and constraint | The colony's tools are wearing out. There is red rock (iron ore) and charcoal, but iron grips its oxygen hard. Find the temperature where carbon wins the tug-of-war for oxygen, then make iron that is tough, not brittle. |
| Historical figures and stakes | J. Willard Gibbs (free energy; published in an obscure journal that few read) · Rudolf Clausius (entropy, stack link) · Abraham Darby (smelting with coke, 1709) · Harold Ellingham (the crossover diagram, 1944) · Henry Bessemer (BONUS: the air-blast steel converter) |
| Stack links | Build the Suit: Carnot, Joule and the second law (Ch IV). Keep It Alive: life as entropy bookkeeping. |

#### Lessons (files)

| File | Lesson | The question Avram feels | What he derives | Toy |
|---|---|---|---|---|
| V.1 | Which Way Is Downhill? | Why do some reactions warm your hands and others chill them? | Enthalpy, exothermic vs endothermic, calorimetry | CALORIMETER |
| V.2 | The Messy Side | Why does a reaction that absorbs heat still run by itself? | Entropy and spreading out (The Sludge) | MIXING BOX |
| V.3 | Gibbs' Ledger | Why does temperature flip some reactions from "never" to "always"? | ΔG = ΔH − TΔS | GIBBS SEESAW |
| V.4 | Stealing Oxygen | At what temperature does charcoal beat iron for oxygen? | Smelting and the Ellingham-style crossover | FURNACE |
| V.5 | Carbon Just Right (STRETCH) | How much ore and charcoal for a quota of tools, and why does too much carbon ruin it? | Stoichiometry, limiting reagent, percent yield | STEEL QUOTA |

#### Signature toys (challenging, failable, direct manipulation)

| Toy | Mission goal that can be failed | Break one rule |
|---|---|---|
| CALORIMETER | Find a reaction's heat from a temperature rise while correcting for heat leaking to the room. | Perfect insulation off: the hidden loss makes every answer low until it is modelled. |
| GIBBS SEESAW | Set the temperature that tips a reaction from uphill to downhill; par is hitting the crossover within 25 °C. | Turn off entropy: ice never melts and salt never dissolves. |
| FURNACE | Set fuel, air and temperature to cross the line where carbon beats iron, without burning through the colony's charcoal budget. | Run the furnace without air flow: the fire starves before the crossover. |

#### Batch Tests (no multiple choice)

- **Tool Quota:**  given ore purity and charcoal stock, plan a smelt that meets a tool quota, finding the limiting reagent and the yield.

- **Cold Pack for the Clinic:**  choose a dissolving salt that makes an instant cold pack, explaining why an uphill reaction still goes.

#### Key RECIPE CODE and DEPRECATED cards

**RECIPE CODE:**  Enthalpy change (ΔH); Hess's law; Entropy; Gibbs free energy; Temperature crossover (Ellingham); Limiting reagent and percent yield.

**DEPRECATED and friends:**  DEPRECATED: Caloric (heat as a fluid; stack link to Build the Suit); DEPRECATED: Only heat-releasing reactions go by themselves (the Thomsen-Berthelot principle).

**STOREROOM seeds:**  Closes the Ch I phlogiston cold case. RIVALRY FILE: Gibbs, the quiet genius nobody read. BONUS: Bessemer's converter.

### Chapter VI · Speed Limits

| Field | Detail |
|---|---|
| Material unlocked | Ammonia and fertiliser |
| Colony crisis and constraint | The crops are nitrogen-starved. Air is 78 % nitrogen, but its triple bond makes it nearly useless. Making ammonia is downhill at low temperature but painfully slow; heat speeds it up but pushes it back. Hit a daily fertiliser quota with limited fuel. |
| Historical figures and stakes | Fritz Haber (bread from air; his wartime chemical-weapons work told factually and calmly, never graphic) · Carl Bosch (scaled it up; hydrogen weakened the steel vessels) · Alwin Mittasch (thousands of catalyst trials) · Henri Le Chatelier (equilibrium pushes back) · Svante Arrhenius (the rate equation) |
| Stack links | Build the Suit: kinetic theory (Ch IV). Keep It Alive: enzymes are catalysts shaped by evolution. |

#### Lessons (files)

| File | Lesson | The question Avram feels | What he derives | Toy |
|---|---|---|---|---|
| VI.1 | Collisions | Why does crushed charcoal burn faster than a log? | Collision theory: concentration, temperature, surface area | COLLISION BOX |
| VI.2 | The Hill | Why does a reaction that should go just sit there? | Activation energy; Arrhenius (flagged heavy: exponentials) | ENERGY HILL |
| VI.3 | Shortcut Over the Hill | How does a catalyst speed things up without being used up? | Catalysts lower the barrier | CATALYST HUNT |
| VI.4 | Count Equilibrium Pushes Back | Why does the yield stall even with plenty of reactants? | Dynamic equilibrium, K, Le Chatelier | PUSH-BACK |
| VI.5 | Bread From Air | What settings feed the colony without burning all the fuel? | Haber-Bosch compromise: yield vs rate vs cost | AMMONIA PLANT |

#### Signature toys (challenging, failable, direct manipulation)

| Toy | Mission goal that can be failed | Break one rule |
|---|---|---|
| ENERGY HILL | Drag a reaction ball over a barrier into a product valley; set temperature to hit a target rate. | Remove the barrier: everything flammable in the colony burns at once. |
| CATALYST HUNT | Screen candidate catalysts with a limited trial budget, as Mittasch did; find the best within par. | Let catalysts be consumed: the plant stops after one batch. |
| AMMONIA PLANT | Trade pressure, temperature and catalyst to hit a daily quota inside a fuel budget. | Freeze equilibrium: yield climbs to 100 % and the bookkeeping breaks. |

#### Batch Tests (no multiple choice)

- **Harvest Deadline:**  run the plant for a simulated week of changing fuel supply and still meet the planting date.

- **Slow the Spoilage:**  use rate principles to keep the colony's fish edible longer with only cold, salt and air control.

#### Key RECIPE CODE and DEPRECATED cards

**RECIPE CODE:**  Collision theory; Activation energy; Arrhenius rate (k = A e^(−Ea/RT)); Catalysts; Dynamic equilibrium and K; Le Chatelier's principle.

**DEPRECATED and friends:**  DEPRECATED: A catalyst shifts the equilibrium (classic misconception); DEPRECATED: Equilibrium means the reaction has stopped; ROLLED BACK: Berzelius' mysterious "catalytic force".

**STOREROOM seeds:**  RIVALRY FILE / HOLO-RECORD: Haber's two legacies, told calmly in one record. OPEN CASE: nitrogen fixation without huge pressure (reappears in UNFINISHED BLUEPRINTS).

### Chapter VII · Electron Traffic

| Field | Detail |
|---|---|
| Material unlocked | Batteries |
| Colony crisis and constraint | The wind turbine charges nothing at night, and Baron Rust is eating every tool left out in the salt air. The colony has scrap zinc, copper, iron and seawater. Build a battery that runs the radio until dawn, and protect the boat hull. |
| Historical figures and stakes | Luigi Galvani and Alessandro Volta (frog legs vs the pile, 1800) · Humphry Davy (electrolysis frees new metals) · Michael Faraday (Davy's assistant turned rival; laws of electrolysis; named anode, cathode and ion with William Whewell) |
| Stack links | Build the Suit: Volta's pile and Faraday's electrolysis (Ch V). Keep It Alive: respiration as controlled electron traffic. |

#### Lessons (files)

| File | Lesson | The question Avram feels | What he derives | Toy |
|---|---|---|---|---|
| VII.1 | Baron Rust | Why does iron rot in salt air but gold does not? | Oxidation as losing electrons; oxidation states | RUST RACE |
| VII.2 | Who Wants Electrons More? | Drop zinc in copper solution: why does copper appear? | Activity ranking derived from displacement | METAL LADDER |
| VII.3 | The Pile | How do you make electrons take the long way round, through a wire? | Galvanic cells and cell voltage | BATTERY BENCH |
| VII.4 | Running It Backwards | How much charge to pull a gram of metal out of a solution? | Electrolysis; Faraday's law | ELECTROPLATER |
| VII.5 | The Sacrificial Shield (STRETCH) | How do you make the sea eat a cheap metal instead of the hull? | Sacrificial anodes, galvanising | HULL GUARD |

#### Signature toys (challenging, failable, direct manipulation)

| Toy | Mission goal that can be failed | Break one rule |
|---|---|---|
| METAL LADDER | Drop metals into salt solutions, record which displace which, and derive the ranking with the fewest experiments. | Let every metal give up electrons equally: no displacement, no batteries. |
| BATTERY BENCH | Pick metals, electrolyte and cell count to hit a voltage and runtime target within a scrap budget. | Let electrons jump straight across: short circuit, hot cell, flat battery. |
| ELECTROPLATER | Set current and time to plate exactly the target mass onto a part; the hidden quantity is the charge per mole. | Let charge come in any size: plating stops being predictable. |

#### Batch Tests (no multiple choice)

- **Night Shift Power:**  design a battery pack from scrap that runs the radio for ten hours, with weight and metal limits.

- **Boat Hull Season:**  choose a sacrificial metal and mass to protect the hull for a season of salt water.

#### Key RECIPE CODE and DEPRECATED cards

**RECIPE CODE:**  Oxidation and reduction as electron bookkeeping; Oxidation states; The activity ranking; Cell voltage (E_cell = E_cathode − E_anode); Electrolysis; Faraday's law of electrolysis.

**DEPRECATED and friends:**  ROLLED BACK / KEPT: Galvani's "animal electricity" (wrong about the frog's leg, right that nerves are electric); DEPRECATED: Oxidation means adding oxygen (generalised to electron loss).

**STOREROOM seeds:**  RIVALRY FILE: Davy vs Faraday. Safety: electrolysis of brine told as principle only (it releases chlorine; "never try this").

### Chapter VIII · Long Chains

| Field | Detail |
|---|---|
| Material unlocked | Polymers and fibres |
| Colony crisis and constraint | A storm shredded the fishing nets and plant-fibre rope rots in seawater within weeks. Using tar, plant oil and the Synthesizer, make a fibre that is strong, flexible and rot-proof, and understand why rot-proof is also a problem. |
| Historical figures and stakes | Friedrich Wöhler (made urea in a flask in 1828) · August Kekulé (the benzene ring) · Hermann Staudinger (giant molecules; ridiculed, then a Nobel) · Wallace Carothers (the first fully synthetic fibre; died young before it reached shops, told in one calm caption) · Stephanie Kwolek (a fibre stronger than steel by weight; no brand names) |
| Stack links | Keep It Alive: proteins, starch and DNA are polymers. Build the Suit: tension and material strength. |

#### Lessons (files)

| File | Lesson | The question Avram feels | What he derives | Toy |
|---|---|---|---|---|
| VIII.1 | Carbon's Four Arms | Why can carbon build millions of molecules when most elements build a handful? | Tetravalency, chains, branches, isomers | ISOMER BUILDER |
| VIII.2 | Rings and Handles | Why do six carbons sometimes form a ring, and what makes a molecule behave like an acid or an alcohol? | Rings and functional groups as handles | RING & HANDLE |
| VIII.3 | No Life Force Required | Can you make a molecule from living things without anything alive? | Organic synthesis; the end of vitalism | UREA FLASK |
| VIII.4 | Giant Molecules | How do small links become rope? | Addition and condensation polymerisation; chain length and strength | CHAIN BUILDER |
| VIII.5 | Stronger Than Steel (STRETCH) | Why is an aligned fibre so strong, and why do some plastics never rot? | Chain alignment, inter-chain forces, biodegradation | FIBRE SPINNER |

#### Signature toys (challenging, failable, direct manipulation)

| Toy | Mission goal that can be failed | Break one rule |
|---|---|---|
| ISOMER BUILDER | Build every distinct shape of a given formula without duplicates; par is the full set with no repeats. | Give carbon five arms: the count explodes and the rules stop holding. |
| CHAIN BUILDER | Link monomers, set chain length and cross-links to pass stretch and heat tests for a net. | Remove cross-links: the net melts in the sun. |
| FIBRE SPINNER | Align chains and pick a monomer to beat steel's strength by weight within a spinning budget. | Switch off inter-chain forces: the fibre slides apart like cooked noodles. |

#### Batch Tests (no multiple choice)

- **Net Repair:**  choose polymer type, chain length and cross-linking for a net that survives a season of salt water and sun.

- **The Waste Pile:**  decide which colony plastics the soil can digest and redesign one so it eventually unmakes itself.

#### Key RECIPE CODE and DEPRECATED cards

**RECIPE CODE:**  Carbon's four bonds; Structural isomers; Functional groups; Addition polymerisation; Condensation polymerisation; Inter-chain forces and fibre strength.

**DEPRECATED and friends:**  DEPRECATED: Vitalism (organic matter needs a life force); DEPRECATED: Polymers are just clumps of small molecules (Staudinger's opponents).

**STOREROOM seeds:**  MYTH BUSTED: Kekulé dreamt of a snake biting its tail (UNSURE). COLD CASE: "Why can't bacteria eat plastic?" closed in Ch IX.

### Chapter IX · Molecules That Heal

| Field | Detail |
|---|---|
| Material unlocked | Medicine |
| Colony crisis and constraint | A colonist has an infected wound. The Synthesizer must make a molecule that stops the bacteria without harming human cells, then stay ahead as the bacteria adapt. |
| Historical figures and stakes | Edward Stone (willow bark, 1763) · Alexander Fleming (the mouldy dish, 1928) · Howard Florey, Ernst Chain and Norman Heatley (made penicillin usable, with improvised vessels) · Dorothy Crowfoot Hodgkin (solved penicillin, vitamin B12 and insulin by X-ray crystallography while managing severe arthritis; Nobel 1964) · Gertrude Elion (rational drug design without a PhD; Nobel 1988) |
| Stack links | Build the Suit: wave interference (Young, Ch III). Keep It Alive: evolution under selection pressure; enzymes. |

#### Lessons (files)

| File | Lesson | The question Avram feels | What he derives | Toy |
|---|---|---|---|---|
| IX.1 | Willow Bark | How do you find the one useful molecule in a plant full of thousands? | Extraction and purification by solubility; the dose makes the poison (principle only) | EXTRACTOR |
| IX.2 | Lock and Key | How does a drug find one target among millions of molecules? | Shape fit and intermolecular forces | DOCKING BAY |
| IX.3 | Seeing With X-rays | How do you see a molecule too small for any microscope? | X-ray diffraction as wave interference | DIFFRACTION DECODER |
| IX.4 | Designing on Purpose | Can you build a molecule that fools an enzyme? | Elion's rational design: decoys and selectivity | DECOY DESIGNER |
| IX.5 | The Arms Race (STRETCH) | Why does a drug that worked last year stop working? | Resistance as evolution | ARMS RACE |

#### Signature toys (challenging, failable, direct manipulation)

| Toy | Mission goal that can be failed | Break one rule |
|---|---|---|
| EXTRACTOR | Separate an active compound from plant mush using solvents of different polarity, within a solvent budget. | Make every molecule dissolve everywhere: nothing ever separates (The Sludge wins). |
| DOCKING BAY | Rotate and modify a molecule to fit a bacterial target pocket while avoiding a look-alike human protein. | Make shapes irrelevant: the drug hits everything, including the patient. |
| DIFFRACTION DECODER | Match spot patterns to lattice spacing to reveal a hidden crystal structure, as Hodgkin did. | Turn off interference: the film is a uniform grey blur. |

#### Batch Tests (no multiple choice)

- **Field Hospital Triage:**  choose molecule variants that hit three infections selectively, ranked by fit and side-effect risk.

- **Mutation Race:**  keep a simulated bacterial population in check as it evolves, by modifying the molecule rather than repeating it.

#### Key RECIPE CODE and DEPRECATED cards

**RECIPE CODE:**  Extraction by solubility; Shape fit (lock and key); Induced fit; X-ray diffraction (DEEP CODE: Bragg's law, flagged heavy: trigonometry); Selectivity; Resistance by natural selection.

**DEPRECATED and friends:**  KEPT / FIX: The rigid lock and key (refined to induced fit by Koshland); DEPRECATED: The one-shot magic bullet that works forever.

**STOREROOM seeds:**  HOLO-RECORD: Hodgkin. Closes the Ch VIII plastic cold case (enzymes need a shape they recognise). Safety: no doses, no synthesis routes.

### Finale · The All-Up

| Event | What happens |
|---|---|
| KILL ONE RULE | Switch off one principle (conservation of mass, shell filling, electronegativity, bond angles, entropy, activation barriers, redox) and watch the colony's unlocked materials fail in a cascade. Avram predicts each domino before it falls; three undo tokens and a one-sentence defence. |
| ALL-UP SYNTHESIS | An all-chapters checkride (Kitchen Bench → Foundry → Refinery → Kiln / Reactor) that rebuilds a field hospital from rock, air and seawater. |
| UNFINISHED BLUEPRINTS | All marked BONUS: room-temperature superconductors, cheap nitrogen fixation without huge pressure, turning carbon dioxide back into fuel, plastics that unmake themselves. Avram picks one and stamps his own card. Last frame: STILL OPEN. |
| Closing beat | A Lise Meitner HOLO-RECORD marks where the kitchen ends and the nucleus begins (stack link to Build the Suit Ch VIII). Cass's one full smile. |

## 5. The Lesson Loop, Toys and Batch Tests

| Tab / layer | What it is in Matter Kitchen |
|---|---|
| STORY | 6 to 12 painted comic panels per lesson, 2 to 4 short caption lines each (about 40 words a panel), words in HTML captions, never in images. Panel 1 states the crisis; the last panel pays it off. Lab scenes alternate with warm historical "memory" scenes. |
| TOY | One per lesson: a real goal that can be failed, a constraint, a hidden quantity to work out, a par for stars, a failure that teaches (never a game over), and at least one break-one-rule switch. 2 to 4 missions (M4 is OVERCLOCK, labelled BONUS). Each toy exposes a deterministic test hook. |
| RECIPE CODE | One card per principle, ENCRYPTED until its lesson is done, then decrypted live with a FILE IT animation. LITE (default) and DEEP CODE (real notation, SYMBOL KEY; calculus only here). Tappable symbols, math-tool pop-ups (log and pH, e and ln, ratios, square roots), STACK LINK lines, DEPRECATED cards, strict badge audit (VECTOR only on dipole and polarity cards). |
| Batch Test | One level up from the toy in a new real-world setting, 3 to 5 minutes, multi-variable, scored in stars. Dials, drags, placements, builds and plans; no multiple choice. Recommended from Chapter I onward. |
| BATCH NOTES | Every person or idea as a versioned changelog entry (Chapter III is v3.x): NEW FEATURE, DEPRECATED, ROLLED BACK, WONTFIX, KEPT / FIX, SIDE EFFECT, LEDGER, NEXT. Always ends with the MATERIAL UNLOCKED card. |
| STOREROOM | Half-size thumbnail records under each chapter's lesson cards: DELETED SCENE, RIVALRY FILE, HOLO-RECORD, COLD CASE (closed later, linked both ways), OPEN CASE, MYTH BUSTED, FIELD NOTE. Sealed until the named lesson is done. |

| NON-NEGOTIABLE: TOYS MUST BE CHALLENGING No "drag to the end" toys. Every toy has a lock-in challenge with a real goal, a par and a failure that teaches. Direct drag on the object beats dropdowns. Story, toys and Batch Tests stay calculus-free. |
|---|

### 5.1 Optional shelf for over-hard lessons

If a STRETCH lesson proves too hard in playtesting, it moves to an optional shelf. Proposed name: **SIDE BURNER**  (a back burner you come back to when you are ready).

## 6. CASS ASKS: Checkrides, Splash and Modes

### 6.1 The four-tier ladder

| Tier | Setting | Level | Splash parameter | Draw / pass |
|---|---|---|---|---|
| 1 · Kitchen Bench | Colony kitchen, everyday chemistry | Recognition and application by his own hand (never with the formula handed over) | 100 °C, 1 atm | Draw 5, pass 4 |
| 2 · Foundry | Furnaces, ore and glass | Combine two principles or iterate one | 1,500 °C | Draw 4, pass 3 |
| 3 · Refinery | Pressure vessels, catalysts, quotas; certifies the material (BATCH CERTIFIED) | Creativity plus limits and hidden assumptions | 450 °C, 200 atm | Draw 3, pass 2 |
| 4 · Kiln / Reactor (CLOAKED) | Extreme heat, plasma and the edge of the nucleus | Cass argues back; cross-chapter synthesis | 3,000 °C and up | Draw 3 of 4+, pass 2 |

- Sequential unlock; tier 4 appears as a dashed "?" tile labelled CLOAKED until a perfect tier-3 run.

- Most tier 2 to 4 items draw on at least one earlier chapter and are tagged (for example "Ch II + IV").

- Formats from one engine: Pick Your Tools (the workhorse), Commit Then See, Find the Bug (in Mo Larr's worked solution), Plan the Run (at least twice per pool), rare Multiple Choice (five options with exactly four trap types), and Argue (tier 4).

- Fuel starts at 100; a hint costs 25 and caps that question at half credit. Units are required on every answer. Seeded randomness with a 200-seed sanity check per item. No scratch pad. Typical pool about 30 items (8 / 8 / 8 / 6).

- Calibration matrix (numeric vs conceptual per tier) reported for every chapter; target close to Build the Suit (75 to 82 % numeric on tiers 1 to 3, about two-thirds conceptual on tier 4).

- A per-tier question plan is approved by Gerry before full checkride items are written.

| NON-NEGOTIABLE: NEVER DUMB DOWN; FLAG HEAVY MATH Tier difficulty is never lowered. Items needing heavier math carry heavy: 1 and a one-line note in the source data only (never shown to Avram) and are listed in a Heavy-Math Quick Index in Gerry's review PDFs. Expected hot spots: Avogadro-scale powers of ten (Ch I), pH logarithms (Ch IV), multi-step stoichiometry chains (Ch I and V), Arrhenius and equilibrium exponentials (Ch VI), Faraday chains (Ch VII), Bragg trigonometry (Ch IX, DEEP CODE). |
|---|

### 6.2 The animated tier splash

Before Question 1 of every tier, a pure HTML / Canvas splash of about 2.5 seconds: a flame and pressure gauge climb to the tier's temperature while the glow shifts from dull red to yellow-white (blackbody colour, a stack link to Build the Suit), and the molecules on screen jostle faster in proportion. The Refinery gauge also swings to 200 atm. A visible SKIP → button, tap anywhere, Space, Enter or Esc skips it; reduced-motion settings show one still frame. No video files and no external libraries. Flashes stay below 3 Hz.

### 6.3 Intro and teaser

A teaser video becomes the app intro in the final milestone: a gate poster with WATCH THE TEASER and SKIP TO THE KITCHEN, an in-page theater, a hub WATCH INTRO replay, and a real title-card first frame (1920×1080, under about 50 MB). The intro plays only on a fresh arrival or refresh, never on in-game Back navigation, and is skipped in Professor and Demo modes. Until then, the hub loads directly.

### 6.4 Professor Mode and Demo Mode

- **Professor Mode:**  press and hold the build label for 3 seconds and enter the passcode (lockout 2 / 4 / 8 ... 30 s). Everything opens read-only, including a CONSOLE page that decodes a save code.

- **Demo Mode:**  a visible DEMO MODE button on the hub and a magic link that unlocks read-only Demo Mode, skips the intro and strips the passcode from the address bar.

- **SHOW ANSWERS and PLUG THEM IN**  on every Toy and Batch Test in both modes, read straight from the mission specs.

- Banner offset handled from day one so nothing hides under the mode banner.

| NON-NEGOTIABLE: PASSCODES ARE HASHES ONLY Professor and Demo passcodes exist only as SHA-256 hashes, computed from environment values in a fresh shell and never echoed. No plaintext passcode in chat, files, commits, logs or the repo. A secret grep runs on every release. |
|---|

## 7. Engineering and Quality Plan

### 7.1 Platform

- 100 % static, offline-capable HTML / CSS / JS for iPad Safari first; no build step; Service Worker cache mk-vN bumped together with the visible label build vN on every release.

- Touch targets at least 44 px; zero horizontal overflow at 768×1024, 1024×768, 1180×820 and 1440×900; rem-based fonts starting at 114 %.

- Save model in one localStorage key mk.v1, UI preferences in mk.ui.v1, LITE / DEEP CODE in mk.scmode; portable save code MK1.<payload>.<checksum> with COPY, RESTORE (keeps the best of both, with undo) and SHARE.

- Return links (?from=) and deep links built into the engine from Milestone 1, not retrofitted.

### 7.2 Offline formula typesetting: KaTeX and mhchem

- KaTeX pinned to one version and vendored into assets/vendor/katex/ with its complete fonts folder, auto-render and the mhchem extension; every file precached by the Service Worker. Zero calls to any CDN or font host.

- mhchem is mandatory for every chemical equation, arrow, state symbol, charge and isotope (for example 2H₂ + O₂ → 2H₂O, N₂ + 3H₂ ⇌ 2NH₃, NaCl(s) → Na⁺(aq) + Cl⁻(aq)). Plain text subscripts and arrows are never faked inside formulas.

- One render helper (assets/js/math.js) with display and inline delimiters only (never the dollar sign) and visible error output, so the QA gate catches any bad formula. Story captions keep simple Unicode.

- QA asserts zero formula errors and zero external requests on every page with math, online and again offline after the Service Worker installs.

### 7.3 Python answer-key gate

| NON-NEGOTIABLE: tests/verify_answers.py MUST EXIT 0 Before any milestone ships, a Python script re-computes every numeric answer in checkrides, toy missions, Batch Tests and RECIPE CODE worked examples with SymPy and standard math, from one pinned constants table and one pinned periodic-table file. It checks atom and charge balance of every equation (solving the coefficients independently with a SymPy matrix nullspace), molar masses, mole and stoichiometry chains, limiting reagent and yield, gas laws, dilutions, density and metric conversions, pH, equilibrium and rates; unit dimensions; 200-seed generator draws; and that every distractor is genuinely wrong. A non-zero exit blocks the release. |
|---|

### 7.4 QA, backups and publishing

- Playwright suites at four viewports: zero console and page errors, broken images, bad status codes and overflow; every toy mission won and failed; every checkride item answered right and wrong; splash skip and reduced-motion; mode banners and SHOW ANSWERS; return links; content greps (forbidden copy phrasing, brands, secrets, raw Markdown).

- Every new screen looked at before Gerry sees it; a running "GERRY: PLEASE TEST ON iPAD" checklist for real-device checks.

- Every release built in a clean clone (/workspace/vN-build); verified overlay archive, checksum and manifest saved to the persistent store; art dual-backed-up to the store and a non-main staging branch after every batch.

- Publishing only after Gerry says "publish", through a short CloudAgent run that only applies the verified archive. Clean publishes are reported without branch names or hashes.

### 7.5 Repository and hosting

| Item | Proposal |
|---|---|
| Repo | albucur/matter-kitchen (public) |
| Live URL | albucur.github.io/matter-kitchen/index.html |
| Hosting | GitHub Pages from main, root folder, with a .nojekyll file. Not Vercel. |
| Pushing | Nothing is pushed to main without Gerry's explicit OK. M0 touches no repository. |

## 8. Anchor Text, Copy and Safety Guardrails

### 8.1 Anchor text recommendation

Recommendation: **no single anchor book as the spine.**  The chapter map follows a first-principles path that no one book matches, and a spine book would push the order around. Use Sam Kean's **The Disappearing Spoon**  as the main source for STOREROOM stories (witty, teen-friendly element tales), with Le Couteur and Burreson's **Napoleon's Buttons**  as an optional source for Chapters VIII and IX. All notes and scripts are paraphrased in our own words; nothing is quoted at length, because the repo is public. If a book lives on Gerry's Kindle account, Gerry signs in by hand and no credentials are stored.

| NON-NEGOTIABLE: BONUS LABEL ONLY Extra material carries the BONUS: label (values on a card: BONUS DATA) and nothing else. No other wording about where material comes from appears in the UI, copy or PDFs. With no anchor book, BONUS: marks enrichment beyond the core chapter spine (OVERCLOCK missions, UNFINISHED BLUEPRINTS, side facts such as Bessemer). An automated grep for forbidden phrasing runs in the test suite. |
|---|

| NON-NEGOTIABLE: CHEMICAL SAFETY Matter Kitchen teaches why reactions work, never how to make anything dangerous. No step-by-step procedures, quantities or conditions for explosives, toxic gases, poisons or drugs; no home-experiment instructions with hazardous reagents. Dangerous history (gunpowder, chlorine, nitroglycerine, Haber's wartime work) appears as story and principle only, told calmly, with "never try this" wherever a reader might be tempted. Lye (Ch IV), brine electrolysis (Ch VII) and medicines (Ch IX) stay at the level of principle and energy bookkeeping: no doses, no recipes. |
|---|

| NON-NEGOTIABLE: NO ROTE MEMORISATION No memorising the periodic table, valences, reaction names or naming rules as lists. Every fact answers a question Avram can feel: why is it built that way, where did it come from, what constraint forced it, what came before, and what breaks if you change it. Derive first, name second. |
|---|

### 8.2 Tone and teen safety

- Punchy, witty, dry; at most one joke per panel, and every joke carries a fact or a feeling. Drum, volleyball and game analogies welcome; baby talk never.

- No gore, no weapons aimed at people, no mobs, no nudity; fire and explosions shown controlled, distant or diagrammatic; wartime chemistry with no victims depicted.

- No franchise names, product brands, logos or look-alikes in UI, text, art or file names.

- No text, letters, numbers or readable screens inside any image; art style proposal for M1: "Forge Kitchen" (painted anime / game-cinematic family; warm copper, brass and furnace orange against cobalt flame and sea light; molecules as glowing ball-and-cloud forms).

## 9. Open Questions for Gerry (reply by number)

Each question has a recommendation and a default. If Gerry does not answer a question, the default is used and logged.

| No. | Question | Recommended default |
|---|---|---|
| 1 | Keep the stranded-colony Matter Synthesizer at Saltmarsh Landing as the hub artifact? | Yes. It gives every chapter a real need and a visible payoff on the shelf and status board. |
| 2 | Ghost guide: Antoine Lavoisier or Dorothy Hodgkin? | Lavoisier, entering in Ch IV.5 to defend his word "oxygen" and conceding to the evidence; Hodgkin stays the human star of Ch IX. |
| 3 | Anchor book: none, The Disappearing Spoon, or another? | None as a spine; The Disappearing Spoon for STOREROOM stories (Napoleon's Buttons optional for Ch VIII and IX). BONUS: marks enrichment beyond the core spine. |
| 4 | Nine chapters as proposed, or merge VII (Electron Traffic) and VIII (Long Chains)? | Keep nine chapters plus the Finale. Redox and carbon chemistry are different toolkits, and each earns its own material. |
| 5 | Tier names Kitchen Bench → Foundry → Refinery → Kiln / Reactor, or another ladder? | Keep them, with the splash temperatures 100 °C · 1,500 °C · 450 °C at 200 atm · 3,000 °C and up. |
| 6 | How far into the nucleus (fission, isotopes) should Matter Kitchen go, given Build the Suit Ch VIII? | Isotope notation and stack links only, plus STOREROOM records (Lise Meitner) and the cloaked tier-4 edge; no nuclear lessons. |
| 7 | Repo slug and visibility: albucur/matter-kitchen, public, on GitHub Pages? | Yes: albucur/matter-kitchen, public, GitHub Pages from main (not Vercel). |
| 8 | Should Chapter I have Batch Tests? | Yes, from Chapter I onward (three are proposed), so there is no later retrofit debt. |
| 9 | Lesson scope: 5 lessons per chapter (45 total) with one STRETCH each? | Yes. STRETCH lessons stay required unless playtesting moves them to the SIDE BURNER shelf. |
| 10 | Placement changes: moles and gases in Ch I, acids / bases / pH in Ch IV, spectra opening Ch II? | Approve as proposed. |
| 11 | Cast names: Cass, Mo Larr, Baron Rust, Flashpoint, Count Equilibrium, The Sludge, Cubey? | Approve as proposed; any name can be swapped before the model sheets in M1. |
| 12 | Avram's canonical reference images: reuse the two Build the Suit canonicals (arena drums and bunk stretch)? | Yes, reuse both, copied into this repo's refs/ folder in M1; Avram's face is never drawn from words. |
| 13 | Art direction: start M1 with a "Forge Kitchen" style swatch for Gerry's OK? | Yes: one swatch first, warm / cool contrast, nothing drawn before approval. |
| 14 | Name for the optional shelf of over-hard lessons? | SIDE BURNER. |
| 15 | Haber's wartime work: one calm caption in VI.5 plus one STOREROOM record? | Yes: factual and calm, never graphic, no victims depicted. |
| 16 | Show the DEMO MODE button on the hub from v1? | Yes; one constant hides it later if wanted. |

## 10. What Happens After Approval

| Milestone | Delivers | Gate |
|---|---|---|
| M1 · Engine + Chapter I | Style swatch (approved first), cast model sheets, hub, core engine (Story, Toy, RECIPE CODE, CASS ASKS, Professor and Demo modes, save code, Service Worker, KaTeX and mhchem, answer-key gate), then Chapter I script, art, lessons, toys, Batch Tests and checkride (plan approved first). | Script approval → art backups → QA at 4 viewports and screenshot review → staged preview → Gerry says publish. Live v1. |
| M2 to M9 · Chapters II to IX | One full chapter per milestone: script and checkride plan, art with dual backups, build, full QA, staged preview. | Gerry approves the script and plan, then says publish. Never half a chapter live. |
| Final · Finale and polish | KILL ONE RULE, ALL-UP SYNTHESIS, UNFINISHED BLUEPRINTS, teaser and intro, Demo link check, master and tier-grouped review PDFs. | Gerry reviews PDFs and video, then says publish. |

| STOP POINT This proposal is the whole of Milestone 0. No chapter content, code, art or repository changes happen until Gerry approves it or replies to the questions above by number. |
|---|
