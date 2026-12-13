# Matter Kitchen · STATUS

Updated: Dec 13, 2026, about 2:40 PM ET · Stage: **v1.2 published on `main` (`c984491001464fcc6c119b4e1258d8fcb0e13c7e`). GitHub Pages was still serving v1.1 at the end of the live check.**

## Publish
- v1.2 is on `main`: `c984491001464fcc6c119b4e1258d8fcb0e13c7e`.
- Safety backup of the previous `main`: `backup/main-a66e96674cbbf37d4f722a06ab1bd617fcfea80a` (`a66e96674cbbf37d4f722a06ab1bd617fcfea80a`).
- Live check (Dec 13, 2026, 19:33:59–19:38:49 UTC, 25 requests about 12 seconds apart, plus a confirmation at 19:39:37 UTC): https://albucur.github.io/matter-kitchen/sw.js returned HTTP 200 and still contains `mk-v1.1` (`const CACHE = 'mk-v1.1'`), not `mk-v1.2`. https://albucur.github.io/matter-kitchen/index.html returned HTTP 200 and still contains `build v1.1`, not `build v1.2`. The GitHub Pages deployment for `c984491001464fcc6c119b4e1258d8fcb0e13c7e` was still building; the deploy step had been in progress since 19:34:06 UTC.

## ★ ALEX: OPEN QUESTIONS / WAITING ON YOU
1. Publish: v1.2 is on `main` (`c984491001464fcc6c119b4e1258d8fcb0e13c7e`). Safety backup: `backup/main-a66e96674cbbf37d4f722a06ab1bd617fcfea80a`. Live check through 19:39:37 UTC: both URLs HTTP 200, still the previous build (`mk-v1.1` / `build v1.1`). Pages deploy for this commit was still in progress.
2. Demo passcode is set (v1.2), stored only as a SHA-256 hash. Professor passcode is still not provided, so Professor mode stays locked. To enable it later: set MK_ADMIN_PASSWORD as an environment value, then run bash -lc 'tools/set_passcodes.sh' (writes SHA-256 hashes only).
3. Art notes for a later pass (accepted for v1): p19, p41, and the RIVALRY FILE thumbnail a2, where two of the three chemists look alike.
4. All judgment calls inside your approved defaults are in docs/plans/V1-DECISION-LOG.md (for example: CASS ASKS opens only after all five files; I.2's MATERIAL UNLOCKED card stays sealed until the chapter is done, as the script words it).

## ★ ALEX: PLEASE TEST ON iPAD (after publish)
0. NEW in v1.1: open any lesson STORY in landscape and portrait. Each panel plus its dialogue should fit with the header and tab bar showing and no scrolling; prev / dots / next / "n / N" sit under the image; swipe left and right also works. Check the tab icons and the navy look. If any panel is still tight on your iPad, tell me the lesson and panel number.
1. Toys by touch: slider ± buttons, the number pad on prediction boxes, unit pickers, the break-one-rule switch (SEALED SCALE, STILL & PAN, RATIO FORGE, MOLE COUNTER, BALLOON BENCH).
2. Portrait and landscape on each lesson tab (STORY · TOY · RECIPE CODE · BATCH TEST · BATCH NOTES), including deep links from All Toys.
3. CASS ASKS: splash frame rate, plan-step drag by the grip, the commit simulation, tier 4 decloaking after a perfect tier 3.
4. RECIPE CODE: LITE / DEEP switch, symbol taps, math-tool pop-ups (drag them), FILE IT after a toy win.
5. Offline: open the site once online, then switch on Airplane Mode and reopen a lesson and the checkride.
6. The 3-second long press on the build label (Professor Mode stays locked until its passcode exists).
7. NEW in v1.2: tap DEMO MODE on the hub and enter the Demo passcode; also try the magic link ?demo=<passcode>. The banner should say DEMO MODE, everything opens, nothing is saved; EXIT leaves it.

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
- Screenshots: tools/shots/v1.1/ (layout unchanged in v1.2).

## Backups
- v1.2 archive: /cursor/stores/store-02b8ad84-d50a-4012-9e06-eea62a525d7d/backups/matter-kitchen/v1.2/site-v1.2.tar.gz (+ .sha256, MANIFEST.txt); copy in /workspace/v1.2-publish/.
- v1.1 archive: /cursor/stores/store-02b8ad84-d50a-4012-9e06-eea62a525d7d/backups/matter-kitchen/v1.1/site-v1.1.tar.gz (+ .sha256, MANIFEST.txt); copy in /workspace/v1.1-publish/. Pre-redraw p52 / p53: backups/matter-kitchen/art/m1-ch1-pre-bluehair-fix/.
- v1 archive (superseded, untouched): /cursor/stores/store-02b8ad84-d50a-4012-9e06-eea62a525d7d/backups/matter-kitchen/v1/site-v1.tar.gz (+ site-v1.tar.gz.sha256, MANIFEST.txt). The SHA-256 is in the .sha256 file beside it.
- M1B working checkpoint: backups/matter-kitchen/m1b/m1b-checkpoint-1.tar.gz. M1A checkpoint: backups/matter-kitchen/m1a/. Art: backups/matter-kitchen/art/m1-ch1/.

## Next
1. Re-check https://albucur.github.io/matter-kitchen/ after the Pages deploy for `c984491001464fcc6c119b4e1258d8fcb0e13c7e` finishes (the 5-minute live check still showed v1.1). Then owner check of Demo mode. The staging-branch art backup (PATCH 8) was still open before this publish.
2. Milestone 2: Chapter II "The Outer Shell" script and checkride plan for approval.
