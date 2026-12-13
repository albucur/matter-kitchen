import sys; sys.path.insert(0, '/workspace/mk-m0')
from lib import *
from chapters import CHAPTERS

TOYS = {
 'I': ['SEALED SCALE', 'STILL & PAN', 'RATIO FORGE', 'MOLE COUNTER', 'BALLOON BENCH'],
 'II': ['SPECTRUM SLEUTH', 'GAP HUNTER', 'MOSELEY LADDER', 'SHELL STACKER', 'TREND RACER'],
 'III': ['BOND TUG-OF-WAR', 'HAMMER TEST', 'ELECTRON SEA', 'GLASS FURNACE', 'BOND LEDGER'],
 'IV': ['SHAPE SHIFTER', 'BOILING LADDER', 'SOLUBILITY SORTER', 'SOAP DESIGNER', 'LYE TITRATOR'],
 'V': ['CALORIMETER', 'MIXING BOX', 'GIBBS SEESAW', 'FURNACE', 'STEEL QUOTA'],
 'VI': ['COLLISION BOX', 'ENERGY HILL', 'CATALYST HUNT', 'PUSH-BACK', 'AMMONIA PLANT'],
 'VII': ['RUST RACE', 'METAL LADDER', 'BATTERY BENCH', 'ELECTROPLATER', 'HULL GUARD'],
 'VIII': ['ISOMER BUILDER', 'RING & HANDLE', 'UREA FLASK', 'CHAIN BUILDER', 'FIBRE SPINNER'],
 'IX': ['EXTRACTOR', 'DOCKING BAY', 'DIFFRACTION DECODER', 'DECOY DESIGNER', 'ARMS RACE'],
}

SUMMARY_PEOPLE = {'I':'Lavoisier and Marie-Anne Paulze Lavoisier, Dalton, Avogadro','II':'Bunsen and Kirchhoff, Mendeleev, Moseley','III':'Lewis, Pauling, Davy','IV':'Gillespie and Nyholm, Pockels, Arrhenius','V':'Gibbs, Darby, Ellingham','VI':'Haber, Bosch, Le Chatelier','VII':'Galvani, Volta, Davy, Faraday','VIII':'Wöhler, Staudinger, Carothers, Kwolek','IX':'Fleming, Florey and Chain, Hodgkin, Elion'}
D = Doc()
d = D.d

# ---------------- Title page ----------------
for _ in range(5): d.add_paragraph()
p = d.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = p.add_run('MATTER KITCHEN'); r.bold = True; r.font.size = Pt(36); r.font.color.rgb = NAVY
p = d.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = p.add_run('A first-principles chemistry adventure'); r.font.size = Pt(15); r.font.color.rgb = COPPER; r.italic = True
p = d.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER; p.paragraph_format.space_before = Pt(18)
r = p.add_run('Milestone 0 Proposal: Concept, Cast, Chapter Map, Checkrides and Open Questions'); r.font.size = Pt(13); r.bold = True
for _ in range(2): d.add_paragraph()
D.table(['Item', 'Detail'], [
 ['Prepared for', 'Gerry Hendley (owner and director)'],
 ['Learner', 'Avram, 14'],
 ['Sister apps', 'Build the Suit (physics) and Keep It Alive (biology)'],
 ['Date', 'Sunday, Dec 13, 2026 (ET)'],
 ['Status', 'Draft for approval. No chapter content, code or art is written until Gerry approves this proposal.'],
 ['How to reply', 'Answer the Open Questions in Part 9 by number. Silence on a question means the stated default is used.'],
], [1.6, 4.6], size=10, first_bold=True)

# ---------------- Part 1 ----------------
D.h1('1. At a Glance', page_break=True)
D.p('Matter Kitchen is a complete, deep chemistry course dressed as a survival adventure. Avram and Cass are stranded at Saltmarsh Landing with rock, air, seawater, sunlight and fire. Each chapter, the colony hits a real survival or engineering wall, and Avram derives the chemistry that lets the Matter Synthesizer make the missing material from scratch. Nothing is memorised for its own sake: every fact arrives as the answer to a question he can feel.')
D.table(['Decision', 'Proposal'], [
 ['Unifying artifact', 'The Matter Synthesizer at Saltmarsh Landing: one MATERIAL UNLOCKED card per chapter, shown on a glowing shelf in the hub (THE KITCHEN) beside a colony status board (water, food, shelter, power, health).'],
 ['Scope', '9 chapters plus a Finale; 5 lessons ("files") per chapter (45 lessons), one marked STRETCH in each chapter.'],
 ['Arc', 'Mass and atoms → shells and the Element Map → bonds → shape and water → energy and entropy → rates and equilibrium → redox → carbon chains → molecules that heal → Finale.'],
 ['Cast', 'Cass (examiner, about 17), Mo Larr (intern, about 19), Antoine Lavoisier\'s hologram (ghost, enters in Ch IV), four troublemakers (Baron Rust, Flashpoint, Count Equilibrium, The Sludge), Avram, and Cubey the hidden salt crystal.'],
 ['Lesson loop', 'STORY · TOY · RECIPE CODE · Batch Test · BATCH NOTES, plus STOREROOM records and a CASS ASKS checkride per chapter.'],
 ['Checkride ladder', 'Kitchen Bench → Foundry → Refinery → Kiln / Reactor (tier 4 CLOAKED until a perfect tier-3 run).'],
 ['Platform', 'Static, offline-first HTML / CSS / JS for iPad Safari; KaTeX with mhchem vendored locally; zero CDN calls; Service Worker cache mk-vN.'],
 ['Quality gates', 'Python answer-key gate (SymPy) must exit 0; Playwright QA at four viewports; every new screen looked at.'],
 ['Repo and hosting', 'albucur/matter-kitchen, public, served by GitHub Pages from main (not Vercel). Nothing is pushed without Gerry\'s OK.'],
 ['Anchor text', 'Recommended: no single anchor book as the spine; The Disappearing Spoon as a source for STOREROOM stories. BONUS: is the only cue for extra material.'],
], [1.6, 5.1], size=9.5, first_bold=True)
D.callout('WHAT GERRY IS APPROVING IN M0', [
 'The concept and unifying artifact, the cast, the chapter map with its lesson list, the toy and Batch Test concepts, the checkride tier ladder and splash, the anchor-text choice and the repo slug.',
 'On approval, Milestone 1 begins with the style swatch (for Gerry\'s OK first), cast model sheets, the core engine and Chapter I.',
], 'decision')

# ---------------- Part 2: Concept ----------------
D.h1('2. Concept and Unifying Artifact')
D.h2('2.1 The pitch')
D.p('A storm leaves Avram and Cass at Saltmarsh Landing, a stranded colony on a rocky coast. There is no shop and no rescue date. There is rock, air, seawater, sunlight, fire and one strange machine in the old workshop: the **Matter Synthesizer**. It can make anything, but only if someone tells it exactly why the chemistry works. The console has opinions (SYNTHESIZER STATUS: ONLINE. INGREDIENTS: ROCK. MOOD: OPTIMISTIC.).')
D.p('Chemistry is framed as outer-shell physics running downhill in energy: what the outermost electrons do when atoms meet, and whether the energy and entropy ledger says the reaction will go. That keeps Matter Kitchen on one science stack with Build the Suit below it and Keep It Alive above it.')
D.h2('2.2 How each chapter unlocks a material')
D.p('Every chapter opens on a colony crisis with a hard constraint: a temperature the fire cannot reach, an ingredient the colony lacks, a fuel budget, a deadline at sundown. The toys let Avram discover the pattern, the RECIPE CODE card names it afterwards, and the MATERIAL UNLOCKED card is the payoff.')
D.table(['Ch', 'Material unlocked', 'The constraint that forces the chemistry', 'Status board'], [
 [c['num'], c['unlock'], c['crisis'].split('. ')[0] + '.', c['board']] for c in CHAPTERS
] + [['Finale', 'Field hospital (all materials)', 'Rebuild a field hospital from rock, air and seawater; then switch off one rule and watch the colony fail.', 'All five']],
 [0.5, 1.45, 3.75, 1.0], size=9)
D.h2('2.3 THE KITCHEN (hub)')
D.bullets([
 'A workshop shelf of material jars and devices, one per MATERIAL UNLOCKED card, glowing as each goes online.',
 'A colony status board (water, food, shelter, power, health) that visibly improves with every unlock; BATCH CERTIFIED stamps for passed checkrides.',
 'Chapter tiles below; buttons in this order: ALL TOYS & BATCH TESTS, ALL CHECKRIDES, RECIPE CODE, STOREROOM, SAVE / RESTORE, WATCH INTRO, DEMO MODE; the small build label sits in a corner.',
 'Lessons open in any order inside a chapter; stars and OVERCLOCK missions are optional; the vault and STOREROOM are rewards, never gates.',
])
D.h2('2.4 One science stack')
D.p('Every chapter carries explicit STACK LINK lines on its RECIPE CODE cards, so Avram feels one subject, not three.')
D.table(['Ch', 'Build the Suit (physics) link', 'Keep It Alive (biology) link'], [
 ['I', 'Latent heat and Joule\'s energy bookkeeping (Ch IV); kinetic theory of gases', 'Water as the solvent of life'],
 ['II', 'Bohr\'s energy levels (Ch VII); spectra as fingerprints (IV.5); the nucleus (Ch VIII)', 'Which elements life is built from, and why'],
 ['III', 'Bond energies and heat (Ch IV); Coulomb attraction (Ch V)', 'Bones and shells as ionic lattices'],
 ['IV', 'Electric dipoles (Ch V)', 'Soap micelles and cell membranes are the same trick'],
 ['V', 'Carnot, Joule and the second law (Ch IV)', 'Life as a fight against entropy'],
 ['VI', 'Kinetic theory and molecular speeds (Ch IV)', 'Enzymes are catalysts shaped by evolution'],
 ['VII', 'Volta\'s pile and Faraday\'s electrolysis (Ch V)', 'Respiration as controlled electron traffic; nerves are electric'],
 ['VIII', 'Tension and material strength', 'Proteins, starch and DNA are polymers'],
 ['IX', 'X-ray crystallography as wave interference (Young, Ch III)', 'Resistance as evolution under selection pressure'],
 ['Finale', 'Isotopes and the nucleus (Ch VIII): the place where the kitchen ends', 'The field hospital hands off to biology'],
], [0.6, 3.05, 3.05], size=9)

# ---------------- Part 3: Cast ----------------
D.h1('3. Cast and Running Gag', page_break=True)
D.p('Names are proposals; Gerry may confirm or replace any of them. Every cast member gets a four-view model sheet (reference only, no text in the image) before any panel is drawn.')
D.table(['Role', 'Name and persona', 'Speaker'], [
 ['Examiner and lab partner', ['**Cass** (about 17), colony quartermaster. "As in catalyst: she speeds things up and is never consumed by your nonsense." Dry, exact, singed apron over a dark tee, goggles pushed up, a tablet showing a spectrum.', 'Examiner look on CASS ASKS only: glasses low, hair pinned up, clipboard. Catchphrase: "Balanced equation or it didn\'t happen."'], 'v'],
 ['Intern', ['**Mo Larr** (about 19): oversized lab coat, mismatched gloves, sticky-note labels on everything. Mixes up moles and grams, counts electrons on the wrong atom, and the batch visibly fizzles.', 'Lovable, never mocked cruelly; now and then he is right and Cass admits it.'], 'f'],
 ['Ghost guide', ['**Antoine** (Lavoisier\'s hologram): elegant, precise, obsessed with weighing everything; glitches for about 300 ms into an 18th-century powdered wig when he jokes (reduced-motion safe).', 'Recommended entrance in Ch IV.5, arriving to defend his word "oxygen" ("acid-maker") and conceding to Davy\'s evidence. Alternative: Dorothy Hodgkin (see Open Question 2).'], 'g'],
 ['Troublemaker', ['**Baron Rust:** a slow, smug oxidiser who eats every metal left out in the rain. Embodies redox. Home turf: Ch V and VII.'], '—'],
 ['Troublemaker', ['**Flashpoint:** a hyperactive firebug who wants every reaction to go NOW. Embodies kinetics and runaway reactions. Home turf: Ch V and VI.'], '—'],
 ['Troublemaker', ['**Count Equilibrium:** a courtly fencer who pushes back against every push (Le Chatelier). Home turf: Ch VI.'], '—'],
 ['Troublemaker', ['**The Sludge:** a gloopy mixture that refuses to separate. Embodies the entropy of mixing. Home turf: Ch I, V and IX.'], '—'],
 ['Player', ['**Avram** (14): swagger, self-deprecation, drum and volleyball analogies. The hero who solves things, never the audience for a lecture.'], 'a'],
 ['Lab console', ['**The Synthesizer:** short, a little ironic, all capitals.'], 'n'],
 ['Running gag', ['**Cubey:** a tiny salt-crystal mascot. Cubey first crystallises in the Chapter I salt pan, then hides in one panel of every chapter (the Build the Suit duck tradition).'], '—'],
], [1.3, 4.75, 0.65], size=9.5, first_bold=True)
D.h2('3.1 Cast rules')
D.bullets([
 'Cass is a teen peer and teen-appropriate always: never romantic, flirty or sexualised, and no bedroom or intimate settings. She uses her full range of expressions (eye-roll, stern, sceptical, facepalm, smug, tick of approval).',
 'Cass\'s arc: an always-right gatekeeper; a first personal line mid-game; a first "...Huh." when the science surprises even her (planned for Ch V, when an endothermic reaction runs by itself); a rare half-smile at the end of each chapter; exactly one full smile at the very end of the Finale.',
 'Troublemakers live mostly in checkrides and Batch Tests, with original names and a comic-book tone; no franchise names or look-alikes.',
 'Historical figures are real people with real stakes. Deaths are told calmly in one caption, with no gore and no mobs. Jokes about history must be obviously jokes; uncertain facts stay out of captions.',
])
D.h2('3.2 Model-sheet prompts (text only; generated in M1 after the swatch is approved)')
D.table(['Sheet', 'Prompt summary'], [
 ['Cass', 'Four-view character model sheet of a 17-year-old girl, colony quartermaster, singed canvas apron over a dark t-shirt, safety goggles pushed up on her hair, holding a tablet; dry, confident expression; second row: examiner look with glasses low on the nose, hair pinned up, clipboard; painted anime / game-cinematic style; plain background; absolutely no text, labels or letters.'],
 ['Mo Larr', 'Four-view model sheet of a 19-year-old young man, a person not an animal, oversized white lab coat, mismatched gloves (one yellow, one blue), sticky notes on his sleeves, friendly and slightly flustered; same painted style; no text.'],
 ['Antoine (hologram)', 'Four-view model sheet of an elegant 18th-century French gentleman as a translucent cyan-gold hologram, dark coat, lace cuffs, holding a precision balance; variant with a powdered wig for the glitch frame; historical-only sheet, no modern people, no teenagers; no text.'],
 ['Avram (lab look)', 'Generated only with Gerry\'s canonical Avram reference images attached; never redrawn from words. Lab look: rolled sleeves, goggles round the neck, drumsticks in a back pocket.'],
 ['Troublemakers', 'One four-view sheet each: Baron Rust (a stout, flaking orange-brown baron with a monocle of tarnish), Flashpoint (a wiry flame-haired sprite in a burnt jumpsuit), Count Equilibrium (a courtly fencer in balanced black-and-white), The Sludge (a grinning grey-green gloop with suspended specks). Comic-book city tone; no text.'],
 ['Cubey', 'A tiny cubic salt crystal with two dot eyes and a small smile, translucent white with a faint blue glint; four views at 64 px scale; no text.'],
], [1.4, 5.3], size=9, first_bold=True)

# ---------------- Part 4: Chapter map ----------------
D.h1('4. Chapter Map', page_break=True)
D.p('Nine chapters and a Finale. Each chapter has five lessons that open in any order (callbacks are fine, prerequisites are not); one lesson per chapter is marked STRETCH and stays required unless Gerry moves it to the optional shelf. Every lesson has its own toy; the signature toys below are described in detail, and the rest are specified in each chapter script.')
D.table(['Ch', 'Title', 'Unlocks', 'Anchor people', 'Lessons'], [
 [c['num'], c['title'], c['unlock'], SUMMARY_PEOPLE[c['num']], '5'] for c in CHAPTERS
] + [['Finale', 'The All-Up', 'Field hospital', 'Lise Meitner (archive record), every earlier figure', '3 events']],
 [0.55, 1.4, 1.6, 2.45, 0.7], size=9)
D.callout('DESIGN CHOICES IN THIS MAP (CHANGES FROM THE STARTER ARC)', [
 '**Moles and gases arrive in Chapter I** (I.4 Counting by Weighing, I.5 Air Has Weight) so every later chapter can use real stoichiometry.',
 '**Acids, bases and pH live in Chapter IV** (IV.5 The Lye Problem), because ash-lye soap is a base and the skin-safe pH window is a real constraint. This is also where the ghost enters.',
 '**Spectra open Chapter II** so the Element Map is derived from evidence (fingerprints, then patterns, then proton counts, then shells).',
 '**Limiting reagent and percent yield** sit in Chapter V, where the tool quota makes them matter.',
 '**The nucleus stays at the edge:** isotopes, fission and Lise Meitner appear only as STOREROOM records, stack links and the cloaked Kiln / Reactor tier.',
], 'decision')

for c in CHAPTERS:
    D.h2('Chapter %s · %s' % (c['num'], c['title']))
    D.table(['Field', 'Detail'], [
        ['Material unlocked', c['unlock']],
        ['Colony crisis and constraint', c['crisis']],
        ['Historical figures and stakes', c['people']],
        ['Stack links', c['stack']],
    ], [1.6, 5.1], size=9.5, first_bold=True)
    D.h3('Lessons (files)')
    D.table(['File', 'Lesson', 'The question Avram feels', 'What he derives', 'Toy'],
        [[l[0], l[1], l[2], l[3], TOYS[c['num']][i]] for i, l in enumerate(c['lessons'])],
        [0.5, 1.2, 2.35, 1.6, 1.05], size=8.5)
    D.h3('Signature toys (challenging, failable, direct manipulation)')
    D.table(['Toy', 'Mission goal that can be failed', 'Break one rule'],
        [[t[0], t[1], t[2]] for t in c['toys']], [1.25, 3.0, 2.45], size=9, first_bold=True)
    D.h3('Batch Tests (no multiple choice)')
    D.bullets(c['batch'])
    D.h3('Key RECIPE CODE and DEPRECATED cards')
    D.p('**RECIPE CODE:** ' + '; '.join(c['cards']) + '.')
    D.p('**DEPRECATED and friends:** ' + '; '.join(c['deprecated']) + '.')
    D.p('**STOREROOM seeds:** ' + c['storeroom'])

D.h2('Finale · The All-Up')
D.table(['Event', 'What happens'], [
 ['KILL ONE RULE', 'Switch off one principle (conservation of mass, shell filling, electronegativity, bond angles, entropy, activation barriers, redox) and watch the colony\'s unlocked materials fail in a cascade. Avram predicts each domino before it falls; three undo tokens and a one-sentence defence.'],
 ['ALL-UP SYNTHESIS', 'An all-chapters checkride (Kitchen Bench → Foundry → Refinery → Kiln / Reactor) that rebuilds a field hospital from rock, air and seawater.'],
 ['UNFINISHED BLUEPRINTS', 'All marked BONUS: room-temperature superconductors, cheap nitrogen fixation without huge pressure, turning carbon dioxide back into fuel, plastics that unmake themselves. Avram picks one and stamps his own card. Last frame: STILL OPEN.'],
 ['Closing beat', 'A Lise Meitner HOLO-RECORD marks where the kitchen ends and the nucleus begins (stack link to Build the Suit Ch VIII). Cass\'s one full smile.'],
], [1.6, 5.1], size=9.5, first_bold=True)

# ---------------- Part 5: Lesson loop ----------------
D.h1('5. The Lesson Loop, Toys and Batch Tests', page_break=True)
D.table(['Tab / layer', 'What it is in Matter Kitchen'], [
 ['STORY', '6 to 12 painted comic panels per lesson, 2 to 4 short caption lines each (about 40 words a panel), words in HTML captions, never in images. Panel 1 states the crisis; the last panel pays it off. Lab scenes alternate with warm historical "memory" scenes.'],
 ['TOY', 'One per lesson: a real goal that can be failed, a constraint, a hidden quantity to work out, a par for stars, a failure that teaches (never a game over), and at least one break-one-rule switch. 2 to 4 missions (M4 is OVERCLOCK, labelled BONUS). Each toy exposes a deterministic test hook.'],
 ['RECIPE CODE', 'One card per principle, ENCRYPTED until its lesson is done, then decrypted live with a FILE IT animation. LITE (default) and DEEP CODE (real notation, SYMBOL KEY; calculus only here). Tappable symbols, math-tool pop-ups (log and pH, e and ln, ratios, square roots), STACK LINK lines, DEPRECATED cards, strict badge audit (VECTOR only on dipole and polarity cards).'],
 ['Batch Test', 'One level up from the toy in a new real-world setting, 3 to 5 minutes, multi-variable, scored in stars. Dials, drags, placements, builds and plans; no multiple choice. Recommended from Chapter I onward.'],
 ['BATCH NOTES', 'Every person or idea as a versioned changelog entry (Chapter III is v3.x): NEW FEATURE, DEPRECATED, ROLLED BACK, WONTFIX, KEPT / FIX, SIDE EFFECT, LEDGER, NEXT. Always ends with the MATERIAL UNLOCKED card.'],
 ['STOREROOM', 'Half-size thumbnail records under each chapter\'s lesson cards: DELETED SCENE, RIVALRY FILE, HOLO-RECORD, COLD CASE (closed later, linked both ways), OPEN CASE, MYTH BUSTED, FIELD NOTE. Sealed until the named lesson is done.'],
], [1.35, 5.35], size=9.5, first_bold=True)
D.callout('NON-NEGOTIABLE: TOYS MUST BE CHALLENGING', [
 'No "drag to the end" toys. Every toy has a lock-in challenge with a real goal, a par and a failure that teaches. Direct drag on the object beats dropdowns. Story, toys and Batch Tests stay calculus-free.',
], 'guard')
D.h2('5.1 Optional shelf for over-hard lessons')
D.p('If a STRETCH lesson proves too hard in playtesting, it moves to an optional shelf. Proposed name: **SIDE BURNER** (a back burner you come back to when you are ready).')

# ---------------- Part 6: Checkrides ----------------
D.h1('6. CASS ASKS: Checkrides, Splash and Modes')
D.h2('6.1 The four-tier ladder')
D.table(['Tier', 'Setting', 'Level', 'Splash parameter', 'Draw / pass'], [
 ['1 · Kitchen Bench', 'Colony kitchen, everyday chemistry', 'Recognition and application by his own hand (never with the formula handed over)', '100 °C, 1 atm', 'Draw 5, pass 4'],
 ['2 · Foundry', 'Furnaces, ore and glass', 'Combine two principles or iterate one', '1,500 °C', 'Draw 4, pass 3'],
 ['3 · Refinery', 'Pressure vessels, catalysts, quotas; certifies the material (BATCH CERTIFIED)', 'Creativity plus limits and hidden assumptions', '450 °C, 200 atm', 'Draw 3, pass 2'],
 ['4 · Kiln / Reactor (CLOAKED)', 'Extreme heat, plasma and the edge of the nucleus', 'Cass argues back; cross-chapter synthesis', '3,000 °C and up', 'Draw 3 of 4+, pass 2'],
], [1.35, 1.6, 1.85, 1.0, 0.9], size=9, first_bold=True)
D.bullets([
 'Sequential unlock; tier 4 appears as a dashed "?" tile labelled CLOAKED until a perfect tier-3 run.',
 'Most tier 2 to 4 items draw on at least one earlier chapter and are tagged (for example "Ch II + IV").',
 'Formats from one engine: Pick Your Tools (the workhorse), Commit Then See, Find the Bug (in Mo Larr\'s worked solution), Plan the Run (at least twice per pool), rare Multiple Choice (five options with exactly four trap types), and Argue (tier 4).',
 'Fuel starts at 100; a hint costs 25 and caps that question at half credit. Units are required on every answer. Seeded randomness with a 200-seed sanity check per item. No scratch pad. Typical pool about 30 items (8 / 8 / 8 / 6).',
 'Calibration matrix (numeric vs conceptual per tier) reported for every chapter; target close to Build the Suit (75 to 82 % numeric on tiers 1 to 3, about two-thirds conceptual on tier 4).',
 'A per-tier question plan is approved by Gerry before full checkride items are written.',
])
D.callout('NON-NEGOTIABLE: NEVER DUMB DOWN; FLAG HEAVY MATH', [
 'Tier difficulty is never lowered. Items needing heavier math carry heavy: 1 and a one-line note in the source data only (never shown to Avram) and are listed in a Heavy-Math Quick Index in Gerry\'s review PDFs.',
 'Expected hot spots: Avogadro-scale powers of ten (Ch I), pH logarithms (Ch IV), multi-step stoichiometry chains (Ch I and V), Arrhenius and equilibrium exponentials (Ch VI), Faraday chains (Ch VII), Bragg trigonometry (Ch IX, DEEP CODE).',
], 'guard')
D.h2('6.2 The animated tier splash')
D.p('Before Question 1 of every tier, a pure HTML / Canvas splash of about 2.5 seconds: a flame and pressure gauge climb to the tier\'s temperature while the glow shifts from dull red to yellow-white (blackbody colour, a stack link to Build the Suit), and the molecules on screen jostle faster in proportion. The Refinery gauge also swings to 200 atm. A visible SKIP → button, tap anywhere, Space, Enter or Esc skips it; reduced-motion settings show one still frame. No video files and no external libraries. Flashes stay below 3 Hz.')
D.h2('6.3 Intro and teaser')
D.p('A teaser video becomes the app intro in the final milestone: a gate poster with WATCH THE TEASER and SKIP TO THE KITCHEN, an in-page theater, a hub WATCH INTRO replay, and a real title-card first frame (1920×1080, under about 50 MB). The intro plays only on a fresh arrival or refresh, never on in-game Back navigation, and is skipped in Professor and Demo modes. Until then, the hub loads directly.')
D.h2('6.4 Professor Mode and Demo Mode')
D.bullets([
 '**Professor Mode:** press and hold the build label for 3 seconds and enter the passcode (lockout 2 / 4 / 8 ... 30 s). Everything opens read-only, including a CONSOLE page that decodes a save code.',
 '**Demo Mode:** a visible DEMO MODE button on the hub and a magic link that unlocks read-only Demo Mode, skips the intro and strips the passcode from the address bar.',
 '**SHOW ANSWERS and PLUG THEM IN** on every Toy and Batch Test in both modes, read straight from the mission specs.',
 'Banner offset handled from day one so nothing hides under the mode banner.',
])
D.callout('NON-NEGOTIABLE: PASSCODES ARE HASHES ONLY', [
 'Professor and Demo passcodes exist only as SHA-256 hashes, computed from environment values in a fresh shell and never echoed. No plaintext passcode in chat, files, commits, logs or the repo. A secret grep runs on every release.',
], 'guard')

# ---------------- Part 7: Engineering ----------------
D.h1('7. Engineering and Quality Plan', page_break=True)
D.h2('7.1 Platform')
D.bullets([
 '100 % static, offline-capable HTML / CSS / JS for iPad Safari first; no build step; Service Worker cache `mk-vN` bumped together with the visible label `build vN` on every release.',
 'Touch targets at least 44 px; zero horizontal overflow at 768×1024, 1024×768, 1180×820 and 1440×900; rem-based fonts starting at 114 %.',
 'Save model in one localStorage key `mk.v1`, UI preferences in `mk.ui.v1`, LITE / DEEP CODE in `mk.scmode`; portable save code `MK1.<payload>.<checksum>` with COPY, RESTORE (keeps the best of both, with undo) and SHARE.',
 'Return links (`?from=`) and deep links built into the engine from Milestone 1, not retrofitted.',
])
D.h2('7.2 Offline formula typesetting: KaTeX and mhchem')
D.bullets([
 'KaTeX pinned to one version and vendored into `assets/vendor/katex/` with its complete fonts folder, auto-render and the mhchem extension; every file precached by the Service Worker. Zero calls to any CDN or font host.',
 'mhchem is mandatory for every chemical equation, arrow, state symbol, charge and isotope (for example 2H₂ + O₂ → 2H₂O, N₂ + 3H₂ ⇌ 2NH₃, NaCl(s) → Na⁺(aq) + Cl⁻(aq)). Plain text subscripts and arrows are never faked inside formulas.',
 'One render helper (`assets/js/math.js`) with display and inline delimiters only (never the dollar sign) and visible error output, so the QA gate catches any bad formula. Story captions keep simple Unicode.',
 'QA asserts zero formula errors and zero external requests on every page with math, online and again offline after the Service Worker installs.',
])
D.h2('7.3 Python answer-key gate')
D.callout('NON-NEGOTIABLE: tests/verify_answers.py MUST EXIT 0', [
 'Before any milestone ships, a Python script re-computes every numeric answer in checkrides, toy missions, Batch Tests and RECIPE CODE worked examples with SymPy and standard math, from one pinned constants table and one pinned periodic-table file.',
 'It checks atom and charge balance of every equation (solving the coefficients independently with a SymPy matrix nullspace), molar masses, mole and stoichiometry chains, limiting reagent and yield, gas laws, dilutions, density and metric conversions, pH, equilibrium and rates; unit dimensions; 200-seed generator draws; and that every distractor is genuinely wrong. A non-zero exit blocks the release.',
], 'guard')
D.h2('7.4 QA, backups and publishing')
D.bullets([
 'Playwright suites at four viewports: zero console and page errors, broken images, bad status codes and overflow; every toy mission won and failed; every checkride item answered right and wrong; splash skip and reduced-motion; mode banners and SHOW ANSWERS; return links; content greps (forbidden copy phrasing, brands, secrets, raw Markdown).',
 'Every new screen looked at before Gerry sees it; a running "GERRY: PLEASE TEST ON iPAD" checklist for real-device checks.',
 'Every release built in a clean clone (`/workspace/vN-build`); verified overlay archive, checksum and manifest saved to the persistent store; art dual-backed-up to the store and a non-main staging branch after every batch.',
 'Publishing only after Gerry says "publish", through a short CloudAgent run that only applies the verified archive. Clean publishes are reported without branch names or hashes.',
])
D.h2('7.5 Repository and hosting')
D.table(['Item', 'Proposal'], [
 ['Repo', 'albucur/matter-kitchen (public)'],
 ['Live URL', 'albucur.github.io/matter-kitchen/index.html'],
 ['Hosting', 'GitHub Pages from main, root folder, with a .nojekyll file. Not Vercel.'],
 ['Pushing', 'Nothing is pushed to main without Gerry\'s explicit OK. M0 touches no repository.'],
], [1.4, 5.3], size=9.5, first_bold=True)

# ---------------- Part 8: Guardrails ----------------
D.h1('8. Anchor Text, Copy and Safety Guardrails')
D.h2('8.1 Anchor text recommendation')
D.p('Recommendation: **no single anchor book as the spine.** The chapter map follows a first-principles path that no one book matches, and a spine book would push the order around. Use Sam Kean\'s **The Disappearing Spoon** as the main source for STOREROOM stories (witty, teen-friendly element tales), with Le Couteur and Burreson\'s **Napoleon\'s Buttons** as an optional source for Chapters VIII and IX. All notes and scripts are paraphrased in our own words; nothing is quoted at length, because the repo is public. If a book lives on Gerry\'s Kindle account, Gerry signs in by hand and no credentials are stored.')
D.callout('NON-NEGOTIABLE: BONUS LABEL ONLY', [
 'Extra material carries the BONUS: label (values on a card: BONUS DATA) and nothing else. No other wording about where material comes from appears in the UI, copy or PDFs. With no anchor book, BONUS: marks enrichment beyond the core chapter spine (OVERCLOCK missions, UNFINISHED BLUEPRINTS, side facts such as Bessemer). An automated grep for forbidden phrasing runs in the test suite.',
], 'guard')
D.callout('NON-NEGOTIABLE: CHEMICAL SAFETY', [
 'Matter Kitchen teaches why reactions work, never how to make anything dangerous. No step-by-step procedures, quantities or conditions for explosives, toxic gases, poisons or drugs; no home-experiment instructions with hazardous reagents.',
 'Dangerous history (gunpowder, chlorine, nitroglycerine, Haber\'s wartime work) appears as story and principle only, told calmly, with "never try this" wherever a reader might be tempted. Lye (Ch IV), brine electrolysis (Ch VII) and medicines (Ch IX) stay at the level of principle and energy bookkeeping: no doses, no recipes.',
], 'guard')
D.callout('NON-NEGOTIABLE: NO ROTE MEMORISATION', [
 'No memorising the periodic table, valences, reaction names or naming rules as lists. Every fact answers a question Avram can feel: why is it built that way, where did it come from, what constraint forced it, what came before, and what breaks if you change it. Derive first, name second.',
], 'guard')
D.h2('8.2 Tone and teen safety')
D.bullets([
 'Punchy, witty, dry; at most one joke per panel, and every joke carries a fact or a feeling. Drum, volleyball and game analogies welcome; baby talk never.',
 'No gore, no weapons aimed at people, no mobs, no nudity; fire and explosions shown controlled, distant or diagrammatic; wartime chemistry with no victims depicted.',
 'No franchise names, product brands, logos or look-alikes in UI, text, art or file names.',
 'No text, letters, numbers or readable screens inside any image; art style proposal for M1: "Forge Kitchen" (painted anime / game-cinematic family; warm copper, brass and furnace orange against cobalt flame and sea light; molecules as glowing ball-and-cloud forms).',
])

# ---------------- Part 9: Open questions ----------------
QS = [
 ('Keep the stranded-colony Matter Synthesizer at Saltmarsh Landing as the hub artifact?', 'Yes. It gives every chapter a real need and a visible payoff on the shelf and status board.'),
 ('Ghost guide: Antoine Lavoisier or Dorothy Hodgkin?', 'Lavoisier, entering in Ch IV.5 to defend his word "oxygen" and conceding to the evidence; Hodgkin stays the human star of Ch IX.'),
 ('Anchor book: none, The Disappearing Spoon, or another?', 'None as a spine; The Disappearing Spoon for STOREROOM stories (Napoleon\'s Buttons optional for Ch VIII and IX). BONUS: marks enrichment beyond the core spine.'),
 ('Nine chapters as proposed, or merge VII (Electron Traffic) and VIII (Long Chains)?', 'Keep nine chapters plus the Finale. Redox and carbon chemistry are different toolkits, and each earns its own material.'),
 ('Tier names Kitchen Bench → Foundry → Refinery → Kiln / Reactor, or another ladder?', 'Keep them, with the splash temperatures 100 °C · 1,500 °C · 450 °C at 200 atm · 3,000 °C and up.'),
 ('How far into the nucleus (fission, isotopes) should Matter Kitchen go, given Build the Suit Ch VIII?', 'Isotope notation and stack links only, plus STOREROOM records (Lise Meitner) and the cloaked tier-4 edge; no nuclear lessons.'),
 ('Repo slug and visibility: albucur/matter-kitchen, public, on GitHub Pages?', 'Yes: albucur/matter-kitchen, public, GitHub Pages from main (not Vercel).'),
 ('Should Chapter I have Batch Tests?', 'Yes, from Chapter I onward (three are proposed), so there is no later retrofit debt.'),
 ('Lesson scope: 5 lessons per chapter (45 total) with one STRETCH each?', 'Yes. STRETCH lessons stay required unless playtesting moves them to the SIDE BURNER shelf.'),
 ('Placement changes: moles and gases in Ch I, acids / bases / pH in Ch IV, spectra opening Ch II?', 'Approve as proposed.'),
 ('Cast names: Cass, Mo Larr, Baron Rust, Flashpoint, Count Equilibrium, The Sludge, Cubey?', 'Approve as proposed; any name can be swapped before the model sheets in M1.'),
 ('Avram\'s canonical reference images: reuse the two Build the Suit canonicals (arena drums and bunk stretch)?', 'Yes, reuse both, copied into this repo\'s refs/ folder in M1; Avram\'s face is never drawn from words.'),
 ('Art direction: start M1 with a "Forge Kitchen" style swatch for Gerry\'s OK?', 'Yes: one swatch first, warm / cool contrast, nothing drawn before approval.'),
 ('Name for the optional shelf of over-hard lessons?', 'SIDE BURNER.'),
 ('Haber\'s wartime work: one calm caption in VI.5 plus one STOREROOM record?', 'Yes: factual and calm, never graphic, no victims depicted.'),
 ('Show the DEMO MODE button on the hub from v1?', 'Yes; one constant hides it later if wanted.'),
]
D.h1('9. Open Questions for Gerry (reply by number)', page_break=True)
D.p('Each question has a recommendation and a default. If Gerry does not answer a question, the default is used and logged.')
D.table(['No.', 'Question', 'Recommended default'], [[str(i + 1), q, a] for i, (q, a) in enumerate(QS)], [0.35, 3.05, 3.3], size=9.5)

# ---------------- Part 10: Next ----------------
D.h1('10. What Happens After Approval')
D.table(['Milestone', 'Delivers', 'Gate'], [
 ['M1 · Engine + Chapter I', 'Style swatch (approved first), cast model sheets, hub, core engine (Story, Toy, RECIPE CODE, CASS ASKS, Professor and Demo modes, save code, Service Worker, KaTeX and mhchem, answer-key gate), then Chapter I script, art, lessons, toys, Batch Tests and checkride (plan approved first).', 'Script approval → art backups → QA at 4 viewports and screenshot review → staged preview → Gerry says publish. Live v1.'],
 ['M2 to M9 · Chapters II to IX', 'One full chapter per milestone: script and checkride plan, art with dual backups, build, full QA, staged preview.', 'Gerry approves the script and plan, then says publish. Never half a chapter live.'],
 ['Final · Finale and polish', 'KILL ONE RULE, ALL-UP SYNTHESIS, UNFINISHED BLUEPRINTS, teaser and intro, Demo link check, master and tier-grouped review PDFs.', 'Gerry reviews PDFs and video, then says publish.'],
], [1.45, 3.35, 1.9], size=9.5, first_bold=True)
D.callout('STOP POINT', [
 'This proposal is the whole of Milestone 0. No chapter content, code, art or repository changes happen until Gerry approves it or replies to the questions above by number.',
], 'note')

D.save('/workspace/matter-kitchen-m0-proposal.docx')
print('saved')
