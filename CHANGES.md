# Matter Kitchen · CHANGES

## v1 · Milestone 1 · Chapter I "What Is Stuff?" (Dec 13, 2026, built on the box, not yet published)
- Chapter I is live in the hub (chapters.js built:true). New chapter picker at chapters/ch1/ with 5 lesson tiles, the MATERIAL UNLOCKED card, the CASS ASKS tile and 8 half-size STOREROOM thumbnails.
- Five lessons (I.1 to I.5), each with STORY (54 panels in total), TOY, RECIPE CODE, Batch Test and BATCH NOTES tabs.
- Five toys with goals you can fail, par and stars, a break-one-rule switch, a BONUS (OVERCLOCK) mission, the ƒ math-tool button, window.MK_TOY_* hooks and SHOW ANSWERS + PLUG THEM IN: SEALED SCALE, STILL & PAN, RATIO FORGE, MOLE COUNTER, BALLOON BENCH.
- Five Batch Tests with no multiple choice: The Leaky Ledger, The Sundown Ration, The Glaze Lab, The Cargo Manifest, The Signal Balloon.
- 18 RECIPE CODE cards with LITE / DEEP CODE, symbol keys, worked examples and the badge audit (zero VECTOR badges; one CALCULUS · DEEP ONLY).
- 8 STOREROOM records (cold cases, rivalry file, holo-record, myth busted, field notes, deleted scene).
- CASS ASKS checkride: 30 items across 4 tiers (8 / 8 / 8 / 6), tier 4 cloaked until a perfect tier 3, BATCH CERTIFIED on a tier-3 pass. Opens when all five files are done.
- RECIPE CODE engine: STACK LINK badge, Powers of ten math tool, DEEP-only notes, worked examples, math rendering in the card pop-up.
- Layout: body background no longer fixed (iPad); build label lighter with bottom padding; deep links clear the sticky tabs.
- QA: tests/verify_answers.py (SymPy answer-key gate), tools/test_v1.py (Playwright, 4 viewports, online and offline), tools/grep_gates.py (content and secret gates).
- Service Worker cache mk-v1, build label "build v1", PRE regenerated.

## M1A checkpoint (Dec 13, 2026, local only)
- Art for Chapter I, the core engine, the hub and shared pages. Not published.
