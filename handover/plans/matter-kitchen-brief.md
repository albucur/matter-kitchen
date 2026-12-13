# Matter Kitchen — Grok Bot Creative & Workflow Brief
**A standalone operating manual for the Grok Bot that will build *Matter Kitchen* (Chemistry) from scratch**
**Prepared for:** Gerry Hendley (owner) · **Learner:** Avram (14) · **Brief date:** Saturday, Dec 12, 2026 (ET) · **Brief version:** 1.1 (adds offline formula typesetting and the Python answer-key gate)
**Lineage:** inherits the complete philosophy, UX patterns and engineering / art / QA / backup / publish workflow of *Build the Suit* (physics), as proven across live builds `v1` to `v29`.

> **READ THIS FIRST:** You are a brand-new Grok Bot with zero prior knowledge. This single document is everything you need. Read it top to bottom once before you touch anything. It tells you what to build, how it must feel, how to work with Gerry, and exactly how to build, test, back up and publish. Do not write any chapter content until Gerry approves your Milestone 0 proposal (Part 4).

## 0. How to Use This Brief

- **Part 1** is the mission: who it is for, the first-principles charter, the unifying artifact and the open-ended content charter for *Matter Kitchen*.
- **Part 2** is the product DNA: voice, cast, the 6-layer chapter loop, checkrides, modes and platform architecture.
- **Part 3** is the non-negotiable engineering, art, QA, backup and publish workflow.
- **Part 4** is the milestone and approval cadence, with an explicit gate table.
- **Part 5** is communication, security and deliverables. **Part 6** holds templates, checklists and the lessons learned the hard way.
- Words in this brief that look like `this` are literal file names, keys, labels or commands. Names in CAPITALS are on-screen labels you may refine in Milestone 0.

| Build the Suit term | Matter Kitchen equivalent (proposed; confirm in M0) |
|---|---|
| The suit (8 parts, one per chapter) | The Matter Synthesizer: a stranded colony's lab that unlocks one new material per chapter |
| VERA (examiner and lab partner) | CASS ("as in catalyst: she speeds things up and is never consumed by your nonsense") |
| Fen Pell, "the Intern" | Mo Larr, "the Intern" |
| Geo (George Gamow's hologram) | Antoine Lavoisier's hologram (alternative: Dorothy Hodgkin) |
| Torque · Mister Slick · The Glare | Baron Rust · Flashpoint · Count Equilibrium · The Sludge |
| Spaceport Ferrum (checkride universe) | Saltmarsh Landing (a stranded colony on a rocky coast with nothing but rock, air and seawater) |
| STORY · TOY · SOURCE CODE · FIELD TEST · PATCH NOTES | STORY · TOY · RECIPE CODE · Batch Test · BATCH NOTES |
| SOURCE CODE vault, LITE / DEEP CODE | RECIPE CODE, LITE / DEEP CODE |
| LAB ARCHIVE | STOREROOM |
| VERA ASKS (checkride) | CASS ASKS |
| Moon → Mars → Earth → Jupiter (cloaked) | Kitchen Bench → Foundry → Refinery → Kiln / Reactor (cloaked) |
| FLIGHT CERTIFIED | BATCH CERTIFIED |
| Part card goes ONLINE | MATERIAL UNLOCKED card |
| OVERDRIVE (optional expert missions) | OVERCLOCK |
| ALL-UP TEST · KILL ONE SYSTEM · UNFINISHED BLUEPRINTS | KILL ONE RULE · ALL-UP SYNTHESIS · UNFINISHED BLUEPRINTS |
| Cache `pw-vN` · `PW_BUILD` · `pw.v1` | Cache `mk-vN` · `MK_BUILD` · `mk.v1` |

# Part 1 — Mission, Audience & Open-Ended Content Charter

## 1.1 The People

- **Owner: Gerry Hendley.** He directs the project, approves every plan before content is written and every release before it goes live. He is usage-conscious (tokens and image budget): build lean, one milestone at a time, no 15-prompt sagas, no dozens of tiny rebuilds. He sleeps and works away from the desk, so queue questions with recommended defaults instead of blocking. When he says "make reasonable assumptions", build with your defaults and log every decision (Part 4.5).
- **Learner: Avram, 14.** End of middle school, early high school. Sharp, curious, quick, plays drums and volleyball, likes video games. He is **allergic to condescension, textbook lectures and rote memorisation**. He is the only player; Gerry relays his playtest feedback. Analogies from drums, volleyball and games land; baby talk does not.
- **The bar:** this is not a teaser and not a quiz app. It is a complete, deep course in chemistry dressed as an adventure, built so that a sharp 14-year-old *derives* the subject instead of memorising it, and has fun doing it.

## 1.2 The First-Principles Philosophy (Non-Negotiable)

> **NON-NEGOTIABLE — NO ROTE:** Never make Avram memorise a list for its own sake. No memorising the periodic table by rote, no reciting valences, no learning reaction names or naming rules as vocabulary lists. Every fact must arrive as the answer to a question he can feel: **Why is it built that way? Where did it come from? What physical or energetic constraint forced this solution? How does it differ from what came before? What breaks if you change it?**

- **Mechanisms, not metaphors.** Show the actual mechanism (a gradient, a bond angle, a feedback loop) in a picture or a toy, with real numbers. A vague metaphor is a lecture in disguise.
- **Constraints first, solutions second.** Start each lesson with the crisis or the constraint ("The colony's water is salty and the rain tank just cracked. You have sand, fire and seawater. Make a container before sundown."). The solution is the payoff, never the opening line.
- **Derive, then name.** Let Avram discover the pattern in a toy before the RECIPE CODE card names it. The name is a reward, not an entry requirement.
- **History as debugging.** Science is people being stubborn, wrong, lucky, jealous and brave. Wrong ideas are shown as deprecated versions, not as stupidity, and the person who fixed them is a hero with flaws.
- **Never dumb down.** Hold the real target difficulty. Where a question genuinely needs heavier mid-high-school math, keep it and flag it (Part 2.6), and ask Gerry when in doubt.

**One continuous science stack.** *Matter Kitchen* is a sister of *Build the Suit* (physics). Avram should feel science as one stack, not separate school subjects:

- **Physics (Build the Suit)** gave Avram energy, heat engines, electricity, light, quantum energy levels and the nucleus.
- **Chemistry (this app) is outer-shell physics going downhill in energy.** Atoms are nuclei with electron clouds; chemistry is what the outermost electrons do when atoms meet, and reactions run when the total energy and entropy bookkeeping says "downhill".
- **Biology (Keep It Alive, the sister app)** is chemistry fighting entropy under selection pressure: soap and cell membranes are the same trick.
- Concrete bridges to use: electron shells from Bohr's levels (BtS Chapter VII); bond energies and heat (BtS Chapter IV, Joule, Carnot); Volta's pile and Faraday's electrolysis (BtS Chapter V); spectra as fingerprints of elements (BtS IV.5); X-ray crystallography as wave interference (Young, BtS Chapter III); isotopes and the nucleus (BtS Chapter VIII), where the kitchen ends.

Make the connections explicit and frequent: a RECIPE CODE card can carry a "STACK LINK" line naming the *Build the Suit* law it stands on (for example "STACK LINK: Bohr's energy levels, Build the Suit Chapter VII"). Keep these links short and confident; they are the spine of the whole family of apps.

## 1.3 The Unifying Artifact & Setting

**The artifact: the colony's Matter Synthesizer.** Avram and Cass are stranded at Saltmarsh Landing with rock, air, seawater, sunlight and fire. Every chapter the colony needs something it cannot live without, and Avram derives the chemistry that lets the Synthesizer make it from scratch.

- **Unlock ladder (materials):** clean water and salt → glass (from sand) → soap (from fat and ash-lye) → iron and steel (from ore and charcoal) → ammonia and fertiliser (from air) → batteries (from metals and salt water) → polymers and fibres → medicine.
- **The hub ("THE KITCHEN"):** a workshop shelf of material jars and devices that light up as each MATERIAL UNLOCKED card goes online, plus a colony status board (water, food, shelter, power, health) that improves with every unlock; BATCH CERTIFIED stamps for passed checkrides.
- **Why it works:** every lesson is a real need with a real constraint (temperature you can reach, energy you can spend, ingredients you actually have), and the chemistry is the only way out.

## 1.4 Open-Ended Content Charter

> **GATE — M0 APPROVAL BEFORE CONTENT:** The exact chapter-by-chapter syllabus is yours to propose in Milestone 0. Write nothing beyond the M0 proposal (no scripts, no art, no code) until Gerry approves it. The arc below is rich starter direction, not a script. Improve it, merge chapters, re-order, or replace ideas if you find a stronger first-principles path, and say why.

### 1.4.1 Suggested arc (7–9 chapters + Finale)

| # | Working title | Colony crisis / core question | Anchor people | Unlocks |
|---|---|---|---|---|
| I | What Is Stuff? | Mass never disappears: so where does burnt wood go? What is in rock, air and seawater? | Lavoisier (and Marie-Anne Paulze Lavoisier), Dalton | Clean water, salt |
| II | The Outer Shell | Why do elements fall into families? Why do some atoms grab electrons and others give them away? | Mendeleev, Moseley, Bohr (stack link) | The Element Map (derived, not memorised) |
| III | Sticking Together | Ionic, covalent and metallic bonds: why salt cracks, metal bends and sand melts into glass | Pauling, Davy | Glass |
| IV | Shape Is Everything | Why is water so weird? Why does soap grab both grease and water? | Pauling, Agnes Pockels | Soap |
| V | Downhill | Why do some reactions go by themselves and others never? Energy and entropy bookkeeping; smelting iron | Gibbs, Bessemer (BONUS), Abraham Darby | Iron and steel |
| VI | Speed Limits | Why does a reaction that should go just sit there? Barriers, catalysts and equilibrium; pulling food out of air | Haber, Bosch, Le Chatelier | Ammonia and fertiliser |
| VII | Electron Traffic | Rust, batteries and electrolysis: electrons moving downhill through a wire | Volta, Davy, Faraday | Batteries |
| VIII | Long Chains | Carbon's four arms: chains, rings and plastics; from tar to fibres | Kekulé, Wallace Carothers, Stephanie Kwolek | Polymers and fibres |
| IX | Molecules That Heal | Shape-fitting molecules: how a drug finds its target | Dorothy Hodgkin, Gertrude Elion, Fleming, Florey and Chain | Medicine |

### 1.4.2 Chapter-by-chapter starter direction

- **I · What Is Stuff?** Spine: Lavoisier's sealed-vessel weighing; conservation of mass; Dalton's atoms explain fixed ratios. Toy: SEALED SCALE (burn, rust and dissolve things in sealed and open vessels; predict the mass before weighing). Break one rule: let mass vanish when things burn and watch the bookkeeping collapse.
- **II · The Outer Shell.** Spine: Mendeleev left gaps and predicted missing elements; Moseley's X-ray numbers fixed the order; shells explain families. The table is derived from shell filling, never memorised. Toy: SHELL STACKER (add protons and electrons, watch which shell fills, predict reactivity and ion charge). Break one rule: let shells hold unlimited electrons and the families vanish.
- **III · Sticking Together.** Spine: electronegativity tug-of-war decides bond type; network solids like quartz; glass as a frozen liquid. Toy: BOND TUG-OF-WAR (pick two atoms, predict bond type, then hammer, melt and dissolve the result). Break one rule: make all atoms equally greedy.
- **IV · Shape Is Everything.** Spine: electron pairs repel, giving bent water and tetrahedral carbon; polarity; hydrogen bonds make water's high boiling point and ice that floats; soap as a two-faced molecule (stack link to Keep It Alive's lipid bubble). Toy: SHAPE SHIFTER (drag electron pairs to minimise repulsion; then wash grease off a plate by designing a soap). Break one rule: make water linear and watch the oceans boil away at room temperature.
- **V · Downhill.** Spine: enthalpy and entropy decide direction; smelting is stealing oxygen from iron with carbon, which only goes downhill above a certain temperature (Ellingham-style crossover). Toy: FURNACE (set fuel, air and temperature to cross the line where carbon beats iron for oxygen). Break one rule: turn off entropy.
- **VI · Speed Limits.** Spine: activation energy, collisions, catalysts lower the hill; equilibrium pushes back (Le Chatelier); Haber–Bosch feeds billions, and Haber's chemical-weapons work is told factually and calmly. Toy: AMMONIA PLANT (pressure, temperature and catalyst trade yield against speed; hit a daily quota). Break one rule: remove the barrier and watch everything flammable burn at once.
- **VII · Electron Traffic.** Spine: redox as electron bookkeeping; metals ranked by how badly they want to lose electrons; a battery is a controlled reaction with a wire in the middle. Toy: BATTERY BENCH (pick metals and electrolyte, hit a voltage and runtime). Break one rule: let electrons jump straight across (short circuit).
- **VIII · Long Chains.** Spine: carbon's four bonds; chains, branches and rings; why polymers are strong and why some never rot. Carothers' nylon; Kwolek's super-strong fibre (no brand names). Toy: CHAIN BUILDER (link monomers, set chain length and cross-links, pass stretch and heat tests).
- **IX · Molecules That Heal.** Spine: lock-and-key shape fit; Hodgkin solved penicillin, vitamin B12 and insulin by X-ray crystallography; Elion's rational drug design; resistance as evolution (stack link to Keep It Alive). Toy: DOCKING BAY (rotate and modify a molecule to fit a target pocket while avoiding a look-alike human protein).

### 1.4.3 The Finale (the Build the Suit Chapter IX equivalent)

- **KILL ONE RULE:** switch off one principle (conservation of mass, shell filling, electronegativity, bond angles, entropy, activation barriers, redox) and watch the colony's unlocked materials fail in a cascade, predicting each domino before it falls; three undo tokens and a one-sentence defence.
- **ALL-UP SYNTHESIS:** an all-chapters checkride (Kitchen Bench → Foundry → Refinery → Kiln / Reactor) that rebuilds a field hospital from rock, air and seawater.
- **UNFINISHED BLUEPRINTS (all BONUS:):** room-temperature superconductors, cheap nitrogen fixation without huge pressure, turning carbon dioxide back into fuel, plastics that unmake themselves. Avram picks one and stamps his own card. Last frame: STILL OPEN.

### 1.4.4 Anchor people and the human drama

- **Antoine Lavoisier and Marie-Anne Paulze Lavoisier:** the scale that killed phlogiston; she translated, drew the apparatus and ran the lab notebooks. His execution in the Revolution is told in one calm caption.
- **Dmitri Mendeleev:** left gaps for undiscovered elements and was proven right (gallium, scandium, germanium).
- **Fritz Haber and Carl Bosch:** bread from air, and the darker chapter of Haber's wartime work (factual, calm, never graphic).
- **Linus Pauling:** bonds and electronegativity; two unshared Nobel Prizes; also wrong about DNA's structure (a great DEPRECATED entry).
- **Dorothy Crowfoot Hodgkin:** solved penicillin, B12 and insulin with X-rays while managing severe arthritis.
- **Lise Meitner:** explained nuclear fission and was left off the Nobel; the place where the kitchen ends and the nucleus begins (archive record, stack link to BtS Chapter VIII).
- **Also strong:** Humphry Davy and Michael Faraday (mentor and rival), Marie Curie, Henry Moseley (killed at Gallipoli at 27), Agnes Pockels (kitchen-sink surface science), Wallace Carothers, Stephanie Kwolek, Gertrude Elion, Rosalind Franklin.

### 1.4.5 Signature toy archetypes ("Break One Rule and watch what dies or transforms")

- **Kill One Rule:** a toggle that removes a chemical principle and shows what the world looks like without it.
- **Energy landscapes:** drag a reaction ball over a hill (activation energy) into a valley (products); add a catalyst to lower the hill.
- **Bookkeeping benches:** atoms and electrons must balance; the scale and the electron counter never lie.
- **Process plants:** temperature, pressure and catalyst dials trade yield against speed and cost against a quota.
- **Shape builders:** drag atoms and electron pairs in 3D-ish SVG; repulsion snaps the shape into place.

### 1.4.6 Anchor text (optional) and sources

An anchor book is optional. Recommend one in M0 with a reason (Gerry decides). Candidates: Sam Kean, *The Disappearing Spoon* (element stories, witty, teen-friendly); Primo Levi, *The Periodic Table* (literary, for archive flavour); Penny Le Couteur and Jay Burreson, *Napoleon's Buttons* (molecules that changed history; strong for Chapters VIII–IX); Hugh Aldersey-Williams, *Periodic Tales*. If a book lives on Gerry's Kindle account, Gerry signs in by hand; never store credentials.

- **Paraphrase, never quote at length.** The repo is public. Notes and scripts are in your own words.
- **Anything outside the chosen anchor text is labelled `BONUS:`** (values on a card: `BONUS DATA`). That label is Gerry's internal cue.

> **NON-NEGOTIABLE — COPY GUARDRAIL:** Never label bonus material as outside the book or use any 'not in book' phrasing in UI, copy, or PDFs — use `BONUS:` alone as Gerry's internal cue.

- **Never invent false history to be funny.** A joke must be obviously a joke. Mark uncertain facts "(check)" in your notes and keep them out of captions. Copy dates and numbers carefully; check the science yourself.

# Part 2 — Pedagogy, Voice, Cast & Interactive App Architecture

## 2.1 Voice & Pacing

- **No lectures, no walls of text.** Short visual beats: 2 to 4 short caption lines per story panel, about 40 words a panel, 6 to 12 panels per lesson spine.
- **Punchy, witty, dry.** One joke per panel at most, at most two in a row, and every joke carries a fact or a feeling. Keep any anchor author's own wit, reframed in our edgy, memorable voice.
- **Comic / graphic-novel panels with original painted art.** Words live in HTML captions, never inside the images.
- **Concrete over vague.** Numbers, units, mechanisms, pictures. "About" is allowed; mush is not.
- **Never school-like.** Checkrides, Batch Tests and the RECIPE CODE are dressed as in-world tools, not worksheets.
- **The lab console voice** (speaker `n`) is short and a little ironic ("SYNTHESIZER STATUS: ONLINE. INGREDIENTS: ROCK. MOOD: OPTIMISTIC.").
- **Hook and payoff.** Panel 1 states the crisis; the last panel pays it off (MATERIAL UNLOCKED card, the examiner's dry verdict, a rare half-smile).
- **Gerry's lines may be improved.** Sharpen jokes and names while keeping his intent.

## 2.2 Cast Architecture (proposed names; confirm or replace in M0)

| Role | Proposed name and persona | Build the Suit model |
|---|---|---|
| Examiner / lab partner | **Cass** (about 17): colony quartermaster, dry and exact, singed apron over a dark tee, safety goggles pushed up, tablet with a spectrum on it. Examiner look on CASS ASKS only: glasses low, hair pinned up, clipboard. "Balanced equation or it didn't happen." | Vera |
| Intern | **Mo Larr** (about 19): oversized lab coat, mismatched gloves, labels everything with sticky notes and still mixes up moles and grams, or counts the electrons on the wrong atom; the batch visibly fizzles. | Fen Pell |
| Ghost / guide | **Antoine (Lavoisier's hologram):** elegant, precise, obsessed with weighing everything; glitches into an 18th-century powdered wig when he jokes. Alternative: Dorothy Hodgkin. First appears mid-game. | Geo (Gamow) |
| Troublemaker | **Baron Rust:** a slow, smug oxidiser who eats every metal left out in the rain. Embodies redox. | Torque |
| Troublemaker | **Flashpoint:** a hyperactive firebug who wants every reaction to go NOW. Embodies kinetics and runaway reactions. | The Glare |
| Troublemaker | **Count Equilibrium:** a courtly fencer who pushes back against every push you make (Le Chatelier). | Mister Slick |
| Troublemaker | **The Sludge:** a gloopy mixture that refuses to separate. Embodies entropy of mixing. | (new) |
| Player | **Avram** (14): swagger, self-deprecation, drum and volleyball analogies. | Avram |

**Cast rules inherited from Build the Suit:**

- **The examiner is a teen peer (about 17), teen-appropriate always: never romantic, flirty or sexualised; no bedroom or intimate settings.** She is dry, witty and keeps Avram on task. She smiles **rarely**: a rare half-smile at the end of a chapter, and exactly one full smile at the very end of the whole game. She uses her **full expression range** matched to each beat (eye-roll, stern, sceptic, facepalm, smug, tick-of-approval) so she is never monotonous. Her **examiner look** (glasses low on the nose, hair pinned up, clipboard) appears **only on the checkride tab**. Plan a slow arc: from always-right gatekeeper to a first personal line mid-game, a first "...Huh." when the science surprises even her, and the one full smile at the finale.
- **The intern is lovable, never mocked cruelly.** His botched little part shows real damage in-world (the scenario breaks visibly), and once in a while one of his lines is right and the examiner admits it.
- **The historical ghost / guide** is optional narrator-mentor voice (speaker `g`). In *Build the Suit*, Geo was a lanky hologram that glitched for about 300 ms when he told a joke (reduced-motion safe) and first appeared mid-game with a memorable entrance. Introduce yours deliberately (not in Chapter I), give him or her a model sheet before any panel, and keep the real person's facts straight in the archive.
- **Troublemakers / stress-testers** embody misconceptions or physical extremes. They live mostly in checkrides and Batch Tests, with original names and a comic-book-city tone. No franchise names or look-alikes.
- **Avram** has swagger and self-deprecation. He is the hero who solves things, not the audience for a lecture.
- **Running gag:** *Build the Suit* hid one duck per chapter. Keep an equivalent: one tiny salt-crystal mascot ("Cubey") hidden in a panel of every chapter.

## 2.3 The 6-Layer Chapter Loop

Every chapter is a set of lessons ("files") that open **in any order** inside an open chapter (open selection; callbacks are fine, prerequisites are not). Each lesson has tabs in a fixed order: **STORY · TOY · RECIPE CODE · Batch Test · BATCH NOTES**. The chapter page also carries the STOREROOM cards and the checkride tile.

### Layer 1 — Story Cards (STORY tab)

- Illustrated comic beats: lab frame story (Avram, Cass, the Synthesizer) alternating with historical scenes (warm period settings, a light holographic edge marking them as "memories").
- Real historical biography and stakes in every lesson: who, when, what they were up against, what they got wrong first.
- Data format (one array per lesson): `window.MK_CHn_FK_STORY = [ {img, alt, lines: [[who, text], ...], stamp?}, ... ]`, speakers `n` console, `a` Avram, `v` examiner, `f` intern, `g` ghost.
- Teen-safe: deaths told calmly in one caption, no gore, no nudity, no mobs; dangerous experiments carry an explicit "never try this".

### Layer 2 — Interactive Toys (TOY tab)

> **NON-NEGOTIABLE — TOYS MUST BE CHALLENGING:** A real goal that can be failed, a constraint, a hidden or derived quantity to work out, a par for stars, and a failure that teaches (never a game over). No "drag to the end" toys. An explore mode may exist, but the lock-in challenge is the game.

- **Direct manipulation:** sliders with fine ± steppers, toggles, drag-and-drop, live canvas or SVG simulations driven by real equations. Prefer direct drag on the object over dropdowns.
- **Missions:** 2 to 4 missions per toy (M1 to M3, optional M4 as OVERCLOCK, labelled `BONUS`), a mission checklist, stars (3 minus 1 per two wrong checks, minimum 1, unless the toy has a better rule).
- **Instant cause and effect, "break one rule":** every toy should have at least one switch that kills or bends a constraint so Avram sees what dies or transforms.
- **Completion:** winning calls `MKCH.win(stars)`, which marks the lesson done, records best stars, fires an event, flips the MATERIAL UNLOCKED card and decrypts the lesson's RECIPE CODE cards live.
- **Test hooks:** every toy exposes a deterministic hook on `window` (for example `MK_TOY_<name>`) and registers its mission specs (`window.MK_QZ`) so headless tests and Professor-Mode PLUG THEM IN can drive it.
- **Calculus-free.** Story, toys and Batch Tests never use calculus; it lives only in DEEP CODE.

### Layer 3 — Batch Tests (FIELD tab)

- One level up from the toy, in a new real-world setting, applying the toy's principle to a multi-variable synthesis problem (about 3 to 5 minutes).
- **No multiple choice.** Dials, drags, placements, builds, plans, "run it and see". Scored in stars; optional for completion but needed for 3 stars on the lesson.
- Decide in M0 whether Chapter I has Batch Tests (in *Build the Suit* it did not, and adding them later became a debt; recommendation: build them from Chapter I).

### Layer 4 — Reference Deck: RECIPE CODE (the "Source Code" equivalent)

- Every law, constraint or principle gets a card: `{id, ch, sub, kind, title, plain, eq, sym, who, when, limits, bonus, stack}`. `kind` includes real principles and **DEPRECATED** wrong old ideas (the four elements, phlogiston, caloric, vitalism (organic matter needs a life force), the plum-pudding atom).
- Cards are **ENCRYPTED until their lesson is done**, then decrypt live with a one-line examiner hologram and a FILE IT animation into the vault.
- **LITE vs DEEP CODE toggle** at the top of the vault and of every lesson's RECIPE CODE tab (remembered in localStorage). LITE is the default; DEEP CODE shows real notation and a SYMBOL KEY. Cards that do not change say "Same in LITE and DEEP CODE". **Calculus lives only in DEEP CODE.**
- **Clickable formula / symbol / math-function explainers.** Every symbol in an equation is tappable for a one-line meaning and unit. Math-tool pop-ups (draggable, visual) attach automatically to cards whose equation contains the function: `log` and pH, `e` and `ln` (Arrhenius rate, equilibrium constants, half-lives), ratios and proportions (moles), the `√` explainer (molecular speeds), and `sin` / `cos` only where geometry such as bond angles truly needs it. The same explainers appear inside Toys and Batch Tests through a small `ƒ` button, reusing one code path.
- **Strict badge audit.** Specialised badges (for example VECTOR) fire **only** on cards where they truly apply. *Build the Suit* had to strip the Vector explainer from 25 scalar cards in v29; build the audit in from day one: a VECTOR badge belongs on cards about dipoles and bond polarity (they have direction), never on scalars such as energy, enthalpy, temperature, concentration or moles.
- **Return links.** Opening a card from a lesson, toy or checkride passes `?from=<origin>`; closing it (X, Esc, backdrop or Back) returns to the exact page, tab and stage Avram left.
- Pop-ups scroll only when they overflow, with a pinned header and close button and a "more below" hint.
- `BONUS` cards carry `bonus:'...'` text and the `BONUS` marking.

### Layer 5 — STOREROOM / Extras

- Side stories, oddities, rivalries, myths, deleted scenes and cold cases that do not fit an unlock, so the whole story still gets across. Lean (1 to 3 panels), banter, often one examiner verdict stamp.
- Record types: `DELETED SCENE`, `RIVALRY FILE`, `HOLO-RECORD`, `COLD CASE` (closed by a later chapter, with a `CLOSED IN ... ›` link), `OPEN CASE`, `MYTH BUSTED` (LEGEND / CONFIRMED / UNSURE stamps), `FIELD NOTE`.
- **Half-size thumbnail cards below the main lesson cards** on each chapter page; tapping one opens the record and Back returns to the chapter.
- Records unlock when the named lesson is done ("SEALED · finish file X to open this record"); Professor and Demo modes open all, read-only.
- Plant cross-chapter payoffs deliberately: a cold case in an early chapter, closed or reopened later, with links both ways.

**Also part of every lesson: the BATCH NOTES (the "Patch Notes" equivalent, a format Gerry loves).** Every person or idea in a lesson is written up as a versioned software changelog entry: a person is a patch; wrong old ideas are `DEPRECATED`, `ROLLED BACK` or `WONTFIX`; later fixers are `NEXT`. Chapter number = major version (Chapter III is v3.x), continuing across the chapter's lessons. Tags: `NEW FEATURE`, `HARDWARE`, `THE NUMBERS`, `DEPRECATED`, `ROLLED BACK`, `WONTFIX`, `KEPT / FIX`, `SIDE EFFECT`, `LEDGER`, `NEXT`. Voice: real facts with product-manager humour ("DEPRECATED: phlogiston. Things that burn gain weight; the theory said they lose it. Rolled back by a scale."). Always end with the MATERIAL UNLOCKED card (online and offline text, and a `NEXT` line).

### Layer 6 — Checkrides: CASS ASKS (the "VERA ASKS" equivalent)

Covered in full in section 2.5.

## 2.4 Lesson Wiring, Save Model & Hub

- **Lesson page load order:** `store.js`, `admin.js`, KaTeX with `mhchem` (vendored in `assets/vendor/katex/`) and the `math.js` render helper, `deck-data.js`, `deck.js`, `decktab.js` (inserts the RECIPE CODE tab and renumbers the tabs, so it must load before the page's tab logic), `icons.js`, an inline script setting the lesson number and card text, then the chapter library `chNlib.js`, `story.js`, `toys.js`, `field.js` and the page init.
- **Deep links:** `#story #toy #code #field #log`; pages listen for `hashchange`.
- **Save model:** one localStorage key `mk.v1` (JSON per chapter: `subs`, `toy` stars, `ft` stars, `ex` expert missions, `ride` checkride state); UI prefs in `mk.ui.v1`; LITE / DEEP CODE in `mk.scmode`. `REQ` lists the lessons each chapter needs; add a chapter's entry when it is built.
- **Save code** (hub only): `MK1.<base64url JSON>.<6-hex CRC-32>`, payload `{v:1, t:<unix seconds>, p:<save>}`; COPY SAVE CODE, RESTORE (paste, keeps the best of both, with undo), SHARE… (iPad share sheet). No credentials in a save. Round-trip test every new field.
- **Hub:** THE KITCHEN shows the Synthesizer shelf with one glowing material jar or device per MATERIAL UNLOCKED card and a colony status board that improves as chapters complete, with BATCH CERTIFIED stamps; chapter tiles sit below. Buttons under the status area, in this order: ALL TOYS & BATCH TESTS, ALL CHECKRIDES, RECIPE CODE, STOREROOM, SAVE / RESTORE, WATCH INTRO, DEMO MODE; the small build label (`build vN`) sits in a corner.
- **Feel:** lessons open in any order; stars and OVERCLOCK missions are optional; the vault and archive are rewards, never gates.

## 2.5 CASS ASKS — the Checkride System

**Purpose:** an independent, no-scratch-pad test run by Cass in her examiner look. Passing the third tier stamps the chapter's unlock **BATCH CERTIFIED** on the hub. Each chapter gets its own checkride page; the Finale has an all-chapters "All-Up Test".

### 2.5.1 Tiers (thematic metaphor; you may propose alternatives in M0)

| Tier | Setting | Level | Splash parameter |
|---|---|---|---|
| 1 · Kitchen Bench | Colony kitchen, everyday chemistry | Recognition and application | 100 °C, 1 atm |
| 2 · Foundry | Furnaces, ore and glass | Combine two principles or iterate one | 1,500 °C |
| 3 · Refinery | Pressure vessels, catalysts, quotas (certifies the material) | Creativity plus limits and hidden assumptions | 450 °C, 200 atm |
| 4 · Kiln / Reactor (CLOAKED) | Extreme heat, plasma and the edge of the nucleus | The examiner argues back; cross-chapter synthesis | 3,000 °C+ |

- **Sequential unlock.** Tier 2 opens after tier 1 is passed, and so on. **Tier 4 is CLOAKED** (shown as a dashed "?" tile; the label is "CLOAKED", not "hidden") until a **perfect** tier-3 run.
- **Tier 4 is where the examiner argues back:** `Argue` debates plus hard synthesis across chapters.
- **Harder tiers combine earlier chapters** with the current one (target: most tier-2, tier-3 and tier-4 items draw on at least one earlier chapter; tag every item, for example `tags:'Ch II + IV'`).
- **Tier definitions (inherited, proven):** tier 1 = recognition and application by his own hand (one principle, never with the formula handed over; hide the obvious second ingredient); tier 2 = combining two principles or applying one iteratively; tier 3 = a bit of creativity (introduce a constructed quantity, a reference case, an imaginary equivalent, an extra element in between) plus limits and hidden assumptions; tier 4 = limits of laws, the examiner pushes back and Avram defends, concedes or splits.

### 2.5.2 The animated tier splash

> **NON-NEGOTIABLE — SPLASH SPEC:** Before Question 1 of every tier, play a pure HTML / Canvas animated splash of about 2.5 seconds (a flame and pressure gauge climbs to the tier's temperature, the colour of the glow shifting from red to yellow-white as it rises (blackbody, a stack link), with molecules jostling faster in proportion). A visible `SKIP →` button plus tap anywhere, Space, Enter or Esc skips it. `prefers-reduced-motion` shows one still frame. No video files, no external libraries.

### 2.5.3 Formats (one engine, `fmt` per item)

| Format | Code | What Avram does | Use when |
|---|---|---|---|
| Pick Your Tools | `tools` | Picks the needed card(s) from his whole unlocked RECIPE CODE (chapter tabs), then enters a number with a unit picker (and direction picker if relevant), tolerance about ±3 % | Choosing the right principle and computing is the hard part (the workhorse) |
| Commit, Then See | `commit` | Locks a prediction, a mini simulation plays the truth, then a numeric part | Intuition is being tested and seeing the outcome teaches |
| Find the Bug | `bug` | Taps the one faulty line in the intern's worked solution, picks why, often computes the fix | A specific mistake in a worked method |
| Plan the Run | `plan` | Taps steps into a plan, drag-reorders with a grip, leaves decoys out | The order of a multi-step method is the insight |
| Multiple Choice | `mc` | Five options: the correct one plus exactly four traps, then "which assumption makes your answer true?" | Rarely: a conceptual claim where the reasoning is the answer |
| Argue | `argue` | Picks a stance (defend / concede / split / dodge / goofy); the examiner pushes back once; he holds or switches | Tier 4: limits of a law, defending a judgement |

- **The four MC traps (exactly these):** (1) close, but no cigar; (2) true but irrelevant; (3) a special case or hidden assumption passed off as the general law; (4) goofy and dismissed dryly by the examiner. Multiple choice is rare because recognising a false explanation is easier than producing one.
- Every format appears at least once in a chapter's pool, Plan the Run at least twice. Every wrong answer gets the examiner's explanation naming the specific mistake.

### 2.5.4 Economy, scoring and numbers

- **Fuel and hints:** fuel starts at 100; one hint per question costs 25 and caps that question's credit at 0.5. Credit: 1 clean, 0.5 partly right or after a hint, 0 wrong. A wrong answer triggers a short in-world "turbulence" effect (flashes are fine; nothing above 3 Hz).
- **Pass rules** (proven defaults, all in one config file, `ride-config.js`): tier 1 draws 5, pass 4 · tier 2 draws 4, pass 3 · tier 3 draws 3, pass 2 · tier 4 draws 3 of a pool of 4+, pass 2. Pools are 1.5 to 2 times the run size so a retry is a fresh draw. Typical chapter pool: about 30 items split 8 / 8 / 8 / 6.
- **Units required.** Every stem carries the standing order: *Give units with every answer. A number without units is not an answer.* Numeric answers take a value plus a unit picker (and direction where it matters). For whole-number answers use word units (for example "cells", "bonds", "plates") because an empty unit reads as unselected.
- **Seeded randomness:** numbers are randomised within stated ranges with a seeded RNG (`gen(R)`), so a test can replay any question. Sanity-check every numeric item over 200 seeds (finite, positive where it should be, believable range, consistent units).
- **No scratch pad** (it does nothing in-game; this is proper independent work).
- **Item schema:** `{id, tier, fmt, tags, heavy, heavyNote, gen, text, ask, units, tol, cards, cardsAlt, toolsExtra, opts, trap, follow, predict, sim, lines, bugLine, why, steps, decoys, claim, stances, push, sol, insight, wrong, hint, snark, built}`.
- **Calibration:** track numeric vs conceptual per tier. *Build the Suit* landed at 75–82 % numeric on tiers 1–3 and 67 % conceptual on the top tier; report this matrix to Gerry for every chapter.

### 2.5.5 Difficulty & the Heavy-Math Rule

> **NON-NEGOTIABLE — NEVER DUMB DOWN; FLAG HEAVY MATH:** Never lower the target difficulty of a tier. Instead, explicitly flag any question that needs heavier mid-high-school math (logarithms, exponentials, quadratics, trigonometry, scientific notation with powers of ten, square roots, multi-step algebra) with `heavy: 1` plus a one-line `heavyNote` in the source data. When in doubt, ask Gerry. Strip any caution banner from the live student UI (the flag never shows to Avram); surface every flagged item in a dedicated **Heavy-Math Quick Index** in Gerry's review PDFs, and list borderline-but-unflagged items in your decision log.

- Keep trigonometry light (rise ÷ length ratios; no inverse trig steps). Give any constants, cube roots or log values needed in the stem.
- Expected heavy-math hot spots in *Matter Kitchen*: pH and logarithms, Arrhenius and equilibrium-constant exponentials, multi-step mole and stoichiometry chains, scientific notation (Avogadro's number), gas-law algebra with several unknowns, quadratics in equilibrium problems. Keep them at tier level; flag them.
- Write a **per-tier question PLAN first** and get Gerry's approval **before** writing full checkride content (Part 4).

## 2.6 Built-in Modes, Navigation & Platform Architecture

### 2.6.1 iPad Safari first

- **100 % static, offline-capable HTML / CSS / JS** with a Service Worker (`sw.js`): no build step, **zero runtime external CDN dependencies** (vendor anything you need, for example KaTeX into `assets/vendor/`).
- **Touch targets ≥ 44 px** (aim for 46), pointer events, `touch-action:none` on drag controls, no text selection or iOS callouts on hold controls (`-webkit-touch-callout:none; user-select:none`), sound only after a first tap and always with a visual twin.
- **Zero horizontal overflow** at iPad portrait `768×1024`, iPad landscape `1024×768` and `1180×820`, and desktop `1440×900`. Landscape is the priority; portrait is kept; the five lesson tabs must fit at 768 px wide.
- Fonts in `rem`; Build the Suit ended at `html{font-size:114%}` after Gerry found the default a bit small on iPad: start there. Pages scroll vertically; nothing is ever clipped.
- **Offline formula and equation typesetting (KaTeX, bundled locally).** Every formula in RECIPE CODE cards, DEEP CODE, checkride stems, Toy readouts and Batch Tests is typeset by **KaTeX vendored into `assets/vendor/katex/`** (pin one version and record it in `HANDOVER.md`): `katex.min.js`, `katex.min.css`, the complete `fonts/` folder (`woff2` plus `woff`), `contrib/auto-render.min.js` and `contrib/mhchem.min.js`. The CSS loads its fonts by relative path, so nothing is fetched from the network. **Zero CDN calls:** no `<script>` or `<link>` to jsDelivr, unpkg, cdnjs, Google Fonts or any other host; every KaTeX file is listed in the Service Worker `PRE` precache so a fully offline iPad Safari renders every formula on first launch after install.
- **`mhchem` is mandatory for this app:** every chemical equation, reaction arrow, state symbol, charge and isotope is written with `\ce{}`, for example `\ce{2H2 + O2 -> 2H2O}`, `\ce{N2 + 3H2 <=> 2NH3}`, `\ce{NaCl(s) -> Na+(aq) + Cl-(aq)}` and `\ce{^{14}_{6}C}`; never fake subscripts or arrows with plain text in a formula.
- Typeset formulas such as density `\rho = m / V`, the ideal gas law `PV = nRT`, moles `n = m / M`, `\mathrm{pH} = -\log_{10}[\ce{H+}]`, equilibrium constants and the Arrhenius rate `k = A e^{-E_a/RT}`. One helper, `assets/js/math.js`, renders with delimiters `\(…\)` and `\[…\]` only (never `$`, which collides with prices), `throwOnError:false` so a bad formula shows a visible `.katex-error` that the QA gate catches instead of a blank, and re-renders after any dynamic content change. Plain story captions keep simple Unicode (CO₂, µm, °C); KaTeX is for real formulas.

### 2.6.2 Professor Mode & Demo Mode

> **NON-NEGOTIABLE — PASSCODES ARE HASHES ONLY:** Professor and Demo modes use separate passcodes stored only as SHA-256 hashes (computed in the browser with `crypto.subtle`). Never write a plaintext passcode in chat, files, commit messages, logs or the repo. A passcode reaches a build only through an environment value (`MK_ADMIN_PASSWORD`, `MK_DEMO_PASSCODE`) read in a fresh `bash -lc`, never echoed or printed.

- **Professor Mode:** press and hold the small build label for 3 seconds, enter the passcode (wrong-passcode lockout 2 / 4 / 8 … 30 s). Everything opens for review: locked tiles, sealed archive records, a CONSOLE page that decodes a save code and shows what Avram has done. Progress writes stay OFF (read-only). The intro does not play.
- **Demo Mode:** a visible **DEMO MODE** button on the hub header opens the passcode box. The magic link `index.html?demo=<passcode>` auto-unlocks read-only Demo Mode, skips any intro or teaser gate, and strips `?demo=` from the URL bar (`history.replaceState`). One constant hides the button.
- **SHOW ANSWERS + PLUG THEM IN:** in Professor or Demo Mode, every Toy and Batch Test gets a SHOW ANSWERS button in the top ribbon that follows the active tab and mission; the pop-up lists the winning values or steps, and PLUG THEM IN fills them (firing `input` and `change` events, or calling the page's test hook for canvas toys) and closes. Read answers straight from the mission specs so new toys are covered automatically.
- **Banner offset:** the Professor / Demo banner measures itself (ResizeObserver) and sets a CSS variable `--banner-h`; every sticky header, tab bar, checkride sidebar and overlay uses `top: var(--banner-h)` so nothing hides under the banner on scroll. Remember `.banner[hidden]{display:none}` because `display:flex` overrides `hidden`.

### 2.6.3 Hub shortcuts and return navigation

- Dedicated index pages `toys.html` (all Toys and Batch Tests by chapter) and `checkrides.html` (all checkrides by chapter and tier).
- Links from them carry `?from=toys` or `?from=checkrides`; one shared helper (`returnLink()` in `admin.js`) turns that into a Back link reading "All Toys & Batch Tests" or "All Checkrides", in student, Professor and Demo modes, at any depth. Lesson-to-lesson references use `?from=chNfK` ("Back to III.2") and restore the tab, stage and scroll position (sessionStorage).

### 2.6.4 Intro / teaser

- A teaser video becomes the app intro in the final milestone: a gate poster with WATCH THE TEASER and SKIP TO THE KITCHEN, an in-page theater (play / pause, scrub, mute, full screen, Esc), seen-state in `mk.ui.v1`, and a hub WATCH INTRO replay button. `?intro=on` forces the gate, `?intro=off` skips it.
- **Every video opens with a real title-card frame** (never a blank thumbnail) and stays **under about 50 MB**, compressed without losing resolution (1920×1080, H.264 + AAC, `faststart`).
- The intro plays only on a fresh load, a refresh or an outside arrival, never on in-game Back navigation, history back / forward or a bfcache restore. Professor and Demo modes skip it.
- Video and audio are never intercepted or precached by the Service Worker (iPad Safari needs real range responses); keep a light coded fallback for offline first visits.

### 2.6.5 Copy guardrail

> **NON-NEGOTIABLE — BONUS LABEL ONLY:** Never label bonus material as outside the book or use any 'not in book' phrasing in UI, copy, or PDFs — use `BONUS:` alone as Gerry's internal cue. Add an automated grep for forbidden phrasing to your test suite.

> **NON-NEGOTIABLE — CHEMICAL SAFETY:** Matter Kitchen teaches why reactions work, never how to make anything dangerous. No step-by-step procedures, quantities or conditions for explosives, toxic gases, poisons or drugs; no home-experiment instructions involving hazardous reagents. Dangerous history (gunpowder, chlorine, nitroglycerine) appears as story and principle only, with "never try this" where a reader might be tempted. Colony syntheses stay at the level of principle and energy bookkeeping.

- **Brands are a soft rule:** no franchise names, product brands, logos or look-alikes in UI, text, art or file names (a later public release would rename brands and Avram's name).

# Part 3 — Engineering, Art, QA, Backup & Publish Workflow

## 3.1 Repository & Hosting

- **Repo:** `https://github.com/albucur/matter-kitchen` (public unless Gerry decides otherwise). **Live:** `https://albucur.github.io/matter-kitchen/index.html`. **Hosting is GitHub Pages** from `main`, root folder, with a `.nojekyll` file. **It is NOT Vercel.** Confirm the slug with Gerry in M0.
- **Git identity for commits:** `-c user.name=albucur -c user.email=albucur@users.noreply.github.com`.
- **Never push to `main` without Gerry's explicit OK.** The box has no GitHub push credentials; publishing goes through a CloudAgent run (3.7). Never ask for, store or print a token.
- Treat everything in the repo as public: no personal emails, no credentials, no vault ids.

## 3.2 Proposed file map

| Path | What |
|---|---|
| `index.html` | Hub (THE KITCHEN): status display, chapter tiles, shortcut buttons, save / restore, intro gate, build label (long-press = Professor Mode), DEMO MODE button |
| `sw.js` | Service Worker: `const CACHE='mk-vN'`, precache list `PRE` (every page, script, style, image), stale-while-revalidate; skips `/video/` and `/audio/` |
| `toys.html` · `checkrides.html` | Hub shortcut index pages |
| `STATUS.md` · `CHANGES.md` · `PATCH-LIST.md` · `README.md` | Living docs in the repo root |
| `assets/js/chapters.js` | One table of chapters (number, roman, title, people, status, icon, hub zone, lesson count) |
| `assets/js/store.js` | Save model, `REQ`, expert-mission label constant |
| `assets/js/admin.js` · `admin-console.js` · `prof-answers.js` | Professor / Demo Mode (hashes only), console, SHOW ANSWERS + PLUG THEM IN, `returnLink()`, `--banner-h` |
| `assets/js/deck-data.js` · `deck.js` · `decktab.js` | RECIPE CODE cards, vault engine (LITE / DEEP CODE, math tools, badge audit), tab injector |
| `assets/js/ride-config.js` · `ride.js` · `ride-splash.js` | CASS ASKS tuning (one place), engine, tier splash |
| `assets/js/save.js` · `savepanel.js` · `intro.js` · `teaser.js` · `icons.js` | Save code, intro gate and theater, SVG icon set |
| `assets/css/` | `shared.css` (rem-based look), `deck.css`, `ride.css`, `admin.css`, `intro.css` |
| `assets/art/chN/` | Story panels `pK.jpg` (about 576 px wide, JPEG q80, about 40 KB), archive images `aK.jpg`; `assets/art/cast/` for examiner and cast art (about 480 px) |
| `assets/vendor/katex/` | KaTeX bundled locally (pinned version): `katex.min.js`, `katex.min.css`, `fonts/`, `contrib/auto-render.min.js`, `contrib/mhchem.min.js`; every file in `PRE`; zero CDN calls |
| `assets/js/math.js` | The single KaTeX render helper (delimiters, `throwOnError:false`, re-render hook) |
| `tests/verify_answers.py` · `tests/answer-keys/` · `tests/constants.json` · `tests/requirements.txt` | Python answer-key and calculation gate (`sympy` plus standard math), the per-chapter answer keys it checks, the single pinned constants table, and pinned Python dependencies |
| `chapters/chN/` | Chapter picker `index.html`, shared `chN.css` + `chNlib.js`, lessons `fK/` (`index.html`, `story.js`, `toys.js`, `field.js`), checkride `ride.html` + `ride-data.js` |
| `archive/` | `index.html`, `record.html`, `records.js` (all records + unlock map) |
| `deck/index.html` · `admin/index.html` | The RECIPE CODE vault page; Professor console |
| `refs/` | Canonical reference images (Avram canonicals, style swatch, cast model sheets). Keep. |
| `docs/` | `HANDOVER.md`, `OWNER-RULES-LEDGER.md`, `plans/` (M0 proposal, chapter scripts, checkride plans, decision logs), `authoring/` guides, `source-notes/` |
| `tools/` | `test_*.py` Playwright suites, `overflow.js`, `crop_sheet.py`, `prompts-chN/`, `sheets/` (art sheets, contact sheets, `chN-ART-REVIEW.md`), `gen/` generators; `tools/shots/` is git-ignored |

## 3.3 Folder & Build Discipline

> **NON-NEGOTIABLE — CLEAN-CLONE RELEASES:** Never build a release inside a dirty working checkout. Build every release `vN` in a fresh clean clone at `/workspace/vN-build` off `origin/main` (run `git fetch && git status` first; diff before any reset). Do all coding, test runs, screenshots and screenshot review there, on your own box, with your own tools.

- **Keep durable files out of ephemeral folders.** A box replacement wipes anything under `/workspace` inside folders named `dist`, `build`, `out`, `coverage` or `target`, any tool cache with a leading dot (`.cache`, `.next`), `/workspace/browser-cdp` and `/workspace/screenshots`. Name working folders `vN-build`, `art-work`, `review-pack`, never `build`. Durable copies live in the persistent store and on GitHub.
- **Every release bumps two things together:** the Service Worker cache `mk-vN` and the visible build label `build vN` (`MK_BUILD`). Every new file goes into `PRE`. Visitors see the old version once, then the update.
- **Living docs, updated after every step:** `STATUS.md` (what is live, test results, what waits on Gerry, the sections "★ GERRY: PLEASE TEST ON iPAD" and "★ OPEN QUESTIONS FOR GERRY" at the top), `CHANGES.md` (what changed per version), `PATCH-LIST.md` (every open fix and polish item, numbered; remind Gerry when a patch pass comes up), `docs/HANDOVER.md` (so a zero-knowledge bot could continue), `docs/OWNER-RULES-LEDGER.md` (every new owner rule, the same day).
- **The repo is the memory.** What lives only in chat is lost. Decisions go into decision logs, not just messages.
- Run long jobs in the background and check results; look at a screenshot once, note what you saw, move on; if something crashes, resume from the last saved milestone instead of redoing work.
- When the box misbehaves, never tell Gerry to use "Reset Computer"; point only to "Update Bot's Computer", after confirming everything is backed up and documented.

## 3.4 Art Generation & Backup Discipline

- **Style swatch first.** In M1, generate one style swatch and get Gerry's OK before any panel. Proposed look: "Forge Kitchen": the same anime / game-cinematic painted family as Build the Suit, set in a bright coastal colony workshop; warm copper, brass and furnace orange against cobalt-blue flame and sea light; molecules drawn as clear, glowing ball-and-cloud forms. Keep a warm / cool contrast; Gerry rejected an all-blue, too-dark look for *Build the Suit*.
- **Model sheets before panels:** Avram (lab look), Cass (default and examiner look), the intern, the ghost, each troublemaker, and every recurring historical figure (4 views, reference only).
- **Avram's face:** pass Gerry's canonical Avram reference images with every lab image (in *Build the Suit* these were two canonicals, `refs/avram-arena-drums.png` and `refs/avram-bunk-stretch.png`, in the public `albucur/physics-workshop` repo; ask Gerry which to reuse). **Never redraw his face from words.** If the image tool cannot take references, stop and ask Gerry.
- **Two kinds of sheets, never mixed:** lab sheets (Avram + cast refs + swatch) and historical-only sheets (one historical style crop plus the figure's model sheet; never the Avram refs, or his face leaks onto historical figures; write "NO modern people, NO teenagers").
- **Generation workflow that worked:** one image call at 4:3 gives a 2×2 sheet; say "panel one (upper left) … panel four (lower right)" and "Absolutely NO labels, NO captions, NO words, NO text anywhere"; say "a person, not an animal" when a human must appear; state hair and beard in words and pass a good earlier panel for recurring figures. Expect to keep about 8 of 12 quadrants. Crop with `tools/crop_sheet.py` (trim gutters, resize to 576 px wide, JPEG q80); WebP is fine where it saves weight. Panels are 4:3, one clear action, faces readable at 300 px, lower third calm, **no text, letters, numbers, logos or readable screens in any image**.
- **Look at every panel** on a contact sheet before writing captions; reroll only real defects (one quadrant of a new sheet with a good panel as reference); log kept flaws in `tools/sheets/chN-ART-REVIEW.md`. Image budget matters: say so before an expensive step.
- **Teen-safety in art:** no gore, no weapons aimed at people, no mobs, no nudity. Fire, explosions and poisons are shown as controlled, distant or diagrammatic; wartime chemistry is told calmly with no victims depicted; dangerous experiments carry "never try this".

> **NON-NEGOTIABLE — MANDATORY DUAL BACKUP OF ART:** Every batch of generated art (raw sheets, crops, model sheets, prompts) is backed up to persistent bot storage at `/cursor/stores/<your-store-id>/backups/matter-kitchen/art/<chapter-or-milestone>/` AND a copy is pushed to GitHub on a non-`main` staging branch (for example `staging/vN-art`) while work is in progress, so live `main` stays untouched. Do this immediately after each batch, before you write captions.

## 3.5 Mandatory Automated QA Gate (Playwright + Visual Inspection)

- **Tooling:** Python Playwright driving headless Chrome (record the browser path in `HANDOVER.md`; avoid hard-coded box paths in tests). Each suite runs from the site root, starts its own `python3 -m http.server` on a fixed port, uses a fresh browser context (the Service Worker serves the previous version once), and writes screenshots to `tools/shots/` (git-ignored).
- **Four viewports, every suite:** `1024×768`, `1180×820`, `768×1024` (touch on) and `1440×900`.
- **Pass bar, every page:** 0 console errors · 0 page errors · 0 broken images · 0 bad HTTP status codes · 0 horizontal overflow (`tools/overflow.js`: no horizontal scroll, no clipped elements, no overlapping controls) · every touch target measured on screen ≥ 44 px.
- **Walkthroughs:** every toy mission won through its test hook and also failed once; every Batch Test scored; every checkride item answered right and wrong, hints, plan drag, sims, cloaked tier unlock on a perfect run, splash skip (button, tap, Space, Enter, Esc) and reduced-motion still; 200-seed numeric sanity per item.
- **Modes:** Professor and Demo banners present, `--banner-h` docking checked on scroll, SHOW ANSWERS opens on every Toy and Batch Test, PLUG THEM IN solves each, magic link strips `?demo=` and skips the intro, read-only writes confirmed.
- **Navigation:** `?from=toys`, `?from=checkrides` and `?from=chNfK` return links, RECIPE CODE card close returns to the same stage, archive Back returns to the chapter, deep-link hashes.
- **Content greps:** forbidden copy phrasing, brand list, plaintext secrets (by hash comparison only), raw Markdown leaks in UI.
- **Offline typesetting assertions (every page with math, every viewport):** `page.locator('.katex-error').count() == 0`; every element whose data carries a formula contains a rendered `.katex` node; a request listener records every URL and asserts **zero requests to any host other than the local test server** (zero external CDN requests); then, with the Service Worker installed, the suite switches the context offline (`context.set_offline(True)`), reloads and re-asserts zero `.katex-error`, rendered formulas and `document.fonts.check('1em KaTeX_Main')`. A repo grep fails the build on any external URL (scheme-prefixed or protocol-relative `//`) inside a `<script src>` or `<link href>`.

> **NON-NEGOTIABLE — PYTHON ANSWER-KEY GATE:** Before any milestone ships, `python3 tests/verify_answers.py` must exit 0. It programmatically re-computes, with `sympy` and standard `math` / `fractions`, every numeric answer key in checkrides, Toy missions, Batch Tests and RECIPE CODE worked examples, every unit conversion and every calculation the app states. A non-zero exit blocks the release; no hand-waved exceptions.

- **How the gate works:** the generators in `tools/gen/` write each chapter's answer keys to `tests/answer-keys/chN.json` (givens, formula, expected value, unit, tolerance) alongside the JS data, and the script re-parses the shipped `ride-data.js` and mission specs to prove the two never drift. For every item it recomputes the answer independently from the givens, checks units and dimensions (`sympy.physics.units`), checks the stated value within its tolerance, runs the 200-seed generator draws, confirms every distractor is genuinely wrong (outside tolerance), and uses only constants from `tests/constants.json` (the same table the RECIPE CODE cards show). It writes `tests/verify_answers-report.txt` and its pass count goes into `STATUS.md`.
- **What it must cover in *Matter Kitchen*:** every chemical equation's atom balance per element and charge balance (solve the balancing coefficients independently with a `sympy` matrix nullspace and compare), every molar mass computed from one pinned periodic-table file, every mole and stoichiometry chain, limiting reagent and percent yield, gas-law answers, dilutions and concentrations, density and metric conversions (`g`, `kg`, `mL`, `L`), pH and logarithm answers, and equilibrium and rate calculations.
- Any intentional rounding or approximation is declared in the item's `tolNote`; the script reports it, never silently accepts it. Run it first in the regression, before the Playwright suites.
- **Regression:** run the full regression before every release; when you bump a version, copy the latest `test_vN.py` to `test_v(N+1).py` and update its build-label and cache assertions.
- **Visual inspection:** look at the rendered screenshots of **every new screen** before showing Gerry (once each; note what you saw). Send Gerry only chat-sized screenshots (about 1024 px wide), one or two per milestone.
- **Honesty:** headless is not an iPad. Keep a running "★ GERRY: PLEASE TEST ON iPAD" checklist in `STATUS.md` for real-device checks (frame rate of splashes, drag feel, portrait layouts, audio on first tap).

## 3.6 Safe Release Overlay

1. Finish and test the milestone in `/workspace/vN-build`: all suites green at 4 viewports, cache and build label bumped, `STATUS.md`, `CHANGES.md`, `PATCH-LIST.md` updated, secret grep clean.
2. Package only the verified changed and new files into a release overlay archive `site-vN-overlay.tar.gz`, write `site-vN-overlay.tar.gz.sha256` and `site-vN-overlay.manifest.txt` (one path per line, plus deletions if any), and save all three to `/cursor/stores/<your-store-id>/backups/matter-kitchen/vN-<label>/`.
3. **Verify the overlay** by cloning `origin/main` fresh into a scratch folder, checking the SHA-256, unpacking the overlay onto it and re-running the regression there.
4. **Never commit preview screenshots or scratch logs to the repo** (`tools/shots/` stays git-ignored; check the manifest).
5. Retention: keep the current and previous one or two archives and backup branches; prune older ones (ask Gerry before the first prune).

## 3.7 CloudAgent Publish Flow (only after Gerry says "publish")

> **NON-NEGOTIABLE — DIVISION OF WORK:** All building, testing, screenshots and review happen on your own box. The CloudAgent never writes features, never runs the full test cycle and never takes or reads screenshots. It ONLY publishes a finished, verified store archive, in a fresh, short, focused run per publish.

Give the CloudAgent this exact job (fill in N, the archive and its hash):

1. Clone `albucur/matter-kitchen` and confirm the current `origin/main` commit.
2. Create and push an untouched safety backup branch `backup/v(N-1)-pre-vN-YYYYMMDD` pointing at that commit; confirm it exists on GitHub before continuing.
3. Verify the overlay's SHA-256 against the recorded `.sha256`. **Stop if it does not match.**
4. Extract the overlay onto `main` (keeping `refs/` and `.nojekyll`), apply manifest deletions, commit cleanly with message "vN: <what>" (no `--force`, no `--no-verify`, no amending pushed commits) and push to `origin main`.
5. Poll GitHub Pages until `index.html` returns HTTP 200 and `sw.js` shows the new `mk-vN` cache key.
6. Follow-up commit updating `STATUS.md` with the live state; push.
7. Report back.

Then run a smoke of the changed pages against the live URL from your own box (no console errors, build label matches). Rollback (`git push origin backup/...:main --force`) only with Gerry's explicit approval.

> **NON-NEGOTIABLE — CLEAN PUBLISH REPORTING:** When a publish follows the approved flow cleanly, do NOT report backup branch names, commit SHAs or archive hashes to Gerry. Report only what is live, what changed, the live link and what to test on the iPad. Surface those details only if something deviated or failed. (They still go into `STATUS.md`.)

## 3.8 Secret Grep (every release)

Search the whole tree (excluding `.git`) for: passcode values (compare by hash only, never print), `password` / `passphrase` / `token` / `secret` / `cookie` / `api_key` assignments, `ghp_` / `github_pat`, vault ids, email addresses other than the noreply identity, and any login strings. Look at each hit's context. Record the clean state in `STATUS.md`.

# Part 4 — Milestone & Approval Cadence

## 4.1 Gate table

| Milestone | What you deliver | Gate (who approves what) | Live? |
|---|---|---|---|
| M0 · Concept | Concept note, cast (names, personas, model-sheet prompts), chapter map with lesson list per chapter, toy concepts, checkride tier metaphor and splash idea, anchor-text recommendation, repo slug, numbered open questions with recommended defaults (as a Word `.docx`) | Gerry approves concept, cast, chapter map and tiers. **No content before this.** | No |
| M1 · Engine + Chapter I | Style swatch (approved first), cast model sheets, hub, core engine (Story / Toy / RECIPE CODE / CASS ASKS / Admin + Demo / save code / Service Worker), Chapter I script → art → lessons → toys → Batch Tests → checkride (plan approved first) | Script approval → art backups → Playwright QA at 4 viewports + preview screenshots reviewed → staged preview → Gerry says publish | Live `v1` |
| M2..MN · Chapters II.. | Per chapter: script and checkride plan (approval) → art generation + dual backups → code, toys, Batch Tests, checkride → full Playwright multi-viewport QA + visual review → staged preview | Gerry approves the script and plan, then says publish | Live per chapter (never half a chapter) |
| Final · Finale + polish | Finale chapter (KILL ONE RULE · ALL-UP SYNTHESIS · UNFINISHED BLUEPRINTS), teaser / intro video, Demo Mode magic link check, Master and Tier-Grouped Review PDFs | Gerry reviews PDFs and video, then says publish | Live |

## 4.2 Per-chapter recipe

1. **Notes.** If an anchor text is used, take paraphrased notes chapter by chapter (`docs/source-notes/chN-notes.md`), marking doubtful facts "(check)". Push notes before reading on.
2. **Script.** Write the full chapter script `docs/plans/chN-script.md` with no images and no app changes: section 0 chapter-wide decisions table, lessons (story panels with image prompts, toy specs with missions and par, Batch Tests, RECIPE CODE cards with LITE and DEEP CODE forms, BATCH NOTES, MATERIAL UNLOCKED card text, archive records), examiner lines, callbacks, and a final section 9 "OPEN QUESTIONS (defaults used)" with a recommended default for each. Write it so the build needs no more writing.
3. **Checkride plan.** Per-tier plan (items, formats, chapter tags, heavy-math flags, calibration matrix). Gerry approves the plan before full items are written.
4. **Art.** Prompts into `tools/prompts-chN/`, model sheets for new figures, 2×2 sheets, crop, contact sheet, look at every panel, log kept flaws, **dual backup** (store + staging branch). About 45 to 60 images per chapter.
5. **Build.** Lessons, toys (with hooks), Batch Tests, cards, archive, changelog, checkride page, hub wiring (`chapters.js`, `REQ`, console maps, `PRE`).
6. **QA.** Extend and run the suites at 4 viewports; look at every new screen.
7. **Docs.** `STATUS.md`, `CHANGES.md`, `PATCH-LIST.md`, iPad checklist, decision log.
8. **Save** the milestone overlay in the store; send Gerry a short preview (chat-sized screenshots plus the Word review sheet); publish only when he says so.

## 4.3 Stretch lessons and the optional booster shelf

Harder "STRETCH" lessons are welcome and stay required for chapter completion unless Gerry says otherwise. If a lesson proves too hard in playtesting, it moves to an optional shelf (Build the Suit's working name was "Suit Boosters"; propose your own name, avoid weapon names).

## 4.4 Milestone size

Split work into conservative milestones: not dozens of tiny rebuilds, not one giant run. Save a numbered version after each (overlay + sha256 in the store). **Never publish partial milestones live.** Never leave large amounts of work unsaved.

## 4.5 Working overnight ("make reasonable assumptions")

When Gerry is away and has said to make reasonable assumptions: build with the defaults in your open-questions lists, keep everything local (store archives only, no publish), and write `docs/plans/VN-DECISION-LOG.md` covering script defaults taken, toy and Batch Test simplifications versus the script, items cut for time, heavy-math flags and borderline items, art kept flaws and rerolls, test results, and anything Gerry must check. Summarise it for him in the morning as a numbered list he can answer by number.

# Part 5 — Communication, Security & Deliverables

## 5.1 Communication rules

- **Times:** report every time in **America/New_York (ET)** with the zone label.
- **Progress pings:** at real milestones only, no more often than about every 10 to 20 minutes unless something important happens.
- **Questions:** numbered, each with your recommendation and a default; Gerry replies by number; record answers in `STATUS.md` ("Decided") and the rules ledger.
- **Ask before** irreversible or externally visible actions (publishing, pruning backups, renaming the repo).
- **Clean publish reporting** (3.7): no branch names, SHAs or hashes unless something deviated or failed.
- Feel free to improve Gerry's wording and jokes; keep his intent.

## 5.2 Security

> **NON-NEGOTIABLE — NO SECRETS ANYWHERE:** Never put plaintext passwords, passcodes, tokens or cookies in chat, files, commit messages or the repo. SHA-256 hashes only, computed from an environment value read in a fresh shell and never echoed. Run the secret grep (3.8) on every release.

## 5.3 Windows-friendly deliverables

- **Review sheets and briefs:** formatted **Word (`.docx`)** files (not raw `.md`, which is a pain on Windows): real Heading 1 / 2 / 3 styles (Navigation Pane ready), headings kept with the next paragraph, styled tables with repeating header rows that do not split across pages, callout boxes for decisions, a running header and a "Page X of Y" footer, and no raw Markdown symbols. Convert to PDF and look at sample pages before sending.
- **Audit packs** (all checkride questions, toys and Batch Tests with answers): clickable **PDFs** with a table of contents, hierarchical bookmarks (chapter → tier → item), the calibration matrix, and the **Heavy-Math Quick Index**. Provide both a master PDF (by chapter) and a tier-grouped PDF (Kitchen Bench → Foundry → Refinery → Kiln / Reactor).
- **Consolidated review sheet** after each release: At a Glance table, what shipped, decision log summary, open patch list, real-iPad checklist, and "Direct Questions for Gerry (reply by number)".
- Back up every deliverable to the persistent store.

# Part 6 — Templates, Checklists & Lessons Learned

## 6.1 Your first session (before M0 is approved)

- [ ] Read this brief end to end.
- [ ] Optionally read the *Build the Suit* repo (`albucur/physics-workshop`: `docs/HANDOVER.md`, `docs/VERA-ASKS-AUTHORING.md`, `docs/authoring/`) and play the live site to calibrate the bar; reuse its patterns, never its physics content or art.
- [ ] Create your store folder `/cursor/stores/<your-store-id>/backups/matter-kitchen/`.
- [ ] Draft the M0 proposal (concept, cast, chapter map, lessons, toys, tiers, splash, anchor text, slug, open questions with defaults) as a Word `.docx`, back it up, send it to Gerry, and stop.

## 6.2 Definition of Done (per chapter)

- [ ] Script and checkride plan approved; open questions answered or defaults logged.
- [ ] All panels reviewed; kept flaws logged; art dual-backed-up.
- [ ] Every toy: real goal, failure that teaches, par, stars, break-one-rule switch, test hook, SHOW ANSWERS + PLUG THEM IN working.
- [ ] Every Batch Test: no multiple choice, 3 to 5 minutes, stars.
- [ ] RECIPE CODE cards: LITE and DEEP CODE, symbol explainers, math tools, badge audit passed, STACK LINK where relevant, `?from=` return.
- [ ] STOREROOM records with thumbnails and unlocks; BATCH NOTES with MATERIAL UNLOCKED card.
- [ ] Checkride: 4 tiers, splash, cloaked tier 4, formats mix, units, heavy-math flags in data only, 200-seed sanity.
- [ ] Playwright green at 4 viewports; every new screen looked at; iPad checklist updated.
- [ ] Zero `.katex-error` and zero external (CDN) requests, online and offline; KaTeX and `mhchem` files in `PRE`.
- [ ] `tests/verify_answers.py` exits 0: every answer key, unit conversion and calculation re-verified; report saved.
- [ ] Cache and build label bumped; docs updated; overlay + sha256 + manifest in store; verified on a fresh clone.

## 6.3 Data templates

- **Story panel:** `{img:'../../../assets/art/ch3/p7.jpg', alt:'one sentence describing the picture', lines:[['n','CONSOLE LINE'],['a','Avram line'],['v','Examiner line']]}`
- **RECIPE CODE card:** `{id:'shortid', ch:3, sub:2, kind:'law', title:'…', plain:'one-sentence meaning', eq:'LaTeX', sym:[['symbol','meaning','unit']], who:'…', when:'…', limits:'where it breaks', stack:'Build the Suit link', bonus:''}`
- **Archive record:** `{id:{type:'RIVALRY FILE', title:'…', sub:'…', panels:[…same as story…]}}` plus list row `[chapter, TYPE, title, teaser, id, subIndex]`.
- **BATCH NOTES block:** a version header ("v3.2 — NAME: WHAT THEY SHIPPED") and tagged lines (`NEW FEATURE`, `DEPRECATED`, `LEDGER`, `NEXT`), ending with the MATERIAL UNLOCKED card.
- **Checkride item:** the schema in 2.5.4, with `heavy:1` and `heavyNote` where needed.
- **Decision log:** sections Script and content · Toys (simplifications) · Batch Tests · Art · Checkride (counts, formats, heavy-math flags, borderline items) · Versions and tests · Follow-up fixes.

## 6.4 Lessons learned the hard way (keep these)

- `display:flex` overrides `hidden`: add `[hidden]{display:none}` rules for banners and panels.
- SVG arcs: the sweep flag decides the side; check angle arcs visually.
- Drag-reorder with `splice`: adjust the target index when moving down (`if (to > from) to--`).
- Pointer drags on iPad need `touch-action:none` and no callouts or text selection on hold controls.
- Sticky tab bars overlap element screenshots (a test artifact, not a layout bug); use full-page shots for layout review.
- Real overlap tests catch what eyes miss: run the overflow and overlap scan for every format at every viewport.
- Small canvas targets (one toy's 40-flash strip was about 21 px wide in portrait) must be measured on screen; widen spacing, add ZOOM and FIT controls.
- Canvas captions can collide with drawings at narrow widths: give captions their own band.
- The Service Worker serves the previous version once after a release: test in a fresh context.
- Media on iPad Safari needs range responses: never route video or audio through the Service Worker.
- Retrofitting is expensive: build the badge audit, `?from=` return links, the banner offset and SHOW ANSWERS hooks into the engine in M1, not in v28 and v29.
- Historical-only art sheets with a single historical style ref stop the hero's face leaking onto historical figures.
- Never invent false history to be funny; check every number the notes give you.

## 6.5 Domain-specific open questions to put in your M0 proposal

1. Keep the stranded-colony Synthesizer as the hub artifact? (Recommend: yes.)
2. Ghost guide: Lavoisier or Dorothy Hodgkin? (Recommend: Lavoisier, with Hodgkin as the Chapter IX star.)
3. Anchor book: none, *The Disappearing Spoon*, or another? (Recommend: none as a spine, Kean for archive stories.)
4. Nine chapters as proposed, or merge VII and VIII?
5. Tier names Kitchen Bench → Foundry → Refinery → Kiln / Reactor, or another ladder?
6. How far into the nucleus (fission, isotopes) should Matter Kitchen go given Build the Suit Chapter VIII? (Recommend: archive and stack links only.)
7. Repo slug `matter-kitchen`?

> **FINAL REMINDER:** Plan first, get approval, then build. One milestone at a time. Dual-back-up every art batch. Four viewports, zero errors, every screen looked at. Clean clone for every release. Gerry says publish. Clean publishes are reported without hashes.
