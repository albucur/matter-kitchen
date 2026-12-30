# Matter Kitchen · STATUS

Updated: Dec 30, 2026 ET · **v2.0.0 release candidate is ready on `wip/v2-build` (NOT published to `main`)**. Live on `main` remains **v1.9.0** (Batches I–VII) until Alex gives the go-ahead to publish.

## v2.0.0 release candidate on `wip/v2-build` (Dec 30, 2026 ET · NOT PUBLISHED)

All 10 units (Batches I–IX plus Finale · The Grand Batch) are complete, wired, and verified on `wip/v2-build`. Nothing has been merged or published to `main`. Decisions, assumptions, and parked items: `docs/BUILD-LOG-v2.md`.

| Milestone | Work | State |
|---|---|---|
| M0 | Relit art for Batches I to VII (72 images), gold banner label backing in `shared.css`, corrected handover docs | Done; all 13 baseline QA gates green |
| M1 | Batch VIII · Electron Traffic: full batch, relit art, 5 Bench Runs, 5 non-MC Batch Tests, Acid Test VIII, 5 Storeroom records, `drawers8.js`, 14/14 QA gates green | Done (verify 1606, fit 9078, contrast 492, typefloor 2736, ch8 4317 — 0 failures) |
| M2 | Batch IX · Long Chains & Molecules That Heal: full batch, relit art, 5 Bench Runs, 5 non-MC Batch Tests, Acid Test IX, 5 Storeroom records, `drawers9.js`, 15/15 QA gates green | Done (verify 1659, fit 9543, contrast 558, typefloor 3072, ch9 4325 — 0 failures) |
| M3 | Finale · The Grand Batch (M3A/M3B/M3C): relit art, 3 Grand Batch stories + 30 SVGs, Domino Board / Hospital Planner / Open Frontier Bench, 3 non-MC Batch Tests, Final Acid Test (30 cumulative items across all 9 batches), 4 Storeroom records + 12 SVGs, `drawers10.js` (4 Specimen Shelf cards + master dependency map Apparatus), full wiring, `test_finale.py` | Done (all 16/16 QA gates green — 0 failures) |
| v2.0.0 prep | Service-worker cache bumped to `mk-v2.0`, `MK_BUILD` / footer labels bumped to `v2.0`, `gen_pre.py` regenerated (1083 precached files; `install`, `activate`, `fetch` handlers verified), docs updated, `v2.0.0-rc` backup packed & verified | Ready on `wip/v2-build` · **NOT published to `main`** |

### v2.0.0-rc QA gates (16/16 green, 0 failures)

| Gate | Result | Notes |
|---|---|---|
| tests/verify_answers.py (SymPy) | **1702/1702** | +43 SymPy checks for Finale (up from 1659 at Batch IX) |
| tools/grep_gates.py (banned words, secrets) | **0 failures** | 308 shipped files (333 total incl. vendor & docs) |
| tools/test_fit.py (iPad fit) | **9762/9762** | +219 checks for Finale routes & drawers (up from 9543) |
| tools/test_contrast.py (WCAG AA) | **0 failures (594 states)** | +36 states for Finale fresh/done (up from 558) |
| tools/test_typefloor.py (16 px floor) | **0 failures (3240 states)** | +168 states for Finale (up from 3072) |
| tools/test_v1.py (Batch I, Demo, offline) | **1763/1763** | Unchanged |
| tools/test_m1a.py (engine smoke) | **397/397** | Unchanged |
| tools/test_ch2.py (Batch II) | **4179/4179** | Unchanged |
| tools/test_ch3.py (Batch III) | **4224/4224** | Drawer tab count updated to 10 |
| tools/test_ch4.py (Batch IV) | **4303/4303** | Drawer tab count updated to 10 |
| tools/test_ch5.py (Batch V) | **4250/4250** | Drawer tab count updated to 10 |
| tools/test_ch6.py (Batch VI) | **4300/4300** | Drawer tab count updated to 10 |
| tools/test_ch7.py (Batch VII) | **4309/4309** | Drawer tab count updated to 10 |
| tools/test_ch8.py (Batch VIII) | **4317/4317** | Drawer tab count updated to 10 |
| tools/test_ch9.py (Batch IX) | **4325/4325** | Drawer tab count updated to 10 |
| tools/test_finale.py (Finale) | **1314/1314** | New Finale suite (unlock gate, 3 Bench Files, Final Acid Test, drawers10, Storeroom) |

- **Store backups kept (exactly two):** `v1.11.0-m2` and `v2.0.0-rc` (archive + `.sha256` + `MANIFEST.txt`; `v1.10.0-m1` pruned on rotation; `art/` untouched).
- **Service worker:** `sw.js` cache `mk-v2.0`, `MK_BUILD` `v2.0`, **1083** precached files, `install` / `activate` / `fetch` handlers verified intact. `assets/css/shell.css` untouched.

## Live state on `main` (v1.9.0 — unchanged until publish approval)

- **Live:** https://albucur.github.io/matter-kitchen/index.html (Batches I–VII, cache `mk-v1.9`, 810 precached files, 13/13 gates green).
- **Publish gate:** Do NOT merge or push to `main` until Alex says so. At publish time, also push `backup/main-<sha>` and prune remote backup branches to two.

## ★ ALEX: OPEN QUESTIONS / WAITING ON YOU
1. Go-ahead to publish `wip/v2-build` (v2.0.0) to `main`.
2. Alex's iPad review (can be done right after v2.0.0 goes live, or against v1.9.0 first).
3. Teaser video (optional): parked during the v2 build (no video generated; intro HTML/CSS left clean with no broken references). Let us know if you want one generated later.
4. Professor mode: enabled since v1.3 with a hashed passcode held by Alex.

## ★ ALEX: PLEASE TEST ON iPAD (once v2.0.0 is published)
1. Hard-refresh once so `mk-v2.0` takes over; the build label should read "build v2.0".
2. Home: player name (default Avi), Batches I–IX + Finale panes, relit banners and thumbnails crisp and uncropped, gold labels readable.
3. Batches VIII, IX, and Finale: open a Bench File, try its Bench Run and non-MC Batch Test, open a Recipe Code card and verify KaTeX formulas.
4. Specimen Shelf and Apparatus: switch through all 10 tabs (Batches I–IX + Finale).
5. Final Acid Test (30 cumulative items across all 9 Batches) and Storeroom in landscape and portrait.
6. Demo Mode: unlock with your Demo passcode; everything opens (including Finale), nothing is saved; exit.
7. Offline: open once online, turn on Airplane Mode, reopen a Finale Bench File.
