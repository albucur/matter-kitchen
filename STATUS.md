# Matter Kitchen · STATUS

Updated: Dec 13, 2026 · Stage: **v1 published on `main` (`f636e19a8f3a9449b4b89d5efae937b70ee78a6f`). GitHub Pages is not live.**

## Publish
- v1 is on `main`: `f636e19a8f3a9449b4b89d5efae937b70ee78a6f`.
- Safety backup of the previous `main`: `backup/main-afe68caccdf05fcbc0b9968aabe202e46457402d` (`afe68caccdf05fcbc0b9968aabe202e46457402d`).
- GitHub Pages: not enabled. `gh api -X POST repos/albucur/matter-kitchen/pages` returned HTTP 403 (`Resource not accessible by integration`; token lacks `pages=write`). GET returned HTTP 404. After ~90 seconds, https://albucur.github.io/matter-kitchen/index.html and https://albucur.github.io/matter-kitchen/sw.js were both HTTP 404 (GitHub "Site not found"), so `build v1` and `mk-v1` were not observed live.

## ★ ALEX: OPEN QUESTIONS / WAITING ON YOU
1. GitHub Pages: v1 is already on `main`. Enable Pages from branch `main`, path `/`, with an account that has Pages admin, then recheck https://albucur.github.io/matter-kitchen/index.html (HTTP 200 and `build v1`) and https://albucur.github.io/matter-kitchen/sw.js (HTTP 200 and `mk-v1`).
2. Professor and Demo passcodes were not provided, so both hashes in assets/js/admin.js are empty and both modes stay locked (SHOW ANSWERS + PLUG THEM IN is Professor/Demo only). To enable: set MK_ADMIN_PASSWORD and MK_DEMO_PASSCODE as environment values, then run bash -lc 'tools/set_passcodes.sh' (writes SHA-256 hashes only).
3. Art notes for a later pass (accepted for v1): p19, p41, and the RIVALRY FILE thumbnail a2, where two of the three chemists look alike.
4. All judgment calls inside your approved defaults are in docs/plans/V1-DECISION-LOG.md (for example: CASS ASKS opens only after all five files; I.2's MATERIAL UNLOCKED card stays sealed until the chapter is done, as the script words it).

## ★ ALEX: PLEASE TEST ON iPAD (after publish)
1. Toys by touch: slider ± buttons, the number pad on prediction boxes, unit pickers, the break-one-rule switch (SEALED SCALE, STILL & PAN, RATIO FORGE, MOLE COUNTER, BALLOON BENCH).
2. Portrait and landscape on each lesson tab (STORY · TOY · RECIPE CODE · BATCH TEST · BATCH NOTES), including deep links from All Toys.
3. CASS ASKS: splash frame rate, plan-step drag by the grip, the commit simulation, tier 4 decloaking after a perfect tier 3.
4. RECIPE CODE: LITE / DEEP switch, symbol taps, math-tool pop-ups (drag them), FILE IT after a toy win.
5. Offline: open the site once online, then switch on Airplane Mode and reopen a lesson and the checkride.
6. The 3-second long press on the build label (Professor Mode stays locked until the passcodes exist).

## What v1 contains
- Chapter I "What Is Stuff?" is live in the hub (built:true). Picker at chapters/ch1/: 5 lesson tiles, MATERIAL UNLOCKED card, CASS ASKS tile, 8 STOREROOM thumbnails.
- Lessons I.1–I.5: STORY (54 panels: 11/11/10/10/12), TOY, RECIPE CODE, Batch Test, BATCH NOTES.
- Toys (fail-able goals, par, stars, break-one-rule switch, BONUS mission, window.MK_TOY_* hooks, SHOW ANSWERS + PLUG THEM IN): SEALED SCALE, STILL & PAN, RATIO FORGE, MOLE COUNTER, BALLOON BENCH.
- Batch Tests (no multiple choice): The Leaky Ledger, The Sundown Ration, The Glaze Lab, The Cargo Manifest, The Signal Balloon.
- 18 RECIPE CODE cards (LITE / DEEP CODE, symbol keys, worked examples, badge audit: 0 VECTOR, 1 CALCULUS · DEEP ONLY, 3 DEPRECATED, 3 BONUS, STACK LINK badges).
- 8 STOREROOM records. CASS ASKS: 30 items, tiers 8/8/8/6, tier 4 cloaked.
- Service Worker cache mk-v1, build label "build v1", PRE 178 entries.

## Test results (Dec 13, 2026, on the box)
- tests/verify_answers.py (SymPy): **359 passed, 0 failed, exit 0**. All 20 numeric checkride items recomputed over 200 seeds each, wrong-model traps outside tolerance, plan anchors reproduced, all toy and Batch Test keys, 10 balanced equations (nullspace), 19 card worked examples, badge audit, 8 records, 200-seed draw sanity per tier. Report: tests/verify_answers-report.txt.
- tools/test_v1.py (Playwright, 1024×768, 1180×820, 768×1024 touch, 1440×900; fresh and completed progress; online and offline): **1737 passed, 0 failed**. Zero console errors, zero .katex-error, zero off-site/CDN requests, no overflow, no broken images, touch targets ≥ 44 px, every toy solved and failed, break-rule blocks scoring, every Batch Test, cards decrypt, MATERIAL UNLOCKED, ride locked until the chapter is done, tier runs pass and fail, tier 3 certifies, tier 4 decloaks, offline via the Service Worker. Report: tools/test_v1-report.txt.
- tools/test_m1a.py (engine regression): **397 passed, 0 failed**.
- tools/grep_gates.py: forbidden phrasing 0, Gerry 0, brands 0, $$ 0, CDN 0, raw Markdown 0, secret-looking tokens 0, password assignments 0, both passcode hashes empty. Report: tools/grep_gates-report.txt.
- Every new screen was looked at once (tools/shots/v1/, git-ignored).

## Backups
- v1 archive: /cursor/stores/store-02b8ad84-d50a-4012-9e06-eea62a525d7d/backups/matter-kitchen/v1/site-v1.tar.gz (+ site-v1.tar.gz.sha256, MANIFEST.txt). The SHA-256 is in the .sha256 file beside it.
- M1B working checkpoint: backups/matter-kitchen/m1b/m1b-checkpoint-1.tar.gz. M1A checkpoint: backups/matter-kitchen/m1a/. Art: backups/matter-kitchen/art/m1-ch1/.

## Next
1. Enable GitHub Pages from `main` root `/` (the publish token could not). Chapter I art is also on `backup/art-m1-ch1-20261213` at `f636e19a8f3a9449b4b89d5efae937b70ee78a6f`.
2. Milestone 2: Chapter II "The Outer Shell" script and checkride plan for approval.
