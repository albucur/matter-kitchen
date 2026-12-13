# Matter Kitchen · V1 DECISION LOG (Milestone 1, Chapter I)

Every judgment call made while building v1 on the box, Dec 13, 2026 (ET). Owner defaults for M0 and Chapter I were approved ("go with all defaults"); these are the calls inside those defaults. ★ ALEX can overrule any of them in a patch pass.

## Owner decisions applied
- D0.1 Owner is Alex Bucur; living-doc headings use ★ ALEX.
- D0.2 Ice hockey is Avram's principal tie-in (rink-steps cold case, puck canister item r3); volleyball, drums and video games stay secondary.
- D0.3 Art flaws p19 and p41 accepted for v1.
- D0.4 Formula delimiters \( \) and \[ \] only; no $$ anywhere (grep-gated).
- D0.5 Demo magic link is ?demo=<passcode> (hash-checked, then stripped). Professor and Demo passcodes were not provided: both hashes stay empty, both modes stay locked. No plaintext passcode anywhere.
- D0.6 BONUS: label only, never "not in book" phrasing (grep-gated). Chemical-safety caption on RATIO FORGE (iron + sulfur gives toxic sulfur dioxide). No rote: every toy and Batch Test is a predict-then-check task.

## Layout fixes from the M1A screenshot review
- D1.1 Body background no longer uses background-attachment: fixed (it painted a white band in full-page captures and is janky on iPad Safari); it is no-repeat over a solid parchment fill with min-height 100vh.
- D1.2 The fixed build label stays fixed (it is the 3-second long-press target for Professor Mode) but is now 55 % opaque until pressed, and every page has 3.6 rem of bottom padding so content can scroll clear of it.
- D1.3 Lesson pages get scroll-padding-top of banner + 8 rem so deep links (#story, #toy …) do not tuck the first card under the sticky tab bar.

## Build structure
- D2.1 One lesson library, chapters/ch1/ch1lib.js (MKCH): tabs, story renderer, BATCH NOTES, MATERIAL UNLOCKED card, widgets (slider, entry with units, toggle, chooser), mission board, Cass's say box, win/field/expert hooks. Each lesson folder has index.html + story.js + toys.js + field.js.
- D2.2 story.js files are generated from docs/plans/ch1-script.md by tools/gen/gen_ch1_story.py (panel lines split on " · ", speaker tags n/a/v/f/g; untagged text is italic narration; HIST panels get a brass ring). Lesson pages come from tools/gen/gen_ch1_pages.py; the chapter picker and ride page from tools/gen/gen_ch1_hubpages.py. Edit the script or the generators, not the outputs.
- D2.3 All toy and Batch Test answer keys live in one table, chapters/ch1/ch1-keys.js, which tests/verify_answers.py recomputes from tests/constants.json.

## Toys
- D3.1 SEALED SCALE: tolerance ±0.05 g. M3 key is 7.98 g (exact 7.985 g; inside tolerance either way). M4 open grate reads 0.00 g (ash neglected, stated in the decision log only). Stars: 0–1 wrong = 3, 2–3 = 2, else 1. A wrong open-vessel prediction lights the "O₂ in" arrows and Cass's "You forgot the air" line. VANISHING MASS makes readings drift and blocks scoring.
- D3.2 STILL & PAN model: 15 MJ per kg of driftwood, 25 % reaches the pot (3.75 MJ/kg), 2.59 MJ per litre boiled from 20 °C, 35.9 g of salt left per litre boiled, condenser catch 70 % without the cold-water coil and 100 % with it, minus 5 % per kW above 4 kW (boiling too hard). Pan holds 10 L per m². M2 minimum is 2.76 kg of wood. M3 adds a 2.9 kg wood cap so it is a real step beyond M2 (pour and boil-down must both be near exact). M4 (BONUS) solar still: 0.12 kW per m² of pan, 0.5 L in 8 h or less. Stars by failed runs: ≤2 = 3, ≤4 = 2, else 1. Out-of-fuel runs show the stacked energy bar (to the water vs lost to the air vs budget).
- D3.3 RATIO FORGE: ±0.02 g absolute on leftovers and predictions; par 4 forge runs (3 stars ≤4, 2 stars ≤7). ANY RATIO blocks scoring.
- D3.4 MOLE COUNTER: ±1 %; stars 3 − floor(wrong / 2), minimum 1. EVERY ATOM WEIGHS THE SAME sets every molar mass to 12 g/mol and blocks scoring.
- D3.5 BALLOON BENCH: ±2 %; a Celsius answer (negative, or V × T₂/T₁ in °C) triggers "Zero degrees Celsius is not zero motion." BIG PARTICLES floors compression at 60 % of the starting volume and blocks scoring.
- D3.6 Every toy has 3 core missions plus 1 BONUS (OVERCLOCK) mission; winning the BONUS sets the expert flag. Every toy registers SHOW ANSWERS + PLUG THEM IN specs in MK_QZ and exposes solve(missionId), fail() and state() on window.MK_TOY_*.

## Batch Tests (no multiple choice anywhere)
- D4.1 Leaky Ledger: tap stoppers on the sealed steps (step 3, baking soda + vinegar, is the open one), then CO₂ 14.0 g and baking soda 26.7 g (±3 %, grams required).
- D4.2 Sundown Ration: 4 kW pots make 5.56 L/h and burn 3.84 kg/h; 36 L by hour 6. 3 stars for ≤30 kg hauled plus the right salt (36 L of fresh water comes from 36.4 L of seawater × 36 g = 1.31 kg).
- D4.3 Glaze Lab: formulas must be in smallest whole numbers (CuO, Cu₂O); the brief gives mass percentages (79.9 %, 88.8 %) so the counts are derivable. Oxygen for 25.0 g Cu (black) = 6.29 g.
- D4.4 Cargo Manifest: Mo's faulty line is "25 kg + 25 kg gives equal atoms". The iron slider must balance atom counts within 0.3 % (41.15 kg Fe, 8.85 kg C); Mo's ratio 4.65 for the third star.
- D4.5 Signal Balloon: lift = V × (1.225 − 1.225 × 288.15 / T_in); needs 10.75 m³ at 100 °C; 3 stars for a first-try launch at 12 m³ or less.

## BATCH NOTES and MATERIAL UNLOCKED
- D5.1 I.2's MATERIAL UNLOCKED card is the chapter material (CLEAN WATER AND SALT), so it stays SEALED until all five files are done, exactly as the script words it. I.1, I.3 and I.4 light when their own file is done; I.5 lights with the chapter.

## RECIPE CODE (18 cards)
- D6.1 deck.js gained: a STACK LINK badge (any card with a stack link), a Powers of ten math tool (pow10, used by the Avogadro card and MOLE COUNTER), deepNote (DEEP-only prose with inline math) and example (worked example in both modes); openCard now runs MKMath.render.
- D6.2 Dalton's water as HO is a ROLLED BACK card and carries the DEPRECATED badge. Zero VECTOR badges in Chapter I (v_rms is a speed). The only calculus is consmass DEEP CODE (dm/dt = 0), badged CALCULUS · DEEP ONLY.

## STOREROOM (8 records)
- D7.1 The two "(check)" facts were not captioned as fact: Marie-Anne Paulze Lavoisier "trained as an artist" (teacher not named); Lothar Meyer "later recalled that reading it cleared up his confusion" (paraphrase, no quotation). PATCH 1 closed.
- D7.2 The two cold cases carry CLOSED IN Ch V / Ch IV buttons that point to the hub until those chapters exist.

## CASS ASKS (30 items)
- D8.1 Tools items accept alternative card sets (cardsAlt) where two picks are equally valid (for example mole alone or mole + molar mass).
- D8.2 c5 scores both split and concede as fully correct (both are defensible); every argue item scores goofy at 0. r3 is a pure commit item with no numeric part.
- D8.3 Heavy-math flags exactly as planned (f4, f6, r1, r2, r7, c4, c6); stored in data only and checked never to appear on screen.
- D8.4 The ride page only opens once all five lesson files are done (or in Professor / Demo mode). Otherwise the tools picker would show only the correct cards.
- D8.5 Answer key constants pinned in tests/constants.json; molar volume 24.47 L uses R = 0.082057366 L·atm/(mol·K) at 298.15 K.

## QA and tooling
- D9.1 tools/test_m1a.py's "no VECTOR on scalar card" check now tests for the VECTOR badge only (the fixture card now also earns STACK LINK).
- D9.2 tools/grep_gates.py is the content gate (forbidden phrasing, Gerry, brands, $$, CDN, raw Markdown, secrets, empty hashes, plaintext passcode comparison when the env values exist).
- D9.3 Word review sheet skipped for v1 (optional per the brief); the archive and QA came first.
