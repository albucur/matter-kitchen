# Matter Kitchen · CHANGES

## v2.0.0-rc · Relit Art, Batch VIII, Batch IX & Finale · The Grand Batch (Dec 30, 2026 ET, ready on wip/v2-build · NOT published to main)
- **M0 · Relit art & gold-label fix:** Replaced 72 Batches I–VII images with relit versions from `origin/wip/art-relight`, added approved 55% dark backing to gold home-banner labels in `assets/css/shared.css` (`shell.css` untouched), and refreshed handover docs.
- **M1 · Batch VIII · Electron Traffic:** Full Batch VIII (`chapters/ch8/`), 9 relit painterly WebPs in `assets/art/batch8/`, 50 story SVGs + 15 Storeroom SVGs in `assets/art/ch8/`, 5 Bench Runs (Electron Tracker, Metal Ladder, Cell Builder, Plating Bath, Hull Bench), 5 non-MC Batch Tests, Acid Test VIII (30 items), 5 Storeroom records, 10 Recipe Code cards, `assets/js/drawers8.js` (Standard-Potential Scale Apparatus + 32 Specimen Shelf cards), and `tools/test_ch8.py`.
- **M2 · Batch IX · Long Chains & Molecules That Heal:** Full Batch IX (`chapters/ch9/`), 9 relit painterly WebPs in `assets/art/batch9/`, 50 story SVGs + 15 Storeroom SVGs in `assets/art/ch9/`, 5 Bench Runs, 5 non-MC Batch Tests, Acid Test IX (30 items), 5 Storeroom records, 10 Recipe Code cards, `assets/js/drawers9.js`, and `tools/test_ch9.py`.
- **M3 · Finale · The Grand Batch:** Full Finale (`chapters/ch10/`), 7 relit painterly WebPs in `assets/art/finale/`, 30 story SVGs + 12 Storeroom SVGs in `assets/art/ch10/`, 3 Bench Runs (Domino Board, Hospital Planner, Open Frontier Bench), 3 non-MC Batch Tests (Order of Collapse, Emergency Ledger, First Experiment Card), Final Acid Test (30 cumulative items across all 9 Batches in 4 tiers 8/8/8/6), 4 Storeroom records (Semmelweis, Meitner, LK-99, Montreal Protocol), `assets/js/drawers10.js` (4 Specimen Shelf cards + master dependency map Apparatus, 10-way tab switch), full home/kitchen/closer wiring, and `tools/test_finale.py`.
- **v2.0.0 release prep:** Service-worker cache bumped to `mk-v2.0`, `MK_BUILD` and footer labels bumped to `v2.0`, `sw.js` precache regenerated (1083 files; `install`, `activate`, `fetch` handlers verified intact).
- **All 16 QA gates green (0 failures):** verify_answers 1702/1702 · grep_gates 0 failures (308 shipped files) · test_fit 9762/9762 · test_contrast 0 failures (594 states) · test_typefloor 0 failures (3240 states) · test_v1 1763/1763 · test_m1a 397/397 · test_ch2 4179/4179 · test_ch3 4224/4224 · test_ch4 4303/4303 · test_ch5 4250/4250 · test_ch6 4300/4300 · test_ch7 4309/4309 · test_ch8 4317/4317 · test_ch9 4325/4325 · test_finale 1314/1314.

## Zero-start handover refresh (Dec 29, 2026 ET, docs and reference images only; app unchanged, cache stays mk-v1.9)
- README-FIRST.md, STATUS.md and docs/HANDOVER.md rewritten for v1.9.0; docs/WORKFLOW-RULES.md and docs/OWNER-RULES-LEDGER.md gained dated v1.9.0 sections; README.md brought up to date; handover/ONBOARDING-PROMPT.md replaced with the v1.9.0 zero-start prompt.
- Added docs/MASTER-SCRIPT-AND-ART-PLAN.md, docs/CHARACTER-GUIDE.md and refs/character-kit/.

## v1.9.0 · Batch VII · Acids and Bases (Dec 29, 2026 ET, published on main)
- New Batch VII: landing page, 5 Bench Files (VII.1 What Makes It Sour?, VII.2 A Ladder of Tens, VII.3 Strong Is Not Concentrated, VII.4 The Shock Absorber, VII.5 The Turning Point), 5 Bench Runs, 5 non-multiple-choice Batch Tests, Acid Test VII · Cass Asks, 5 Storeroom records, 10 Recipe Code cards, drawers7.js (32 Specimen Shelf cards, blood-breath loop in Apparatus, seven-way Batch I–VII switch).
- 9 exact-slot painterly WebPs in assets/art/batch7; 50 story SVGs and 15 Storeroom SVGs in assets/art/ch7. Cache mk-v1.9, label "build v1.9".
- Fixes: KaTeX escapes in Batch VII Recipe Code cards, Acid Test VII item schema, portrait header wrap on long VII.x titles, sw.js handlers restored after precache regeneration, type-floor suite ending restored.
- Gates: verify_answers 1559/1559 · test_ch7 4309/4309 · test_ch6 4300/4300 · test_ch5 4250/4250 · test_ch4 4303/4303 · test_ch3 4224/4224 · test_ch2 4179/4179 · test_v1 1763/1763 · test_m1a 397/397 · test_fit 8613/8613 · test_contrast 0 failures (426 states) · test_typefloor 0 failures (2400 states) · grep_gates 0 failures (232 shipped files).

## v1.8.0 · Batch VI · Speed Limits (Dec 24, 2026 ET, published on main)
- New Batch VI: landing page, 5 Bench Files (VI.1 Collisions, VI.2 The Hill, VI.3 A Shortcut Over the Hill, VI.4 The Count Pushes Back, VI.5 Bread From Air), 5 Bench Runs, 5 non-multiple-choice Batch Tests, Acid Test VI · Cass Asks, 5 Storeroom records, drawers6.js (32 Specimen Shelf cards, tagged-atom tracker in Apparatus).
- 9 exact-slot painterly WebPs in assets/art/batch6; 50 story SVGs and 15 Storeroom SVGs in assets/art/ch6. Cache mk-v1.8, label "build v1.8".
- Gates: verify_answers 1308/1308 · test_ch6 4300/4300 · test_ch5 4250/4250 · test_ch4 4303/4303 · test_ch3 4224/4224 · test_ch2 4179/4179 · test_v1 1763/1763 · test_m1a 397/397 · test_fit 8148/8148 · test_contrast 0 failures (370 states) · test_typefloor 0 failures (2104 states) · grep_gates 0 failures (204 shipped files).


## v1.7.0 · Batch V · Downhill (Dec 24, 2026 ET, published on main)
- New Batch V: landing page, 5 Bench Files (V.1 Who Runs Out First, V.2 Keeping Score of Heat, V.3 Every Road, Same Height, V.4 The Messy Side, V.5 Stealing Oxygen), 5 interactive Bench Runs, 5 non-multiple-choice Batch Tests, Acid Test V · Cass Asks, Storeroom records, Apparatus, 32 Specimen Shelf cards.
- 9 exact-slot painterly WebP visuals in assets/art/batch5 (banner, opener, closer, 6 thumbnails).
- Home, drawers and service worker wired for Batch V (cache mk-v1.7, label "build v1.7").
- Type-floor fixes: the V.2 Fuel Trial trace labels (Fuel A · rise 17.0 K, Fuel B · rise 11.0 K, time) moved out of the SVG into a 16 px HTML key under the chart; the Batch V Specimen Shelf uses 3 columns on a 768 px portrait screen (rule injected by assets/js/drawers5.js, scoped to Batch V cards), so its card text renders at 16 px or more. assets/css/shell.css unchanged from v1.6.0.
- tools/test_fit.py, tools/test_contrast.py and tools/test_typefloor.py now cover the chapters/ch5 routes, Batch V Storeroom records and Batch V drawer states; build-label expectations in the regression suites moved to v1.7.
- Gates: verify_answers 1125/1125 · test_ch5 4250/4250 · test_fit 7683/7683 · test_contrast 0 failures (304 states) · test_typefloor 0 failures (1768 states) · test_m1a 397/397 · test_ch2 4179/4179 · test_ch3 4224/4224 · test_ch4 4303/4303 · grep_gates 0 failures (176 shipped files).

## v1.6.0 · Batch IV · Shape Is Everything (Dec 24, 2026 ET, published on main)
- New Batch IV: landing page, 5 Bench Files (IV.1 Electron Pairs Push, IV.2 The Weird Water Molecule, IV.3 Like Dissolves Like, IV.4 The Crowd Changes the Rules, IV.5 Two-Faced Molecules), 5 interactive Bench Runs, 5 non-multiple-choice Batch Tests, Acid Test IV · Cass Asks, Storeroom records (plus the rink-salt cold case), Apparatus, 32 Specimen Shelf cards.
- 9 exact-slot painterly WebP visuals in assets/art/batch4 (banner, opener, closer, 6 thumbnails).
- Home, drawers and service worker wired for Batch IV (cache mk-v1.6, label "build v1.6").
- tools/test_fit.py, tools/test_contrast.py and tools/test_typefloor.py now cover the chapters/ch4 routes and Batch IV Storeroom records; tools/test_ch3.py build-label and Apparatus-switch expectations moved to v1.6 / four Batches. Scratch files tools/x4_*.py removed.
- Gates: verify_answers 917/917 (194 Batch IV) · test_ch4 4303/4303 · test_fit 7218/7218 · test_contrast 0 failures (238 states) · test_typefloor 0 failures (1432 states) · test_m1a 397/397 · test_ch2 4179/4179 · test_ch3 4224/4224 · test_v1 1763/1763 · grep_gates 0 failures (148 shipped files).

## v1.5.0 · Batch III · Sticking Together (Dec 24, 2026 ET, published on main)
- New Batch III: landing page, 5 Bench Files (III.1 The Tug-of-War, III.2 Why Salt Cracks, III.3 Why Metal Bends, III.4 Sand Into Glass, III.5 The Bond Ledger), 5 interactive Bench Runs, 5 non-multiple-choice Batch Tests, Acid Test III · Cass Asks, 5 Storeroom records, Apparatus, 32 Specimen Shelf cards.
- 9 exact-slot painterly WebP visuals (banner, opener, closer, 6 thumbnails); 50 story panels.
- Home, drawers and service worker wired for Batch III (cache mk-v1.5, label "build v1.5").
- tools/test_v1.py and tools/test_ch2.py: build label and cache expectations moved from v1.4 to v1.5.
- Gates: verify_answers 723/723 · test_ch3 4224/4224 · test_fit 6753/6753 · test_contrast 0 failures (170 states) · test_typefloor 0 failures (1120 states) · test_m1a 397/397 · test_ch2 4179/4179 · test_v1 1763/1763 · grep_gates 0 failures (120 shipped files).

## v1.3 (in progress, Dec 24, 2026 ET, not yet published)
- Swatch C identity, local Barlow Semi Condensed and IBM Plex Mono fonts, 16 px type floor.
- New framed THE KITCHEN home: Batch list, gauges, five drawers, Batch landing pane, one pop-up standard, back trail.
- Player name (default Avi) editable from the bench menu.
- Nine Batches and the Grand Batch; native naming; school and sister-app words removed from the screen.
- New gates: tools/test_typefloor.py, tools/visible_strings.py (inside grep_gates).

## v1.2.1 · Zero-start handover, docs release (Dec 13, 2026, built on the box; publish waits for Alex)
No file the app serves changed: the service-worker cache stays mk-v1.2, the build label stays "build v1.2", sw.js and the precache list (178 entries) are byte-identical to v1.2.
- New: README-FIRST.md (zero-start entry point: what the app is, repo map, boxed WORKFLOW RULES — NON-NEGOTIABLE, first-session checklist with expected gate counts, what's next) and docs/WORKFLOW-RULES.md (every ledger rule in working order, with a coverage map).
- Rewritten: docs/HANDOVER.md for a bot with zero knowledge (architecture, lesson anatomy, how to add Chapter II, art pipeline, exact test commands and counts, pack and publish with a cloud-agent prompt template, backups, passcodes, inventory of box-only material). STATUS.md, README.md, PATCH-LIST.md and docs/OWNER-RULES-LEDGER.md refreshed (ledger C7 to C9 and D3 to D7 added).
- New folder handover/: skills/ (kids-character-kit with the canonical Avram refs and Yohan face lock, alex-mentor-voice, install notes), plans/ (original brief, Chapter I script-and-plan .docx, M0 generator, Markdown exports of both Word documents), screenshots/ (4 representative), PUBLISH-PROMPT-TEMPLATE.md, ONBOARDING-PROMPT.md.
- New tools: setup_box.sh (venv, Playwright, Chromium), run_all_gates.sh (all gates in order, one-line summary), pack_release.sh (archive + SHA-256 + MANIFEST), verify_archive.sh (fresh-unpack verification), prompts-swatch/ (style swatch prompt).
- tools/gen_pre.py skips handover/; tools/grep_gates.py treats handover/ as documentation for the content gates but still runs the secret and passcode gates over it.
- tools/test_m1a.py: fixed a 1-in-16 flake in the save-code check (it corrupted the last hex digit of the CRC by writing '0', which is a no-op when the digit is already 0; it now writes a different digit).
- Gates unchanged: verify_answers 359 · test_fit 5823 · test_v1 1759 · test_m1a 397 · test_contrast 0 failures · grep_gates clean.

## v1.2 · Demo mode unlocked (Dec 13, 2026, built on the box, pushed to main)
- Alex set the Demo-mode passcode. Only its SHA-256 hash was written, into the Demo slot of assets/js/admin.js by tools/set_passcodes.sh from an environment value. The plaintext is not in any file. The app compares the hash of the typed text exactly as entered (no trimming or case folding, which is the existing behaviour).
- Demo mode: the hub DEMO MODE button opens the passcode dialog; a correct passcode turns on Demo mode (banner "DEMO MODE · Read-only · everything open · progress is not saved") and reloads. The magic link ?demo=<passcode> does the same and the parameter is removed from the address at once, right or wrong. A wrong passcode shows "Wrong passcode" and waits 2, 4, 8 ... seconds before the next try. EXIT leaves Demo mode.
- Professor mode stays locked (its hash is still empty).
- Tests: tools/test_v1.py gained Demo checks (unlock dialog right and wrong, magic link right and wrong, param stripped, persists across pages, EXIT, Professor stays locked). The passcode is read from the environment variable MK_DEMO_PASS only. tools/test_v1.py and tools/test_m1a.py now pick a free local port.
- tools/grep_gates.py: Professor hash must be empty and the Demo hash must be a SHA-256 hex; new gate that the plaintext Demo passcode does not appear as a standalone token in passcode-ish contexts anywhere in the tree (candidates from MK_DEMO_PASS / MK_DEMO_PASSCODE, or, if unset, words that hash to the stored Demo hash). The older plaintext comparison now matches whole words only, because the passcode is an ordinary English word that appears in lesson text.
- Service Worker cache mk-v1.2, build label "build v1.2", PRE regenerated.

## v1.1 · iPad fit, pager, icons, navy dark mode (Dec 13, 2026, built on the box, not yet published)
Alex's iPad feedback on v1, all done on the box.
- **Every story panel fits one iPad screen.** STORY is now a one-panel pager: image left (about 58% of the width, sized from the visible height with CSS, object-fit contain, no art re-rendered), dialogue cards right; in portrait the image and nav sit on top and the dialogue below. The page is exactly the visible viewport tall (100dvh), so the header, tab bar, image, dialogue and nav are all visible with no scrolling. Verified for all 54 panels at 1180x750, 1024x700 and 820x1110. Text size is untouched (dialogue is still 1 rem; the test asserts it).
- **Oil-and-Water style navigation under the image:** a square outlined prev arrow, evenly spaced dots (current one lit, visited ones tinted), a filled next arrow, and an "n / N" counter centred beneath. The last panel's next button reads "TOY" and opens the toy tab. Also arrow keys, swipe, and deep links (#story/5); the panel you were on is remembered per lesson for the session.
- **Compact top bar:** "< CHAPTER I" back link at left, orange small-caps eyebrow over the white title, "build v1.1" at right (lesson pages). The CRISIS line now sits on panel 1 above its dialogue.
- **Icons on every tab, consistent through the app:** inline SVG, bundled in assets/js/icons.js (no CDN, no icon font, no logos): STORY (image), TOY (gamepad, also the hub's ALL TOYS button), RECIPE CODE (document, also the hub button), BATCH TEST (flask), BATCH NOTES (notes). Icons also on the chapter picker section headings, tiles and the MATERIAL UNLOCKED card. The tab bar is five equal rounded buttons, the active one filled orange.
- **Navy dark mode across the hub, picker, lessons, toys, Batch Tests, RECIPE CODE vault and cards, STOREROOM, CASS ASKS and the console.** Palette from the Lyceum sibling app (pearl-aurora-eagle-umbra.grok.me): background #070c22, #0c1534, cards #101b40 / #15224f, hairlines rgba(160,190,255,.14), ink #eef1fb, dim #9aa6c8, gold #e0b25a, blue #4da3ff, green #5fd0a0, red #e0635a, theme colour #0a1230; Matter Kitchen orange (#ff7a3d / #ff8a4c) stays as the accent (active tabs, primary buttons, dots). Speaker names are small coloured pills. Toy scenes were recoloured for dark; the small math-tool and CASS ASKS simulation canvases stay as light paper insets. WCAG AA contrast audit: 0 failures (tools/test_contrast.py).
- Art: p52 and p53 were redrawn (Avram, not Mo, now stands with Cass in both, matching the script); the other 52 panels are unchanged. Originals are kept in backups/matter-kitchen/art/m1-ch1-pre-bluehair-fix/. See docs/art-bluehair-audit.md.
- Service Worker cache mk-v1.1 (the old mk-v1 cache is deleted on activate, which also drops the old p52 / p53); build label "build v1.1". Save data keys are unchanged, so progress carries over.
- New tests: tools/test_fit.py (every story panel at the three iPad sizes plus non-clipping checks on toy, Batch Test, code, notes, picker, hub and CASS ASKS screens) and tools/test_contrast.py. test_v1.py updated for the pager and labels.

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
