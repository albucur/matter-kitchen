# Matter Kitchen · STATUS

Updated: Dec 13, 2026, about 2:00 PM ET · Stage: **v1.1 published on `main` (`dc3a05d49df0b33713df684e91a9ea7bf1be1104`). GitHub Pages is live.**

## Publish
- v1.1 is on `main`: `dc3a05d49df0b33713df684e91a9ea7bf1be1104`.
- Safety backup of the previous `main`: `backup/main-22bb51698e8ed5a8e2c0b2d739c94aee44c4fffd` (`22bb51698e8ed5a8e2c0b2d739c94aee44c4fffd`).
- Live check (Dec 13, 2026, 18:59:06 UTC): https://albucur.github.io/matter-kitchen/sw.js returned HTTP 200 and contains `mk-v1.1` (`const CACHE = 'mk-v1.1'`). https://albucur.github.io/matter-kitchen/index.html returned HTTP 200 and contains `build v1.1`. Two checks in the prior 30 seconds were still HTTP 200 on the previous build.

## ★ ALEX: OPEN QUESTIONS / WAITING ON YOU
1. Publish: done. v1.1 is on `main` (`dc3a05d49df0b33713df684e91a9ea7bf1be1104`). Safety backup: `backup/main-22bb51698e8ed5a8e2c0b2d739c94aee44c4fffd`. Live: sw.js HTTP 200 with `mk-v1.1`; index.html HTTP 200 with `build v1.1`.
2. Professor and Demo passcodes were not provided, so both hashes in assets/js/admin.js are empty and both modes stay locked (SHOW ANSWERS + PLUG THEM IN is Professor/Demo only). To enable: set MK_ADMIN_PASSWORD and MK_DEMO_PASSCODE as environment values, then run bash -lc 'tools/set_passcodes.sh' (writes SHA-256 hashes only).
3. Art notes for a later pass (accepted for v1): p19, p41, and the RIVALRY FILE thumbnail a2, where two of the three chemists look alike.
4. All judgment calls inside your approved defaults are in docs/plans/V1-DECISION-LOG.md (for example: CASS ASKS opens only after all five files; I.2's MATERIAL UNLOCKED card stays sealed until the chapter is done, as the script words it).

## ★ ALEX: PLEASE TEST ON iPAD (after publish)
0. NEW in v1.1: open any lesson STORY in landscape and portrait. Each panel plus its dialogue should fit with the header and tab bar showing and no scrolling; prev / dots / next / "n / N" sit under the image; swipe left and right also works. Check the tab icons and the navy look. If any panel is still tight on your iPad, tell me the lesson and panel number.
1. Toys by touch: slider ± buttons, the number pad on prediction boxes, unit pickers, the break-one-rule switch (SEALED SCALE, STILL & PAN, RATIO FORGE, MOLE COUNTER, BALLOON BENCH).
2. Portrait and landscape on each lesson tab (STORY · TOY · RECIPE CODE · BATCH TEST · BATCH NOTES), including deep links from All Toys.
3. CASS ASKS: splash frame rate, plan-step drag by the grip, the commit simulation, tier 4 decloaking after a perfect tier 3.
4. RECIPE CODE: LITE / DEEP switch, symbol taps, math-tool pop-ups (drag them), FILE IT after a toy win.
5. Offline: open the site once online, then switch on Airplane Mode and reopen a lesson and the checkride.
6. The 3-second long press on the build label (Professor Mode stays locked until the passcodes exist).

## What v1.1 changed (details in CHANGES.md)
- STORY is a one-panel pager that fits the visible iPad screen (tools/test_fit.py proves all 54 panels at 1180x750, 1024x700 and 820x1110). Oil-and-Water style nav (prev, dots, next, n / N) on dark. Icons on every tab and on picker headings. Navy dark mode (palette from the Lyceum sibling app). p52 and p53 redrawn. Text size untouched.

## What v1 contains
- Chapter I "What Is Stuff?" is live in the hub (built:true). Picker at chapters/ch1/: 5 lesson tiles, MATERIAL UNLOCKED card, CASS ASKS tile, 8 STOREROOM thumbnails.
- Lessons I.1–I.5: STORY (54 panels: 11/11/10/10/12), TOY, RECIPE CODE, Batch Test, BATCH NOTES.
- Toys (fail-able goals, par, stars, break-one-rule switch, BONUS mission, window.MK_TOY_* hooks, SHOW ANSWERS + PLUG THEM IN): SEALED SCALE, STILL & PAN, RATIO FORGE, MOLE COUNTER, BALLOON BENCH.
- Batch Tests (no multiple choice): The Leaky Ledger, The Sundown Ration, The Glaze Lab, The Cargo Manifest, The Signal Balloon.
- 18 RECIPE CODE cards (LITE / DEEP CODE, symbol keys, worked examples, badge audit: 0 VECTOR, 1 CALCULUS · DEEP ONLY, 3 DEPRECATED, 3 BONUS, STACK LINK badges).
- 8 STOREROOM records. CASS ASKS: 30 items, tiers 8/8/8/6, tier 4 cloaked.
- Service Worker cache mk-v1.1, build label "build v1.1", PRE 178 entries.

## Test results (Dec 13, 2026, on the box, v1.1)
- tests/verify_answers.py (SymPy): **359 passed, 0 failed, exit 0** (unchanged).
- tools/test_fit.py (new; Playwright, 1180x750, 1024x700, 820x1110): **5823 passed, 0 failed**. For every Chapter I story panel (54 x 3 viewports): no vertical scroll (scrollHeight <= viewport), no horizontal overflow, header, tab bar, image, every dialogue card, prev / dots / next and the n / N counter fully inside the viewport and not overlapping, dialogue column not scrolling, image loaded, text size equal to the root size, five tab icons present; nav, keyboard, last panel to TOY; toy, Batch Test, RECIPE CODE, BATCH NOTES, picker, hub, vault, STOREROOM and a CASS ASKS question: no clipping or overlap, header at the top, sticky bars touching. Zero console errors, zero .katex-error, zero off-site requests. Report: tools/test_fit-report.txt.
- tools/test_v1.py (Playwright, 1024x768, 1180x820, 768x1024 touch, 1440x900; fresh and completed progress; online and offline): **1739 passed, 0 failed** (now includes build label v1.1, the pager, cache mk-v1.1 and the pager offline).
- tools/test_contrast.py (new, WCAG AA on 38 page states): **0 failures**.
- tools/test_m1a.py (engine regression): **397 passed, 0 failed**.
- tools/grep_gates.py: forbidden phrasing 0, Gerry 0, brands 0, $$ 0, CDN 0, raw Markdown 0, secret-looking tokens 0, password assignments 0, both passcode hashes empty.
- Screenshots looked at: tools/shots/v1.1/ (git-ignored).

## Backups
- v1.1 archive: /cursor/stores/store-02b8ad84-d50a-4012-9e06-eea62a525d7d/backups/matter-kitchen/v1.1/site-v1.1.tar.gz (+ .sha256, MANIFEST.txt); copy in /workspace/v1.1-publish/. Pre-redraw p52 / p53: backups/matter-kitchen/art/m1-ch1-pre-bluehair-fix/.
- v1 archive (superseded, untouched): /cursor/stores/store-02b8ad84-d50a-4012-9e06-eea62a525d7d/backups/matter-kitchen/v1/site-v1.tar.gz (+ site-v1.tar.gz.sha256, MANIFEST.txt). The SHA-256 is in the .sha256 file beside it.
- M1B working checkpoint: backups/matter-kitchen/m1b/m1b-checkpoint-1.tar.gz. M1A checkpoint: backups/matter-kitchen/m1a/. Art: backups/matter-kitchen/art/m1-ch1/.

## Next
1. Owner iPad preview of published v1.1 at https://albucur.github.io/matter-kitchen/. The staging-branch art backup (PATCH 8) was still open before this publish.
2. Milestone 2: Chapter II "The Outer Shell" script and checkride plan for approval.
