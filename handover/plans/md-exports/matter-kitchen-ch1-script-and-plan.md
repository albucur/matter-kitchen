<!-- Markdown text export of matter-kitchen-ch1-script-and-plan.docx, generated Dec 13, 2026 for the zero-start handover. The .docx is the formatted original. -->

**Matter Kitchen**

**Milestone 1, Phase 1: Forge Kitchen Style Swatch, Chapter I Script and CASS ASKS Checkride Plan**

Draft for approval · Sunday, Dec 13, 2026 (ET) · Nothing is published; no art beyond the style swatch; no app code.

## At a Glance

| Item | State |
|---|---|
| Forge Kitchen style swatch | Generated once, inspected, kept (bright coastal workshop, copper and brass against a cobalt-blue flame, sea daylight, glowing molecules, no people, no text). Shown below. Waiting on approval. |
| Avram canonical references | Both Build the Suit canonicals copied into refs/ and verified as valid PNGs (arena drums 960×720; bunk stretch 432×235). |
| Chapter I script | Five lessons (I.1 to I.5, I.5 is the STRETCH), 54 story panels with image prompts, 5 toys, 5 Batch Tests, 18 RECIPE CODE cards (zero VECTOR badges), BATCH NOTES, 8 STOREROOM records, examiner lines, 12 open questions. |
| Avram tie-ins | Ice hockey is the principal tie-in in every lesson (owner update, Dec 13); volleyball and drums secondary; video games stay in. |
| Chapter I checkride plan | 30 items (8 / 8 / 8 / 6) across Kitchen Bench, Foundry, Refinery and the cloaked Kiln / Reactor; all six formats; calibration 75 / 75 / 75 % numeric and 67 % conceptual on tier 4; 7 heavy-math flags. |
| Math check | Every number in the script and plan re-computed in Python (equation balancing by SymPy nullspace, molar masses, stoichiometry, energy, gas laws): 127 checks, 0 failures. |
| Next gate | Approve the swatch, the script and the plan (or answer the open questions by number). Then cast model sheets, then Chapter I art. |

### Forge Kitchen style swatch

The swatch sets palette, light and rendering only. Cast model sheets come next, after approval; Avram is always drawn from his canonical references, never from words.

| DECISIONS NEEDED (reply by number; defaults apply) 1. Approve the Forge Kitchen swatch as the art direction. Default: yes. 2. Approve the Chapter I script with its section 9 defaults (12 items). Default: yes. 3. Approve the Chapter I checkride plan with its section 7 defaults (4 items). Default: yes. 4. After approval, generate the cast model sheets before any panel. Default: yes. |
|---|

## Part A · Chapter I Script: What Is Stuff?

Version: M1 Phase 1 draft for approval · Dec 13, 2026 (ET) · Status: SCRIPT ONLY (no art, no app code until approved)

| GATE This script follows the approved M0 proposal (all 16 defaults). No images, panels or code are made until Gerry approves this script and the Chapter I checkride plan. Every number below is re-computed by tools/math/ch1_check.py (127 checks across the script and the checkride plan, 0 failures). |
|---|

### 0. Chapter-wide decisions

| Decision | Chapter I choice |
|---|---|
| Chapter | I · What Is Stuff? · major version v1.x · hub board: WATER |
| Survival crisis | The colony rain tank cracked overnight. The only water is the sea. The colony has one copper pot, a fire, driftwood, a cold rock face and about six hours of daylight. Make drinking water and salt before sundown, and account for every gram. |
| Constraints | Fuel is finite (driftwood at about 15 MJ per kg, roughly 25 % of it reaching the pot). Seawater is about 35 g of salt per kg. Nothing may be "lost": the Synthesizer ledger only accepts a batch whose masses balance. |
| Unlockable material | MATERIAL UNLOCKED: CLEAN WATER AND SALT (the first two jars on THE KITCHEN shelf light up; colony WATER bar goes from red to green). |
| Lessons (files) | f1 I.1 The Sealed Scale · f2 I.2 Seawater Is a Crowd · f3 I.3 Fixed Ratios · f4 I.4 Counting by Weighing · f5 I.5 Air Has Weight (STRETCH) |
| Toys | SEALED SCALE · STILL & PAN · RATIO FORGE · MOLE COUNTER · BALLOON BENCH (new for I.5; see Open Question 1) |
| Batch Tests | The Leaky Ledger · Sundown Ration · Glaze Lab · Cargo Manifest · Signal Balloon (M0 named three; two added, see Open Question 2) |
| Cubey origin and hiding spot | Cubey first crystallises in the I.2 salt pan (panel I.2-9, lower-left corner of the pan, one cube with two dot eyes among the crystals). That is Chapter I's hidden Cubey. |
| Historical figures | Antoine Lavoisier and Marie-Anne Paulze Lavoisier (I.1, I.2) · Joseph Priestley (I.1) · Joseph Proust and Claude Berthollet (I.3) · John Dalton (I.3) · Wilhelm Ostwald, Josef Loschmidt and Jean Perrin (I.4) · Amedeo Avogadro, Robert Boyle, Jacques Charles and Stanislao Cannizzaro (I.5) |
| Ghost guide | None in Chapter I. Lavoisier appears only as his real historical self; his hologram enters in IV.5 (M0 default). Chapter I has no speaker g lines. |
| Avram tie-ins | PRINCIPAL: ice hockey (at least one beat per lesson). Secondary: volleyball and drums (one or two per chapter). Video games stay in. |
| Physics stack bridges | Energy conservation and latent heat (Build the Suit Ch IV, Joule) · kinetic theory of gases and temperature as molecular motion (BtS Ch IV) · isotope notation is left for Ch II and the BtS Ch VIII link |
| Biology stack bridge | Keep It Alive: water as the solvent of life; why seawater dehydrates a body (STOREROOM myth record) |
| Safety | Chapter I is kitchen-safe. One "never try this" caption: the iron and sulfur beads in RATIO FORGE (heating them gives off a toxic, choking gas). |
| Heavy-math hot spots | Powers of ten (I.4), multi-step mole chains (I.4 Batch Test), gas-law algebra with temperature in kelvin (I.5 Batch Test). Flags live in data only. |

#### 0.1 Image prompt rules used in this script

- LAB prompts (tag LAB) are generated on lab sheets with the Forge Kitchen swatch, Avram's two canonical refs (refs/avram-arena-drums.png, refs/avram-bunk-stretch.png) and the cast model sheets. Avram's face is never drawn from words.

- HIST prompts (tag HIST) are generated on historical-only sheets with one historical style crop plus the figure's model sheet, never the Avram refs. Every HIST prompt carries "NO modern people, NO teenagers".

- Every prompt ends with: painted anime / game-cinematic Forge Kitchen style, 4:3, one clear action, lower third calm, absolutely NO labels, NO captions, NO words, NO text anywhere.

#### 0.2 Speaker tags

n = Synthesizer console (capitals, dry) · a = Avram · v = Cass · f = Mo Larr (intern) · g = ghost (not used in Chapter I)

### 1. Lesson I.1 · The Sealed Scale (f1)

Crisis question: Burnt wood gets lighter and rusted iron gets heavier. Where does the mass go, and where does it come from?

#### 1.1 Story panels

| Panel | Lines | Image prompt |
|---|---|---|
| I.1-1 | n: SYNTHESIZER STATUS: ONLINE. INGREDIENTS: ROCK, AIR, SEAWATER. MOOD: OPTIMISTIC. · v: The rain tank split overnight. We have one pot, one fire and six hours of daylight. · a: So... salty soup for dinner. | LAB: dawn at Saltmarsh Landing workshop, a cracked wooden rain tank leaking onto rocks, Avram and Cass looking at it, the brass lab bench and sea behind. |
| I.1-2 | v: The Synthesizer won't make a single drop until its ledger balances. Mass in must equal mass out. · a: Easy. Wood burns, wood gets lighter, mass goes away. · v: Goes where? | LAB: Cass taps a brass balance on the bench while Avram holds a charred driftwood log; a campfire glows outside the window. |
| I.1-3 | f: I weighed the iron hook we left in the rain. It got HEAVIER. · f: I think the rain is... very heavy? · v: Mo. The rain left. The rust stayed. | LAB: Mo Larr in his oversized lab coat proudly holding up a rusty iron hook on the balance pan, sticky notes on his sleeve, Cass deadpan. |
| I.1-4 | n: ARCHIVE: PARIS, 1772. · Antoine Lavoisier burns phosphorus and sulfur and finds they gain weight. The reigning theory, phlogiston, says burning things should lose something. | HIST: 1770s Paris laboratory, an elegant French chemist in a dark coat watches a small flame under a glass bell jar on a precision balance, warm candlelight, faint holographic edge. NO modern people, NO teenagers. |
| I.1-5 | n: THE FIX: SEAL THE JAR. · 1774: he heats tin inside a sealed glass vessel. Before opening it, the total weight has not changed by a grain. When he opens it, air rushes in, and only then does it weigh more. | HIST: a sealed glass retort with grey tin powder heated over a small furnace, the chemist reading a balance beam closely, notebook open. NO modern people, NO teenagers. |
| I.1-6 | n: CO-AUTHOR DETECTED. · Marie-Anne Paulze Lavoisier ran the lab notebooks, translated the English papers he could not read and later engraved the plates of his 1789 textbook. | HIST: a young 18th-century French woman in a period dress at a drafting table engraving a detailed drawing of laboratory glassware, warm window light. NO modern people, NO teenagers. |
| I.1-7 | n: ARCHIVE: 1774. · Joseph Priestley heats red mercury calx and collects a gas that makes a flame blaze. He calls it "dephlogisticated air". Lavoisier hears about it and names it oxygen. | HIST: an English clergyman-scientist in a modest 1770s study focusing sunlight through a large lens onto a small dish under glass, a candle burning brightly nearby. NO modern people, NO teenagers. |
| I.1-8 | a: So burning isn't stuff leaving. It's air joining. · a: Like a shot on goal. The puck didn't vanish because the goalie can't find it. Check behind the net. · v: Correct. Annoyingly well put. | LAB: Avram gestures at the balance with a hockey-player stance, imagining a puck tucked behind a net (shown as a small glowing inset sketch, no text), Cass with arms folded. |
| I.1-9 | v: Your log becomes carbon dioxide and water vapour. Weigh the smoke too and nothing is missing. · n: LEDGER: 162 g WOOD + 192 g OXYGEN = 264 g CO₂ + 90 g WATER. BALANCED. | LAB: glowing ball-and-cloud molecules (carbon dioxide, water) drifting up from a small fire into a glass dome over the bench, Avram and Cass watching. |
| I.1-10 | n: ARCHIVE: 8 MAY 1794. · Lavoisier was a tax collector for the old regime. The Revolution executed him that spring. His wife kept the notebooks, and the science survived him. | HIST: an empty laboratory at dusk, the balance and glassware covered with a cloth, a single bound notebook on the bench, quiet and calm. NO modern people, NO teenagers. |
| I.1-11 | n: LAW FILED: CONSERVATION OF MASS. · v: First rule of this kitchen. Every gram is accounted for. · a: Every gram. Got it. Cass is the referee and the scale is the replay booth. | LAB: Cass lays a sealed glass jar on the brass balance with a satisfied look, Avram leaning on the bench grinning, sea light. |

#### 1.2 Toy: SEALED SCALE

| Field | Spec |
|---|---|
| Goal | Predict the final reading to within ±0.05 g before the balance reveals it, for burning, rusting and dissolving in sealed and open vessels. |
| Direct manipulation | Drag a sample (magnesium ribbon, iron wool, driftwood chip, salt) onto the pan; flip the STOPPER toggle (sealed / open); drag the flame slider; type the prediction on a big numeric stepper (±0.01 g). |
| Hidden quantity | The mass of oxygen that joins (or gas that leaves), derived from the reaction. |
| Missions | M1: 2.43 g magnesium burns in an open dish: predict 4.03 g (oxygen joins: +1.60 g). M2: iron wool rusts in a sealed flask (total 212.40 g): predict no change, then open the stopper and predict the rise once air rushes in to replace the oxygen used. M3: 5.585 g iron rusts completely in the open: predict 7.98 g. M4 OVERCLOCK (BONUS): driftwood chip burns in a sealed glass dome vs an open grate; predict both. |
| Par and stars | Par: 4 predictions within tolerance. 3 stars at 0 to 1 wrong checks, 2 stars at 2 to 3, 1 star otherwise. |
| Break one rule | VANISHING MASS switch: mass disappears when things burn. The ledger stops balancing, the pan reading drifts every run, and the colony status board shows the next recipe failing. Cass: "Now nothing is reproducible. Turn it back on." |
| Failure that teaches | A wrong open-vessel prediction plays the mass flow as glowing arrows (oxygen in, gas out) at the rim of the vessel. |
| Test hook | window.MK_TOY_SEALEDSCALE = {reset(), setSample(id), setSealed(bool), burn(), predict(g), state()} ; missions registered in window.MK_QZ. |
| Math | Addition and subtraction of masses; DEEP CODE only shows moles. Calculus-free. |

#### 1.3 Batch Test: The Leaky Ledger

Setting: the colony bakery bench. A smudged lab ledger records four steps on one flask (rusting a nail, dissolving salt, mixing baking soda with vinegar, re-weighing after cooling). The final total is 14.0 g light. Avram drags a STOPPER icon onto the steps he believes were sealed and plays the run back.

- Answer: the leak is the baking soda and vinegar step, run with the stopper off. 26.7 g of baking soda reacting with excess vinegar releases 14.0 g of carbon dioxide (NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂).

- Inputs: place stoppers (no multiple choice); enter the missing gas mass and the baking soda mass with a unit picker.

- Stars: 3 for correct step and both masses within ±3 %; 2 for correct step and one mass; 1 for correct step only. About 4 minutes.

#### 1.4 RECIPE CODE cards

| id | Kind | Title | LITE | DEEP CODE | Badges |
|---|---|---|---|---|---|
| consmass | law | Conservation of mass | In a sealed system the total mass never changes. Burning and rusting only move atoms between solid and air. | m_{\text{reactants}} = m_{\text{products}}; for a sealed system \frac{dm_{\text{total}}}{dt} = 0 (the only calculus in Chapter I). Example: \ce{2Mg + O2 -> 2MgO}. | STACK LINK |
| fourel | DEPRECATED | The four elements (earth, water, air, fire) | Ancient Greek idea (Empedocles, then Aristotle): everything is a blend of four elements. Deprecated: water and air turned out to be compounds and mixtures. | Same in LITE and DEEP CODE. | DEPRECATED |
| phlog | DEPRECATED | Phlogiston | Things that burn were thought to release "phlogiston". But burnt metals gain weight. Rolled back by a scale. | Same in LITE and DEEP CODE. | DEPRECATED |

- SYMBOL KEY (consmass): m = mass, g · t = time, s · subscripts name the side of the reaction.

- who / when: Antoine and Marie-Anne Lavoisier, 1772 to 1789. limits: holds for chemistry; nuclear reactions convert a tiny mass to energy (STACK LINK: Build the Suit Ch VIII, E = mc^2). Chemical energy changes also carry a mass change, but it is about a billionth of the total and no balance can see it.

- STACK LINK: Energy conservation and Joule's bookkeeping, Build the Suit Chapter IV.

- Math-tool pop-ups: none needed (plain addition). Badge audit: mass is a scalar, so NO VECTOR badge.

#### 1.5 BATCH NOTES

- v1.0 — STAHL'S PHLOGISTON (BASE INSTALL): every burnable thing holds phlogiston and loses it in flame.

- DEPRECATED: phlogiston. Things that burn gain weight; the theory said they lose it. Rolled back by a scale.

- DEPRECATED: the four elements. Worked for 2,000 years as a mental model. Did not survive a balance.

- v1.1 — LAVOISIER: SEALED-VESSEL WEIGHING. NEW FEATURE: conservation of mass. HARDWARE: a balance sensitive to a fraction of a grain.

- KEPT / FIX: Priestley's gas is real; his explanation is not. Renamed oxygen.

- SIDE EFFECT: chemistry becomes accounting. Every gram has a receipt.

- LEDGER: 2.43 g Mg + 1.60 g O₂ = 4.03 g MgO.

- NEXT: I.2, separating what the sea has mixed together.

- MATERIAL UNLOCKED card (lesson progress, 1 of 5): LEDGER ONLINE. "The Synthesizer accepts your accounting. It still has nothing to cook."

### 2. Lesson I.2 · Seawater Is a Crowd (f2)

Crisis question: How do you pull drinkable water and salt out of the same bucket with only heat and a cold surface?

#### 2.1 Story panels

| Panel | Lines | Image prompt |
|---|---|---|
| I.2-1 | n: WATER RESERVE: 0 L. SEAWATER RESERVE: ONE OCEAN. · a: The ocean is right there. · v: And it is 3.5 % salt. Drink it and you lose water getting rid of the salt. | LAB: Avram standing on wet rocks holding a bucket of seawater, Cass behind him with a tablet, bright sea daylight, workshop in the background. |
| I.2-2 | v: Seawater is not a compound. It's a crowd. Water, salt and a dozen other ions, all mixed, no fixed recipe. · a: So the crowd can be split up. Like clearing the ice between periods. | LAB: glowing ball-and-cloud water molecules and salt ions swirling together in a glass beaker on the brass bench, Avram peering at it. |
| I.2-3 | f: I'll filter it! · f: ...It's still salty. · v: The salt is dissolved, Mo. It goes through any filter you own. The particles are smaller than the holes. | LAB: Mo Larr pouring seawater through a cloth filter into a jar, then tasting a drop and grimacing comically, sticky notes everywhere. |
| I.2-4 | v: Use what's different about them. Water boils at 100 °C. Salt boils at 1,465 °C. · a: So boil the water off, catch the steam on something cold, and the salt stays behind. | LAB: the copper pot over the fire with steam rising to a cold flat rock slab that drips into a glass jar, Avram pointing at the drips. |
| I.2-5 | n: ARCHIVE: PARIS, 1768. · Everyone "knew" boiling water slowly turns into earth: a gritty sediment always appears. Lavoisier boils rain water in a sealed glass vessel for 101 days. | HIST: a sealed teardrop-shaped glass distilling vessel (a pelican) bubbling gently on a small furnace in an 18th-century laboratory, the chemist checking a calendar of days. NO modern people, NO teenagers. |
| I.2-6 | n: RESULT: · The sediment appears. But the empty vessel has lost almost exactly the mass of the sediment. The "earth" is dissolved glass. Water stays water. | HIST: the chemist weighing an empty glass vessel on a precision balance, a small dish of white grit next to it, candlelight. NO modern people, NO teenagers. |
| I.2-7 | n: ENERGY CHECK: 2.6 MJ PER LITRE. · v: Heating a litre from 20 to 100 °C costs 334 kJ. Turning it to steam costs 2,257 kJ more. Most of your firewood goes into the jump. · a: The phase change is the expensive part. Noted. | LAB: Cass holding a glowing heat gauge next to the pot while Avram stacks driftwood, sunlight shifting toward afternoon. |
| I.2-8 | a: Why not just cool the brine so the salt drops out? · v: Salt dissolves almost as well cold as hot: 36 g per 100 g of water at 20 °C, 39 at 100 °C. Cooling buys you 3 g. You have to evaporate. | LAB: two glass beakers side by side, one steaming and one frosty, both still holding dissolved salt shown as faint glowing ions, Cass with an unimpressed look. |
| I.2-9 | n: CRYSTALS FORMING. · Cubes. Every single one. · a: Something in there is looking at me. | LAB: close-up of a shallow evaporating pan of brilliant white cubic salt crystals in golden sunlight; in the lower-left corner one tiny cube has two dot eyes and a small smile (Cubey). |
| I.2-10 | v: Rink ice is made the same way you're making this water: purified first, because dissolved minerals make cloudy, softer ice. · a: So the cleanest sheet in the league is basically a still. | LAB: Avram and Cass at the bench, a small inset glow of a smooth clear ice surface reflected in a glass jar of distilled water, no text. |
| I.2-11 | n: QUOTA MET: 4.0 L WATER. 140 g SALT. · v: One litre of seawater, 36 g of salt. Your ledger balances. · v: ...Good. | LAB: two glass jars on the shelf, one of clear water and one of white salt, both beginning to glow; Cass gives a small nod. |

#### 2.2 Toy: STILL & PAN

| Field | Spec |
|---|---|
| Goal | Collect a fresh-water quota and a salt quota before the fuel and the daylight run out. |
| Direct manipulation | Drag the flame slider (with ± steppers), drag the condenser rock in and out of shade (cooling), resize the evaporating pan with a corner handle, pour seawater with a drag-and-hold pitcher. |
| Model | Heat to the pot = 25 % of wood energy (15 MJ per kg). Each litre distilled costs 2.59 MJ from 20 °C. Condensation efficiency falls as the condenser warms; uncaught steam is lost. Salt in the pan = 35.9 g per litre evaporated. |
| Missions | M1: collect 1.0 L of fresh water with at most 1.0 kg of wood. M2: collect 4.0 L of water and at least 140 g of salt with 3.0 kg of wood (minimum possible is 2.76 kg, so the condenser must stay cool). M3: hit both quotas before sundown with the pan sized so no brine is left over. M4 OVERCLOCK (BONUS): a solar still mode, sunlight only, slower but free. |
| Par and stars | Par: M1 to M3 complete with no more than 2 failed runs. Stars by fuel left: 3 stars with 10 % or more spare. |
| Break one rule | SALT BOILS TOO switch: salt evaporates with the water. The jar fills with salty water, the colony WATER bar drops, and the pan stays empty. Cass: "That's why the boiling point gap is the whole trick." |
| Failure that teaches | Running out of fuel freezes the run and shows where the energy went (heating, phase change, lost steam) as a stacked bar. |
| Test hook | window.MK_TOY_STILLPAN = {reset(), setFlame(kW), setCooling(0..1), setPanArea(m2), run(seconds), state()} ; MK_QZ missions. |
| Math | Multiplication and division with units; percentages. Calculus-free. |

#### 2.3 Batch Test: Sundown Ration

Setting: the colony must supply 12 colonists with 3.0 L of drinking water each for one day. Avram plans the run: number of pots, how long each runs, and the driftwood to gather.

- Answer: 36 L needs 36 × 2.59 MJ = 93.3 MJ of heat; with 25 % of 15 MJ per kg reaching the pot, that is 24.9 kg of driftwood. Bonus product: about 1.31 kg of salt from the 36.4 L of seawater needed.

- Inputs: drag pots onto the fire, set run times, drag wood bundles (5 kg each) to the pile; then run it. No multiple choice.

- Stars: 3 if the plan meets the ration with 25 to 30 kg of wood; 2 if it meets it with more waste; 1 if it falls short and Avram fixes it on a retry. About 4 minutes.

- STACK LINK: latent heat of vaporisation, Build the Suit Chapter IV.

#### 2.4 RECIPE CODE cards

| id | Kind | Title | LITE | DEEP CODE | Badges |
|---|---|---|---|---|---|
| mixcomp | principle | Mixture vs compound | A mixture can be split by physical tricks (boiling, filtering, dissolving) and has no fixed recipe. A compound has a fixed recipe and needs a reaction to split. | Seawater: mixture. \ce{NaCl}: compound. Mass fraction w = m_{\text{salt}} / m_{\text{total}} \approx 0.035. | MATH TOOL: RATIO |
| density | law | Density | How much mass is packed into each millilitre. Fresh water 1.000 g/mL, seawater about 1.025 g/mL, salt crystal 2.17 g/mL. | \rho = \frac{m}{V} | MATH TOOL: RATIO |
| separate | principle | Separation by boiling point and solubility | Pull a mixture apart using a property its parts don't share: boiling point (distillation), solubility (evaporation, crystallisation), particle size (filtering). | Distillation energy: Q = m c \Delta T + m L_v, with c = 4.18 J/(g·K), L_v = 2257 J/g. | STACK LINK |

- SYMBOL KEY: ρ = density, g/mL · m = mass, g · V = volume, mL · w = mass fraction, no unit · Q = heat, J · c = specific heat, J/(g·K) · ΔT = temperature change, K · L_v = latent heat of vaporisation, J/g.

- Worked example (separate): 1.000 kg water from 20 °C: 334 kJ + 2,257 kJ = 2,591 kJ ≈ 2.6 MJ.

- STACK LINK: latent heat and specific heat, Build the Suit Chapter IV.

- Badge audit: density, heat, mass fraction and temperature are scalars, so NO VECTOR badge on any I.2 card.

#### 2.5 BATCH NOTES

- v1.2 — LAVOISIER: THE 101-DAY BOIL (1768 to 1769).

- ROLLED BACK: water turns into earth when boiled. The "earth" was glass dissolving off the vessel; the vessel lost what the water gained.

- NEW FEATURE: separation by property. Boiling point, solubility and particle size are the three keys.

- THE NUMBERS: 1 L seawater = 1,025 g = about 36 g salt + about 989 g water. 2.6 MJ to distil it.

- SIDE EFFECT: Cubey crystallises. Nobody asked for Cubey.

- NEXT: I.3, why compounds are not crowds.

- MATERIAL UNLOCKED (Chapter I unlock, appears once I.2 is done and fills when the chapter's five files are done): CLEAN WATER AND SALT. Online text: "Two jars lit. Colony WATER: green. Status: you will not die of thirst this week." Offline text: "SEALED · finish all Chapter I files to light the jars."

### 3. Lesson I.3 · Fixed Ratios (f3)

Crisis question: Why does water always come out 8 g of oxygen per 1 g of hydrogen, never 7 or 9?

#### 3.1 Story panels

| Panel | Lines | Image prompt |
|---|---|---|
| I.3-1 | n: RECIPE REQUEST: IRON SULFIDE (PIGMENT). · f: I'll just mix lots of iron with some sulfur. · n: RESULT: IRON SULFIDE PLUS A PILE OF UNUSED IRON. EFFICIENCY: DISAPPOINTED. | LAB: Mo Larr pouring grey iron filings and yellow sulfur powder into a dish on the bench, a puzzled leftover heap of grey filings, warm workshop light. |
| I.3-2 | v: Compounds have a fixed recipe. 7 g of iron always takes exactly 4 g of sulfur. Extra iron just sits there. · a: Like line changes. Five skaters and a goalie. Never four and a half. | LAB: Cass holding a small brass scoop over a balance showing two neat piles (grey and yellow) side by side, Avram miming a hockey line change with his hands. |
| I.3-3 | n: NEVER TRY THIS. · Heating iron and sulfur together gives off a toxic, choking gas. In this kitchen it happens on the Synthesizer screen only. | LAB: a sealed glass Synthesizer chamber glowing safely on the bench while Avram and Cass stand back watching a gauge, calm and controlled. |
| I.3-4 | n: ARCHIVE: SPAIN, 1790s. · Joseph Proust analyses copper carbonate from mines and from his own lab. Same proportions every time, whatever the source. | HIST: a late 18th-century French chemist in a Spanish royal laboratory comparing two small piles of green mineral powder on a balance, stone arches and warm light. NO modern people, NO teenagers. |
| I.3-5 | n: RIVALRY FILE: PROUST VS BERTHOLLET. · Claude Berthollet argues compounds can have any proportion. The polite debate runs for years. Proust wins: some of Berthollet's "compounds" were mixtures. | HIST: two 18th-century French scientists in period coats debating courteously across a table of glassware and mineral samples, one gesturing at a balance. NO modern people, NO teenagers. |
| I.3-6 | n: ARCHIVE: MANCHESTER, 1803. · John Dalton, a Quaker schoolteacher, proposes the reason: matter comes in tiny, unbreakable pieces, and every atom of one element has the same mass. | HIST: an early 19th-century English Quaker teacher in a plain dark coat at a desk arranging small wooden balls of different sizes, a chalkboard with only drawn circles, no letters. NO modern people, NO teenagers. |
| I.3-7 | a: If atoms come in whole pieces, recipes have to come in whole numbers. You can't add 0.6 of an atom. · v: That's the whole argument. One atom of iron, one of sulfur. Fixed. | LAB: glowing ball-and-cloud models: grey iron spheres snapping one-to-one onto yellow sulfur spheres above the bench, Avram reaching in to grab one. |
| I.3-8 | n: BONUS: MULTIPLE PROPORTIONS. · Carbon can take 16 g of oxygen per 12 g of carbon, or 32 g. Never 23. The jump is a whole oxygen atom. | LAB: two glowing molecule models floating, one carbon with one oxygen, one carbon with two oxygens, Cass pointing at the gap between them. |
| I.3-9 | n: DALTON'S WATER: HO. · v: He guessed water was one hydrogen, one oxygen. Wrong formula, right idea. · f: See! Even geniuses get the count wrong! · v: He had an excuse. You have a balance. | LAB: Mo Larr holding up a cardboard model of a two-ball water molecule triumphantly while Cass holds the correct bent three-ball model. |
| I.3-10 | n: WATER: 7.94 g OXYGEN PER 1.00 g HYDROGEN. EVERY BATCH. · a: Because every oxygen atom weighs about 16 hydrogens and water uses two hydrogens per oxygen. · v: That's the answer. Well done. | LAB: Avram holding a glass of clear water up to the window light, a translucent overlay of bent water molecules glowing inside it, Cass with the hint of a nod. |

#### 3.2 Toy: RATIO FORGE

| Field | Spec |
|---|---|
| Goal | Combine element beads by mass to make a target compound with zero leftovers. |
| Direct manipulation | Drag bead scoops onto a two-pan balance; fine ± steppers on each scoop (0.01 g); a FORGE button runs the reaction on screen (sealed chamber; never a home procedure). |
| Hidden quantity | The combining mass ratio, derived from the first trial's leftovers. |
| Missions | M1: iron sulfide: given 7.00 g iron, add the sulfur so nothing is left (4.02 g; product 11.02 g). M2: 10.0 g iron meets 4.02 g sulfur: predict the leftover (3.00 g iron). M3: water from hydrogen and oxygen beads: find the 1 : 7.94 ratio from two failed runs and make 9.01 g of water from 1.008 g hydrogen. M4 OVERCLOCK (BONUS): two copper oxides; find both ratios and show they differ by exactly 2. |
| Par and stars | Par: 3 missions with no more than 4 forge runs in total. 3 stars at par, minus 1 per two extra runs, minimum 1. |
| Break one rule | ANY RATIO switch: compounds accept any proportion. Every batch comes out different, the pigment colour drifts, and the Synthesizer cannot repeat a recipe. Cass: "No fixed formula, no chemistry. Just soup." |
| Failure that teaches | Leftover beads glow and stack on the pan, so the excess is seen and weighed. |
| Test hook | window.MK_TOY_RATIOFORGE = {reset(), setScoop(el, g), forge(), leftovers(), state()} ; MK_QZ missions. |
| Math | Ratios and proportions (MATH TOOL: RATIO pop-up through the ƒ button). Calculus-free. |

#### 3.3 Batch Test: Glaze Lab

Setting: the colony potter's kiln. Two copper glazes come out different: one fires red, one fires black. Both started with 10.0 g of copper. The black glaze took up 2.52 g of oxygen, the red one 1.26 g.

- Task: build each oxide on the bead tray (drag copper and oxygen beads into the formula slots) and match it to its glaze colour; then enter the oxygen needed for a 25.0 g copper batch of the black glaze.

- Answer: black = CuO (one copper per oxygen), red = Cu₂O (two copper per oxygen; ratio of oxygen masses exactly 2 : 1). 25.0 g copper needs 6.29 g oxygen for CuO (25.0 ÷ 63.55 × 16.00).

- Stars: 3 for both formulas and the mass within ±3 %; 2 for both formulas; 1 for one formula. About 4 minutes. No multiple choice.

#### 3.4 RECIPE CODE cards

| id | Kind | Title | LITE | DEEP CODE | Badges |
|---|---|---|---|---|---|
| defprop | law | Law of definite proportions | A compound always contains its elements in the same mass ratio, wherever it comes from. | Water: m_O : m_H = 15.999 : 2(1.008) = 7.94 : 1. | MATH TOOL: RATIO |
| dalton | model | Dalton's atomic model | Elements are made of atoms; all atoms of one element weigh the same; compounds join atoms in small whole numbers. | \ce{Fe + S -> FeS}; formula = atom count. DEEP CODE adds: atoms of one element can differ in mass (isotopes, Chapter II). | STACK LINK |
| multprop | law | Law of multiple proportions (BONUS) | When two elements make more than one compound, the masses of one element that pair with a fixed mass of the other come in small whole-number ratios. | \ce{CO} vs \ce{CO2}: 16.00 g vs 32.00 g O per 12.01 g C, ratio 1 : 2. | BONUS, MATH TOOL: RATIO |
| hoh | ROLLED BACK | Dalton's water as HO | Dalton assumed the simplest formula, HO. Fixed to H₂O by Avogadro's volumes and Cannizzaro's 1860 cleanup (I.5). | Same in LITE and DEEP CODE. | DEPRECATED |

- SYMBOL KEY: m_O, m_H = masses of oxygen and hydrogen, g · numbers in formulas = atom counts, no unit.

- limits (dalton): atoms are not unbreakable (Build the Suit Ch VIII) and isotopes break "all atoms weigh the same"; the model still holds for chemistry because reactions never touch the nucleus.

- STACK LINK: the nucleus and isotopes, Build the Suit Chapter VIII.

- Badge audit: masses and ratios are scalars, so NO VECTOR badge.

#### 3.5 BATCH NOTES

- v1.3 — PROUST: DEFINITE PROPORTIONS. NEW FEATURE: compounds have fixed recipes.

- WONTFIX: Berthollet's variable compounds. Turned out to be mixtures. Closed politely.

- v1.4 — DALTON: ATOMS (1803 to 1808). NEW FEATURE: whole-number recipes explained. HARDWARE: none; a schoolteacher, weights tables and a lot of thinking.

- ROLLED BACK: water as HO. Patched to H₂O in v1.6.

- LEDGER: 7.00 g Fe + 4.02 g S = 11.02 g FeS. Zero leftovers.

- NEXT: I.4, counting atoms nobody can see.

- MATERIAL UNLOCKED (progress 3 of 5): RECIPE BOOK ONLINE. "The Synthesizer now refuses any recipe that isn't in whole atoms."

### 4. Lesson I.4 · Counting by Weighing (f4)

Crisis question: How do you count atoms you cannot see when all you own is a balance?

#### 4.1 Story panels

| Panel | Lines | Image prompt |
|---|---|---|
| I.4-1 | n: RECIPE: ONE IRON ATOM PER CARBON ATOM. PLEASE SUPPLY EQUAL COUNTS. · a: Sure. Let me just count to a few trillion trillion. | LAB: Avram facing two big crates, one of dark iron powder and one of black charcoal, the Synthesizer console glowing at him, sea light through the window. |
| I.4-2 | f: Equal counts! 25 kg of each! · n: RESULT: 4.65 CARBON ATOMS PER IRON ATOM. RECIPE: WRECKED. · v: Equal masses are not equal counts, Mo. | LAB: Mo Larr proudly loading equal-sized sacks onto a scale while the console shows a red warning glow and the batch fizzles with grey smoke. |
| I.4-3 | a: It's the puck bucket. The equipment manager doesn't count pucks. A regulation puck is 170 g, so a 17 kg bucket is 100 pucks. · v: Exactly. Weigh, divide, done. | LAB: Avram holding up a bucket of black hockey pucks next to the brass balance, grinning, Cass nodding slightly, no logos on the pucks. |
| I.4-4 | v: Atoms work the same way. Pick a pile with a fixed count. Chemists chose the number of atoms in 12 g of carbon. · n: THAT PILE IS CALLED ONE MOLE. | LAB: a glowing pile of carbon atoms on the balance pan resolving into ball-and-cloud spheres as the view zooms, Cass gesturing at it. |
| I.4-5 | n: ONE MOLE = 6.022 × 10²³ PARTICLES. · a: That's... not a small bucket. · v: Count a billion atoms every second and one mole takes you about 19 million years. | LAB: Avram standing on the colony beach at dusk staring at an endless stretch of sand, a translucent overlay of countless tiny glowing spheres over the shoreline. |
| I.4-6 | n: ARCHIVE: VIENNA, 1865. · Josef Loschmidt makes the first estimate of how many molecules fit in a volume of gas, from how far molecules travel between collisions. | HIST: a 19th-century Austrian physicist with a beard, a person not an animal, at a cluttered desk with gas tubes and handwritten pages, gaslight. NO modern people, NO teenagers. |
| I.4-7 | n: ARCHIVE: PARIS, 1908. · Jean Perrin tracks tiny grains jiggling in water under a microscope, counts their kicks and pins the number down (1908 to 1909). He names it Avogadro's number and wins the 1926 Nobel. | HIST: an early 20th-century French physicist with a dark beard peering into a brass microscope, a small dish of cloudy liquid, notebook of hand-drawn zigzag paths. NO modern people, NO teenagers. |
| I.4-8 | n: BONUS: THE WORD "MOLE". · Wilhelm Ostwald popularised it around 1900, from the German for molecule. He spent years doubting that atoms were real. Perrin's grains convinced him. | HIST: an older German chemist with a white beard reading a letter in a study full of glassware and books, a thoughtful expression. NO modern people, NO teenagers. |
| I.4-9 | v: Molar mass is the bucket weight: grams per mole. Iron 55.85, carbon 12.01. · a: So equal counts means 55.85 g of iron for every 12.01 g of carbon. | LAB: two glowing jars on a balance, one of iron and one of charcoal, the iron jar visibly heavier, Cass with a tablet showing a spectrum (no readable text). |
| I.4-10 | n: BATCH ONLINE. RATIO: 1.000 TO 1.000. · v: Counted without counting. · a: The scale is my scorekeeper now. | LAB: the Synthesizer chamber glowing warm gold as two streams of grey and black powder merge neatly, Avram fist-pumping, Cass holding back a smile. |

#### 4.2 Toy: MOLE COUNTER

| Field | Spec |
|---|---|
| Goal | Fill crates of iron, charcoal, copper and salt to an exact atom count using only the balance and the Element Map masses. |
| Direct manipulation | Drag a scoop into a crate and hold to pour (rate shown live); fine ± steppers; a COUNT button opens the hidden atom counter only after the crate is locked. |
| Hidden quantity | The number of atoms (in moles) in each crate. |
| Missions | M1: fill a crate with 0.500 mol of iron (27.92 g). M2: 0.500 mol each of carbon (6.01 g) and copper (31.77 g). M3: a crate of salt with 6.18 × 10²² formula units (6.0 g). M4 OVERCLOCK (BONUS): mixed cargo: 1.00 mol of atoms total split equally between iron and carbon. |
| Par and stars | Within ±1 %; par 3 missions with at most 3 failed locks. Stars 3 minus 1 per two wrong locks, minimum 1. |
| Break one rule | EVERY ATOM WEIGHS THE SAME switch: all atoms get the same mass. Counting by weighing still works for a single element, but the Element Map masses become meaningless and the mixed-cargo mission cannot be solved. Cass: "Different masses are the only reason the map is useful." |
| Failure that teaches | The atom counter reveals the actual count as a glowing bar against the target, with the gram error. |
| Test hook | window.MK_TOY_MOLECOUNTER = {reset(), pour(el, g), lock(), count(), state()} ; MK_QZ missions. |
| Math | n = m ÷ M; powers of ten (ƒ pop-up: POWERS OF TEN). Calculus-free. Heavy-math flag in data only for M3. |

#### 4.3 Batch Test: Cargo Manifest

Setting: the supply boat to the outer island carries at most 50.0 kg. The island forge needs equal atom counts of iron and carbon. Mo Larr's draft manifest says 25 kg of each.

- Task: tap the faulty line in Mo's manifest, then drag the cargo slider to set the iron and carbon masses and load the boat.

- Answer: equal moles n of each: n × (55.85 + 12.01) g = 50,000 g gives n = 736.8 mol, so 41.15 kg iron and 8.85 kg carbon. Mo's 25 kg each gives 4.65 carbon atoms per iron atom.

- Stars: 3 for both masses within ±3 % on the first load; 2 after one reload; 1 after more. About 4 minutes. heavy: multi-step mole chain (data flag only).

#### 4.4 RECIPE CODE cards

| id | Kind | Title | LITE | DEEP CODE | Badges |
|---|---|---|---|---|---|
| mole | law | The mole and molar mass | A mole is a fixed count of particles. Molar mass is the mass of one mole, in g/mol, read off the Element Map. | n = \frac{m}{M}, e.g. 1,000 g of water ÷ 18.015 g/mol = 55.51 mol. | MATH TOOL: RATIO |
| avconst | constant | Avogadro constant | One mole holds 6.022 × 10²³ particles. Since 2019 this number is fixed exactly by definition. | N = n N_A, N_A = 6.02214076 \times 10^{23}\ \text{mol}^{-1}. One water molecule: 18.015 / N_A = 2.99 \times 10^{-23} g. | MATH TOOL: POWERS OF TEN |
| molarmass | method | Molar mass of a compound | Add the atom masses in the formula. | M(\ce{CO2}) = 12.011 + 2(15.999) = 44.009 g/mol | none |

- SYMBOL KEY: n = amount, mol · m = mass, g · M = molar mass, g/mol · N = number of particles, no unit · N_A = Avogadro constant, per mol.

- Worked examples: 6.0 g salt = 0.1027 mol = 6.18 × 10²² formula units; 2.50 mol CO₂ = 110.0 g.

- STACK LINK: none (the mole is chemistry's own tool). BONUS: the 2019 SI redefinition.

- Badge audit: amount, mass and molar mass are scalars, so NO VECTOR badge.

#### 4.5 BATCH NOTES

- v1.5 — THE MOLE. NEW FEATURE: counting by weighing.

- HARDWARE: Loschmidt's 1865 estimate; Perrin's microscope, 1908.

- KEPT / FIX: Ostwald doubted atoms, then conceded to the evidence. Keeps his word "mole".

- THE NUMBERS: 6.022 × 10²³ per mole. One litre of water = 55.5 mol = 3.34 × 10²⁵ molecules.

- SIDE EFFECT: Mo Larr now labels every sack in grams AND moles.

- NEXT: I.5, weighing the air itself.

- MATERIAL UNLOCKED (progress 4 of 5): SCALE CALIBRATED. "The Synthesizer counts atoms now. It is insufferable about it."

### 5. Lesson I.5 · Air Has Weight (STRETCH) (f5)

Crisis question: Why do equal balloons of different gases hold the same number of particles?

#### 5.1 Story panels

| Panel | Lines | Image prompt |
|---|---|---|
| I.5-1 | n: LAST QUESTION BEFORE SUNDOWN: HOW MUCH OXYGEN DID THE FIRE EAT? · a: Gas? You can't put gas on a scale. · v: You can. You need a sealed flask and a number for how much gas fits in it. | LAB: late afternoon orange light in the workshop, Avram holding up an empty glass flask against the window, Cass with a brass hand pump. |
| I.5-2 | v: The air in an ice rink weighs about 20 tonnes. · a: Wait. The air? · v: 61 by 26 metres, 10 metres high, about 1.25 kg per cubic metre when it's cold. Twenty tonnes. | LAB: Avram and Cass at the bench, a glowing holographic outline of an empty hockey rink floating above it filled with faint drifting air molecules, no text. |
| I.5-3 | n: ARCHIVE: OXFORD, 1662. · Robert Boyle squeezes trapped air with mercury in a J-shaped tube. Double the pressure, half the volume. | HIST: a 17th-century English natural philosopher with long hair in a dark coat pouring mercury into a tall J-shaped glass tube, a large air pump nearby. NO modern people, NO teenagers. |
| I.5-4 | n: ARCHIVE: PARIS, 1783. · Jacques Charles flies the first hydrogen balloon. He also finds warmed gas swells in step with temperature, a law Gay-Lussac publishes in 1802. | HIST: a silk hydrogen balloon rising over 18th-century Paris gardens, a small figure in the basket waving, crowds shown as distant small shapes only, calm sky. NO modern people, NO teenagers. |
| I.5-5 | n: ARCHIVE: TURIN, 1811. · Amedeo Avogadro proposes: equal volumes of any gas, at the same temperature and pressure, hold equal numbers of particles. Almost nobody listens. | HIST: an early 19th-century Italian scholar in a high collar writing at a desk with gas jars of equal size lined up on a shelf, soft window light. NO modern people, NO teenagers. |
| I.5-6 | a: Why would the particle type not matter? · v: Because gas particles are tiny and far apart. The volume is almost all empty space. What fills it is how many there are and how hard they hit the walls. | LAB: three identical glass globes on the bench, each with a few widely spaced glowing molecules of different sizes zipping around, Avram leaning in close. |
| I.5-7 | a: So pressure is particles slapping the walls. Like pucks off the boards. More pucks, faster pucks, more hits. · v: Yes. Temperature is how fast they skate. | LAB: a glowing glass box with bright molecules bouncing off its walls like pucks off boards, motion trails, Avram watching with a grin. |
| I.5-8 | f: My volleyball went soft in the cold storeroom. Someone let air out! · v: Nobody touched it. Cold air molecules move slower and hit the inside less hard. Bring it to the fire. | LAB: Mo Larr holding a slightly squashed plain white volleyball (no logo) in a chilly storeroom, Cass pointing toward the warm workshop. |
| I.5-9 | n: ARCHIVE: KARLSRUHE, 1860. · Stanislao Cannizzaro hands out a pamphlet at the first international chemistry congress. It uses Avogadro's idea to fix the atomic masses, and water becomes H₂O. | HIST: a mid-19th-century Italian chemist with a moustache handing printed pamphlets (no readable text) to bearded colleagues in a lecture hall, warm light. NO modern people, NO teenagers. |
| I.5-10 | v: One law ties it together: pressure times volume equals moles times R times temperature, in kelvin. · a: Twenty-four and a half litres per mole at room temperature. Any gas. | LAB: Cass sketching a curve with a glowing stylus in the air over the bench, Avram reading a brass pressure gauge on a sealed flask. |
| I.5-11 | n: OXYGEN EATEN BY TODAY'S FIRE: 2.1 kg. ACCOUNTED FOR. · v: Every gram, including the invisible ones. · a: Air's on the scoresheet now. | LAB: sunset at Saltmarsh Landing, Avram and Cass on the workshop steps, the glowing jars of water and salt on the shelf behind them. |
| I.5-12 | n: CHAPTER I FILES: 5 OF 5. MATERIAL: CLEAN WATER AND SALT. · v: Not bad. · Cass allows a rare half-smile. | LAB: Cass with a rare small half-smile, arms folded, Avram behind her looking pleased, two jars glowing on the shelf, warm sunset light. |

Panel I.5-11 number note: the oxygen figure is illustrative only and is cut if the art pass needs the space. It follows from burning about 2 kg of driftwood modelled as cellulose (192 g of oxygen per 162 g of wood, so about 2.4 kg of oxygen for 2 kg of wood). To keep the stated number exact, the caption uses 1.8 kg of driftwood: 1.8 × 192.0 ÷ 162.14 = 2.13 kg, shown as 2.1 kg.

#### 5.2 Toy: BALLOON BENCH

| Field | Spec |
|---|---|
| Goal | Fill sealed balloons with chosen gases to hit target volumes, masses and lifts, at temperatures and pressures Avram sets. |
| Direct manipulation | Drag the gas valve (hold to fill), drag the heater slider (°C with a live kelvin readout), drag the piston to set pressure, drag balloons onto a balance. |
| Hidden quantity | The number of moles in each balloon, inferred from P, V and T. |
| Missions | M1: fill three balloons (nitrogen, oxygen, carbon dioxide) to the same 24.47 L at 25 °C and 1 atm; predict their masses (28.01, 32.00, 44.01 g). M2: squeeze 2.0 L at 1.0 atm to 2.5 atm: predict 0.80 L. M3: cool a 5.0 L balloon from 25 °C to −5 °C at constant pressure: predict 4.50 L (kelvin required). M4 OVERCLOCK (BONUS): find the lift of a 10.0 L helium balloon at 25 °C (about 10.2 g). |
| Par and stars | Predictions within ±2 %; par 3 missions with at most 2 wrong checks. Standard star rule. |
| Break one rule | BIG PARTICLES switch: gas particles take up real space and attract each other. Equal volumes stop holding equal counts, carbon dioxide balloons shrink under pressure faster than Boyle allows, and the ideal-gas readout drifts. Cass: "Real gases do this a little. That's why the law has 'ideal' in its name." |
| Failure that teaches | Using °C instead of kelvin triggers the volume going to zero at 0 °C on a ghost graph, and Cass's line: "Zero degrees Celsius is not zero motion." |
| Test hook | window.MK_TOY_BALLOONBENCH = {reset(), setGas(id), setT(C), setP(atm), fill(L), weigh(), state()} ; MK_QZ missions. |
| Math | Proportions; temperature in kelvin; PV = nRT rearranged. Calculus-free. STRETCH lesson. |

#### 5.3 Batch Test: Signal Balloon

Setting: the colony radio beacon must be lifted above the cliffs on a hot-air balloon. Beacon plus envelope weigh 3.0 kg. Outside air is 15 °C; the burner holds the inside at 100 °C; pressure 1 atm everywhere.

- Task: drag the envelope size handle and the burner temperature dial, then launch. The balloon rises only if the air it pushes away outweighs the hot air inside plus 3.0 kg.

- Answer: air density 1.225 kg/m³ at 15 °C and 0.946 kg/m³ at 100 °C (density scales with 1/T). Lift per cubic metre 0.279 kg, so the envelope must be at least 10.75 m³.

- Stars: 3 for a launch with 10.75 to 12 m³ on the first try; 2 for a launch with a larger envelope; 1 after a failed launch. About 5 minutes. heavy: gas-law algebra across two temperatures in kelvin (data flag only).

- STACK LINK: kinetic theory and temperature, Build the Suit Chapter IV.

#### 5.4 RECIPE CODE cards

| id | Kind | Title | LITE | DEEP CODE | Badges |
|---|---|---|---|---|---|
| avhyp | law | Avogadro's hypothesis | Equal volumes of gases at the same temperature and pressure hold equal numbers of particles. One mole fills 24.47 L at 25 °C and 1 atm (22.41 L at 0 °C). | V \propto n at fixed T and P | MATH TOOL: RATIO |
| boyle | law | Boyle's law | At fixed temperature, squeeze a gas to half its volume and its pressure doubles. | P_1 V_1 = P_2 V_2 | MATH TOOL: RATIO |
| charles | law | Charles's law | At fixed pressure, a gas's volume grows in step with its kelvin temperature. | \frac{V_1}{T_1} = \frac{V_2}{T_2}, T in kelvin | MATH TOOL: RATIO |
| idealgas | law | Ideal gas law | Pressure, volume, amount and temperature are tied by one equation. | PV = nRT, R = 8.314 J/(mol·K) = 0.08206 L·atm/(mol·K) | MATH TOOL: RATIO |
| vrms | law | How fast gas molecules move (BONUS) | Lighter molecules and hotter gas mean faster particles. Nitrogen at room temperature: about 517 m/s. | v_{\text{rms}} = \sqrt{\frac{3RT}{M}}, M in kg/mol | BONUS, MATH TOOL: √ |

- SYMBOL KEY: P = pressure, atm or Pa · V = volume, L or m³ · n = amount, mol · T = temperature, K · R = gas constant · v_rms = root-mean-square speed, m/s (a speed, not a velocity: it has no direction, so NO VECTOR badge) · M = molar mass, kg/mol.

- limits (idealgas): fails at high pressure and low temperature, when particle size and attraction matter (the BIG PARTICLES switch).

- STACK LINK (idealgas, vrms): kinetic theory of gases, Build the Suit Chapter IV.

- Badge audit: pressure, volume, temperature, amount and rms speed are scalars, so NO VECTOR badge on any I.5 card. Chapter I carries zero VECTOR badges in total.

#### 5.5 BATCH NOTES

- v1.6 — AVOGADRO: EQUAL VOLUMES, EQUAL COUNTS (1811). NEW FEATURE: count gas particles by volume.

- WONTFIX (for 49 years): nobody installs the patch.

- KEPT / FIX: Cannizzaro, 1860. Reinstalls Avogadro. Water patched from HO to H₂O. Atomic masses finally agree.

- HARDWARE: Boyle's J-tube (1662). Charles's balloon (1783).

- THE NUMBERS: PV = nRT. 24.47 L per mole at 25 °C and 1 atm. The air in a hockey rink: about 20 tonnes.

- LEDGER: chapter balanced, including the air.

- NEXT: Chapter II, The Outer Shell. Why do the elements fall into families?

- MATERIAL UNLOCKED: CLEAN WATER AND SALT (ONLINE). "Two jars glowing. Colony WATER: green. Next on the shelf: the Element Map."

### 6. STOREROOM records

| Record | Type | Panels and content | Thumbnail prompt | Unlocks after |
|---|---|---|---|---|
| Where did the phlogiston go? | COLD CASE | 2 panels. If burning is downhill, why doesn't wood burn by itself on the shelf? Cass: "Case open. Chapter V closes it." CLOSED IN Ch V › link (Gibbs and activation barriers). | LAB: a single driftwood log on a shelf beside an unlit match, a faint question-mark-shaped wisp of smoke made of glowing particles (no text). | I.1 |
| Who discovered oxygen? | RIVALRY FILE | 3 panels. Scheele makes it first (about 1771 to 1772) but publishes late (1777). Priestley publishes first (1774). Lavoisier explains it and names it. Cass's verdict stamp: ALL THREE, FOR DIFFERENT REASONS. | HIST: three 18th-century chemists in separate warm-lit laboratories shown as a triptych, each holding glassware. NO modern people, NO teenagers. | I.1 |
| The engraver in the lab | HOLO-RECORD | 2 panels. Marie-Anne Paulze Lavoisier: studied drawing (under the painter Jacques-Louis David, check), engraved the 13 plates of the 1789 textbook, translated the phlogiston papers and annotated them with rebuttals. | HIST: an 18th-century woman at an engraving table with copper plates and fine tools, warm window light. NO modern people, NO teenagers. | I.1 |
| Just a sip of seawater? | MYTH BUSTED | 2 panels. Claim: a castaway can stretch water by drinking some seawater. Stamp: LEGEND. Kidneys cannot make urine saltier than seawater, so every sip costs more water than it gives. STACK LINK: Keep It Alive. | LAB: a lone glass of seawater on a rock with waves behind, a small red warning glow, no text. | I.2 |
| Why does salt melt the rink steps? | COLD CASE | 2 panels. Avram notices the arena crew salting icy steps. Salt melts ice below 0 °C, but why? Cass: "Dissolved particles get in the way of freezing. Chapter IV, concentration." CLOSED IN Ch IV › link (IV.3). | LAB: icy concrete steps sprinkled with white salt crystals, small puddles forming, cold blue morning light with a warm doorway glow. | I.2 |
| The colour-blind atom man | FIELD NOTE | 2 panels. Dalton described his own colour blindness in 1794 and asked that his eyes be examined after death. A DNA test in 1995 confirmed he lacked the green-sensitive pigment. | HIST: an elderly 19th-century Quaker gentleman holding up a red and a green ribbon side by side, puzzled, soft light. NO modern people, NO teenagers. | I.3 |
| The kilogram's new anchor | FIELD NOTE (BONUS) | 1 panel. In 2019 the SI fixed the Avogadro constant at exactly 6.02214076 × 10²³ per mole; the mole no longer depends on weighing carbon. | LAB: a polished metal cylinder under a glass bell jar beside a glowing silicon sphere on the brass bench, no text. | I.4 |
| Fifty years ignored | DELETED SCENE | 2 panels. Avogadro's 1811 idea sits unused until Cannizzaro's 1860 pamphlet. Lothar Meyer later wrote that reading it on the way home cleared his confusion (check exact wording before captioning; paraphrase only). | HIST: a mid-19th-century chemist reading a small pamphlet in a train carriage by window light. NO modern people, NO teenagers. | I.5 |

### 7. Examiner lines and callbacks

| Moment | Cass (v) line |
|---|---|
| First correct toy check | "Balanced equation or it didn't happen. ...It happened." |
| Wrong open-vessel prediction | "You forgot the air. The air never forgets you." |
| Mo mixes grams and moles | "Same mass, different count. Write that on a sticky note. Write it on all of them." |
| Kelvin missed | "Zero degrees Celsius is not zero motion." |
| Units missing | "A number without units is not an answer. It's a lottery ticket." |
| Hockey callback (I.4 to I.1) | "Weigh the bucket, count the pucks. Same move as the sealed scale: the scale doesn't lie." |
| Chapter end | A rare half-smile. "Not bad. Tomorrow we make the map." |

- Callbacks planted: phlogiston cold case (I.1 → Ch V); salt on rink steps (I.2 → Ch IV.3); Dalton's HO (I.3 → I.5 fix); the Lavoisier name (I.1 → his hologram entrance in IV.5); Cubey (I.2 → one hidden panel per later chapter); Mo's equal-mass mistake (I.4 → Ch V limiting reagent).

- Mo Larr is right once: in I.2 his filtering attempt fails, but his "label every sack in grams and moles" habit (I.4) is adopted by Cass as colony policy.

### 8. Chapter wiring summary

- REQ entry: ch1 needs f1 to f5. MATERIAL UNLOCKED card fires when all five are done.

- RECIPE CODE cards in Chapter I: 18 (consmass, fourel, phlog, mixcomp, density, separate, defprop, dalton, multprop, hoh, mole, avconst, molarmass, avhyp, boyle, charles, idealgas, vrms). VECTOR badges: 0.

- Story panels: 54 across five lessons (11 + 11 + 10 + 10 + 12). STOREROOM thumbnails: 8. Expected images about 62 before rerolls (inside the 45 to 60 per chapter budget once the 4 smallest STOREROOM thumbnails reuse panel crops).

- Formulas typeset with KaTeX and mhchem; chemical equations always in \ce{}.

### 9. OPEN QUESTIONS (defaults used)

1. I.5 had no toy named in M0. Use BALLOON BENCH as specified? Default: yes.

2. M0 named three Batch Tests for Chapter I; this script adds Glaze Lab (I.3) and Signal Balloon (I.5) so every lesson has one. Default: keep all five.

3. Ice hockey as Avram's principal tie-in in Chapter I (sealed-scale "behind the net", line changes as fixed ratios, the 170 g puck bucket as the mole, rink air at about 20 tonnes, pressure as pucks off the boards, salted rink steps cold case), with volleyball (soft ball in the cold) and drums kept light. Default: approve.

4. RATIO FORGE uses iron and sulfur beads on screen with a "never try this" caption, plus water and copper oxides; no sodium or chlorine. Default: approve.

5. Sea salt is treated as pure sodium chloride in mole math (real sea salt is mostly, not all, NaCl), declared in a tolNote. Default: yes.

6. Never use the bare acronym "STP": every stem states its temperature and pressure (22.41 L per mole at 0 °C and 1 atm, 24.47 L at 25 °C and 1 atm). Default: yes.

7. Driftwood energy assumed 15 MJ per kg with 25 % reaching the pot, and a ration of 3.0 L per colonist per day. Default: keep.

8. The only calculus in Chapter I is the DEEP CODE line dm/dt = 0 on the conservation card. Default: keep it (DEEP CODE only).

9. Panel I.5-11 oxygen figure (2.1 kg from 1.8 kg of driftwood): keep, or cut for a cleaner sunset panel? Default: keep.

10. Two facts carry "(check)" and stay out of captions until verified: Marie-Anne Paulze Lavoisier studying under David, and Lothar Meyer's exact words about Cannizzaro's pamphlet. Default: keep them in STOREROOM drafts only, paraphrased.

11. Cubey's Chapter I hiding spot is panel I.2-9 (lower-left of the salt pan). Default: yes.

12. The rare chapter-end half-smile lands on panel I.5-12. Default: yes.

## Part B · Chapter I CASS ASKS Checkride Plan

Version: M1 Phase 1 plan for approval · Dec 13, 2026 (ET) · PLAN ONLY: the full item bank (stems, generators, distractors, snark) is written after Gerry approves this plan.

| GATE Per the brief, the per-tier question plan is approved before full checkride items are written. Every anchor value below is re-computed by tools/math/ch1_check.py (127 checks, 0 failures). |
|---|

### 1. Tier ladder and run rules

| Tier | Setting | Level | Pool | Draw / pass | Splash |
|---|---|---|---|---|---|
| 1 · Kitchen Bench | Colony kitchen and salt pans, everyday chemistry | Recognition and application by his own hand; formula never handed over | 8 | Draw 5, pass 4 | 100 °C, 1 atm |
| 2 · Foundry | Furnaces, ore, kilns and the rusting yard | Combine two principles or iterate one | 8 | Draw 4, pass 3 | 1,500 °C |
| 3 · Refinery | Pressure vessels, gas holders, quotas; passing stamps CLEAN WATER AND SALT as BATCH CERTIFIED | Creativity plus limits and hidden assumptions | 8 | Draw 3, pass 2 | 450 °C, 200 atm |
| 4 · Kiln / Reactor (CLOAKED) | Extreme heat and the edge of the nucleus | Cass argues back; cross-stack synthesis | 6 | Draw 3, pass 2 | 3,000 °C and up |

- Total pool: 30 items (8 / 8 / 8 / 6); pools are 1.6 to 2 times the run size so a retry is a fresh draw.

- Sequential unlock. Tier 4 shows as a dashed "?" tile labelled CLOAKED until a perfect tier-3 run.

- Fuel 100; one hint per question costs 25 and caps credit at 0.5. Units required on every answer (standing order in every stem). Whole-number answers use word units ("atoms", "balloons"). Tolerance ±3 % unless an item states otherwise.

- Seeded randomness (gen(R)) within the ranges below; 200-seed sanity per item; every distractor checked outside tolerance by the answer-key gate.

- Chapter tags: Chapter I is the first chapter, so there is no earlier chemistry chapter to combine. Harder tiers combine lessons within Chapter I (tagged "Ch I: I.2 + I.4") and lean on the physics stack (tagged "Ch I + BtS IV" or "Ch I + BtS VIII"). From Chapter II on, most tier-2 to tier-4 items draw on an earlier chapter.

### 2. Item plan by tier

#### 2.1 Tier 1 · Kitchen Bench (8 items)

| id | fmt | Tags | What Avram does (anchor values; seeded ranges) | Type | heavy |
|---|---|---|---|---|---|
| k1 | tools | I.4 | Moles in a pot of water: 90.0 g → 5.00 mol (mass 36 to 180 g) | numeric | — |
| k2 | commit | I.1 | Commit: ice melts in a sealed jar, does the scale move? Then: 1.20 g magnesium burns open → 1.99 g (0.6 to 3.0 g) | numeric | — |
| k3 | tools | I.2 | Density of a seawater sample: 512.5 g in 500 mL → 1.025 g/mL (volume 100 to 1,000 mL) | numeric | — |
| k4 | tools | I.4 | Salt for the brine: 0.250 mol NaCl → 14.6 g (0.100 to 0.800 mol) | numeric | — |
| k5 | bug | I.1 | Find the bug: Mo's ledger says the sealed rust flask got heavier; tap the line and pick why (sealed means no air enters) | conceptual | — |
| k6 | tools | I.5 | Boyle: 3.0 L at 1.0 atm squeezed to 1.5 atm → 2.0 L (pressures 1.2 to 4.0 atm) | numeric | — |
| k7 | plan | I.2 | Plan the run: order the steps of a seawater still (fill, heat, cool the condenser, collect, dry the pan); two decoys (filter the salt out, cool the brine to crystallise) | conceptual | — |
| k8 | tools | I.3 | Oxygen paired with 3.0 g of hydrogen in water → 23.8 g (1.0 to 6.0 g) | numeric | — |

#### 2.2 Tier 2 · Foundry (8 items)

| id | fmt | Tags | What Avram does (anchor values; seeded ranges) | Type | heavy |
|---|---|---|---|---|---|
| f1 | tools | I.1 + I.4 | Carbon dioxide from 36.0 g of charcoal burned → 131.9 g (12 to 60 g) | numeric | — |
| f2 | tools | I.5 | Charles: 2.00 L at 27 °C heated to 327 °C at constant pressure → 4.00 L (kelvin trap hidden) | numeric | — |
| f3 | plan | I.3 + I.4 | Plan the run: find a compound's formula from combustion masses (weigh, convert to moles, divide by smallest, round to whole numbers); decoys: divide masses directly, average the masses | conceptual | — |
| f4 | tools | I.1 + I.4 | Rust yard: 11.17 g iron rusts fully to Fe₂O₃ → 15.97 g (5 to 25 g) | numeric | 1 |
| f5 | commit | I.5 + I.4 | Commit: equal balloons of helium and carbon dioxide at the same T and P, which holds more particles? (equal) Then: mass ratio CO₂ : He → 11.0 (word unit "times") | numeric | — |
| f6 | tools | I.4 | Molecules in 1.00 g of water → 3.34 × 10²² (0.10 to 10.0 g) | numeric | 1 |
| f7 | bug | I.5 | Find the bug: Mo heats 4.0 L from 20 °C to 40 °C and writes 8.0 L (used Celsius). Fix: 4.27 L | numeric | — |
| f8 | mc | I.1 | Why does a burnt log weigh less than the log? Five options: correct (gases leave into the air) plus the four traps: close-but-no-cigar (water steams off), true-but-irrelevant (ash is mostly minerals), special case passed off as the law (only wet wood loses mass), goofy (heat weighs something). Follow-up: which assumption makes your answer true? | conceptual | — |

#### 2.3 Tier 3 · Refinery (8 items, certifies the material)

| id | fmt | Tags | What Avram does (anchor values; seeded ranges) | Type | heavy |
|---|---|---|---|---|---|
| r1 | tools | I.3 + I.4 | Limiting reagent: 10.0 g hydrogen and 64.0 g oxygen make how much water? → 72.06 g (oxygen limits; never shown as a procedure) | numeric | 1 |
| r2 | tools | I.5 + BtS IV | Signal balloon: 20.0 m³ envelope, outside 10 °C, inside 90 °C, 1 atm; maximum payload → 5.49 kg (air molar mass given) | numeric | 1 |
| r3 | commit | I.5 | Commit: a sealed puck-shaped gas canister moves from a 20 °C locker to a −5 °C rink; predict the pressure direction and why, then watch the sim; hidden assumption: rigid container | conceptual | — |
| r4 | plan | I.4 + I.5 | Plan the run: weigh a gas to find its molar mass (evacuate and weigh the flask, fill, weigh, read T and P, compute n from PV = nRT, divide); decoys: weigh at different temperatures, skip evacuation | conceptual | — |
| r5 | commit | I.1 + I.4 | Commit: sealed vs open grate, which balance reading drops? Then: CO₂ escaping from 81.07 g of wood modelled as cellulose → 132.0 g | numeric | — |
| r6 | bug | I.3 | Find the bug: Mo calls the black glaze Cu₂O from 10.0 g Cu + 2.52 g O. Fix the formula (CuO), then: oxygen for 15.0 g copper as the red oxide → 1.89 g | numeric | — |
| r7 | tools | I.4 + I.5 | Mystery gas: 1.00 L at 25 °C and 1 atm weighs 1.31 g; molar mass → 32.1 g/mol (oxygen) | numeric | 1 |
| r8 | tools | I.2 + BtS IV | Distil 10.0 L of seawater starting at 15 °C → 26.1 MJ; then name the hidden assumption (no steam lost, all heat reaches the water) | numeric | — |

#### 2.4 Tier 4 · Kiln / Reactor (CLOAKED, 6 items)

| id | fmt | Tags | What Avram does | Type | heavy |
|---|---|---|---|---|---|
| c1 | argue | I.1 + BtS VIII | Claim: "Mass is always conserved." Best stance: split (true for every balance in this kitchen; nuclear reactions and E = mc² show it is a very good approximation). Cass pushes back once. | conceptual | — |
| c2 | argue | I.3 + BtS VIII | Claim: "Dalton's atoms cannot be split." Best stance: split (unsplittable by chemistry, split by physics). | conceptual | — |
| c3 | argue | I.5 | Claim: "PV = nRT works for any gas." Best stance: split (fails at high pressure and low temperature). | conceptual | — |
| c4 | tools | I.1 + BtS VIII | Burning 162 g of wood releases 2.8 MJ (given). Mass lost to that energy, Δm = E / c² → 3.1 × 10⁻⁸ g. Then: could Lavoisier's balance see it? | numeric | 1 |
| c5 | argue | I.5 | Claim: "Chemists were fools to ignore Avogadro for 49 years." Best stance: split or concede (his idea lacked evidence and clashed with Dalton's atoms; Cannizzaro supplied the consistency). A goofy stance gets Cass's dry dismissal. | conceptual | — |
| c6 | commit | I.5 + BtS IV | Commit: at the same temperature, who is faster, helium or nitrogen? Then: speed ratio √(28.01 / 4.003) → 2.65 times (square root given as a tool) | numeric | 1 |

### 3. Format mix

| Format | Count | Items |
|---|---|---|
| Pick Your Tools (tools) | 14 | k1, k3, k4, k6, k8, f1, f2, f4, f6, r1, r2, r7, r8, c4 |
| Commit, Then See (commit) | 5 | k2, f5, r3, r5, c6 |
| Find the Bug (bug) | 3 | k5, f7, r6 |
| Plan the Run (plan) | 3 | k7, f3, r4 (requirement: at least 2) |
| Multiple Choice (mc) | 1 | f8 (rare, exactly four trap types) |
| Argue (argue) | 4 | c1, c2, c3, c5 (tier 4 only) |

Total items: 14 + 5 + 3 + 3 + 1 + 4 = 30. Commit items also carry a numeric part, which the calibration matrix counts as numeric.

### 4. Calibration matrix (numeric vs conceptual)

| Tier | Numeric | Conceptual | Numeric share | Target (Build the Suit) |
|---|---|---|---|---|
| 1 · Kitchen Bench | 6 | 2 | 75 % | 75 to 82 % |
| 2 · Foundry | 6 | 2 | 75 % | 75 to 82 % |
| 3 · Refinery | 6 | 2 | 75 % | 75 to 82 % |
| 4 · Kiln / Reactor | 2 | 4 | 33 % (67 % conceptual) | about 67 % conceptual |

### 5. Heavy-Math Quick Index (data flags only; never shown to Avram)

| Item | heavyNote |
|---|---|
| f4 | Two-step mole chain with a 4 : 2 coefficient ratio |
| f6 | Scientific notation with powers of ten (Avogadro constant) |
| r1 | Limiting reagent: two mole conversions and a comparison |
| r2 | Gas-law algebra across two temperatures in kelvin, density difference |
| r7 | Rearranging PV = nRT, then M = m / n |
| c4 | E = mc² with powers of ten |
| c6 | Square root of a mass ratio |

Borderline but unflagged (logged for the decision log): k8 (ratio scaling), f2 and f7 (kelvin conversion, one step), r5 (two-step chain with given molar masses), r8 (two-term energy sum).

### 6. Tier splash spec (pure HTML / Canvas, about 2.5 s)

| Tier | Gauge climbs to | Glow colour at peak | Molecule jostle | Extra |
|---|---|---|---|---|
| 1 · Kitchen Bench | 100 °C, 1 atm | warm orange from dull red | slow | steam wisps off a copper pot |
| 2 · Foundry | 1,500 °C | bright yellow | medium | furnace mouth glow |
| 3 · Refinery | 450 °C, pressure needle swings to 200 atm | orange-red | fast, crowded (high pressure) | second gauge for pressure |
| 4 · Kiln / Reactor | 3,000 °C and up | yellow-white | very fast | faint nucleus outline at the end (stack link to BtS VIII) |

- Glow colour follows blackbody order (red → orange → yellow → white): STACK LINK, Build the Suit.

- SKIP → button, tap anywhere, Space, Enter or Esc skips. prefers-reduced-motion shows one still frame. Flashes below 3 Hz. No video files, no external libraries.

### 7. Open questions on this plan (defaults used)

1. Pool of 30 items split 8 / 8 / 8 / 6 with the draw and pass rules above. Default: approve.

2. Chapter I tier 2 to 4 items combine Chapter I lessons and the physics stack instead of earlier chemistry chapters. Default: approve.

3. Tier 4 includes one E = mc² item (c4) tied to Build the Suit Chapter VIII; no nuclear chemistry beyond that. Default: approve (consistent with the M0 nucleus decision).

4. f8 is the chapter's only multiple-choice item. Default: keep exactly one.
