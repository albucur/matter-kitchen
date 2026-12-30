# Matter Kitchen · STATUS

Updated: Dec 30, 2026 ET · **v1.9.0 (Batch VII · Acids and Bases) is live on `main`** (Batches I, II, III, IV, V, VI and VII published). Zero-start handover refreshed Dec 29, 2026 ET.

## v2 build in progress (Dec 30, 2026 ET)

Alex approved finishing Batch VIII, Batch IX and the Finale. Work is on the integration branch `wip/v2-build`; tested milestones are pushed there, and nothing is published to `main` until Alex says so. Decisions and parked items: docs/BUILD-LOG-v2.md.

| Milestone | Work | State |
|---|---|---|
| M0 | Relit art for Batches I to VII, gold banner label fix, corrected handover docs | Done; all 13 QA gates match v1.9.0 |
| M1 | Batch VIII · Electron Traffic: art, framework and Bench Files VIII.1 to VIII.3 | Next |
| M2 | Batch VIII: Bench Files VIII.4 and VIII.5, remaining Bench Runs | Planned |
| M3 | Batch VIII: Acid Test VIII, Storeroom, Recipe Code, drawers8 and Batch tests | Planned |
| M4 | Batch IX · Long Chains & Molecules That Heal: art, framework and Bench Files IX.1 to IX.3 | Planned |
| M5 | Batch IX: Bench Files IX.4 and IX.5, remaining Bench Runs | Planned |
| M6 | Batch IX: Acid Test IX, Storeroom, Recipe Code, drawers9 and Batch tests | Planned |
| M7 | Finale · The Grand Batch: art and The Blank Run | Planned |
| M8 | Finale: The Final Acid Test and Still on the Bench | Planned |
| M9 | Final v2.0.0: cache and build label bumped together, full regression, offline check | Planned; publish only on Alex's command |

Release backups for the integration build: v1.9.0 baseline and v1.9.1-m0 (current store). Cache and build label remain mk-v1.9 / build v1.9 until M9.

## Live state (v1.9.0)

- **Live:** https://albucur.github.io/matter-kitchen/index.html · Batch VII: https://albucur.github.io/matter-kitchen/chapters/ch7/index.html
- Service-worker cache `mk-v1.9`, build label "build v1.9", **810** files in the precache list; `sw.js` keeps its `install`, `activate` and `fetch` handlers.
- **All 13 QA gates green, 0 failures:**

| Gate | Result |
|---|---|
| tests/verify_answers.py (SymPy) | 1559/1559 |
| tools/test_ch7.py (Batch VII) | 4309/4309 |
| tools/test_ch6.py (Batch VI) | 4300/4300 |
| tools/test_ch5.py (Batch V) | 4250/4250 |
| tools/test_ch4.py (Batch IV) | 4303/4303 |
| tools/test_ch3.py (Batch III) | 4224/4224 |
| tools/test_ch2.py (Batch II) | 4179/4179 |
| tools/test_v1.py (Batch I, Demo, offline) | 1763/1763 |
| tools/test_m1a.py (engine smoke) | 397/397 |
| tools/test_fit.py (iPad fit) | 8613/8613 |
| tools/test_contrast.py (WCAG AA) | 0 failures (426 states) |
| tools/test_typefloor.py (16 px floor) | 0 failures (2400 states) |
| tools/grep_gates.py (banned words, secrets) | 0 failures (232 shipped files) |

- **Store backups kept: exactly two, v1.8.0 and v1.9.0** (archive + .sha256 + MANIFEST.txt). The original account's store is not reachable from another account; a new bot packs its own baseline from the clone.
- **Pre-built art waiting:** remote branch `origin/wip/m8-batch8-art` holds the 9 exact-slot painterly WebPs for Batch VIII · Electron Traffic (`assets/art/batch8/`: banner, opener, closer 1280 × 720; thumb-viii1 … thumb-viii5 and thumb-acid 960 × 720), relit and with the corrected VIII.3 spark. Batch IX art (9 WebPs) is on `origin/wip/m9-batch9-art` (`assets/art/batch9/`), and Finale art (7 WebPs) is on `origin/wip/m10-finale-art` (`assets/art/finale/`). Take **only** each art folder and its manifest onto `wip/v2-build`. Do not merge the art branches and do not regenerate the art. The original `wip/m8-batch8` holds superseded dark art and is kept only as history.
- Older remote `wip/` branches (m3a, m4, m5, m6, m7) and older `backup/` branches are history; `backup/main-1a97456` is the pre-overhaul baseline.

## What v1.9.0 added (Batch VII · Acids and Bases)
- `chapters/ch7/`: Batch VII landing page, Bench Files VII.1 What Makes It Sour? (PROTON PASS · Donor and Taker), VII.2 A Ladder of Tens (DILUTION LADDER · Mild Enough), VII.3 Strong Is Not Concentrated (LAMP JARS · Four Jars), VII.4 The Shock Absorber (BUFFER BATH · Infirmary Buffer), VII.5 The Turning Point (stretch; TITRATION STAND · Unknown Sour), and Acid Test VII (Cass Asks, 30 items).
- 9 painterly WebP visuals, 50 scientific story SVG panels, 5 Storeroom records with 15 Storeroom SVGs, 10 Batch VII Recipe Code cards, and `assets/js/drawers7.js` (32 Specimen Shelf cards, the live blood-breath loop in Apparatus, seven-way Batch I–VII switch).
- QA fixes before publish: Batch VII Recipe Code card formulas had single backslashes in JSON (KaTeX errors); Acid Test VII items now use the engine's field names and Commit items carry their bar sims; long VII.x titles no longer wrap the portrait header; `sw.js` install/activate/fetch handlers and the end of the precache list restored (the offline checks had hung); the type-floor suite's truncated ending restored; Batch VII test harness pointed at Batch VII progress, records and home pane.

## What v1.8.0 added (Batch VI · Speed Limits, Dec 24, 2026 ET)
- `chapters/ch6/`: Batch VI landing page, Bench Files VI.1 Collisions (COLLISION CHAMBER · Find the Order), VI.2 The Hill (HILL AND HEAT · Cold Store), VI.3 A Shortcut Over the Hill (CATALYST RACK · Pick the Catalyst), VI.4 The Count Pushes Back (EQUILIBRIUM TANK · Balance the Tank), VI.5 Bread From Air (stretch; PLANT BOARD · Run the Plant), and Acid Test VI (Cass Asks, 30 items).
- 9 painterly WebP visuals, 50 scientific story SVG panels, 5 Storeroom records with 15 Storeroom SVGs, `drawers6.js` (32 Specimen Shelf cards and the tagged-atom tracker in Apparatus). Earlier batches' drawer tabs hand off correctly to the Batch VI drawers.
- Gates at v1.8.0: verify_answers 1308/1308 · test_ch6 4300/4300 · test_ch5 4250/4250 · test_ch4 4303/4303 · test_ch3 4224/4224 · test_ch2 4179/4179 · test_v1 1763/1763 · test_m1a 397/397 · test_fit 8148/8148 · test_contrast 0 failures (370 states) · test_typefloor 0 failures (2104 states) · grep_gates 0 failures (204 shipped files).

## Earlier releases
- v1.7.0 Batch V · Downhill · v1.6.0 Batch IV · Shape Is Everything · v1.5.0 Batch III · Sticking Together · v1.4.0 Batch II · The Outer Shell · v1.3.0 Batch I moved into the Swatch C frame. Details in CHANGES.md.
- v1 to v1.2.1 (Dec 13, 2026): Chapter I engine, one-screen story pager, Demo Mode, first zero-start handover.

## Zero-start handover refresh (Dec 29, 2026 ET)
- README-FIRST.md, STATUS.md and docs/HANDOVER.md rewritten to v1.9.0 truth; docs/WORKFLOW-RULES.md and docs/OWNER-RULES-LEDGER.md gained a dated v1.9.0 section that restates the locked rules; README.md and CHANGES.md brought up to date; handover/ONBOARDING-PROMPT.md replaced with the v1.9.0 prompt.
- Added to the repo: **docs/MASTER-SCRIPT-AND-ART-PLAN.md** (full curriculum, scripts, dossiers, Bench Run specs and art briefs for all Batches and the Finale), **docs/CHARACTER-GUIDE.md**, and **refs/character-kit/** (the canonical character kit with its reference images).
- App files unchanged by this refresh (docs and reference images only), so the cache stays `mk-v1.9`.

## ★ ALEX: OPEN QUESTIONS / WAITING ON YOU
1. Alex's iPad review of the live app (Batches I to VII). The All-In Review Report of Dec 29, 2026 assumes nothing has been reviewed yet.
2. Decided (Dec 30, 2026 ET): Alex approved building Batch VIII, Batch IX and the Finale on one integration branch, starting with the relit art. Publish only when Alex says so.
3. Professor mode: enabled since v1.3 with a hashed passcode held by Alex.

## ★ ALEX: PLEASE TEST ON iPAD (v1.9.0)
1. Hard-refresh once so `mk-v1.9` takes over; the build label should read "build v1.9".
2. Home: player name (default Avi), Batch I to VII panes, banners and thumbnails crisp and uncropped.
3. Each Batch I to VII: open one Bench File, try its Bench Run and Batch Test, open a Recipe Code card and check the formulas render.
4. Specimen Shelf and Apparatus: switch through all seven Batch tabs.
5. Acid Tests and Storeroom in landscape and portrait.
6. Demo Mode: unlock with your Demo passcode; everything opens, nothing is saved; exit.
7. Offline: open once online, turn on Airplane Mode, reopen a Batch VII Bench File.

## Next
1. Continue the v2 build with Batch VIII · Electron Traffic (v1.10.0): docs/HANDOVER.md, "How to add the next Batch".
2. Then Batch IX · Long Chains & Molecules That Heal (v1.11.0), then Finale · The Grand Batch (v2.0.0).
3. Publish only on Alex's command.
