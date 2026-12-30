# Matter Kitchen · Master Course Script and Art Plan

Review draft · December 24, 2026 (ET) · For Alex Bucur

# At a glance

**What this is.** The full script and art plan for nine Batches and the Finale, ready for your review. Nothing in the app has changed.

| | Count |
|---|---|
| Batches | 9, plus the Finale |
| Bench Files | 45, plus 3 Grand Batch parts |
| Storeroom dossiers | 49 |
| Bench Runs | 48 |
| Apparatus diagrams | 9 |
| Visuals cut or redesigned | 6 |
| Specimen Shelf cards | 233 |
| Art assets | 1,039 (59 of them molecule models drawn by code) |

**Calls worth your attention**

- **Biggest risk:** the art tool may not make the wide banner or the full page at exact shape and size. Untested; a slot proof comes first. No cropping either way.
- **Molecules are drawn by code,** because image generators get bonds and angles wrong.
- **Cut:** solar-system atoms, live molten-glass and pouring spectacle, free molecular dynamics, spinning protein ribbons, a collapsing-world animation.
- **The word the app never shows:** "lesson". The screen says BENCH FILES, and a gate blocks it with other school words.
- **Batch IX is the heaviest.**
- **Seven decisions** are listed on the last pages, each with a default.


# Section 1 · Course Canon

## 1.1 What this document is

The full working script for Matter Kitchen: nine Batches and the Finale, the true stories behind them, every interactive piece with a build or cut call, and every picture to be made. It is a plan for review. No app file has been changed.

The test for every page: **would this serve a bright 14-year-old who has no chemistry lab?** He should see the glassware, hear the question, predict, touch something that can prove him wrong, and only then get the name.

## 1.2 The world

{NAME} (default **Avi**) works in **The Kitchen**, a stranded colony's bench at Saltmarsh Landing, with rock, air, seawater and the Matter Synthesizer. Each Batch starts with a colony need and ends with a material unlocked on the shelf. Five colony gauges stay on the home screen: WATER, FOOD, SHELTER, POWER, HEALTH.

Every Bench File runs the same loop: **puzzle → guess → Bench Run → the idea, named last → Recipe Card filed → Batch Test**.

## 1.3 Visual identity: Swatch C, Apothecary Brass and Midnight Teal

| Role | Colour | Hex |
|---|---|---|
| Void (behind the frame) | <span class="sw" style="background:#060E11"></span> Void | #060E11 |
| Screen | <span class="sw" style="background:#0B181E"></span> Screen | #0B181E |
| Bench panel | <span class="sw" style="background:#12242C"></span> Panel | #12242C |
| Raised surface | <span class="sw" style="background:#1A323D"></span> Raised | #1A323D |
| Hairline | <span class="sw" style="background:#2B4956"></span> Hairline | #2B4956 |
| Primary action, burnished brass | <span class="sw" style="background:#E5A93B"></span> Brass | #E5A93B |
| Go ring and prompts only | <span class="sw" style="background:#F27430"></span> Flame | #F27430 |
| Seals and stamps | <span class="sw" style="background:#E2C275"></span> Stamp gold | #E2C275 |
| Cass only | <span class="sw" style="background:#5AA2E8"></span> Steel blue | #5AA2E8 |
| Specimens | <span class="sw" style="background:#4FD1B5"></span> Verdigris | #4FD1B5 |
| Recipe and notebook cards | <span class="sw" style="background:#F3ECE0"></span> Parchment | #F3ECE0 |
| Text | <span class="sw" style="background:#ECF2F0"></span> Text | #ECF2F0 |
| Dim text | <span class="sw" style="background:#99B3B8"></span> Dim | #99B3B8 |

Look: tactile and real. Glass that refracts, brass with wear, stone benches, honest flame. **Nothing cartoonish. If a visual cannot be made right, it is not used.** Type is Barlow Semi Condensed with IBM Plex Mono for readouts. **No text below 16 px anywhere**, including axis labels, subscripts in diagrams and badges; an automated gate checks it.

Frame: fixed 1180 × 820 iPad landscape, no page scroll; 64 px top bar, 640 px art column, scrolling text column, 64 px Bench Instructions bar with the Go ring.

## 1.4 Naming Bible (player-facing)

| Thing | On screen |
|---|---|
| Home | THE KITCHEN |
| Chapters | BATCHES (Batch I to IX) |
| Chapter parts | BENCH FILES and STEPS (for example BENCH FILE I.1 · THE SEALED SCALE) |
| Intro | FIRST LIGHT |
| Interactive experiments | BENCH RUNS (their goals are ORDERS) |
| Short problem, never multiple choice | BATCH TEST |
| Batch exam | ACID TEST · CASS ASKS |
| Exam tiers | Kitchen Bench → Foundry → Refinery → Kiln / Reactor |
| Rules and equations | RECIPE CODE, RECIPE CARD, CARD FILED (Lite Code, Deep Code, Symbol Key) |
| Units and symbols | MEASURES & SYMBOLS |
| Live diagrams | APPARATUS |
| Records and mysteries | STOREROOM, COLD CASES |
| Molecules, substances, glassware | SPECIMEN SHELF |
| Notebook | {NAME}'S LAB NOTEBOOK (default AVI'S LAB NOTEBOOK) |
| Extras | SIDE BURNER (BONUS: marks extra material) |
| Remove-one-condition switch | LEAVE ONE OUT |
| Step bar | BENCH INSTRUCTIONS + Go ring |
| Reward | MATERIAL UNLOCKED |
| Finale | THE GRAND BATCH: THE BLANK RUN, THE FINAL ACID TEST, STILL ON THE BENCH |

**Forbidden on any player-facing surface (automated gate).** The gate scans rendered text, button and tab labels, image alt text, aria labels, tooltips and printed exports, case-insensitive, whole words:

- School words: lesson, lessons, homework, quiz, worksheet, curriculum, grade.
- Carry-overs: checkride, flight certified, all-up, mission, sortie, pre-flight, cockpit, liftoff, launch, blueprint, Nostos, Main Deck, law decrypted.
- Name: Avram (the app says {NAME}).

"Orbital" (the chemistry word), "upgrade" and "degrade" do not trip a whole-word match. Internal code identifiers and planning documents are not scanned. Chapter I still carries some old wording (for example its Signal Balloon uses "launch"); the move into the new frame fixes it.

## 1.5 Characters

| Character | Role and rules |
|---|---|
| **{NAME} / Avi**, about 14 | The player. Ice hockey first, then drums and volleyball; video games fine, no brand names. **Only Avi has blue streaks.** Face only from the canonical reference images, never from words. Name is the player's to change. |
| **Cass**, about 17 | Colony quartermaster and examiner. Dry, exact, teen peer, never romantic. Singed apron, goggles up; examiner look (glasses low, hair pinned, clipboard) only on the Acid Test. A rare half-smile per Batch, one full smile at the very end. "Balanced equation or it didn't happen." |
| **Mo Larr**, about 19 | Helper who labels everything and mixes up moles with grams. His mistakes make real, visible trouble; sometimes he is right. Never mocked cruelly. |
| **Lavoisier hologram** | Enters in Bench File IV.5. Speaks only what can be defended historically, marked as a reconstruction. |
| **Dorothy Hodgkin record** | Leads the seeing-molecules story in Batch IX. Historical sheet only. |
| **Cubey** | One hidden salt crystal per Batch. Recommended redraw: a perfect real halite cube with a tiny brass mark, no cartoon eyes. |
| Troublemakers | Baron Rust (oxidation), Flashpoint (runaway speed), Count Equilibrium (push-back), The Sludge (mixing). Recommended: keep the names, show them only as real effects (rust bloom, flame front, tipping balance, silt), never as cartoon villains. |

**Voice (Alex Mentor Voice).** Open with a puzzle. Let {NAME} guess before the answer. Test the easy answer until it breaks, then let him mend it. No memorised lists. Short beats, dry wit, one joke a panel. End on an open question.

**Safety.** Principle only for anything hazardous: no procedures, amounts or home conditions. "Never try this" where tempting. All reactions of that kind happen inside the Synthesizer screen.

## 1.6 Exact-slot, zero-crop art

| Slot | File size (2×) | Shown at | Ratio |
|---|---|---|---|
| Batch opening and closing page | 2360 × 1384 | 1180 × 692 | 1.705 : 1 |
| Wide Batch banner | 2280 × 480 | 1140 × 240 | 4.75 : 1 |
| Story panel, standard | 1280 × 960 | 640 × 480 | 4 : 3 |
| Story panel, wide | 1280 × 720 | 640 × 360 | 16 : 9 |
| Bench File thumbnail and Acid Test tile | 480 × 360 | 240 × 180 | 4 : 3 |
| Storeroom thumbnail | 400 × 300 | 200 × 150 | 4 : 3 |
| Specimen Shelf card | 600 × 600 | 300 × 300 | 1 : 1 |

Each picture is composed for its own slot. No sheet slicing, no cropping, no stretching. Words are never painted into art; labels are live text on top.

**One production risk to settle early.** The image tool may not produce the 4.75 : 1 banner or the 1.705 : 1 page natively, or at full pixel size. That is untested. The first art step is a slot proof. If it fails, the choices are: build the banner as a composition of separately made whole elements on an exact-size canvas (recommended), or change the slot to a ratio the tool does produce. Cropping is not one of the choices.


# Section 2 · The Ladder and the Cold Cases

Core = expected in a solid 9th to 10th year high-school chemistry course. Upper = advanced or final-year extension. Signature = our first-principles material that earns the idea rather than announcing it. (These labels are for review only and never appear in the app.)

## 2.1 The ladder

| Batch | Material unlocked | Core | Upper | Signature |
|---|---|---|---|---|
| I What Is Stuff? | Clean water and salt | Conservation of mass, mixtures and compounds, separation, definite and multiple proportions, mole, gas laws | Molecular speeds | The sealed scale; counting by weighing |
| II The Outer Shell | The Element Map | Protons, neutrons, electrons, isotopes, average atomic mass, periodic law, shells and valence, ions, trends | Photon energy, ionisation energies, subshells | Deriving the table from light, gaps and proton count |
| III Sticking Together | Glass | Electronegativity, three bond types, Lewis structures, formulas and names, balancing | Lattice energy, bond-energy sums, resonance, formal charge | Glass by flux; structure predicts behaviour |
| IV Shape Is Everything | Soap | VSEPR, polarity, intermolecular forces, heating curves, molarity, electrolytes, precipitation | Net ionic equations, colligative properties, vapour pressure | Two-faced molecules; closing the rink-salt case |
| V Downhill | Iron and steel | Stoichiometry, limiting reagent, percent yield, enthalpy, calorimetry, Hess's law | Entropy, Gibbs free energy | The smelting crossover line |
| VI Speed Limits | Ammonia and fertiliser | Collision theory, activation energy, catalysts, reversible reactions, Le Chatelier | Rate laws, Arrhenius, K, ICE tables, Ksp | Haber-Bosch as a bargain between speed and yield |
| VII Acids and Bases | Skin-safe soap and kitchen ferments | Acid and base models, pH, neutralisation, strong and weak | pOH, Ka, Kb, buffers, titration curves | Why soap must not bite; yeast as a chemist |
| VIII Electron Traffic | Batteries and hull protection | Redox, oxidation states, activity series, galvanic cells, electrolysis | Standard potentials, Faraday's law, cell free energy | Sacrificial anodes |
| IX Long Chains and Molecules That Heal | Fibres and medicine | Carbon bonding, isomers, functional groups, polymers | Extraction and partition, molecular recognition, crystallography | The end of "life force"; designing a molecule on purpose |
| Finale | Field hospital | All of the above | All of the above | The Blank Run |

**Deliberately outside the course:** nuclear fission and decay (the sister physics app owns the nucleus), quantum mechanics beyond shells and subshells, organic reaction mechanisms in depth. They appear only as STOREROOM pointers.

**Mathematics:** ratios, powers of ten, logarithms (pH, Arrhenius) and rearranging equations. No calculus is needed to pass anything.

## 2.2 Cold Case map

A Cold Case is a question opened early and left itching until the chemistry can answer it.

| Cold Case | Opened | Closed | The answer in one line |
|---|---|---|---|
| Where did the phlogiston go, and why doesn't wood burn on the shelf? | I.1 | V.4 (why downhill), VI.2 (why it needs a push) | Favoured is not the same as fast. |
| Why does salt melt the rink steps? | I.2 | IV.4 | Dissolved particles lower the freezing point. |
| Dalton wrote water as HO. Why was he wrong? | I.3 | I.5 | Equal gas volumes reveal two hydrogens per oxygen. |
| Why are the atomic masses not whole numbers? | I.4 | II.1 | Each element is a weighted mix of isotopes. |
| Mo packed equal masses of iron and carbon. What was left over? | I.4 | V.1 | Reactions count particles; one runs out first. |
| Why does argon sit before potassium though it is heavier? | II.2 | II.3 | Order is by proton number. |
| Why will the gas in the sealed lamp react with nothing? | II.4 | III.1 | A full outer shell leaves nothing to gain. |
| Why can iron be 2+ or 3+? | II.5 | VIII.1 | Close-lying subshells allow more than one stable loss. |
| Why does ice float on the colony tank? | III.5 | IV.2 | Hydrogen bonds hold ice in an open frame. |
| Why does gold stay bright while the nails rust? | III.3 | VIII.2 | Gold holds its electrons harder than oxygen can take them. |
| Why does seawater soap leave grey scum? | IV.4 | IV.5 | Calcium and magnesium precipitate the soap. |
| Why did the first colony soap sting? | IV.5 | VII.2 | Unreacted strong base. |
| Ammonia is downhill at room temperature. Why is there none? | V.5 | VI.1 to VI.2 | The nitrogen triple bond makes a huge barrier. |
| Why doesn't a gulp of sour drink turn your blood sour? | VI.4 | VII.4 | The blood is buffered. |
| Why did the copper nail kill the iron one beside it? | VII.5 | VIII.3 | Two metals plus seawater make a cell. |
| Why do old rubber gloves crack? | VIII.1 | IX.3 | Oxidation cuts and cross-links the long chains. |
| Why do germs stop fearing last year's medicine? | IX.4 | Finale | Survivors breed; chemistry and evolution meet. |
| Bacteria fix nitrogen gently. How? | VI.5 | Still open | STILL ON THE BENCH. |

Existing Chapter I note: its phlogiston record says "closed in Chapter V" and its rink record says "IV.3". Both labels change to match this map.


# Section 3 · Master Script

Each Batch: overview, five Bench Files, then the Acid Test. In each file, "Flow" is the order of steps on screen; the Recipe Card is filed only after {NAME} has done the thinking. Batch Tests are never multiple choice. Story panel counts are in Section 6.

## Batch I · What Is Stuff?

<div class="overview">

**Unlocks:** clean water and salt (WATER turns green). **Arc:** the rain tank split overnight; there is one copper pot, one fire, the sea and six hours of daylight. **Ladder:** Core, with a stretch into gas behaviour. **Status:** built. The chemistry spine stays; labels, name, frame and art are upgraded.
**Cold Cases opened:** phlogiston, rink salt, HO water, fractional atomic masses, Mo's equal-mass mistake. **Closed here:** HO water.

</div>

### Bench File I.1 · The Sealed Scale

**Opening puzzle:** A log burns to a handful of ash. Where did the rest go? Before you answer: why does a rusty hook weigh *more*?

**Ideas and equations:** mass is conserved in a sealed system, $m_{\text{before}} = m_{\text{after}}$; burning and rusting trade atoms with the air. $\ce{2Mg + O2 -> 2MgO}$, $\ce{4Fe + 3O2 -> 2Fe2O3}$.

**Ice hockey:** the puck that vanishes behind the net is not gone; check where you cannot see. Smoke is behind the net.

**Flow:** (1) Cracked tank, ledger demands balance. (2) {NAME} claims burning destroys mass. (3) Mo's heavier iron hook breaks that claim. (4) Lavoisier seals the jar. (5) {NAME} predicts open against sealed in the Bench Run. (6) Weigh the smoke. (7) File the law.

**Recipe Cards:** *Lite:* sealed system, same mass. *Deep:* atoms are rearranged, not made; the energy-mass change in chemistry is far too small to weigh. Retired cards: four elements, phlogiston.

**Batch Test · The Leaky Ledger:** a four-step lab ledger is 14.0 g light. Drag stoppers to the steps that were sealed, find the leak (baking soda with vinegar, open), enter the gas mass and the 26.7 g of baking soda: $\ce{NaHCO3 + CH3COOH -> CH3COONa + H2O + CO2}$.

### Bench File I.2 · Seawater Is a Crowd

**Opening puzzle:** Mo filters seawater through cloth and tastes it. Still salty. What could be smaller than the holes, and what else makes salt and water different?

**Ideas and equations:** mixture against compound; separate by a property the parts do not share. Salt is about $w \approx 0.035$ of seawater by mass. Distilling costs $Q = mc\,\Delta T + mL_v$.

**Ice hockey:** good rink ice starts from purified water; dissolved minerals make cloudy, soft ice. The cleanest sheet in the league begins at a still.

**Flow:** (1) Filter fails. (2) Particles, not grit. (3) Boiling points 100 °C and 1,465 °C. (4) Lavoisier's 101-day sealed boil: the "earth" was dissolved glass. (5) Price the steam: about 2.6 MJ a litre. (6) Still and pan run. (7) Cubey hides in the salt pan.

**Recipe Cards:** *Lite:* mixtures come apart by physical differences. *Deep:* distillation, crystallisation, filtering, and why latent heat dominates the fuel bill. Density $\rho = m/V$.

**Batch Test · Sundown Ration:** water for 12 colonists at 3.0 L each: plan pots and driftwood (36 L needs about 93 MJ, about 25 kg of wood; about 1.3 kg of salt comes free).

### Bench File I.3 · Fixed Ratios

**Opening puzzle:** Mo throws lots of iron at a little sulfur. He gets iron sulfide and a heap of leftover iron. Why won't the sulfur take more?

**Ideas and equations:** definite proportions; multiple proportions; Dalton's atoms. $\ce{Fe + S -> FeS}$; in water $m_O : m_H = 7.94 : 1$; oxygen per gram of carbon in $\ce{CO2}$ is exactly twice that in $\ce{CO}$.

**Ice hockey:** a line change swaps a fixed set: you cannot send on two and a half skaters. Atoms join in whole players.
**Drums:** a time signature fixes how many beats fill a bar, however loud you play.

**Flow:** (1) The leftover heap. (2) Predict the next leftover. (3) Proust against Berthollet. (4) Ratio Forge. (5) Whole atoms force whole ratios. (6) Dalton's triumph, and his mistake planted: HO.

**Recipe Cards:** *Lite:* a compound has one recipe. *Deep:* definite and multiple proportions from atoms; where Dalton guessed. "Never try this": heating iron with sulfur gives off a toxic gas; screen only.

**Batch Test · Glaze Lab:** two copper glazes, red and black, from 10.0 g copper taking 1.26 g and 2.52 g of oxygen. Build $\ce{Cu2O}$ and $\ce{CuO}$; give the oxygen for 25.0 g copper as black glaze (6.29 g).

### Bench File I.4 · Counting by Weighing

**Opening puzzle:** A recipe needs one atom of carbon for every atom of iron, and you cannot see either. How do you count them?

**Ideas and equations:** $n = \dfrac{m}{M}$, $N = nN_A$ with $N_A = 6.02214076\times10^{23}\ \text{mol}^{-1}$; $M(\ce{CO2}) = 44.009\ \text{g/mol}$.

**Ice hockey:** the equipment manager never counts pucks; at 170 g each, a 17 kg load is 100 pucks.

**Flow:** (1) Mo packs equal masses. (2) The puck bucket. (3) Relative atomic masses as "one scoop of each". (4) The mole as a crate size. (5) Mole Counter. (6) Note that the masses are oddly not whole numbers: a new Cold Case.

**Recipe Cards:** *Lite:* weigh to count. *Deep:* molar mass, Avogadro constant, the 2019 definition.

**Batch Test · Cargo Manifest:** a 50.0 kg boat load must hold equal numbers of iron and carbon atoms. Find the bad line in Mo's manifest and set the masses (41.15 kg iron, 8.85 kg carbon).

### Bench File I.5 · Air Has Weight (stretch)

**Opening puzzle:** How much does the air inside an ice rink weigh? Guess first.

**Ideas and equations:** $PV = nRT$ with kelvin; Boyle $P_1V_1=P_2V_2$; Charles $V_1/T_1 = V_2/T_2$; equal volumes hold equal numbers; $v_{\text{rms}}=\sqrt{3RT/M}$.

**Ice hockey:** a rink 61 m by 26 m by 10 m holds about 20 tonnes of air. Pressure is pucks hitting the boards.
**Volleyball:** a ball left in a cold car goes soft: nothing leaked.

**Flow:** (1) Guess the rink air. (2) Squeeze and heat. (3) Why the gas type barely matters. (4) Avogadro, ignored for fifty years. (5) Fix Dalton: water is $\ce{H2O}$, from $\ce{2H2 + O2 -> 2H2O}$ volumes. (6) Balloon Bench. (7) MATERIAL UNLOCKED.

**Recipe Cards:** *Lite:* one law ties pressure, volume, amount and temperature. *Deep:* where the ideal law fails; molecular speed.

**Batch Test · Signal Balloon:** raise a 3.0 kg beacon with air at 100 °C inside and 15 °C outside. Choose the envelope (at least 10.75 m³).

### Acid Test I · Cass asks

| Tier | Draw | What it demands |
|---|---|---|
| Kitchen Bench | 8 | Conservation, mixture or compound, one-step $n=m/M$, units required. |
| Foundry | 8 | Predict leftovers from fixed ratios; distillation energy; catch Mo's ledger bug. |
| Refinery | 8 | Chains: mass to moles to mass; gas volume at a new temperature. Pass stamps BATCH SEALED. |
| Kiln / Reactor | 6 | Hidden until a perfect Refinery: deduce a formula from gas volumes; argue with a flawed Berthollet claim using data. |

## Batch II · The Outer Shell

<div class="overview">

**Unlocks:** the Element Map. **Arc:** the survey crew brings back rocks nobody can name; a shelter needs the right ones. **Ladder:** Core atomic structure and periodicity; Upper ionisation energies and subshells.
**Opens:** argon before potassium, the unreactive lamp gas, iron's two charges. **Closes:** fractional atomic masses, argon and potassium.

</div>

### Bench File II.1 · Same Name, Different Weight

**Opening puzzle:** Your map says chlorine weighs 35.45. No chlorine atom anywhere weighs 35.45. How can both be true?

**Ideas and equations:** proton number $Z$ names the element; mass number $A = Z + N$; isotopes; $\ce{^{35}_{17}Cl}$, $\ce{^{37}_{17}Cl}$; weighted average $\bar{A} = \sum f_i m_i = 0.7576(34.969)+0.2424(36.966) = 35.45$.

**Ice hockey:** a team's average jersey number belongs to nobody on the ice.

**Flow:** (1) The impossible 35.45. (2) Build atoms from three parts and see which change the name, the charge or only the weight. (3) Aston's two neons. (4) Isotope Sorter: find the abundances. (5) File the average. Nuclear changes are left to the sister physics app.

**Recipe Cards:** *Lite:* protons name it, neutrons weigh it, electrons do the chemistry. *Deep:* weighted average; why isotopes behave alike chemically.

**Batch Test · Two Coppers:** copper is 63.55 with isotopes of 62.93 and 64.93. Set two sliders to the abundances that balance the reading (about 69% and 31%) and say in one line which atom count changes.

### Bench File II.2 · Fingerprints of Light

**Opening puzzle:** A pinch of seawater salt turns a flame yellow. A grain from the rocks turns it violet. Can light tell you what a thing is made of, from across the room, or across 150 million km?

**Ideas and equations:** electrons sit at set energies; a jump emits one colour, $E = h\nu = \dfrac{hc}{\lambda}$; sodium at 589 nm is about $3.37\times10^{-19}$ J per photon; absorption lines match emission lines.

**Ice hockey:** arena lamps of different types light the same white sheet, yet through a grating each shows its own set of lines.
**Drums:** a drum rings at its own pitches; an atom "rings" in its own colours.

**Flow:** (1) Two flames. (2) Spread the light. (3) Lines, not a rainbow. (4) Why only certain lines: a ladder, not a ramp. (5) Name an unknown rock by its lines. (6) Helium, found in the Sun first. (7) The survey's first two columns appear, including an argon puzzle.

**Recipe Cards:** *Lite:* every element has its own lines. *Deep:* photon energy, energy levels, absorption against emission.

**Batch Test · Rock Without a Name:** an unknown spectrum is a blend. Drag reference line sets over it until every line is accounted for, then give the energy of the strongest line.

### Bench File II.3 · The Gaps That Spoke

**Opening puzzle:** You have cards for the known elements. Sort them by weight and the families almost line up, then break. Do you bend the facts, or leave a hole?

**Ideas and equations:** periodic law; group behaviour; predict by neighbours, $x_{\text{gap}} \approx \tfrac{1}{4}(x_{\text{above}}+x_{\text{below}}+x_{\text{left}}+x_{\text{right}})$ as a first guess; Moseley's $\sqrt{\nu} \propto (Z-1)$.

**Ice hockey:** a draft board with an empty slot: you know the position and roughly what the player must do before you know his name.

**Flow:** (1) Sort cards. (2) The break. (3) {NAME} leaves a gap and predicts. (4) Gallium arrives and Mendeleev corrects the discoverer. (5) Argon and potassium still refuse. (6) Moseley reads proton number by X-ray and the order snaps right.

**Recipe Cards:** *Lite:* order by proton number; columns behave alike. *Deep:* Mendeleev's predictions against reality; Moseley's line.

**Batch Test · Predict the Missing One:** given four neighbours, set density, melting behaviour and oxide formula for the gap; the reveal shows germanium.

### Bench File II.4 · Shell Stacker

**Opening puzzle:** Why does element 3 react like element 11, and element 2 like nothing at all?

**Ideas and equations:** shells hold up to $2n^2$; filling order 2, 8, 8, 2 for the first 20 (with subshells $s, p$ as the reason the third row stops at 8); valence electrons decide behaviour; ions $\ce{Na+}$, $\ce{Mg^2+}$, $\ce{Cl-}$, $\ce{O^2-}$.

**Ice hockey:** the bench fills before the next bench opens, and only the players on the ice (the outer ones) make contact.

**Flow:** (1) The pattern of charges. (2) Stack electrons. (3) A full outer shell goes quiet. (4) Predict ion charges. (5) Feel where the simple 2, 8, 8 rule stops, and why $2n^2$ is not the whole story. (6) The lamp gas that will not react.

**Recipe Cards:** *Lite:* atoms lose, gain or share to reach a settled outer shell. *Deep:* subshells, where the "eight" rule breaks.

**Batch Test · Ion Forecast:** for five unfamiliar elements, drag electrons off or on, then pair two ions into a neutral salt and write its formula.

### Bench File II.5 · Size and Greed

**Opening puzzle:** Sodium has more electrons than lithium. Is its outer one held more tightly, or less? Now go sideways across the row. Which way does the atom shrink, and why would *adding* electrons make it smaller?

**Ideas and equations:** nuclear pull against distance and shielding, $F \propto \dfrac{Z_{\text{eff}}}{r^2}$ (a guide, not a full model); atomic radius, ionisation energy, electronegativity trends; successive ionisation energies reveal shells.

**Ice hockey:** a tether from the faceoff dot: the longer the rope and the more bodies in between, the easier to pull a skater away.
**Volleyball:** a full rotation: a new player coming on changes how the rest stand.

**Flow:** (1) Guess the trend. (2) Measure radii. (3) Pull electrons one at a time and hit the sudden wall. (4) Name the shell from the wall. (5) Derive the whole map's shape. (6) Iron offers two charges: Cold Case. (7) MATERIAL UNLOCKED.

**Recipe Cards:** *Lite:* left and low gives electrons; right and high takes them. *Deep:* effective charge, ionisation jumps, exceptions.

**Batch Test · Mystery Jumps:** a list of five ionisation energies has one great jump. Place the element in its column and predict its chloride.

### Acid Test II · Cass asks

| Tier | Draw | What it demands |
|---|---|---|
| Kitchen Bench | 8 | Count protons, neutrons, electrons, ions; read a position from shells. |
| Foundry | 8 | Average mass both directions; identify from a line spectrum; photon energy with units. |
| Refinery | 8 | Predict an unseen element's ion and formula from trends, with a reason. |
| Kiln / Reactor | 6 | Ionisation-energy detective work; defend Mendeleev's swap of two elements to a sceptic. |

## Batch III · Sticking Together

<div class="overview">

**Unlocks:** glass. **Arc:** jars break, the water store needs vessels, and the beach is all sand. **Ladder:** Core bonding, formulas and balancing; Upper lattice and bond energies. **Opens:** bright gold, floating ice (in III.5). **Closes:** the unreactive lamp gas.

</div>

### Bench File III.1 · The Tug-of-War

**Opening puzzle:** Two atoms meet and both want electrons. Who wins, and what if neither is strong enough to win outright?

**Ideas and equations:** electronegativity difference $\Delta\chi$ slides from shared (covalent) to transferred (ionic); $\ce{H2}$, $\ce{HCl}$, $\ce{NaCl}$; bonding lowers energy; noble gases have no reason to join.

**Ice hockey:** two players on one puck: an even battle shares it, a mismatch takes it.

**Flow:** (1) The quiet lamp gas, answered. (2) Pull with two atoms of your choice. (3) Watch electron density lean. (4) Predict the type. (5) The lines between types are not walls. (6) Pauling's scale.

**Recipe Cards:** *Lite:* bond type follows the pull difference. *Deep:* polar bonds, partial charges $\delta^+$ and $\delta^-$, limits of cut-off numbers.

**Batch Test · Rank the Pulls:** order six pairs on a slider from fully shared to fully transferred and justify the two closest.

### Bench File III.2 · Why Salt Cracks

**Opening puzzle:** Tap a salt crystal and it splits flat. Tap copper and it dents. Both are built of tightly held particles. Why the difference?

**Ideas and equations:** ionic lattice, no molecules; formula unit by charge balance, $\ce{Mg^2+}$ with $\ce{Cl-}$ gives $\ce{MgCl2}$; names (sodium chloride, iron(III) oxide, calcium carbonate); lattice energy grows with charge and shrinks with size, $U \propto \dfrac{q_+q_-}{r}$.

**Ice hockey:** a perfectly alternating line of home and away: shove it half a step and like meets like.

**Flow:** (1) The clean split. (2) Build a lattice. (3) Shift one layer. (4) Solid salt does not conduct, melted or dissolved does (screen only). (5) Name compounds from their charges. (6) The Braggs, and the chemist who called the result an affront.

**Recipe Cards:** *Lite:* ionic solids: hard, brittle, conduct only when free to move. *Deep:* charge balance, polyatomic ions, naming rules derived from charge.

**Batch Test · Label the Jars:** Mo's labels are wrong. Rebuild four formulas by snapping ions to zero charge and name each.

### Bench File III.3 · Why Metal Bends

**Opening puzzle:** A copper pot can be hammered into a new shape and still hold water. What kind of glue allows that?

**Ideas and equations:** metal ions in a shared sea of electrons; layers slide without breaking the bond; conduction of heat and charge; alloys block sliding (bronze, steel to come).

**Ice hockey:** a skate blade is steel: hard enough to hold an edge because carbon atoms jam the sliding layers.

**Flow:** (1) Hammer the pot. (2) Slide the layers. (3) Why it shines and conducts. (4) Add foreign atoms and feel it stiffen. (5) Gold on the old coin that never dulls: Cold Case.

**Recipe Cards:** *Lite:* metals: shared electrons, bend and conduct. *Deep:* alloys, band picture in one paragraph.

**Batch Test · Pick the Stock:** choose and justify materials for a ladle handle, a fuse wire and a blade from measured stress and conductivity curves.

### Bench File III.4 · Sand Into Glass

**Opening puzzle:** Sand melts only in a fire hotter than any you have. Yet people made glass thousands of years ago. What did they add?

**Ideas and equations:** silica as a covalent network, $\ce{SiO2}$; Lewis structures and shared pairs; flux breaks some $\ce{Si-O-Si}$ links, $\ce{Na2CO3 + SiO2 -> Na2SiO3 + CO2}$; lime stabilises; glass has order nearby and none far off.

**Ice hockey:** the glass around the rink must flex and take a puck, which is why it is often not ordinary glass at all.
**Drums:** a shell and head ring because the whole connected frame shares the blow.

**Flow:** (1) The fire is not enough. (2) Draw bonds by sharing pairs. (3) Network against molecules. (4) Add soda, watch links break and the melting point drop. (5) Too much soda and the jar dissolves. (6) Add lime. (7) Float it flat.

**Recipe Cards:** *Lite:* flux lowers the melt; lime keeps it from dissolving. *Deep:* network solids, amorphous structure, borosilicate and thermal shock. The furnace is screen only.

**Batch Test · Furnace Order:** set soda and lime to meet a melt limit and a water-resistance limit; balance the flux equation.

### Bench File III.5 · The Bond Ledger

**Opening puzzle:** Burning hydrogen gives out heat. But breaking bonds *costs* energy. So where does the heat come from?

**Ideas and equations:** balance by atom counts, $\ce{C3H8 + 5O2 -> 3CO2 + 4H2O}$; $\Delta H \approx \sum E_{\text{broken}} - \sum E_{\text{made}}$; for $\ce{H2 + Cl2 -> 2HCl}$: $436+243-2(431) = -183$ kJ.

**Ice hockey:** a trade: give up two players, sign two better ones; the net is what counts.
**Volleyball:** every touch must be accounted for before the point is scored.

**Flow:** (1) The paradox. (2) Balance the reaction, never altering formulas. (3) Break, then make, on an energy ledger. (4) Predict exothermic or not. (5) Note ice floats on the tank: open. (6) MATERIAL UNLOCKED.

**Recipe Cards:** *Lite:* balance atoms; heat is the difference between bonds made and broken. *Deep:* average bond energies and why estimates miss.

**Batch Test · Fuel Audit:** balance two fuel equations by dragging coefficients, then rank them by heat released per gram.

### Acid Test III · Cass asks

| Tier | Draw | What it demands |
|---|---|---|
| Kitchen Bench | 8 | Bond type, ion formulas and names, balance simple equations. |
| Foundry | 8 | Lewis structures; match behaviour to structure; find Mo's subscript-changing "fix". |
| Refinery | 8 | Bond-energy estimate with units; design a glass to limits. |
| Kiln / Reactor | 6 | Identify an unknown solid from melt, conduction and solubility; argue which of two structures explains it. |

## Batch IV · Shape Is Everything

<div class="overview">

**Unlocks:** soap. **Arc:** sickness is moving through the colony; water alone will not lift grease, and the steps are iced. **Ladder:** Core shapes, forces and solutions; Upper net ionic equations and colligative properties.
**Opens:** grey scum, stinging soap. **Closes:** floating ice, rink salt, grey scum. **Guest:** the Lavoisier hologram enters in IV.5.

</div>

### Bench File IV.1 · Electron Pairs Push

**Opening puzzle:** Carbon holds four hydrogens. Flat on paper they sit at 90°. Can they do better in space?

**Ideas and equations:** electron pairs repel (VSEPR); linear 180°, trigonal 120°, tetrahedral 109.5°; lone pairs squeeze: $\ce{NH3}$ about 107°, $\ce{H2O}$ about 104.5°.

**Ice hockey:** skaters spreading to cover the zone get as far from each other as the space allows.

**Flow:** (1) The flat drawing. (2) Push balloons of charge apart on a sphere. (3) Read angles. (4) Swap a bond for a lone pair. (5) Predict a new molecule's shape before seeing it.

**Recipe Cards:** *Lite:* pairs get as far apart as they can. *Deep:* electron geometry against molecular shape; limits of VSEPR.

**Batch Test · Shape Call:** build $\ce{CO2}$, $\ce{BF3}$, $\ce{CH4}$, $\ce{NH3}$, $\ce{H2O}$ by setting pairs; predict each angle.

### Bench File IV.2 · The Weird Water Molecule

**Opening puzzle:** Molecules as light as water should be a gas in your kitchen. Why is the sea still there? And why does ice float?

**Ideas and equations:** bond polarity plus shape gives a dipole; London forces, dipole forces, hydrogen bonds; boiling points $\ce{H2S}$ about −60 °C against $\ce{H2O}$ 100 °C; ice density 0.917 g/cm³ against water near 1.00. Heating curve: $q = mc\,\Delta T$ on the slopes, $q = mL$ on the flats, $L_f = 334$ and $L_v = 2257$ J/g.

**Ice hockey:** the ice surface itself: water frozen into an open frame, floating on water if you let it, and resurfaced with hot water because it freezes flatter and clearer.
**Drums:** the off-beat you feel but do not see: weak forces, many of them, carry the groove.

**Flow:** (1) The wrong boiling point. (2) Bent means lopsided charge. (3) Linear water thought experiment. (4) Heat ice to steam and meet the two flat steps. (5) Freeze and watch the frame open. (6) Close the floating-ice case.

**Recipe Cards:** *Lite:* polar, bent, hydrogen-bonded. *Deep:* three intermolecular forces; unified phase changes, vapour pressure and why boiling point drops at height.

**Batch Test · Thaw Budget:** energy to turn 500 g of ice at −10 °C into steam at 100 °C (about 1,515 kJ); drag each segment to its share and name the greediest.

### Bench File IV.3 · Like Dissolves Like

**Opening puzzle:** Salt vanishes in water; grease sits on top, unbothered. "Water dissolves things" is clearly not the rule. What is?

**Ideas and equations:** dissolving as a contest of attractions; hydrated ions $\ce{NaCl(s) -> Na+(aq) + Cl-(aq)}$; molarity $c = n/V$ (5.85 g salt in 500 mL is 0.200 mol/L); electrolytes conduct, sugar water does not.

**Ice hockey:** players stick with those who play their game; the odd one out floats to the boards.

**Flow:** (1) Salt against grease. (2) Water surrounds an ion. (3) Arrhenius and the lamp that lights in salt water. (4) Concentration by dropper and flask. (5) Why polar and non-polar part ways: The Sludge's home.

**Recipe Cards:** *Lite:* like attracts like. *Deep:* molarity, dilution $c_1V_1 = c_2V_2$, strong and weak electrolytes.

**Batch Test · Ward Saline:** prepare 2.0 L at 0.154 mol/L salt (18.0 g) on a virtual balance and flask; say why "about two spoons" will not do.

### Bench File IV.4 · The Crowd Changes the Rules

**Opening puzzle:** It is 6 degrees below zero and the salted steps are wet. The salt brought no heat. So who is melting the ice?

**Ideas and equations:** dissolved particles lower the freezing point and raise the boiling point, $\Delta T_f = i K_f m$ with $K_f = 1.86$ K·kg/mol; 1.0 mol/kg salt gives about −3.7 °C (ideal); precipitation and net ionic form, $\ce{Ca^2+(aq) + CO3^2-(aq) -> CaCO3(s)}$.

**Ice hockey:** the arena crew's salted steps, waiting since Batch I. Why salt never goes on the playing sheet.
**Volleyball:** a crowded court makes it harder for six to lock into formation.

**Flow:** (1) Re-open the rink record. (2) Water leaving and joining the ice. (3) Add particles; only one direction slows. (4) Count particles, not grams: salt beats sugar. (5) COLD CASE CLOSED. (6) Now two clear liquids make a solid: hard water and the grey scum.

**Recipe Cards:** *Lite:* more dissolved particles, lower freezing point. *Deep:* colligative properties, the van 't Hoff factor and its real shortfall, net ionic equations, spectator ions.

**Batch Test · Steps at Minus Six:** choose a salt and a dose per kilogram of meltwater to hold the steps wet at −6 °C (ideal salt: about 94 g per kg of water); explain why it fails at −25 °C.

### Bench File IV.5 · Two-Faced Molecules

**Opening puzzle:** Invent a molecule that can shake hands with water and grease at the same time.

**Ideas and equations:** a polar head and a long non-polar tail; micelles; surface tension; soap from fat and base, $\ce{fat + 3NaOH -> glycerol + 3 soap}$; calcium makes it drop out as scum, $\ce{2C17H35COO^- + Ca^2+ -> (C17H35COO)2Ca(s)}$.

**Ice hockey:** washing the team's gear: grease and sweat need something with one hand in each world.

**Flow:** (1) The hologram arrives, insisting on weighing the soap. (2) Pockels and her kitchen trough. (3) Design a molecule. (4) Watch a grease drop get wrapped. (5) Hard water fights back; soften it. (6) The first batch stings: Cold Case. (7) MATERIAL UNLOCKED.

**Recipe Cards:** *Lite:* one end loves water, one avoids it. *Deep:* micelles, saponification, hard water. Lye burns skin and eyes: **never try this**; principle only.

**Batch Test · Scrub Trial:** tune tail length, head charge and water hardness to clean a plate, then explain one failure.

### Acid Test IV · Cass asks

| Tier | Draw | What it demands |
|---|---|---|
| Kitchen Bench | 8 | Shapes, polarity, dissolve or not, $c=n/V$. |
| Foundry | 8 | Heating-curve energy; net ionic equations; dilution. |
| Refinery | 8 | Freezing-point lowering compared across solutes; forces that rank boiling points. |
| Kiln / Reactor | 6 | Identify three unknown solutions from precipitates; defend or break "linear water would still make oceans". |

## Batch V · Downhill

<div class="overview">

**Unlocks:** iron and steel. **Arc:** the shelter needs nails and beams; the cliff has red ore and the forest has char. **Ladder:** Core stoichiometry and thermochemistry; Upper entropy and free energy.
**Opens:** ammonia that should form and won't. **Closes:** Mo's leftover, and the "why downhill" half of phlogiston.

</div>

### Bench File V.1 · Who Runs Out First

**Opening puzzle:** Mo loads 16.0 kg of ore and 2.00 kg of char into the plan. The furnace stops with something left over. What, and how much iron did he get?

**Ideas and equations:** coefficients are particle ratios; $\ce{2Fe2O3 + 3C -> 4Fe + 3CO2}$ (idealised); limiting reagent; percent yield $= \dfrac{\text{actual}}{\text{theoretical}}\times100\%$. Here ore limits: 11.19 kg iron at best, about 0.195 kg char left.

**Ice hockey:** one goalie per team: forty sticks in the bag do not make a third team.

**Flow:** (1) Mo's load. (2) Turn mass into crates. (3) Spend crates by the equation until one is empty. (4) Return to Batch I's manifest: Mo's mistake named. (5) Real furnaces lose some: yield.

**Recipe Cards:** *Lite:* the one that runs out first sets the amount made. *Deep:* ratio test, excess, theoretical and percent yield, why yields fall short.

**Batch Test · Nail Order:** set ore and char to deliver 700 kg of iron at 90% yield with the least waste.

### Bench File V.2 · Keeping Score of Heat

**Opening puzzle:** Two fuels, same mass. One warms the pot far more. How would you prove it without trusting your hand?

**Ideas and equations:** system and surroundings; $q = mc\,\Delta T$ (200 g of water up 15 K takes 12.5 kJ); enthalpy change $\Delta H$, negative when heat leaves.

**Ice hockey:** the rink chiller does nothing but move heat out of the slab; cold is what is left.

**Flow:** (1) Hand test fails. (2) Catch heat in water. (3) Lavoisier and Laplace melt ice to measure it. (4) Sign convention from the fuel's point of view. (5) Account for the losses.

**Recipe Cards:** *Lite:* measure heat by what it warms. *Deep:* calorimeter constant, specific heat, enthalpy.

**Batch Test · Fuel Trial:** from two calorimeter traces, give heat per gram for each and correct for the cup.

### Bench File V.3 · Every Road, Same Height

**Opening puzzle:** You cannot burn carbon to carbon monoxide cleanly; some always runs on to carbon dioxide. So how does anyone know the heat of the first step?

**Ideas and equations:** Hess's law, $\Delta H = \sum \Delta H_{\text{steps}}$; $\ce{C + O2 -> CO2}$ is −393.5 kJ and $\ce{CO + 1/2 O2 -> CO2}$ is −283.0 kJ, so $\ce{C + 1/2 O2 -> CO}$ is −110.5 kJ; formation enthalpies.

**Ice hockey:** from bench to the far circle, any route covers the same net distance on the rink map, however you skated it.

**Flow:** (1) The impossible measurement. (2) Heights on an energy map. (3) Flip and add reactions. (4) Find the hidden step. (5) Apply to the ore.

**Recipe Cards:** *Lite:* only start and finish matter. *Deep:* formation enthalpies, $\Delta H = \sum \Delta H_f(\text{products}) - \sum \Delta H_f(\text{reactants})$.

**Batch Test · Missing Rung:** arrange three reaction tiles, flipping and scaling, to get the enthalpy of $\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}$ (about −25 kJ).

### Bench File V.4 · The Messy Side

**Opening puzzle:** Ice melts on the bench by *taking in* heat. If downhill means giving out heat, why does it go?

**Ideas and equations:** entropy as the number of arrangements, $S = k\ln W$; gases and mixtures count for much; $\Delta G = \Delta H - T\Delta S$; favoured when $\Delta G < 0$; favoured says nothing about speed.

**Ice hockey:** at the opening faceoff there is one formation; a minute later there are thousands of ways to be scattered, and almost none looks like the faceoff.
**Drums:** a drum roll left alone drifts out of time; order takes work.

**Flow:** (1) Melting puzzle. (2) Shuffle particles and count. (3) Heat and arrangements trade through temperature. (4) Gibbs' one number. (5) Back to the log: burning is downhill. Half of phlogiston closed; the other half waits for the barrier.

**Recipe Cards:** *Lite:* nature favours lower energy and more arrangements; temperature sets the exchange rate. *Deep:* $\Delta G$, sign table, crossover $T = \Delta H/\Delta S$.

**Batch Test · Will It Go:** drag temperature for four reactions until each flips or prove one never does.

### Bench File V.5 · Stealing Oxygen

**Opening puzzle:** Charcoal and red ore sit together on the shelf for years and nothing happens. In the furnace the ore gives up its oxygen. What did temperature change?

**Ideas and equations:** competing oxide lines; $\ce{Fe2O3 + 3C -> 2Fe + 3CO}$ has $\Delta H \approx +493$ kJ and $\Delta S \approx +543$ J/K, so the simple crossover is near 910 K (about 635 °C); real furnaces run far hotter for speed and melting, and $\ce{CO}$ does much of the work. Carbon content tunes iron into steel.

**Ice hockey:** two teams after one puck; change the ice temperature and the stronger side changes. (A picture only; the numbers are on the line.)

**Flow:** (1) Nothing on the shelf. (2) Draw both lines. (3) Heat until carbon wins. (4) Darby swaps charcoal for coke. (5) Too much carbon cracks, too little bends. (6) A side note: ammonia is downhill and absent. (7) MATERIAL UNLOCKED.

**Recipe Cards:** *Lite:* carbon takes the oxygen above the crossing. *Deep:* Ellingham lines, assumptions, slag and flux, steel by carbon fraction. Carbon monoxide is deadly and unseen; furnaces are screen only.

**Batch Test · Smelt Plan:** set temperature and carbon for a blade and for a beam; justify from the lines and the carbon scale.

### Acid Test V · Cass asks

| Tier | Draw | What it demands |
|---|---|---|
| Kitchen Bench | 8 | Mole ratios; sign of $\Delta H$; $q=mc\Delta T$. |
| Foundry | 8 | Limiting reagent and yield; Hess tiles. |
| Refinery | 8 | $\Delta G$ with units in both J and kJ traps; crossover temperature. |
| Kiln / Reactor | 6 | Read an Ellingham chart for an unfamiliar metal; argue whether a "downhill" claim means it will happen. |

## Batch VI · Speed Limits

<div class="overview">

**Unlocks:** ammonia and fertiliser. **Arc:** the soil is spent and the seed store will not last; the air above the field is four fifths nitrogen. **Ladder:** Core rates and reversibility; Upper rate laws, Arrhenius, K and Ksp.
**Opens:** sour blood that isn't, how bacteria do it. **Closes:** ammonia's absence, the "push" half of phlogiston.

</div>

### Bench File VI.1 · Collisions

**Opening puzzle:** Air is full of nitrogen and hydrogen would gladly give ammonia. Molecules collide billions of times a second. Why is nothing happening?

**Ideas and equations:** a reaction needs a hit with enough energy and the right facing; rate rises with concentration, area and temperature; rate laws found by experiment, $\text{rate} = k[A]^m[B]^n$.

**Ice hockey:** a puck can hit the net many times from behind. Only a hit from the right side, hard enough, counts.
**Drums:** tempo and force are different: more hits, or harder hits.

**Flow:** (1) The silent mixture. (2) Turn up crowding, then speed. (3) Count hits against successful hits. (4) Powder against lump. (5) Measure an order from three runs.

**Recipe Cards:** *Lite:* more good collisions, faster. *Deep:* rate laws, orders come from data and not from the equation, half-life.

**Batch Test · Find the Order:** run three virtual trials and set $m$ and $n$ sliders until predictions match a fourth.

### Bench File VI.2 · The Hill

**Opening puzzle:** The log is downhill all the way to ash. It has sat on the shelf a year. What is holding it up?

**Ideas and equations:** activation energy $E_a$; Arrhenius $k = Ae^{-E_a/RT}$; near room temperature a 10 K rise roughly doubles a rate when $E_a \approx 53$ kJ/mol (a rule of thumb, not a law); $\ce{N#N}$ takes about 945 kJ/mol to break.

**Ice hockey:** a flip pass over a defender's stick: a little less lift and it never arrives, however good the landing spot.

**Flow:** (1) The patient log. (2) Draw the hill. (3) Shade the fraction of molecules fast enough. (4) Heat and watch the tail grow. (5) The match. COLD CASE CLOSED.

**Recipe Cards:** *Lite:* downhill still needs a push over the hill. *Deep:* the Arrhenius plot, $\ln k$ against $1/T$, slope $-E_a/R$.

**Batch Test · Cold Store:** from two spoilage times at two temperatures, find $E_a$ and predict the shelf life in the cellar.

### Bench File VI.3 · A Shortcut Over the Hill

**Opening puzzle:** Something speeds a reaction a thousandfold and is still there afterwards. Is that cheating?

**Ideas and equations:** a catalyst offers a lower path, same start and finish, so $\Delta G$ and $K$ unchanged; halving a 100 kJ/mol hill at 700 K speeds the step about 5,000 times (idealised, same $A$); surfaces, enzymes.

**Ice hockey:** a teammate who sets up the pass and never keeps the puck: an assist.

**Flow:** (1) Fizz with and without a pinch of catalyst. (2) Same heights, lower pass. (3) Nitrogen lands on iron and comes apart. (4) Thousands of trial catalysts. (5) Poisons and why purity matters. Cass is named for this.

**Recipe Cards:** *Lite:* lowers the hill, is not used up. *Deep:* mechanisms in steps, the slow step, heterogeneous catalysis, enzymes.

**Batch Test · Pick the Catalyst:** test four surfaces for rate, poisoning and cost; defend one.

### Bench File VI.4 · The Count Pushes Back

**Opening puzzle:** A sealed flask stops changing colour. Has the reaction stopped?

**Ideas and equations:** dynamic equilibrium; $K = \dfrac{[\ce{NH3}]^2}{[\ce{N2}][\ce{H2}]^3}$ for $\ce{N2 + 3H2 <=> 2NH3}$; $Q$ against $K$; Le Chatelier; ICE table: $\ce{H2 + I2 <=> 2HI}$ with $K=49$ from 1.00 M each ends at 1.56 M $\ce{HI}$; $K_{sp}$: calcite about $3.4\times10^{-9}$, solubility near $5.8\times10^{-5}$ mol/L.

**Ice hockey:** players jumping the boards on and off at the same rate: the bench count holds steady while nobody sits still.
**Volleyball:** a long rally: constant motion, level score.

**Flow:** (1) The frozen colour. (2) Tagged atoms still swap. (3) Poke it: add, remove, squeeze, heat. (4) Predict before each poke. (5) Which pokes change $K$ (only temperature). (6) Limescale as equilibrium: the Ksp bridge. (7) The sour-blood case opens.

**Recipe Cards:** *Lite:* both directions keep going; a disturbance is partly undone. *Deep:* $K$, $Q$, ICE tables, $K_{sp}$.

**Batch Test · Balance the Tank:** reach a target yield by choosing which way to disturb, with a reason for each move.

### Bench File VI.5 · Bread From Air

**Opening puzzle:** Heat makes it faster and also makes less of it. Pressure makes more and can burst the vessel. What temperature would *you* choose?

**Ideas and equations:** $\ce{N2 + 3H2 <=> 2NH3}$, $\Delta H = -92$ kJ; industry's bargain of about 400 to 500 °C, 150 to 300 atm, iron catalyst, with ammonia drawn off and the rest recycled; fertiliser and its runoff.

**Ice hockey:** a shift length: too short gets nothing done, too long and legs are gone. The best is in between.

**Flow:** (1) Choose conditions. (2) See yield and speed fight. (3) Add recycling. (4) Bosch's steel vessels that failed from inside. (5) Fertiliser feeds, runoff chokes. (6) Haber's war work: one calm caption. (7) Bacteria do it in soil: open. (8) MATERIAL UNLOCKED.

**Recipe Cards:** *Lite:* a compromise of speed, yield and cost. *Deep:* effect of $T$ and $P$ on rate and $K$; recycling; nitrogen cycle. Principle only.

**Batch Test · Run the Plant:** set temperature, pressure and recycle for a season's fertiliser within a fuel and vessel limit.

### Acid Test VI · Cass asks

| Tier | Draw | What it demands |
|---|---|---|
| Kitchen Bench | 8 | Rate factors; catalyst or not; which way it shifts. |
| Foundry | 8 | Orders from data; write $K$; $Q$ against $K$. |
| Refinery | 8 | Arrhenius two-point; ICE table; Ksp. |
| Kiln / Reactor | 6 | Design a plant under limits; take apart "the catalyst increases the yield". |

## Batch VII · Acids and Bases

<div class="overview">

**Unlocks:** skin-safe soap and kitchen ferments. **Arc:** the soap stings, food spoils and the infirmary needs steady conditions. **Ladder:** Core acids and bases; Upper Ka, Kb, buffers and titration.
**Opens:** the copper nail (from VII.5). **Closes:** stinging soap, sour blood.

</div>

### Bench File VII.1 · What Makes It Sour?

**Opening puzzle:** Vinegar, lemon and sour milk bite; ash water feels slippery. Lavoisier was sure oxygen made acids. Test him.

**Ideas and equations:** Arrhenius: acids give $\ce{H+}$, bases $\ce{OH-}$; Brønsted and Lowry: proton donor and acceptor; $\ce{HCl + H2O -> H3O+ + Cl-}$, $\ce{NH3 + H2O <=> NH4+ + OH-}$; conjugate pairs; Lewis view as a side note.

**Ice hockey:** a pass needs a passer and a receiver; a proton needs a donor and an acceptor.

**Flow:** (1) Sort by cabbage-juice colour. (2) Lavoisier's rule. (3) Hydrochloric acid has no oxygen: rule broken. (4) Who gave the proton? (5) Ammonia, a base with no OH.

**Recipe Cards:** *Lite:* acids give protons, bases take them. *Deep:* three models and what each explains.

**Batch Test · Donor and Taker:** drag the proton in four reactions and label both conjugate pairs.

### Bench File VII.2 · A Ladder of Tens

**Opening puzzle:** One drop of lemon in a glass, then ten drops, then a hundred. Your tongue says "more". How much more?

**Ideas and equations:** $\text{pH} = -\log_{10}[\ce{H+}]$; $[\ce{H+}][\ce{OH-}] = 1.0\times10^{-14}$ at 25 °C, so $\text{pH}+\text{pOH}=14$; neutralisation $\ce{H+ + OH- -> H2O}$.

**Ice hockey:** sweat and blood readings on a trainer's sheet: a tiny change in pH is a big change in protons.
**Drums:** loudness also runs on a ladder of multiples, not equal steps.

**Flow:** (1) Dilute by tens. (2) Meet the logarithm as "count the zeros". (3) Neutral is not "nothing". (4) Cancel an acid with a base. (5) Test the stinging soap: excess base. COLD CASE CLOSED with a repaired recipe (principle only).

**Recipe Cards:** *Lite:* one pH step is ten times. *Deep:* water's own ionisation, pOH, strong acid and base calculations.

**Batch Test · Mild Enough:** adjust excess fat until the soap bar's test reads in the safe band; state the factor by which hydroxide fell.

### Bench File VII.3 · Strong Is Not Concentrated

**Opening puzzle:** Two acids at the same concentration. One lamp blazes, one barely glows. Same amount, so what differs?

**Ideas and equations:** $K_a = \dfrac{[\ce{H+}][\ce{A-}]}{[\ce{HA}]}$; ethanoic acid $1.8\times10^{-5}$, so 0.10 mol/L has pH about 2.87 against 1.00 for a strong acid; $K_b$; $K_aK_b = K_w$.

**Ice hockey:** a player who passes at once against one who nearly always holds on: strength is eagerness to let go, not how many are on the ice.

**Flow:** (1) Two lamps. (2) Count molecules that let go. (3) Dilute a strong acid; concentrate a weak one. (4) Link to equilibrium. (5) The sour-blood question returns.

**Recipe Cards:** *Lite:* strong means fully ionised; concentrated means lots per litre. *Deep:* $K_a$, $K_b$, percent ionisation, the small-x shortcut and when it fails.

**Batch Test · Four Jars:** place four jars on a strong-weak by dilute-concentrated grid from lamp and pH readings.

### Bench File VII.4 · The Shock Absorber

**Opening puzzle:** Add a drop of acid to pure water and pH plunges. Add the same drop to blood and it barely moves. Where did the protons go?

**Ideas and equations:** weak acid with its partner; $\text{pH} = \text{p}K_a + \log_{10}\dfrac{[\ce{A-}]}{[\ce{HA}]}$; $\ce{CO2 + H2O <=> H2CO3 <=> H+ + HCO3-}$; at pH 7.4 with effective p$K_a$ 6.1 the ratio is about 20 to 1.

**Ice hockey:** hard skating floods the blood with acid; breathing hard on the bench blows off carbon dioxide and pulls the reading back.
**Volleyball:** the libero who digs whatever comes.

**Flow:** (1) Drop into water, then blood. (2) Follow each proton. (3) Build a buffer. (4) Exhaust it. (5) Breathing as Le Chatelier. COLD CASE CLOSED.

**Recipe Cards:** *Lite:* a buffer soaks up extra acid or base, until it runs out. *Deep:* Henderson-Hasselbalch and its limits, capacity.

**Batch Test · Infirmary Buffer:** choose a pair and ratio to hold pH 7.4 through a given insult.

### Bench File VII.5 · The Turning Point

**Opening puzzle:** How sour is the colony vinegar, as a number, if you cannot taste it and have no meter?

**Ideas and equations:** titration; $n_{\text{acid}} = n_{\text{base}}$ at equivalence; 25.0 mL of diluted vinegar needing 20.8 mL of 0.100 mol/L base is 0.0832 mol/L; half-equivalence gives pH $=$ p$K_a$; indicator choice; fermentation $\ce{C6H12O6 -> 2C2H5OH + 2CO2}$ (yeast) and vinegar by bacteria.

**Ice hockey:** overtime: it ends on the exact moment of one goal; overshoot by a drop and you have missed the turn.

**Flow:** (1) Drip and watch colour. (2) Read the curve. (3) Why weak acids finish above 7. (4) Half-way tells you which acid. (5) Yeast, Pasteur and Buchner. (6) A copper nail ate the iron one in the brine tub. (7) MATERIAL UNLOCKED.

**Recipe Cards:** *Lite:* count the base to find the acid. *Deep:* curve regions, indicators, polyprotic note.

**Batch Test · Unknown Sour:** titrate, give concentration and use half-equivalence to name the acid.

### Acid Test VII · Cass asks

| Tier | Draw | What it demands |
|---|---|---|
| Kitchen Bench | 8 | Donor or acceptor; pH from powers of ten. |
| Foundry | 8 | Neutralisation amounts; strong against weak. |
| Refinery | 8 | Weak-acid pH; buffer ratio; titration result. |
| Kiln / Reactor | 6 | Read an unfamiliar titration curve; refute "pH 6 is twice as acidic as pH 3" style claims. |

## Batch VIII · Electron Traffic

<div class="overview">

**Unlocks:** batteries and hull protection. **Arc:** the radio is dead and the boat's iron fittings are rotting. **Ladder:** Core redox and cells; Upper potentials and Faraday.
**Opens:** perished gloves. **Closes:** iron's two charges, bright gold, the copper nail.

</div>

### Bench File VIII.1 · Follow the Electron

**Opening puzzle:** Iron rusts with no flame. A blue copper solution turns pale and coats a nail red. What moved?

**Ideas and equations:** oxidation is loss, reduction is gain; oxidation states; $\ce{Fe(s) + Cu^2+(aq) -> Fe^2+(aq) + Cu(s)}$; half-equations; $\ce{Fe^2+}$ and $\ce{Fe^3+}$.

**Ice hockey:** no pass is received that was not made: every gain has a loss.

**Flow:** (1) Baron Rust's handiwork. (2) Track electrons with tokens. (3) Name the pair. (4) Assign oxidation states. (5) Why iron can stop at 2+ or go to 3+. COLD CASE CLOSED. (6) Rubber gloves cracking: open.

**Recipe Cards:** *Lite:* one loses, one gains, counts match. *Deep:* oxidation-state rules, balancing redox in water.

**Batch Test · Balance the Traffic:** build two half-equations and join them so electrons cancel.

### Bench File VIII.2 · Who Wants Them More?

**Opening puzzle:** Four metals, four solutions. Which coats which? Run the fewest tests that settle the whole order.

**Ideas and equations:** activity series from results; standard reduction potentials; $\ce{Zn}$ −0.76 V, $\ce{Fe}$ −0.44 V, $\ce{Cu}$ +0.34 V, $\ce{Au}$ +1.50 V; oxygen in water cannot take gold's electrons.

**Ice hockey:** standings built from head-to-head results, not reputations.

**Flow:** (1) Predict a pairing. (2) Test. (3) Build the ladder. (4) Put numbers on the rungs. (5) Gold, near the top. COLD CASE CLOSED.

**Recipe Cards:** *Lite:* the higher grabber takes electrons from the lower. *Deep:* standard potentials, what "standard" assumes.

**Batch Test · Ladder Detective:** place an unknown metal from three observations.

### Bench File VIII.3 · The Pile

**Opening puzzle:** If electrons will jump from zinc to copper anyway, can you make them take the long way round and do a job?

**Ideas and equations:** two half-cells, wire and salt bridge; anode and cathode; $E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}} = 1.10$ V; $\Delta G = -nFE = -212$ kJ.

**Ice hockey:** a skate sharpener, a scoreboard: anything that runs off a cordless pack is this traffic, herded.
**Drums:** an electronic kit is silent without it.

**Flow:** (1) Galvani's twitching leg against Volta's doubt. (2) Separate the halves. (3) Close the bridge. (4) Stack cells to the radio's voltage. (5) The copper nail: a cell by accident. COLD CASE CLOSED.

**Recipe Cards:** *Lite:* split the reaction, route the electrons. *Deep:* cell notation, salt bridge, free energy, why cells run down.

**Batch Test · Wake the Radio:** pick metals and count of cells to give at least 4.5 V with a budget of metal.

### Bench File VIII.4 · Running It Backwards

**Opening puzzle:** Water came from hydrogen and oxygen going downhill. Can you push it back up?

**Ideas and equations:** electrolysis, $\ce{2H2O -> 2H2 + O2}$; Faraday: $n_e = \dfrac{It}{F}$ with $F = 96485$ C/mol; 2.0 A for 30 min plates about 1.19 g of copper; aluminium's large electricity bill.

**Ice hockey:** skating uphill into a penalty kill: possible, and you pay for every metre.

**Flow:** (1) Supply pushes electrons the wrong way. (2) Gas volumes two to one (Batch I returns). (3) Plate a spoon, weigh it. (4) Davy meets potassium. (5) Recharge as running backwards.

**Recipe Cards:** *Lite:* electricity can drive an uphill reaction; charge counts atoms. *Deep:* Faraday's law, electrolysis products, rechargeable cells.

**Batch Test · Plating Run:** choose current and time to lay a stated mass of copper.

### Bench File VIII.5 · The Sacrificial Shield

**Opening puzzle:** You cannot keep the sea off the hull. Can you choose *what* it eats?

**Ideas and equations:** corrosion as a short-circuited cell; $\ce{2Fe + O2 + 2H2O -> 2Fe(OH)2}$; a more active metal (zinc) gives electrons first; coatings and their scratches.

**Ice hockey:** an enforcer takes the hits so the scorer does not.
**Volleyball:** the blocker who absorbs the attack.

**Flow:** (1) Rot on the hull. (2) Find the anode. (3) Paint, then scratch it. (4) Bolt on zinc. (5) Davy saves the copper and ruins the voyage: weed. (6) MATERIAL UNLOCKED.

**Recipe Cards:** *Lite:* give the sea something easier to eat. *Deep:* cathodic protection, area ratios, side effects.

**Batch Test · Refit Plan:** place zinc blocks and coating on a hull to last one season at least cost.

### Acid Test VIII · Cass asks

| Tier | Draw | What it demands |
|---|---|---|
| Kitchen Bench | 8 | Oxidised or reduced; oxidation states. |
| Foundry | 8 | Half-equations; predict displacement. |
| Refinery | 8 | Cell voltage; Faraday chain with units. |
| Kiln / Reactor | 6 | Diagnose a mystery corrosion; choose and defend a protection scheme. |

## Batch IX · Long Chains and Molecules That Heal

<div class="overview">

**Unlocks:** fibres and medicine. **Arc:** nets and ropes are failing and an infection is spreading. **Ladder:** Core carbon chemistry and polymers; Upper recognition, crystallography and design. The densest Batch: give it the longest build and test time.
**Opens:** resistance. **Closes:** perished gloves.

</div>

### Bench File IX.1 · Carbon's Four Arms

**Opening puzzle:** Two bottles share the formula $\ce{C2H6O}$. One is a liquid, one a gas at room temperature. How is that possible?

**Ideas and equations:** four bonds; chains, branches, rings; isomers $\ce{CH3CH2OH}$ and $\ce{CH3OCH3}$; $\ce{C4H10}$ has 2, $\ce{C5H12}$ 3, $\ce{C6H14}$ 5; Wöhler's urea ends "life force".

**Ice hockey:** the same skaters arranged two ways make two different plays.
**Drums:** the same notes in a different order make another rhythm.

**Flow:** (1) Two bottles. (2) Build both. (3) Find every isomer and spot your duplicates. (4) Urea from a non-living start. (5) Benzene's ring.

**Recipe Cards:** *Lite:* same atoms, different wiring, different stuff. *Deep:* structural formulas, naming the first eight chains, benzene delocalisation.

**Batch Test · All the Wirings:** build every isomer of $\ce{C5H12}$ and rank boiling points by shape.

### Bench File IX.2 · Handles

**Opening puzzle:** Swap one small cluster on a chain and a fuel becomes a sour, or a scent. Which part is doing the acting?

**Ideas and equations:** functional groups $\ce{-OH}$, $\ce{-COOH}$, $\ce{-NH2}$, ester, amide; $\ce{CH3COOH + C2H5OH <=> CH3COOC2H5 + H2O}$.

**Ice hockey:** the gear changes the job: put pads on the same body and you have a goalie.

**Flow:** (1) Smell map on screen. (2) Snap handles on. (3) Predict behaviour from the handle. (4) Join two handles, lose water. (5) Spot the handles in vanilla and willow.

**Recipe Cards:** *Lite:* the handle decides how it behaves. *Deep:* families, condensation reactions, equilibrium again.

**Batch Test · Guess the Handle:** from solubility, pH and smell clues, attach the right group.

### Bench File IX.3 · Giant Chains

**Opening puzzle:** Your rope is made of small molecules holding hands. What would make it stronger than steel, weight for weight?

**Ideas and equations:** addition $n\,\ce{CH2=CH2 -> [-CH2-CH2-]}_n$; condensation (nylon loses water at each link); $M \approx 1000 \times 28.05 = 28{,}050$ g/mol; chain alignment, cross-links; oxidation cuts chains and ties new links.

**Ice hockey:** stick blades and skate laces: aligned fibres pull together, tangled ones give.

**Flow:** (1) Staudinger insists giant molecules exist. (2) Link monomers. (3) Heat: melt or char. (4) Align chains, add hydrogen bonds. (5) Carothers' thread, Kwolek's cloudy flask. (6) The gloves: oxygen. COLD CASE CLOSED.

**Recipe Cards:** *Lite:* length, lining up and links set strength. *Deep:* addition against condensation, structure and properties, recycling.

**Batch Test · Rope Spec:** choose monomer, length, alignment and cross-links to meet load and stretch.

### Bench File IX.4 · Lock and Key

**Opening puzzle:** Willow bark eases pain, and so does a mouldy dish kill germs. Out of thousands of molecules in each, how do you fish out the one, and how does it know what to hit?

**Ideas and equations:** extraction by partition $K_D = c_{\text{org}}/c_{\text{aq}}$: with $K_D = 4$, one equal wash takes 80%, two half washes take 89%; acid and base forms move between layers; fit by shape and charge; bound fraction $\theta = \dfrac{[L]}{[L]+K_d}$.

**Ice hockey:** a skate that almost fits is worse than useless: fit is shape and contact points together.

**Flow:** (1) The dish. (2) Heatley's counter-current trick. (3) Extract in the fewest washes. (4) Dock molecules into a pocket. (5) Similar shapes, very different effects. (6) Germs fight back: open.

**Recipe Cards:** *Lite:* separate by preference, act by fit. *Deep:* partition, binding curves, selectivity. No home extraction; medicines only from those who prescribe them.

**Batch Test · Purify and Fit:** plan washes to recover at least 85%, then pick the candidate that binds the germ's enzyme and spares ours.

### Bench File IX.5 · Seeing, Then Designing

**Opening puzzle:** A molecule is far smaller than the light you see by. How could anyone draw its shape, atom by atom?

**Ideas and equations:** X-ray diffraction, $n\lambda = 2d\sin\theta$ (copper X-rays 1.542 Å on salt planes 2.82 Å give $\theta \approx 15.9^\circ$); patterns are turned back into electron-density maps; design by changing one group at a time.

**Ice hockey:** reading where players stood from the marks on the ice.
**Volleyball:** a coach rebuilding the play from where the ball landed.

**Flow:** (1) Too small to see. (2) Waves off rows of dots make spots. (3) Hodgkin reads penicillin. (4) Change a molecule, test, repeat. (5) Elion's approach. (6) MATERIAL UNLOCKED.

**Recipe Cards:** *Lite:* diffraction reveals spacing; structure guides design. *Deep:* Bragg's law, reciprocal relation, structure-activity reasoning.

**Batch Test · One Change at a Time:** from a density sketch and three trials, propose the next analogue and say what result would prove you wrong.

### Acid Test IX · Cass asks

| Tier | Draw | What it demands |
|---|---|---|
| Kitchen Bench | 8 | Read formulas, groups and monomers. |
| Foundry | 8 | Isomers; condensation products; partition. |
| Refinery | 8 | Structure to property; Bragg spacing; binding fraction. |
| Kiln / Reactor | 6 | Design and defend a molecule or fibre against a trade-off Cass keeps moving. |

## Finale · The Grand Batch

<div class="overview">

**Unlocks:** the field hospital. **Arc:** a storm, casualties on the way, and only rock, air and seawater. Three parts instead of five Bench Files. Opens when all nine Batches are sealed.

</div>

### Grand Batch 1 · The Blank Run

**Opening puzzle:** A chemist runs a "blank" with one thing left out to see what it was really doing. Leave out one rule of nature. What fails first?

**Ideas:** switch off conservation of mass, shell filling, electronegativity difference, bond angles, entropy, activation barriers or electron transfer.

**Ice hockey:** take icing or offside out of the rules and predict how the whole game reorganises.

**Flow:** choose a rule; predict the chain of failures as dominoes on the colony board; run it; three undo tokens; finish with a one-sentence defence.

**Recipe Cards:** none new; the player's own "what depends on what" map is filed to the Notebook.

**Batch Test · Order of Collapse:** arrange six failures in causal order for a rule the player has not yet tried.

### Grand Batch 2 · The Final Acid Test

**Opening puzzle:** The hospital needs saline, soap, glass vials, steel, fertiliser for the garden, buffer, power and a medicine. In what order, with what you have?

**Ideas and equations:** every Batch at once; masses, energy, time and safety must balance.

**Ice hockey:** a whole game, all lines. **Drums:** one full song, no click track.

**Flow:** plan the order; run each station; Cass interrupts with faults drawn from the player's weakest tags; four tiers with seeded numbers; units required. Passing lights all five gauges; Cass gives her one full smile.

| Tier | Draw | What it demands |
|---|---|---|
| Kitchen Bench | 8 | One idea from each early Batch. |
| Foundry | 8 | Two-Batch chains. |
| Refinery | 8 | Station planning with limits. |
| Kiln / Reactor | 6 | Open diagnosis with more than one defensible route. |

### Grand Batch 3 · Still on the Bench

**Opening puzzle:** Which of these will someone solve first, and could it be you?

**Open problems (all BONUS:):** gentle nitrogen fixation; a superconductor that works at room temperature and pressure; turning carbon dioxide back into fuel without wasting more energy than it stores; plastics that unmake themselves; medicines that germs cannot outrun.

**Ice hockey:** the unscouted opponent: no tape exists yet.

**Flow:** choose one; see what is known and what failed; propose a first experiment; stamp a card. Last frame: STILL OPEN.


# Section 4 · Storeroom Dossiers

True stories, told where they earn an idea. Historical pictures use historical-only art sheets (no modern people, no teenagers). Dialogue placed in a historical mouth is never invented as quotation; narration carries the story. The "check before scripting" notes mark details to confirm against a primary or museum source when captions are written.

## Batch I · What Is Stuff?

<div class="card">
<p class="tag">MYTH BUSTED</p>
<p class="ct">A hundred and one days of boiling</p>
<p class="who">Antoine Lavoisier · Paris · 1768 to 1769</p>
<p>The common view held that water slowly turns to earth when boiled, because grit always appeared. Lavoisier boiled water in a sealed glass pelican for 101 days, then weighed everything. The grit's mass matched what the glass vessel had lost. The earth was dissolved glass.</p>
<p class="earns"><b>Earns the chemistry:</b> Weigh the container as well as the contents (I.1, I.2).</p>
</div>

<div class="card">
<p class="tag">RIVALRY FILE</p>
<p class="ct">Who discovered oxygen?</p>
<p class="who">Carl Wilhelm Scheele, Joseph Priestley, Antoine Lavoisier · 1771 to 1777</p>
<p>Scheele made the gas first but his book appeared only in 1777. Priestley made it from red mercury calx in August 1774 and published first, calling it dephlogisticated air. Lavoisier saw what it was: an element that joins burning things. He named it oxygen, from the Greek for acid-former, which was wrong about acids.</p>
<p class="earns"><b>Earns the chemistry:</b> Making a thing is not the same as explaining it (I.1; returns in VII.1).</p>
</div>

<div class="card">
<p class="tag">HOLO-RECORD</p>
<p class="ct">The engraver in the laboratory</p>
<p class="who">Marie-Anne Paulze Lavoisier · Paris · 1771 to 1794</p>
<p>She married at thirteen, learned to draw and to read English, translated phlogiston papers with critical notes, kept laboratory records and engraved the thirteen apparatus plates of the 1789 textbook. Lavoisier, a tax farmer, was executed on 8 May 1794. She recovered and published his papers.</p>
<p class="earns"><b>Earns the chemistry:</b> Records are what let a result outlive its author (Notebook habit).</p>
</div>

<div class="card">
<p class="tag">RIVALRY FILE</p>
<p class="ct">One recipe or any recipe?</p>
<p class="who">Joseph Proust and Claude-Louis Berthollet · about 1794 to 1808</p>
<p>Berthollet argued that compounds can vary in proportion with conditions. Proust showed that many apparent exceptions were mixtures of definite compounds, and won the argument. Berthollet was not simply wrong: some solids really do vary in composition, and reaction direction does depend on amounts.</p>
<p class="earns"><b>Earns the chemistry:</b> Definite proportions, honestly stated (I.3).</p>
</div>

<div class="card">
<p class="tag">DELETED SCENE</p>
<p class="ct">Fifty years ignored</p>
<p class="who">Amedeo Avogadro 1811 · Stanislao Cannizzaro 1860 · Karlsruhe</p>
<p>Avogadro proposed that equal volumes of gas hold equal numbers of molecules. It was largely set aside while atomic weights stayed in a muddle. At the Karlsruhe congress Cannizzaro's pamphlet laid out the fix; Lothar Meyer later wrote that reading it cleared his doubts.</p>
<p class="earns"><b>Earns the chemistry:</b> Counting particles through volume (I.5).</p>
</div>
Chapter I already ships eight Storeroom records (phlogiston, oxygen, the engraver, a sip of seawater, the rink steps, Dalton's eyes, the kilogram's anchor, fifty years ignored). All stay; the dossiers above add the 101-day boil and Proust against Berthollet and deepen the others.

## Batch II · The Outer Shell

<div class="card">
<p class="tag">FIELD NOTE</p>
<p class="ct">The element found in a spa</p>
<p class="who">Robert Bunsen and Gustav Kirchhoff · Heidelberg · 1859 to 1861</p>
<p>With their spectroscope they saw two unfamiliar blue lines in Dürkheim mineral water and named the element caesium (1860); rubidium, named for its red lines, followed in 1861. There was so little that a chemical works had to boil down about 12,000 gallons of the water.</p>
<p class="earns"><b>Earns the chemistry:</b> A line spectrum is evidence before there is anything to hold (II.2).</p>
</div>

<div class="card">
<p class="tag">COLD CASE</p>
<p class="ct">An element in the Sun first</p>
<p class="who">Jules Janssen and Norman Lockyer 1868 · William Ramsay 1895</p>
<p>An eclipse and daylight observations showed a yellow line that matched nothing on Earth. Lockyer's side named it helium, for the Sun. It stayed a solar rumour until Ramsay released it from a uranium mineral in 1895.</p>
<p class="earns"><b>Earns the chemistry:</b> The same atoms give the same lines anywhere (II.2).</p>
</div>

<div class="card">
<p class="tag">HOLO-RECORD</p>
<p class="ct">The man who left holes</p>
<p class="who">Dmitri Mendeleev · St Petersburg · 1869 to 1875</p>
<p>He arranged the elements by weight and behaviour, left gaps and predicted their properties. In 1875 Lecoq de Boisbaudran found gallium. Mendeleev wrote that its reported density was too low; better purification raised it from 4.7 to about 5.9. Scandium (1879) and germanium (1886) followed. Not every one of his predictions came true.</p>
<p class="earns"><b>Earns the chemistry:</b> A law that risks being wrong (II.3).</p>
</div>

<div class="card">
<p class="tag">FIELD NOTE</p>
<p class="ct">Numbering the elements</p>
<p class="who">Henry Moseley · Manchester and Oxford · 1913 to 1915</p>
<p>Moseley found that the frequency of each element's characteristic X-rays climbs in regular steps, revealing a whole number for every element and marking the holes. He was killed at Gallipoli on 10 August 1915, aged 27.</p>
<p class="earns"><b>Earns the chemistry:</b> Proton number, not weight, orders the table (II.3).</p>
</div>

<div class="card">
<p class="tag">DELETED SCENE</p>
<p class="ct">Two kinds of neon</p>
<p class="who">Frederick Soddy, Margaret Todd, J. J. Thomson, Francis Aston · 1913 to 1919</p>
<p>Todd, a doctor and family friend, suggested the word isotope, meaning same place, and Soddy used it in 1913. Thomson's apparatus hinted at two neons; in 1919 Aston's mass spectrograph separated masses 20 and 22 cleanly.</p>
<p class="earns"><b>Earns the chemistry:</b> Weighted averages explain odd atomic masses (II.1).</p>
</div>
## Batch III · Sticking Together

<div class="card">
<p class="tag">FIELD NOTE</p>
<p class="ct">The cube in the margin</p>
<p class="who">Gilbert N. Lewis · 1902 sketches, 1916 paper</p>
<p>Teaching, Lewis drew atoms as cubes with electrons at the corners, and later explained a shared bond as cubes sharing an edge. The cube was wrong. The shared pair survived and is still how we draw molecules.</p>
<p class="earns"><b>Earns the chemistry:</b> A wrong model can carry a right idea (III.4).</p>
</div>

<div class="card">
<p class="tag">RIVALRY FILE</p>
<p class="ct">Two Nobels and a wrong helix</p>
<p class="who">Linus Pauling · Caltech · 1932 to 1962</p>
<p>Pauling built a numerical electronegativity scale in 1932 and won the Chemistry Prize in 1954 and the Peace Prize in 1962. In early 1953 he proposed a three-stranded DNA with the phosphates inside, which could not hold together as drawn. Watson and Crick's double helix followed within months.</p>
<p class="earns"><b>Earns the chemistry:</b> Even the master of bonds must check charges (III.1, III.2).</p>
</div>

<div class="card">
<p class="tag">MYTH BUSTED</p>
<p class="ct">Glass discovered on a beach?</p>
<p class="who">Pliny the Elder · first century</p>
<p>Pliny tells of traders resting cooking pots on blocks of natron on a river beach and seeing glass flow. Glass is far older than the tale, and an open cooking fire is unlikely to be hot enough. The ingredients are right: sand, flux, heat.</p>
<p class="earns"><b>Earns the chemistry:</b> Flux and temperature (III.4).</p>
</div>

<div class="card">
<p class="tag">COLD CASE</p>
<p class="ct">No salt molecules?</p>
<p class="who">William Henry and William Lawrence Bragg 1913 · Henry Armstrong 1927</p>
<p>The X-ray structure of rock salt showed ions in a chequered lattice with no separate NaCl pair. Fourteen years later the chemist Henry Armstrong was still protesting in Nature, under the title Poor Common Salt.</p>
<p class="earns"><b>Earns the chemistry:</b> Lattices against molecules (III.2).</p>
</div>

<div class="card">
<p class="tag">FIELD NOTE</p>
<p class="ct">The cake in the battery jar</p>
<p class="who">Jesse and Bessie Littleton · Corning · 1913</p>
<p>Corning had a heat-resistant borosilicate glass for railway use. Littleton, a company physicist, brought home a cut-down battery jar and Bessie Littleton baked a cake in it. Pyrex bakeware followed in 1915. Earlier work by Otto Schott in Jena had shown what boron does for glass.</p>
<p class="earns"><b>Earns the chemistry:</b> Thermal shock depends on structure (III.4).</p>
</div>
## Batch IV · Shape Is Everything

<div class="card">
<p class="tag">HOLO-RECORD</p>
<p class="ct">The physicist of the kitchen sink</p>
<p class="who">Agnes Pockels · Brunswick · 1891</p>
<p>Kept from university, Pockels studied surface films with a home-made trough while running the household. She wrote to Lord Rayleigh, who sent her letter to Nature, where it appeared in 1891.</p>
<p class="earns"><b>Earns the chemistry:</b> Surfaces can be measured with almost nothing (IV.5).</p>
</div>

<div class="card">
<p class="tag">FIELD NOTE</p>
<p class="ct">What is in the fat?</p>
<p class="who">Michel Eugène Chevreul · Paris · 1813 to 1823</p>
<p>Chevreul took soaps apart and showed that fats are compounds of glycerol and fatty acids, so soap-making is a reaction, not a mixing. His book on fats appeared in 1823. He lived to 102.</p>
<p class="earns"><b>Earns the chemistry:</b> Saponification (IV.5).</p>
</div>

<div class="card">
<p class="tag">RIVALRY FILE</p>
<p class="ct">The thesis they nearly sank</p>
<p class="who">Svante Arrhenius · Uppsala and Stockholm · 1884 to 1903</p>
<p>Arrhenius argued that salts split into charged particles in water even with no current flowing. His doctoral examiners gave it a low mark. Ostwald and van 't Hoff saw its worth, and in 1903 it won him the Nobel Prize.</p>
<p class="earns"><b>Earns the chemistry:</b> Electrolytes and particle counting (IV.3, IV.4).</p>
</div>

<div class="card">
<p class="tag">COLD CASE</p>
<p class="ct">Frozen points and counted particles</p>
<p class="who">Richard Watson 1771 · Charles Blagden 1788 · François-Marie Raoult 1880s</p>
<p>Early experimenters saw that dissolved salt lowers water's freezing point, and Blagden found it grows with the amount. Raoult's careful measurements across many solutes showed that what matters is how many particles are dissolved.</p>
<p class="earns"><b>Earns the chemistry:</b> Closes the rink steps (IV.4).</p>
</div>

<div class="card">
<p class="tag">DELETED SCENE</p>
<p class="ct">Shapes from a lecture</p>
<p class="who">Nevil Sidgwick and Herbert Powell 1940 · Ronald Gillespie and Ronald Nyholm 1957</p>
<p>Sidgwick and Powell linked shape to the number of electron pairs. Gillespie and Nyholm sharpened it into the rules taught today, adding that lone pairs push harder.</p>
<p class="earns"><b>Earns the chemistry:</b> VSEPR (IV.1).</p>
</div>
## Batch V · Downhill

<div class="card">
<p class="tag">FIELD NOTE</p>
<p class="ct">A word for the arithmetic</p>
<p class="who">Jeremias Benjamin Richter · 1792</p>
<p>Richter, convinced chemistry was a branch of applied mathematics, studied the fixed amounts in which acids and bases neutralise and coined the word stoichiometry from the Greek for measuring elements.</p>
<p class="earns"><b>Earns the chemistry:</b> Ratios rule the furnace (V.1).</p>
</div>

<div class="card">
<p class="tag">FIELD NOTE</p>
<p class="ct">The ice and the guinea pig</p>
<p class="who">Antoine Lavoisier and Pierre-Simon Laplace · 1782 to 1783</p>
<p>Their calorimeter measured heat by the ice it melted. A guinea pig inside let them compare its warmth with the carbon dioxide it breathed out: breathing looked like slow burning. Shown factually; no animal distress in the art.</p>
<p class="earns"><b>Earns the chemistry:</b> Calorimetry (V.2).</p>
</div>

<div class="card">
<p class="tag">HOLO-RECORD</p>
<p class="ct">Coke at Coalbrookdale</p>
<p class="who">Abraham Darby · Shropshire · 1709</p>
<p>Britain was short of wood for charcoal. Darby succeeded in smelting iron with coke, helped by low-sulfur local coal. Wider adoption took decades.</p>
<p class="earns"><b>Earns the chemistry:</b> Carbon as oxygen thief (V.5).</p>
</div>

<div class="card">
<p class="tag">DELETED SCENE</p>
<p class="ct">The equation hidden in Connecticut</p>
<p class="who">Josiah Willard Gibbs · New Haven · 1875 to 1878</p>
<p>Gibbs published his long work on the equilibrium of mixed substances in the transactions of a small local academy. Maxwell saw its importance; many chemists did not for years, until translations by Ostwald (1892) and Le Chatelier (1899).</p>
<p class="earns"><b>Earns the chemistry:</b> Free energy (V.4).</p>
</div>

<div class="card">
<p class="tag">FIELD NOTE</p>
<p class="ct">A map for furnaces</p>
<p class="who">Harold Ellingham · London · 1944</p>
<p>Ellingham plotted the free energy of oxide formation against temperature, so a smelter could read at a glance which element would take oxygen from which.</p>
<p class="earns"><b>Earns the chemistry:</b> The crossover (V.5).</p>
</div>
## Batch VI · Speed Limits

<div class="card">
<p class="tag">COLD CASE</p>
<p class="ct">The one who almost had it</p>
<p class="who">Henry Le Chatelier · 1901</p>
<p>Seventeen years after stating his principle, Le Chatelier tried to make ammonia under high pressure over iron. Air in the mixture caused a violent explosion and he dropped the work.</p>
<p class="earns"><b>Earns the chemistry:</b> Equilibrium predicts; the engineering still has to survive (VI.4, VI.5).</p>
</div>

<div class="card">
<p class="tag">RIVALRY FILE</p>
<p class="ct">The wheat alarm</p>
<p class="who">William Crookes · Bristol · 1898</p>
<p>Crookes warned that wheat-eating nations would run short of fixed nitrogen as Chilean nitrate ran out, and said chemistry had to draw it from the air.</p>
<p class="earns"><b>Earns the chemistry:</b> Why anyone wanted to climb the hill (VI.5).</p>
</div>

<div class="card">
<p class="tag">HOLO-RECORD</p>
<p class="ct">Haber, then Bosch</p>
<p class="who">Fritz Haber 1909 · Carl Bosch and Alwin Mittasch, BASF, 1909 to 1913</p>
<p>Haber showed a working bench process. Bosch turned it into a plant, solving vessels that hydrogen weakened from inside. Mittasch's team ran thousands of catalyst trials and settled on a promoted iron. The first works opened at Oppau in 1913. Credit is shared, and Robert Le Rossignol built much of Haber's apparatus.</p>
<p class="earns"><b>Earns the chemistry:</b> Speed against yield (VI.3, VI.5).</p>
</div>

<div class="card">
<p class="tag">FIELD NOTE</p>
<p class="ct">The other record</p>
<p class="who">Fritz Haber · 1915 to 1918</p>
<p>Haber led Germany's chlorine gas programme in the First World War, and later received the 1918 Nobel Prize for ammonia. One calm caption, one record, never graphic.</p>
<p class="earns"><b>Earns the chemistry:</b> The same knowledge can feed and harm (VI.5).</p>
</div>

<div class="card">
<p class="tag">FIELD NOTE</p>
<p class="ct">The temperature law</p>
<p class="who">Svante Arrhenius · 1889</p>
<p>Building on van 't Hoff, Arrhenius explained why modest warming speeds reactions so much: only molecules above an energy threshold react, and their share grows steeply.</p>
<p class="earns"><b>Earns the chemistry:</b> Activation energy (VI.2).</p>
</div>
## Batch VII · Acids and Bases

<div class="card">
<p class="tag">MYTH BUSTED</p>
<p class="ct">Every acid has oxygen</p>
<p class="who">Antoine Lavoisier 1770s · Humphry Davy 1810</p>
<p>Lavoisier named oxygen for making acids. Davy could get no oxygen out of muriatic acid or the green gas from it, and concluded the gas was an element: chlorine.</p>
<p class="earns"><b>Earns the chemistry:</b> Test a rule with its counterexample (VII.1).</p>
</div>

<div class="card">
<p class="tag">FIELD NOTE</p>
<p class="ct">pH and the brewery laboratory</p>
<p class="who">S. P. L. Sørensen · Carlsberg Laboratory, Copenhagen · 1909</p>
<p>Studying enzymes in brewing research, Sørensen introduced the pH scale so that tiny hydrogen-ion concentrations could be written and compared.</p>
<p class="earns"><b>Earns the chemistry:</b> A logarithm that solves a real nuisance (VII.2).</p>
</div>

<div class="card">
<p class="tag">FIELD NOTE</p>
<p class="ct">The lemon-juice meter</p>
<p class="who">Arnold Beckman and Glen Joseph · California · 1934</p>
<p>Joseph, a chemist working for citrus growers, could not measure acidity reliably because preservative spoiled the colour tests and glass electrodes gave faint signals. Beckman added a vacuum-tube amplifier and built a sturdy meter.</p>
<p class="earns"><b>Earns the chemistry:</b> Measurement needs instruments (VII.2).</p>
</div>

<div class="card">
<p class="tag">RIVALRY FILE</p>
<p class="ct">Is yeast alive or a chemical?</p>
<p class="who">Louis Pasteur 1857 onward · Eduard Buchner 1897</p>
<p>Pasteur tied fermentation to living cells. Buchner ground yeast, pressed out a cell-free juice, and it still made alcohol. The living cell's chemistry could run outside it. Nobel Prize 1907.</p>
<p class="earns"><b>Earns the chemistry:</b> Fermentation and enzymes (VII.5, VI.3).</p>
</div>

<div class="card">
<p class="tag">DELETED SCENE</p>
<p class="ct">Two letters, one idea</p>
<p class="who">Johannes Brønsted and Thomas Lowry · 1923</p>
<p>Working separately in Denmark and England, both defined acids and bases by the transfer of a proton. The same year Lewis offered a wider view in terms of electron pairs.</p>
<p class="earns"><b>Earns the chemistry:</b> Donor and acceptor (VII.1).</p>
</div>
## Batch VIII · Electron Traffic

<div class="card">
<p class="tag">RIVALRY FILE</p>
<p class="ct">The frog and the pile</p>
<p class="who">Luigi Galvani and Alessandro Volta · 1780s to 1800</p>
<p>Galvani saw frog legs twitch and argued for electricity within the animal. Volta argued the metals mattered, and in 1800 stacked zinc and silver discs with brine-soaked card to make steady current. Each had hold of something real.</p>
<p class="earns"><b>Earns the chemistry:</b> A cell (VIII.3). Animal shown only as a period diagram.</p>
</div>

<div class="card">
<p class="tag">HOLO-RECORD</p>
<p class="ct">Metal that bursts from ash</p>
<p class="who">Humphry Davy · London · 1807</p>
<p>Using a large battery on damp potash, Davy released bright droplets of a new metal, potassium, and soon sodium. His cousin, assisting, recorded that Davy was delighted.</p>
<p class="earns"><b>Earns the chemistry:</b> Electrolysis forces the uphill (VIII.4). Never try this.</p>
</div>

<div class="card">
<p class="tag">FIELD NOTE</p>
<p class="ct">The bookbinder's apprentice</p>
<p class="who">Michael Faraday · 1833 to 1834</p>
<p>Faraday, self-taught while binding books, showed that the amount of substance released is proportional to the charge passed. With William Whewell he introduced words such as electrode, anode, cathode and ion.</p>
<p class="earns"><b>Earns the chemistry:</b> Faraday's law (VIII.4).</p>
</div>

<div class="card">
<p class="tag">COLD CASE</p>
<p class="ct">The protection that ruined the ships</p>
<p class="who">Humphry Davy · Royal Navy · 1824</p>
<p>Davy saved copper hull sheathing by fixing small blocks of zinc or iron to it. It worked too well: without copper dissolving into the water, weed and barnacles settled, and the scheme was dropped for hulls in service.</p>
<p class="earns"><b>Earns the chemistry:</b> Every fix has a side effect (VIII.5).</p>
</div>

<div class="card">
<p class="tag">DELETED SCENE</p>
<p class="ct">Twins of 1886</p>
<p class="who">Charles Hall and Paul Héroult; Julia Hall</p>
<p>Two 22-year-olds, in Ohio and France, found the same electrolytic route to cheap aluminium within weeks of each other. Julia Hall, trained in chemistry, kept records that helped her brother's patent case.</p>
<p class="earns"><b>Earns the chemistry:</b> Electrolysis at industrial scale (VIII.4).</p>
</div>
## Batch IX · Long Chains and Molecules That Heal

<div class="card">
<p class="tag">MYTH BUSTED</p>
<p class="ct">Life force in a flask</p>
<p class="who">Friedrich Wöhler · 1828</p>
<p>Wöhler made urea, a substance of living bodies, from ammonium cyanate. Vitalism did not die that day, as textbooks like to claim, but the wall had a crack.</p>
<p class="earns"><b>Earns the chemistry:</b> Organic matter is matter (IX.1).</p>
</div>

<div class="card">
<p class="tag">RIVALRY FILE</p>
<p class="ct">Are there giant molecules?</p>
<p class="who">Hermann Staudinger 1920 · Wallace Carothers 1935 · Stephanie Kwolek 1965</p>
<p>Many chemists held that rubber and plastics were clumps of small molecules. Staudinger insisted on very long chains (Nobel 1953). Carothers' group at DuPont made nylon 6,6 in 1935. Kwolek spun a thin, cloudy solution others might have thrown out and got the fibre that led to Kevlar.</p>
<p class="earns"><b>Earns the chemistry:</b> Polymers and alignment (IX.3). Carothers' death is not dramatised.</p>
</div>

<div class="card">
<p class="tag">HOLO-RECORD</p>
<p class="ct">Eight mice</p>
<p class="who">Alexander Fleming 1928 · Howard Florey, Ernst Chain, Norman Heatley 1940</p>
<p>Fleming saw mould clear a ring of germs but could not get the substance out in quantity. In Oxford, Heatley devised extraction rigs from bedpans and baths. On 25 May 1940 eight infected mice were tried; the four given penicillin survived the night.</p>
<p class="earns"><b>Earns the chemistry:</b> Extraction and partition (IX.4).</p>
</div>

<div class="card">
<p class="tag">HOLO-RECORD</p>
<p class="ct">The woman who saw molecules</p>
<p class="who">Dorothy Crowfoot Hodgkin · Oxford · 1945 to 1969</p>
<p>Hodgkin used X-ray diffraction to solve penicillin, then vitamin B12, then insulin after more than three decades of returning to it, with arthritis in her hands. Nobel Prize 1964.</p>
<p class="earns"><b>Earns the chemistry:</b> Seeing structure (IX.5).</p>
</div>

<div class="card">
<p class="tag">DELETED SCENE</p>
<p class="ct">Designing on purpose</p>
<p class="who">Gertrude Elion and George Hitchings · from 1944</p>
<p>Unable to win funding for a doctorate, Elion went into industry and built drugs that imitate the building blocks germs and cancers need. Nobel Prize 1988.</p>
<p class="earns"><b>Earns the chemistry:</b> Rational design (IX.5).</p>
</div>
Kekulé's ring and the willow-bark-to-aspirin story are held as short SIDE BURNER extras for Batch IX.

## Finale · The Grand Batch

<div class="card">
<p class="tag">COLD CASE</p>
<p class="ct">Wash your hands</p>
<p class="who">Ignaz Semmelweis · Vienna · 1847</p>
<p>In one maternity clinic deaths ran about three times higher than in the midwives' clinic. Semmelweis had doctors wash in chlorinated lime and the rate fell sharply. He could not explain it and was widely dismissed.</p>
<p class="earns"><b>Earns the chemistry:</b> A blank run in real life: change one thing (Blank Run).</p>
</div>

<div class="card">
<p class="tag">HOLO-RECORD</p>
<p class="ct">The atom that split on a walk</p>
<p class="who">Lise Meitner and Otto Frisch · 1938 to 1939</p>
<p>In exile, Meitner worked out with her nephew what Hahn and Strassmann's barium meant: the uranium nucleus had split. The Nobel went to Hahn alone. A pointer to the sister physics app; no nuclear teaching here.</p>
<p class="earns"><b>Earns the chemistry:</b> Some questions leave chemistry (Still on the Bench).</p>
</div>

<div class="card">
<p class="tag">MYTH BUSTED</p>
<p class="ct">The superconductor that was not</p>
<p class="who">LK-99 · 2023</p>
<p>A preprint claimed a superconductor at room temperature and normal pressure. Laboratories rushed to repeat it; impurities such as copper sulfide explained the striking signs. The prize is still unclaimed.</p>
<p class="earns"><b>Earns the chemistry:</b> How a claim is tested (Still on the Bench).</p>
</div>

<div class="card">
<p class="tag">FIELD NOTE</p>
<p class="ct">The sky was repairable</p>
<p class="who">Mario Molina and F. Sherwood Rowland 1974 · Montreal Protocol 1987</p>
<p>They calculated that long-lived chlorofluorocarbons would destroy stratospheric ozone. Measurements bore out the danger and nations agreed to phase them out.</p>
<p class="earns"><b>Earns the chemistry:</b> Chemistry can undo damage (closing card).</p>
</div>

## Before captions are written

Confirm against primary or museum sources: Lavoisier's translation and engraving details; the Dürkheim water volume (sources differ in units); Chevreul and Blagden dates; the wording of any quotation; Julia Hall's role; the Heatley mouse protocol. Captions use no quotation marks unless the exact words are sourced.


# Section 5 · Bench Runs, Apparatus and Molecular Visuals

**Gate meanings.** **BUILD:** drawn live (SVG or Canvas) because it is crisp as vector and diagram. **PRE-RENDER + OVERLAY:** realism needs a rendered still or short frame sequence, with live, hit-testable layers and readouts on top. **CUT / REDESIGN:** the obvious version would look cartoonish or stutter; the replacement is given.

**Rules for every piece.** A failable order with a hidden quantity; par and stars; a failure that shows why; a LEAVE ONE OUT switch; a fixed random seed for testing; no calculus; touch targets 44 px or more; text 16 px or more; a still-image fallback when motion is reduced. Every readout comes from the stated model, and each model has an automated answer check before release.

**Acceptance test for each:** 60 frames a second on the target iPad or no animation; labels never overlap at 1180 × 820; a reviewer cannot call it a cartoon. A piece that fails does not ship.

## Batch I (five runs exist; re-skin and test)

| Piece | Player controls | Model (checked in SymPy) | Picture on iPad | Gate |
|---|---|---|---|---|
| Sealed Scale | sample, stopper, flame, predict mass | $m'=m+\Delta m_{O}$; sealed: $\Delta m=0$ | brass balance render, live needle and flame glow | <span class="g p">PRE-RENDER + OVERLAY</span> replace current flat art |
| Still and Pan | flame, condenser, pan size, pour | 25% of 15 MJ/kg; 2.59 MJ per L | copper pot render; live level, steam opacity, fuel bar | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Ratio Forge | scoop masses, forge | $m_{used}=\min$ by fixed ratio | sealed chamber; leftover pile as sprites | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Mole Counter | pour, lock, count | $n=m/M$ | real scoop and crate stills; live balance | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Balloon Bench | valve, heater, piston | $PV=nRT$ | glass, piston and balloon outlines scaled live | <span class="g b">BUILD</span> |
| Apparatus: gas-law graph | drag P, V, T | $P\propto 1/V$, $V\propto T$ | vector plot with particle box of 40 dots | <span class="g b">BUILD</span> |

## Batch II · The Outer Shell

| Piece | Player controls | Model (checked in SymPy) | Picture on iPad | Gate |
|---|---|---|---|---|
| Isotope Sorter | add protons, neutrons, electrons; set abundances | $\bar A=\sum f_im_i$ | labelled counts and a mass-spectrum bar chart; no solar-system atom | <span class="g b">BUILD</span> |
| Spectrum Bench | light a sample, slide reference lines | $E=hc/\lambda$; fixed line tables | flame photos per element; line spectra drawn from published wavelengths | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Card Table | drag element cards, leave gaps | neighbour averages against measured values | parchment cards | <span class="g b">BUILD</span> |
| Shell Stacker | place electrons | filling order to $Z=20$; subshell view | probability shading by shell, not orbiting beads | <span class="g b">BUILD</span> |
| Trend Puller | pull electrons one by one | tabulated ionisation energies | energy bars and scaled radii from data | <span class="g b">BUILD</span> |
| Apparatus: the Element Map | tap to reveal why | $Z$ ordering | vector table that assembles column by column | <span class="g b">BUILD</span> |
| Visual: atom as solar system | none | none | planet orbits are wrong and look childish | <span class="g c">CUT / REDESIGN</span> shell shading and energy ladder |

## Batch III · Sticking Together

| Piece | Player controls | Model (checked in SymPy) | Picture on iPad | Gate |
|---|---|---|---|---|
| Bond Tug | pick two atoms | $\Delta\chi$ from Pauling values | two nuclei with a density cloud that leans | <span class="g b">BUILD</span> |
| Lattice Bench | place ions, strike a layer | $q$ balance; $U\propto q_+q_-/r$ | shaded spheres in isometric view; layer shift | <span class="g b">BUILD</span> |
| Metal Press | hammer, add alloy atoms | layer slip threshold (stylised, stated) | sphere layers; photo of worked copper | <span class="g b">BUILD</span> |
| Flux Furnace | sand, soda, lime, heat | fitted melt and durability curves from published data ranges | furnace and melt as rendered frames; live gauges | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Bond Ledger | drag coefficients, break and make bonds | atom matrix; $\Delta H\approx\sum E_b-\sum E_m$ | ball-and-stick with ledger columns | <span class="g b">BUILD</span> |
| Apparatus: Lewis builder | drag electron pairs | valence count check | clean line structures | <span class="g b">BUILD</span> |
| Visual: molten glass flow | none | none | live fluid simulation will look like syrup | <span class="g c">CUT / REDESIGN</span> filmed-style rendered frames |

## Batch IV · Shape Is Everything

| Piece | Player controls | Model (checked in SymPy) | Picture on iPad | Gate |
|---|---|---|---|---|
| Pair Pusher | drag electron pairs on a sphere | minimise $\sum 1/r_{ij}$ with lone-pair weight | own lightweight 3-D ball-and-stick with soft shading | <span class="g b">BUILD</span> |
| Heating Curve | add heat in steps | $q=mc\Delta T$, $q=mL$ | live curve beside rendered ice, water, steam states | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Dissolve Tank | choose solute and solvent | solubility table; $c=n/V$ | beaker render; hydrated-ion inset drawn as spheres | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Freeze Steps | choose salt and dose | $\Delta T_f=iK_fm$ | icy step stills, wet-area overlay | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Soap Bench | tail, head, water hardness | rule-based cleaning score, stated as a model | cross-section micelle diagram and plate stills | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Apparatus: hydrogen-bond net | cool and warm | open ice frame against liquid | sphere lattice, two states | <span class="g b">BUILD</span> |
| Visual: free-moving molecular dynamics | none | none | too heavy and too noisy to teach | <span class="g c">CUT / REDESIGN</span> two or three fixed states |

## Batch V · Downhill

| Piece | Player controls | Model (checked in SymPy) | Picture on iPad | Gate |
|---|---|---|---|---|
| Limiting Line | ore and char sliders | $\min(n_i/\nu_i)$; yield | crates emptying in step with the equation | <span class="g b">BUILD</span> |
| Calorimeter | choose fuel, ignite | $q=mc\Delta T$ with cup constant | calorimeter render; live temperature trace | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Hess Ladder | flip and scale reaction tiles | $\Delta H$ sum | energy-level diagram | <span class="g b">BUILD</span> |
| Shuffle Box | mix particles, set temperature | $S=k\ln W$ for a small lattice; $\Delta G$ | grid of particles with exact count readout | <span class="g b">BUILD</span> |
| Furnace | air, char, temperature, carbon | $\Delta G=\Delta H-T\Delta S$ lines | furnace interior frames; live Ellingham chart | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Apparatus: iron-carbon scale | slide carbon percent | simplified property bands | micrograph-style rendered samples | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Visual: blast and pour spectacle | none | none | spectacle without information; safety tone | <span class="g c">CUT / REDESIGN</span> calm glow states |

## Batch VI · Speed Limits

| Piece | Player controls | Model (checked in SymPy) | Picture on iPad | Gate |
|---|---|---|---|---|
| Collision Chamber | concentration, temperature, area | collision fraction $e^{-E_a/RT}$ with orientation factor | small particle box; counted successful hits | <span class="g b">BUILD</span> |
| Hill and Heat | temperature, hill height | $k=Ae^{-E_a/RT}$ | energy curve and speed distribution | <span class="g b">BUILD</span> |
| Catalyst Rack | choose surface, poison | two-path $E_a$ comparison | surface lattice with molecules landing, stepped states | <span class="g b">BUILD</span> |
| Equilibrium Tank | add, remove, squeeze, heat | ICE solve; $K(T)$ | sealed flask colour from rendered states; live bars | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Plant Board | temperature, pressure, recycle | equilibrium fit plus rate; cost | flow diagram over a plant matte painting | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Apparatus: tagged-atom tracker | watch exchange | equal forward and reverse rates | two-colour dot box | <span class="g b">BUILD</span> |

## Batch VII · Acids and Bases

| Piece | Player controls | Model (checked in SymPy) | Picture on iPad | Gate |
|---|---|---|---|---|
| Proton Pass | drag a proton | conjugate pairs | shaded molecules; proton is the only mover | <span class="g b">BUILD</span> |
| Dilution Ladder | dilute by tens | $\text{pH}=-\log[H^+]$, water term | test-tube row with measured indicator colours | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Lamp Jars | pick acid and strength | $K_a$ quadratic solve | conductivity lamp render with live brightness | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Buffer Bath | add acid or base | Henderson-Hasselbalch with capacity | beaker colour states; live particle counts | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Titration Stand | drip tap, pick indicator | exact charge-balance solve | burette and flask render; live curve | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Apparatus: blood-breath loop | change breathing | bicarbonate ratio | body-neutral loop diagram | <span class="g b">BUILD</span> |

## Batch VIII · Electron Traffic

| Piece | Player controls | Model (checked in SymPy) | Picture on iPad | Gate |
|---|---|---|---|---|
| Electron Tracker | move electrons between species | oxidation-state rules | ledger with shaded ions | <span class="g b">BUILD</span> |
| Metal Ladder | dip strips | order from $E^\circ$ | strip and solution stills with deposit overlays | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Cell Builder | metals, bridge, stack | $E_{cell}$, $\Delta G=-nFE$ | beakers and wire render; current shown as a meter and flowing marks | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Plating Bath | current, time | $m=ItM/(zF)$ | spoon thickness overlay; balance | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Hull Bench | place zinc, coating, scratch | anode choice; consumption by Faraday | hull section painting with corrosion layers | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Apparatus: standard-potential scale | tap a pair | differences of $E^\circ$ | vertical vector scale | <span class="g b">BUILD</span> |

## Batch IX · Long Chains and Molecules That Heal

| Piece | Player controls | Model (checked in SymPy) | Picture on iPad | Gate |
|---|---|---|---|---|
| Isomer Builder | snap carbons and hydrogens | graph equivalence check | flat skeletal plus optional 3-D stick | <span class="g b">BUILD</span> |
| Handle Snap | attach groups | property rules table | skeletal formulas and specimen stills | <span class="g b">BUILD</span> |
| Chain Loom | length, align, cross-link | trend model for strength, stated | fibre bundle drawing and microscope-style stills | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Extraction Funnel | washes and acidity | $f_{left}=(1+K_DV_o/(nV_w))^{-n}$ | separating-funnel render, two live layers | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Docking Bay | rotate, change one group | scored fit; $\theta=[L]/([L]+K_d)$ | 2-D pocket with shape and charge, shaded | <span class="g b">BUILD</span> |
| Diffraction Bench | move atoms in a flat cell | Fourier transform of the cell; Bragg | live spot pattern on canvas beside a density map | <span class="g b">BUILD</span> |
| Apparatus: Bragg planes | tilt the beam, change spacing | $n\lambda=2d\sin\theta$ | two waves and rows of dots in vector | <span class="g b">BUILD</span> |
| Visual: spinning protein ribbon | none | none | real structures need heavy assets and read as noise | <span class="g c">CUT / REDESIGN</span> one pre-rendered pocket close-up |

## Finale · The Grand Batch

| Piece | Player controls | Model (checked in SymPy) | Picture on iPad | Gate |
|---|---|---|---|---|
| Domino Board | switch off a rule, order failures | directed dependency graph | colony map stills with unlit gauges | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Hospital Planner | order stations, allot fuel | earlier checked models chained | station stills with live ledger | <span class="g p">PRE-RENDER + OVERLAY</span> |
| Visual: collapsing-world animation | none | none | would be a cartoon catastrophe | <span class="g c">CUT / REDESIGN</span> quiet before and after stills |

## Signature molecule and equation visuals

| Batch | Molecular visuals (drawn by code) | Equation visuals (live) | Gate |
|---|---|---|---|
| I | water, carbon dioxide, iron sulfide lattice, salt dissolving | balancing mass ledger; $n=m/M$ scoop bar | <span class="g b">BUILD</span> |
| II | isotope nuclei counts, shell and subshell shading | weighted-average beam; energy ladder for $E=hc/\lambda$ | <span class="g b">BUILD</span> |
| III | salt, metal and silica lattices; Lewis pairs | coefficient sliders with atom tallies; bond-energy columns | <span class="g b">BUILD</span> |
| IV | VSEPR set, water cluster, ice frame, micelle cross-section | heating curve; net ionic strike-through | <span class="g b">BUILD</span> |
| V | ore, carbon monoxide and dioxide; iron packing | Hess ladder; crossover lines | <span class="g b">BUILD</span> |
| VI | nitrogen triple bond, surface steps of ammonia | Arrhenius plot; ICE table that fills itself only after a guess | <span class="g b">BUILD</span> |
| VII | hydronium, ethanoic acid and ethanoate, bicarbonate | pH ladder of tens; titration curve | <span class="g b">BUILD</span> |
| VIII | ions at electrodes, rust layer section | half-equations that cancel electrons | <span class="g b">BUILD</span> |
| IX | isomer sets, nylon and aramid chains, aspirin, penicillin core | partition bars; Bragg construction | <span class="g b">BUILD</span>; large molecules checked atom by atom |
| Finale | recalls all of the above | master dependency map | <span class="g b">BUILD</span> |

## Equation and molecule display standard

- All formulas, charges, state symbols and isotopes are typeset (KaTeX with chemistry extension), stored locally, never typed as plain text.
- Molecules use one house style: shaded spheres with correct bond angles and relative sizes, a fixed colour key shown beside them (colour is a convention and is said to be one), black backgrounds never.
- Real substances are shown as they look (colour, lustre, grain), rendered or photographed with rights cleared; a model and the real thing sit side by side on the Specimen Shelf.
- Exact formulas and bond counts in any picture are checked by hand against the script, because image generators get molecules wrong. **Molecular models are drawn by code, not by the image generator.**


# Section 6 · Art Manifest

Exact slot, zero crop. Sizes are final file sizes (twice the on-screen size). **Story and page art** is painted, grounded and cinematic in the canonical character style; **specimens** are rendered as real materials; **molecule models are drawn by code.** No words in any image. Lab art sheets carry Avi's canonical references; historical sheets never do, and say "no modern people, no teenagers".

## Batch I · What Is Stuff?

| Page art | Size | Picture |
|---|---|---|
| Opening page | 2360 × 1384 | Dawn at Saltmarsh Landing: the split rain tank, the sea beyond, one copper pot |
| Closing page | 2360 × 1384 | Sunset: two full jars, clear water and white salt, on the Kitchen shelf |
| Wide banner | 2280 × 480 | Long stone bench: balance, still, salt pan, sea window |

**Bench File thumbnails (480 × 360) and story panels**

| Bench File thumbnail | Thumbnail subject | Panels 4:3 (1280 × 960) | Panels 16:9 (1280 × 720) |
|---|---|---|---|
| The Sealed Scale | brass balance with a sealed flask | 8 | 4 |
| Seawater Is a Crowd | cloth filter dripping into a tasting cup | 7 | 4 |
| Fixed Ratios | iron and sulfur heaps on a two-pan balance | 7 | 4 |
| Counting by Weighing | scoop of iron beside a bucket of pucks | 7 | 3 |
| Air Has Weight | balloon on a balance over a frosted rink board | 7 | 3 |

**Acid Test tile (480 × 360):** Cass's examiner clipboard beside this Batch's unlocked material. **Storeroom thumbnails (400 × 300), 10:** Where did the phlogiston go? · Who discovered oxygen? · The engraver in the laboratory · Just a sip of seawater? · Why does salt melt the rink steps? · The colour-blind atom man · The kilogram's new anchor · Fifty years ignored · A hundred and one days of boiling · One recipe or any recipe?. **Storeroom record panels (1280 × 960):** 12.

**Specimen Shelf (600 × 600), 32 cards**

- **Molecule and structure models, drawn by code (5):** water, carbon dioxide, oxygen, hydrogen, nitrogen.
- **Substances (15):** sea salt crystals, halite cube, seawater, magnesium ribbon, iron wool, rust, iron filings, sulfur, iron sulfide, black copper oxide, red copper oxide, copper, charcoal, baking soda, driftwood ash.
- **Glassware and apparatus (12):** beam balance, sealed flask, glass pelican, copper pot, condenser stone, evaporating pan, conical flask, stopper, measuring cylinder, gas syringe, balloon, pressure gauge.

**New model sheets.** Lab: Avi with hockey kit. Historical, kept separate: Carl Wilhelm Scheele, Claude-Louis Berthollet.

## Batch II · The Outer Shell

| Page art | Size | Picture |
|---|---|---|
| Opening page | 2360 × 1384 | Survey crew's crates of unnamed rocks spread under a lamp |
| Closing page | 2360 × 1384 | The Element Map glowing on the Kitchen wall |
| Wide banner | 2280 × 480 | Spectroscope on the bench throwing a line spectrum |

**Bench File thumbnails (480 × 360) and story panels**

| Bench File thumbnail | Thumbnail subject | Panels 4:3 (1280 × 960) | Panels 16:9 (1280 × 720) |
|---|---|---|---|
| Same Name, Different Weight | two chlorine counts on a mass-spectrum trace | 4 | 6 |
| Fingerprints of Light | yellow and violet flames side by side | 4 | 6 |
| The Gaps That Spoke | element cards with one empty slot | 4 | 6 |
| Shell Stacker | shaded shell model of sodium | 4 | 6 |
| Size and Greed | lithium, sodium and potassium in oil | 4 | 6 |

**Acid Test tile (480 × 360):** Cass's examiner clipboard beside this Batch's unlocked material. **Storeroom thumbnails (400 × 300), 5:** The element found in a spa · An element in the Sun first · The man who left holes · Numbering the elements · Two kinds of neon. **Storeroom record panels (1280 × 960):** 10.

**Specimen Shelf (600 × 600), 30 cards**

- **Molecule and structure models, drawn by code (4):** helium atom shells, neon isotopes, sodium atom and ion, chlorine atom and ion.
- **Substances (20):** sodium under oil, potassium under oil, lithium, magnesium, calcium, aluminium, silicon, phosphorus (red), chlorine in sealed tube, bromine ampoule, iodine crystals, gallium, germanium, argon discharge tube, neon discharge tube, helium discharge tube, sodium flame, potassium flame, copper flame, strontium flame.
- **Glassware and apparatus (6):** spectroscope, diffraction grating, flame loop, discharge tube holder, mass spectrograph, element card set.

**New model sheets.** Lab: none new (reuse cast). Historical, kept separate: Robert Bunsen, Gustav Kirchhoff, Jules Janssen, Norman Lockyer, William Ramsay, Dmitri Mendeleev, Henry Moseley, Margaret Todd, Francis Aston, Frederick Soddy.

## Batch III · Sticking Together

| Page art | Size | Picture |
|---|---|---|
| Opening page | 2360 × 1384 | Broken jars on the beach at first light |
| Closing page | 2360 × 1384 | A shelf of clear colony-made vessels catching the sun |
| Wide banner | 2280 × 480 | Furnace mouth, sand, soda and finished glass |

**Bench File thumbnails (480 × 360) and story panels**

| Bench File thumbnail | Thumbnail subject | Panels 4:3 (1280 × 960) | Panels 16:9 (1280 × 720) |
|---|---|---|---|
| The Tug-of-War | two nuclei sharing a leaning cloud | 4 | 6 |
| Why Salt Cracks | split salt crystal beside a dented copper pot | 4 | 6 |
| Why Metal Bends | hammered copper bowl | 4 | 6 |
| Sand Into Glass | glowing crucible of new glass | 4 | 6 |
| The Bond Ledger | bond ledger with two flames | 4 | 6 |

**Acid Test tile (480 × 360):** Cass's examiner clipboard beside this Batch's unlocked material. **Storeroom thumbnails (400 × 300), 5:** The cube in the margin · Two Nobels and a wrong helix · Glass discovered on a beach? · No salt molecules? · The cake in the battery jar. **Storeroom record panels (1280 × 960):** 10.

**Specimen Shelf (600 × 600), 30 cards**

- **Molecule and structure models, drawn by code (10):** hydrogen chloride, sodium chloride lattice, magnesium chloride lattice, silica network, glass network with sodium, copper metal packing, methane, propane, diamond, graphite.
- **Substances (12):** quartz crystal, beach sand, soda ash, limestone, soda-lime glass, borosilicate glass, obsidian, gold coin, bronze, steel blade, calcite, iron(III) oxide.
- **Glassware and apparatus (8):** crucible, tongs, furnace, blowpipe, mortar and pestle, conductivity tester, hammer and anvil, melting dish.

**New model sheets.** Lab: none new (reuse cast). Historical, kept separate: Gilbert N. Lewis, Linus Pauling, Pliny the Elder, William Henry Bragg, William Lawrence Bragg, Henry Armstrong, Jesse Littleton, Bessie Littleton.

## Batch IV · Shape Is Everything

| Page art | Size | Picture |
|---|---|---|
| Opening page | 2360 × 1384 | Iced steps and the infirmary lamp in a blue morning |
| Closing page | 2360 × 1384 | Bars of pale soap curing on racks, steam in the window |
| Wide banner | 2280 × 480 | Water, oil and foam in a row of glass beakers |

**Bench File thumbnails (480 × 360) and story panels**

| Bench File thumbnail | Thumbnail subject | Panels 4:3 (1280 × 960) | Panels 16:9 (1280 × 720) |
|---|---|---|---|
| Electron Pairs Push | tetrahedral methane model | 4 | 6 |
| The Weird Water Molecule | ice cube riding high in a glass | 4 | 6 |
| Like Dissolves Like | oil layer over salt water | 4 | 6 |
| The Crowd Changes the Rules | salted icy step | 4 | 6 |
| Two-Faced Molecules | grease drop wrapped in a micelle | 4 | 6 |

**Acid Test tile (480 × 360):** Cass's examiner clipboard beside this Batch's unlocked material. **Storeroom thumbnails (400 × 300), 5:** The physicist of the kitchen sink · What is in the fat? · The thesis they nearly sank · Frozen points and counted particles · Shapes from a lecture. **Storeroom record panels (1280 × 960):** 10.

**Specimen Shelf (600 × 600), 28 cards**

- **Molecule and structure models, drawn by code (10):** ammonia, boron trifluoride, hydrogen sulfide, water cluster, ice frame, hydrated sodium ion, fatty-acid soap ion, micelle, glycerol, fat molecule.
- **Substances (10):** ice cube floating, snow crystal, olive oil, tallow, washing soda, hard-water scum, limescale, soap bar, sugar crystals, road salt.
- **Glassware and apparatus (8):** volumetric flask, beaker, dropper, thermometer, hot plate, surface trough, filter funnel, conductivity lamp.

**New model sheets.** Lab: Lavoisier hologram. Historical, kept separate: Agnes Pockels, Lord Rayleigh, Michel Chevreul, Svante Arrhenius, Charles Blagden, François-Marie Raoult, Ronald Gillespie, Ronald Nyholm.

## Batch V · Downhill

| Page art | Size | Picture |
|---|---|---|
| Opening page | 2360 × 1384 | A half-built shelter, red cliff and a stack of charred timber |
| Closing page | 2360 × 1384 | First forged nails glowing down to grey on the anvil |
| Wide banner | 2280 × 480 | Ore, char and the furnace under a night sky |

**Bench File thumbnails (480 × 360) and story panels**

| Bench File thumbnail | Thumbnail subject | Panels 4:3 (1280 × 960) | Panels 16:9 (1280 × 720) |
|---|---|---|---|
| Who Runs Out First | ore and char piles of unequal size | 4 | 6 |
| Keeping Score of Heat | calorimeter with thermometer | 4 | 6 |
| Every Road, Same Height | three stepped stone ledges | 4 | 6 |
| The Messy Side | ice melting in a warm hand | 4 | 6 |
| Stealing Oxygen | red ore turning to grey iron | 4 | 6 |

**Acid Test tile (480 × 360):** Cass's examiner clipboard beside this Batch's unlocked material. **Storeroom thumbnails (400 × 300), 5:** A word for the arithmetic · The ice and the guinea pig · Coke at Coalbrookdale · The equation hidden in Connecticut · A map for furnaces. **Storeroom record panels (1280 × 960):** 10.

**Specimen Shelf (600 × 600), 19 cards**

- **Molecule and structure models, drawn by code (3):** carbon monoxide, iron oxide unit, iron packing with carbon.
- **Substances (8):** hematite ore, coke, slag, pig iron, wrought iron, steel, cast iron fracture, limestone flux.
- **Glassware and apparatus (8):** bomb calorimeter, coffee-cup calorimeter, ice calorimeter, blast furnace section, bellows, anvil, tongs and hammer, stopwatch.

**New model sheets.** Lab: none new (reuse cast). Historical, kept separate: Jeremias Richter, Pierre-Simon Laplace, Abraham Darby, Josiah Willard Gibbs, Harold Ellingham.

## Batch VI · Speed Limits

| Page art | Size | Picture |
|---|---|---|
| Opening page | 2360 × 1384 | Pale, spent field rows and a thin seed sack |
| Closing page | 2360 × 1384 | Green rows under evening light, an irrigation channel clear |
| Wide banner | 2280 × 480 | Pressure vessel, pipework and the field beyond |

**Bench File thumbnails (480 × 360) and story panels**

| Bench File thumbnail | Thumbnail subject | Panels 4:3 (1280 × 960) | Panels 16:9 (1280 × 720) |
|---|---|---|---|
| Collisions | sealed flask of mixed gases | 4 | 6 |
| The Hill | log on a shelf beside an unlit match | 4 | 6 |
| A Shortcut Over the Hill | iron catalyst granules | 4 | 6 |
| The Count Pushes Back | two-tone flask holding steady | 4 | 6 |
| Bread From Air | pressure vessel and wheat ear | 4 | 6 |

**Acid Test tile (480 × 360):** Cass's examiner clipboard beside this Batch's unlocked material. **Storeroom thumbnails (400 × 300), 5:** The one who almost had it · The wheat alarm · Haber, then Bosch · The other record · The temperature law. **Storeroom record panels (1280 × 960):** 10.

**Specimen Shelf (600 × 600), 20 cards**

- **Molecule and structure models, drawn by code (6):** nitrogen triple-bond close-up, ammonia on iron surface, hydrogen iodide, iodine molecule, dinitrogen tetroxide, nitrogen dioxide.
- **Substances (8):** iron catalyst granules, manganese dioxide, sodium nitrate, ammonium nitrate fertiliser, potash, wheat, algae bloom water, stalactite.
- **Glassware and apparatus (6):** pressure vessel section, catalyst bed, gas-tight syringe, water bath, colour comparator, compressor.

**New model sheets.** Lab: none new (reuse cast). Historical, kept separate: Henry Le Chatelier, William Crookes, Fritz Haber, Carl Bosch, Alwin Mittasch, Robert Le Rossignol.

## Batch VII · Acids and Bases

| Page art | Size | Picture |
|---|---|---|
| Opening page | 2360 × 1384 | Infirmary shelf: spoiled milk, sharp vinegar, a red patch of skin |
| Closing page | 2360 × 1384 | Calm kitchen: mild soap, rising dough, sealed ferment jars |
| Wide banner | 2280 × 480 | A row of indicator colours from red to violet |

**Bench File thumbnails (480 × 360) and story panels**

| Bench File thumbnail | Thumbnail subject | Panels 4:3 (1280 × 960) | Panels 16:9 (1280 × 720) |
|---|---|---|---|
| What Makes It Sour? | cabbage-indicator colour row | 4 | 6 |
| A Ladder of Tens | lemon drop falling into a tall glass | 4 | 6 |
| Strong Is Not Concentrated | two conductivity lamps, bright and dim | 4 | 6 |
| The Shock Absorber | two beakers, one holding its colour | 4 | 6 |
| The Turning Point | burette drop at the colour change | 4 | 6 |

**Acid Test tile (480 × 360):** Cass's examiner clipboard beside this Batch's unlocked material. **Storeroom thumbnails (400 × 300), 5:** Every acid has oxygen · pH and the brewery laboratory · The lemon-juice meter · Is yeast alive or a chemical? · Two letters, one idea. **Storeroom record panels (1280 × 960):** 10.

**Specimen Shelf (600 × 600), 22 cards**

- **Molecule and structure models, drawn by code (8):** hydronium ion, hydroxide ion, ethanoic acid, ethanoate ion, bicarbonate ion, carbonic acid, glucose, ethanol.
- **Substances (7):** lemon, vinegar, red cabbage, cabbage indicator series, yeast, bread dough, sour milk.
- **Glassware and apparatus (7):** burette, pipette, pH meter, indicator strips, test-tube rack, magnetic stirrer, airlock jar.

**New model sheets.** Lab: none new (reuse cast). Historical, kept separate: Humphry Davy, S. P. L. Sørensen, Arnold Beckman, Glen Joseph, Louis Pasteur, Eduard Buchner, Johannes Brønsted, Thomas Lowry.

## Batch VIII · Electron Traffic

> Dec 30, 2026 (ET): the 9 painterly WebPs are ready on `origin/wip/m8-batch8-art` (`assets/art/batch8/`, with `MANIFEST.md`), relit. Shipped sizes follow the later handover: banner, opener and closer 1280 × 720; thumbnails 960 × 720.

| Page art | Size | Picture |
|---|---|---|
| Opening page | 2360 × 1384 | A dead radio mast and a rust-streaked hull |
| Closing page | 2360 × 1384 | Radio lamp lit; the repaired boat riding clean |
| Wide banner | 2280 × 480 | Zinc, copper and a stacked pile with wires |

**Bench File thumbnails (480 × 360) and story panels**

| Bench File thumbnail | Thumbnail subject | Panels 4:3 (1280 × 960) | Panels 16:9 (1280 × 720) |
|---|---|---|---|
| Follow the Electron | rusty nail in blue solution | 4 | 6 |
| Who Wants Them More? | four metal strips in four dishes | 4 | 6 |
| The Pile | zinc and copper stack making an electric spark (VIII.3 now shows a spark, not a lamp) | 4 | 6 |
| Running It Backwards | bubbles rising from two electrodes | 4 | 6 |
| The Sacrificial Shield | zinc block on a ship's hull | 4 | 6 |

**Acid Test tile (480 × 360):** Cass's examiner clipboard beside this Batch's unlocked material. **Storeroom thumbnails (400 × 300), 5:** The frog and the pile · Metal that bursts from ash · The bookbinder's apprentice · The protection that ruined the ships · Twins of 1886. **Storeroom record panels (1280 × 960):** 10.

**Specimen Shelf (600 × 600), 20 cards**

- **Molecule and structure models, drawn by code (3):** copper ion in water, iron ions, water splitting.
- **Substances (10):** zinc, silver, lead, copper sulfate crystals, copper-plated spoon, aluminium ingot, bauxite, green patina, zinc anode block, fouled copper sheet.
- **Glassware and apparatus (7):** voltaic pile, two-beaker cell, salt bridge, voltmeter, electrolysis apparatus, power supply, sandpaper and clips.

**New model sheets.** Lab: none new (reuse cast). Historical, kept separate: Luigi Galvani, Alessandro Volta, Michael Faraday, William Whewell, Charles Hall, Paul Héroult, Julia Hall, Edmund Davy.

## Batch IX · Long Chains and Molecules That Heal

> Dec 30, 2026 (ET): the 9 painterly WebPs are ready on `origin/wip/m9-batch9-art` (`assets/art/batch9/`, with `MANIFEST.md`), at the shipped sizes: banner, opener and closer 1280 × 720; thumbnails 960 × 720.

| Page art | Size | Picture |
|---|---|---|
| Opening page | 2360 × 1384 | Frayed nets on the quay and a lamp in the sick room |
| Closing page | 2360 × 1384 | New rope coiled; a filled vial beside the sleeping patient's lamp |
| Wide banner | 2280 × 480 | Fibres, a mould plate and an X-ray spot pattern |

**Bench File thumbnails (480 × 360) and story panels**

| Bench File thumbnail | Thumbnail subject | Panels 4:3 (1280 × 960) | Panels 16:9 (1280 × 720) |
|---|---|---|---|
| Carbon's Four Arms | two bottles with the same formula card left blank | 4 | 6 |
| Handles | molecular model with one group being swapped | 4 | 6 |
| Giant Chains | stretched fibre bundle | 4 | 6 |
| Lock and Key | mould plate with a clear ring | 4 | 6 |
| Seeing, Then Designing | X-ray spot pattern | 4 | 6 |

**Acid Test tile (480 × 360):** Cass's examiner clipboard beside this Batch's unlocked material. **Storeroom thumbnails (400 × 300), 5:** Life force in a flask · Are there giant molecules? · Eight mice · The woman who saw molecules · Designing on purpose. **Storeroom record panels (1280 × 960):** 10.

**Specimen Shelf (600 × 600), 28 cards**

- **Molecule and structure models, drawn by code (10):** butane isomers, benzene, ethanol and dimethyl ether, urea, ethylene and polyethylene, nylon 6,6, aramid sheet, salicylic acid, aspirin, penicillin core.
- **Substances (10):** raw cotton, wool, silk, nylon thread, aramid weave, vulcanised rubber, perished rubber, willow bark, penicillin mould plate, aspirin crystals.
- **Glassware and apparatus (8):** separating funnel, round-bottom flask, condenser, chromatography column, X-ray diffraction camera, petri dish, light microscope, molecular model kit.

**New model sheets.** Lab: none new (reuse cast). Historical, kept separate: Friedrich Wöhler, Hermann Staudinger, Wallace Carothers, Stephanie Kwolek, Alexander Fleming, Howard Florey, Ernst Chain, Norman Heatley, Dorothy Hodgkin, Gertrude Elion, George Hitchings.

## Finale · The Grand Batch

> Dec 30, 2026 (ET): the 7 painterly WebPs are ready on `origin/wip/m10-finale-art` (`assets/art/finale/`, with `MANIFEST.md`), at the shipped sizes: banner, opener and closer 1280 × 720; thumbnails 960 × 720.

| Page art | Size | Picture |
|---|---|---|
| Opening page | 2360 × 1384 | Storm sky over Saltmarsh, the field hospital frame going up |
| Closing page | 2360 × 1384 | Lit hospital at dawn, every shelf jar full |
| Wide banner | 2280 × 480 | All nine unlocked materials on one long bench |

**Part thumbnails (480 × 360) and story panels**

| Part thumbnail | Thumbnail subject | Panels 4:3 (1280 × 960) | Panels 16:9 (1280 × 720) |
|---|---|---|---|
| The Blank Run | domino line across a colony map | 4 | 6 |
| The Final Acid Test | field-hospital shelf of jars | 4 | 6 |
| Still on the Bench | empty card pinned beside a working bench | 4 | 6 |

**The Final Acid Test tile (480 × 360):** Cass's examiner clipboard beside this Batch's unlocked material. **Storeroom thumbnails (400 × 300), 4:** Wash your hands · The atom that split on a walk · The superconductor that was not · The sky was repairable. **Storeroom record panels (1280 × 960):** 8.

**Specimen Shelf (600 × 600), 4 cards**

- **Substances (3):** saline bottle, sterile dressing, ozone-layer profile.
- **Glassware and apparatus (1):** field-hospital cot and lamp.

**New model sheets.** Lab: none new (reuse cast). Historical, kept separate: Ignaz Semmelweis, Lise Meitner, Otto Frisch, Mario Molina, F. Sherwood Rowland.

## Course-wide

- **THE KITCHEN home backdrop:** 1 at 2360 × 1384 (colony bench with five unlit gauges and an empty jar shelf).
- **FIRST LIGHT intro:** 6 panels at 1280 × 720.
- **Existing model sheets reused:** Avi, Cass (all expressions), Mo Larr, Cubey (redraw recommended), Lavoisier, Marie-Anne Paulze Lavoisier, Priestley, Proust, Dalton, Avogadro, Cannizzaro, Boyle.

## Asset count summary

| Batch | Page art | Story panels | Record panels | Thumbnails | Code models | Substance and apparatus cards | New sheets | Total |
|---|---|---|---|---|---|---|---|---|
| I | 3 | 54 | 12 | 16 | 5 | 27 | 3 | 120 |
| II | 3 | 50 | 10 | 11 | 4 | 26 | 10 | 114 |
| III | 3 | 50 | 10 | 11 | 10 | 20 | 8 | 112 |
| IV | 3 | 50 | 10 | 11 | 10 | 18 | 9 | 111 |
| V | 3 | 50 | 10 | 11 | 3 | 16 | 5 | 98 |
| VI | 3 | 50 | 10 | 11 | 6 | 14 | 6 | 100 |
| VII | 3 | 50 | 10 | 11 | 8 | 14 | 8 | 104 |
| VIII | 3 | 50 | 10 | 11 | 3 | 17 | 8 | 102 |
| IX | 3 | 50 | 10 | 11 | 10 | 18 | 11 | 113 |
| Finale | 3 | 30 | 8 | 8 | 0 | 4 | 5 | 58 |
| Home and intro | 1 | 6 | 0 | 0 | 0 | 0 | 0 | 7 |
| **All** | **31** | **490** | **100** | **112** | **59** | **174** | **73** | **1039** |

Of these 1039, 59 are drawn by code, leaving about **980 generated images** before retries. Chapter I accounts for its re-render at exact size. Generation should go one Batch at a time, after that Batch's script is approved and after the slot proof.


# Section 7 · Next Steps

## 7.1 Milestones

| Step | What happens | Ready when |
|---|---|---|
| 1A | Rules ledger, workflow notes and README take in the new standing rules, the approved outline, naming and the forbidden-word gate | you approve this plan |
| 1B | Still prototype at 1180 × 820: home, one Batch I panel, one pop-up, drawer row; **art slot proof** (banner, full page, one specimen, one code-drawn molecule) | screenshots approved |
| 1C | New frame built, with gates for the 16 px floor, forbidden words and the name | gates pass |
| 1D | Batch I moved into the frame: labels, BENCH FILES, {NAME}, uncropped art, Cold Case labels | all existing checks pass |
| 1E | Professor mode (passcode from the environment only), Batch I art re-rendered at exact slots, full test, two store backups | tests pass, you review |
| 2 to 10 | Batches II to IX and the Finale, each: script and Acid Test approval, build, art, test, backup | per Batch |
| 11 | Full regression, offline iPad check, publish when you say "publish" | your word |

## 7.2 Readiness checklist for 1A to 1E

- Outline, naming and Swatch C: decided.
- Forbidden-word gate: lesson, lessons, homework, quiz, worksheet, curriculum, grade; checkride and the other carry-overs; Avram. Scans rendered player-facing text only.
- Batch I inputs: repo script, 54 story panels, 8 record pictures, five Bench Runs, answer-key gate. All present.
- Professor mode passcode: held in the shell only, never in a file.
- Art tool slot sizes: **not yet tested** (step 1B).
- Fact checks: list at the end of Section 4, done when captions are written.
- Every number in Section 3: the headline figures are re-computed by a script kept beside this plan; each Batch Test and Acid Test item gets its own automated check when built.

## 7.3 Decisions for you

| No. | Question | Recommendation (also the default) |
|---|---|---|
| 1 | Cubey's cartoon eyes | Redraw as a real halite cube with a small brass mark |
| 2 | The troublemakers (Baron Rust and company) | Keep names, show only as real effects |
| 3 | Exam pass stamp | BATCH SEALED instead of BATCH CERTIFIED, which came from the flight app |
| 4 | Sister-app links now labelled STACK LINK | Rename THE PASS, after a kitchen's serving window |
| 5 | If the art tool cannot make the banner shape | Compose it from whole elements on an exact canvas |
| 6 | Batch IX is very full | Keep five Bench Files; split one only if play-testing drags |
| 7 | Art volume (about a thousand generated images) | Generate Batch by Batch; approve each script first |

**An open question to end on, as a good Bench File should:** which should Avi meet first, the rule or the thing that breaks it?
