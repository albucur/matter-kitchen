# Matter Kitchen · STATUS

Updated: Dec 29, 2026 ET · **v1.9.0 (Batch VII · Acids and Bases) published on `main`** (Batches I, II, III, IV, V, VI and VII live). All 13 QA gates green (0 failures): verify_answers 1559/1559 · test_ch7 4309/4309 · test_ch6 4300/4300 · test_ch5 4250/4250 · test_ch4 4303/4303 · test_ch3 4224/4224 · test_ch2 4179/4179 · test_v1 1763/1763 · test_m1a 397/397 · test_fit 8613/8613 · test_contrast 0 failures (426 states) · test_typefloor 0 failures (2400 states) · grep_gates 0 failures (232 shipped files). Service-worker cache `mk-v1.9`, label "build v1.9". Store backups kept: v1.8.0 and v1.9.0.

## What v1.9.0 added (Batch VII · Acids and Bases)
- `chapters/ch7/`: Batch VII picker, Bench Files VII.1 What Makes It Sour? (PROTON PASS · Donor and Taker), VII.2 A Ladder of Tens (DILUTION LADDER · Mild Enough), VII.3 Strong Is Not Concentrated (LAMP JARS · Four Jars), VII.4 The Shock Absorber (BUFFER BATH · Infirmary Buffer), VII.5 The Turning Point (TITRATION STAND · Unknown Sour), and Acid Test VII (Cass Asks, 30 items).
- 9 painterly WebP visuals, 50 scientific story SVG panels, 5 Storeroom records with 15 Storeroom SVGs, 10 Batch VII Recipe Code cards, and the Specimen Shelf / Apparatus Batch VII tab (seven-way Batch I–VII switch).
- QA fixes: Batch VII Recipe Code card formulas had single backslashes in JSON (KaTeX errors); Acid Test VII items now use the engine's field names and Commit items carry their bar sims; long VII.x titles no longer wrap the portrait header; `sw.js` install/activate/fetch handlers and the end of the precache list restored (the offline checks had hung); the type-floor suite's truncated ending restored; Batch VII test harness pointed at Batch VII progress, records and home pane.

Previous status: Dec 24, 2026 ET · **v1.8.0 (Batch VI · Speed Limits) published on `main`** (Batches I, II, III, IV, V and VI live). All 12 QA gates green (0 failures): verify_answers 1308/1308 · test_ch6 4300/4300 · test_ch5 4250/4250 · test_ch4 4303/4303 · test_ch3 4224/4224 · test_ch2 4179/4179 · test_v1 1763/1763 · test_m1a 397/397 · test_fit 8148/8148 · test_contrast 0 failures (370 states) · test_typefloor 0 failures (2104 states) · grep_gates 0 failures (204 shipped files). Service-worker cache `mk-v1.8`, label "build v1.8". Store backups kept: v1.7.0 and v1.8.0.

## What v1.8.0 added (Batch VI · Speed Limits)
- `chapters/ch6/`: Batch VI picker, Bench Files VI.1 Collisions (COLLISION CHAMBER · Find the Order), VI.2 The Hill (HILL AND HEAT · Cold Store), VI.3 A Shortcut Over the Hill (CATALYST RACK · Pick the Catalyst), VI.4 The Count Pushes Back (EQUILIBRIUM TANK · Balance the Tank), VI.5 Bread From Air (stretch; PLANT BOARD · Run the Plant), and Acid Test VI (Cass Asks, 30 items).
- 9 painterly WebP visuals, 50 scientific story SVG panels, 5 Storeroom records with 15 Storeroom SVGs, Specimen Shelf Batch VI tab (32 cards) and the tagged-atom tracker in Apparatus.
- Earlier batches' drawer tabs now hand off correctly to the Batch VI drawers.

Previous status: Dec 24, 2026 ET · **v1.7.0 (Batch V · Downhill) published on `main`** (Batches I, II, III, IV and V live). All 11 QA gates green (0 failures): verify_answers 1125/1125 · test_ch5 4250/4250 · test_fit 7683/7683 · test_contrast 0 failures (304 states) · test_typefloor 0 failures (1768 states) · test_m1a 397/397 · test_ch2 4179/4179 · test_ch3 4224/4224 · test_ch4 4303/4303 · grep_gates 0 failures (176 shipped files). Service-worker cache `mk-v1.7`, label "build v1.7". Store backups kept: v1.6.0 and v1.7.0.

Live check, polled for about 8 minutes after the push (until 3:27 PM ET): `https://albucur.github.io/matter-kitchen/README-FIRST.md` returned HTTP 404; `https://albucur.github.io/matter-kitchen/sw.js` returned HTTP 200 and contains `mk-v1.2` (last-modified Sun, 13 Dec 2026 19:45:26 GMT, the already-deployed v1.2 worker). The GitHub Pages build for `e6a657748b95ca1d980b99d57291b71d87658f4c` was still `building` (created 2026-12-13T20:18:25Z, duration 0, no error).

New here? Read README-FIRST.md, then docs/WORKFLOW-RULES.md (non-negotiable), then docs/HANDOVER.md.

> **WORKFLOW RULES — NON-NEGOTIABLE (full text: docs/WORKFLOW-RULES.md; authority: docs/OWNER-RULES-LEDGER.md)**
> (a) Build, test, QA and screenshots only on your own box, never in a cloud agent. (b) The cloud agent ONLY publishes a verified numbered archive (site-vX.tar.gz + SHA-256), fresh focused run per publish: push backup/main-<sha> first, verify SHA-256 (stop on mismatch), replace main keeping refs/ and .nojekyll, commit as albucur, no --force / --no-verify, push, follow-up STATUS.md commit, poll the live URL. Only after Alex says "publish". (c) Conservative milestones; never publish partial ones. (d) Backups with SHA-256 in your store; keep 1 to 2 previous. (e) Living docs current every milestone. (f) No secrets; passcodes as hashes only. (g) Clean publish reports: what is live, what changed, link, iPad checklist; no shas or hashes. (h) Progress pings only at real milestones, at most every 10 to 20 minutes; times in ET. (i) Content guardrails (offline KaTeX, no multiple choice, BONUS: label only, safety, no rote). (j) Only Avram has blue hair; one-screen story panels; text size untouched; navy theme; tab icons. (k) Hockey is Avram's primary tie-in.

## ★ ALEX: OPEN QUESTIONS / WAITING ON YOU
1. v1.2.1 (docs and handover only, no app change) is published on main. Pages had not finished deploying README-FIRST.md at 3:27 PM ET (see the live check above). After that URL returns HTTP 200, paste handover/ONBOARDING-PROMPT.md into the other account's bot.
2. Demo passcode is set (v1.2), stored only as a SHA-256 hash. Professor passcode: deferred by you until there are saved games and scores to watch, so Professor mode stays locked. To enable it later: set MK_ADMIN_PASSWORD as an environment value, then run bash -lc 'tools/set_passcodes.sh' (writes SHA-256 hashes only).
3. Art notes for a later pass (accepted for v1): p19, p41, and the RIVALRY FILE thumbnail a2, where two of the three chemists look alike.
4. All judgment calls inside your approved defaults are in docs/plans/V1-DECISION-LOG.md.
5. Next milestone: Chapter II "The Outer Shell" script and checkride plan for your approval (nothing built until you approve).

## ★ ALEX: PLEASE TEST ON iPAD (after publish)
0. NEW in v1.1: open any lesson STORY in landscape and portrait. Each panel plus its dialogue should fit with the header and tab bar showing and no scrolling; prev / dots / next / "n / N" sit under the image; swipe left and right also works. Check the tab icons and the navy look. If any panel is still tight on your iPad, tell me the lesson and panel number.
1. Toys by touch: slider ± buttons, the number pad on prediction boxes, unit pickers, the break-one-rule switch (SEALED SCALE, STILL & PAN, RATIO FORGE, MOLE COUNTER, BALLOON BENCH).
2. Portrait and landscape on each lesson tab (STORY · TOY · RECIPE CODE · BATCH TEST · BATCH NOTES), including deep links from All Toys.
3. CASS ASKS: splash frame rate, plan-step drag by the grip, the commit simulation, tier 4 decloaking after a perfect tier 3.
4. RECIPE CODE: LITE / DEEP switch, symbol taps, math-tool pop-ups (drag them), FILE IT after a toy win.
5. Offline: open the site once online, then switch on Airplane Mode and reopen a lesson and the checkride.
6. The 3-second long press on the build label (Professor Mode stays locked until its passcode exists).
7. NEW in v1.2: tap DEMO MODE on the hub and enter the Demo passcode; also try the magic link ?demo=<passcode>. The banner should say DEMO MODE, everything opens, nothing is saved; EXIT leaves it.

## Zero-start handover (v1.2.1, Dec 13, 2026)
- Added: README-FIRST.md (entry point with the boxed workflow rules and a first-session checklist), docs/WORKFLOW-RULES.md, a rewritten docs/HANDOVER.md, new ledger entries D3 to D7, and the handover/ folder (skills with the canonical Avram refs, planning documents, the original brief, the M0 generator, 4 representative screenshots, the publish-prompt template, handover/ONBOARDING-PROMPT.md). New tools: setup_box.sh, run_all_gates.sh, pack_release.sh, verify_archive.sh, prompts-swatch/.
- gen_pre.py skips handover/ and grep_gates.py treats it as documentation, so the precache list (178 entries) and sw.js are byte-identical to v1.2.
- Left out of the repo on purpose (see docs/HANDOVER.md section 13): tools/shots (45 MB), superseded checkpoints, PDFs, extra character-kit variation images.

## What v1.2 changed (details in CHANGES.md)
- Demo mode can be unlocked with the Demo passcode (hash only; the plaintext is nowhere in the files). Professor mode stays locked.

## What v1.1 changed (details in CHANGES.md)
- STORY is a one-panel pager that fits the visible iPad screen (tools/test_fit.py proves all 54 panels at 1180x750, 1024x700 and 820x1110). Oil-and-Water style nav (prev, dots, next, n / N) on dark. Icons on every tab and on picker headings. Navy dark mode (palette from the Lyceum sibling app). p52 and p53 redrawn. Text size untouched.

## What v1 contains
- Chapter I "What Is Stuff?" is live in the hub (built:true). Picker at chapters/ch1/: 5 lesson tiles, MATERIAL UNLOCKED card, CASS ASKS tile, 8 STOREROOM thumbnails.
- Lessons I.1–I.5: STORY (54 panels: 11/11/10/10/12), TOY, RECIPE CODE, Batch Test, BATCH NOTES.
- Toys (fail-able goals, par, stars, break-one-rule switch, BONUS mission, window.MK_TOY_* hooks, SHOW ANSWERS + PLUG THEM IN): SEALED SCALE, STILL & PAN, RATIO FORGE, MOLE COUNTER, BALLOON BENCH.
- Batch Tests (no multiple choice): The Leaky Ledger, The Sundown Ration, The Glaze Lab, The Cargo Manifest, The Signal Balloon.
- 18 RECIPE CODE cards (LITE / DEEP CODE, symbol keys, worked examples, badge audit: 0 VECTOR, 1 CALCULUS · DEEP ONLY, 3 DEPRECATED, 3 BONUS, STACK LINK badges).
- 8 STOREROOM records. CASS ASKS: 30 items, tiers 8/8/8/6, tier 4 cloaked.
- Service Worker cache mk-v1.2, build label "build v1.2", PRE 178 entries.

## Test results (Dec 13, 2026, on the box, v1.2)
- tests/verify_answers.py (SymPy): **359 passed, 0 failed, exit 0**.
- tools/test_fit.py (1180x750, 1024x700, 820x1110): **5823 passed, 0 failed**.
- tools/test_v1.py (4 viewports, online and offline, plus the v1.2 Demo checks): **1759 passed, 0 failed**. Demo checks: wrong passcode in the unlock UI is refused; the right one unlocks; hub button reads EXIT DEMO; picker unlocks and RECIPE CODE decrypts; progress is not saved; EXIT leaves Demo mode; wrong and right ?demo= links, with the param stripped; Demo persists across pages; Professor dialog says no passcode is set and nothing unlocks it. Run with MK_DEMO_PASS set in the shell only.
- tools/test_contrast.py: **0 failures**. tools/test_m1a.py: **397 passed, 0 failed**.
- tools/grep_gates.py: all content gates 0; Professor hash empty; Demo hash is a SHA-256 hex; plaintext Demo passcode in passcode contexts 0.
- Screenshots: tools/shots/v1.1/ (git-ignored; regenerated by the suites). 4 representative ones are kept in handover/screenshots/.

## Backups
- v1.2.1 archive (docs and handover release; whole tree): /cursor/stores/store-02b8ad84-d50a-4012-9e06-eea62a525d7d/backups/matter-kitchen/v1.2.1/site-v1.2.1.tar.gz (+ .sha256, MANIFEST.txt); copy in /workspace/v1.2.1-publish/. SHA-256 `0e6854c013efb26108a5bf149326ab32d3f8436a70b7f96c1e3c31ec38bc48a4` (an archive cannot contain its own hash). Published on main as `e6a657748b95ca1d980b99d57291b71d87658f4c`. Safety backup branch `backup/main-7d2c763338df4617b2e3dd8a3adb69c09093146d`.
- v1.2 archive: /cursor/stores/store-02b8ad84-d50a-4012-9e06-eea62a525d7d/backups/matter-kitchen/v1.2/site-v1.2.tar.gz (+ .sha256, MANIFEST.txt); copy in /workspace/v1.2-publish/.
- v1.1 archive: /cursor/stores/store-02b8ad84-d50a-4012-9e06-eea62a525d7d/backups/matter-kitchen/v1.1/site-v1.1.tar.gz (+ .sha256, MANIFEST.txt); copy in /workspace/v1.1-publish/. Pre-redraw p52 / p53: backups/matter-kitchen/art/m1-ch1-pre-bluehair-fix/.
- v1 archive (superseded, untouched): /cursor/stores/store-02b8ad84-d50a-4012-9e06-eea62a525d7d/backups/matter-kitchen/v1/site-v1.tar.gz (+ site-v1.tar.gz.sha256, MANIFEST.txt). The SHA-256 is in the .sha256 file beside it.
- M1B working checkpoint: backups/matter-kitchen/m1b/m1b-checkpoint-1.tar.gz. M1A checkpoint: backups/matter-kitchen/m1a/. Art: backups/matter-kitchen/art/m1-ch1/.

## Next
1. v1.2.1 is on main (docs and handover only). Wait until README-FIRST.md is HTTP 200 on Pages, then paste handover/ONBOARDING-PROMPT.md into the first message of the bot on the other account.
2. Owner check of Demo mode in v1.2 on the iPad (list above); push the staging-branch art backup (PATCH 8) in a publish run.
3. Milestone 2: Chapter II "The Outer Shell" script and checkride plan for approval (nothing is built before approval).
