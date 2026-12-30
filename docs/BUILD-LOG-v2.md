## RESUME HERE (v2.0.0-rc COMPLETE on `wip/v2-build` · NOT published to `main`)

- **All milestones M0–M3 and v2.0.0 release prep are COMPLETE and verified on `wip/v2-build`.**
- **Do NOT touch `main` or publish** until Alex gives explicit approval.
- **At publish time (once Alex approves):** merge/fast-forward `wip/v2-build` to `main`, push `backup/main-<sha>` and prune remote `backup/` branches to two, and deliver publish report (no commit hashes).

## M3 · Finale · The Grand Batch & v2.0.0 Release Prep — 16-Gate Verification (Dec 30, 2026 ET)

- **M3A (complete, pushed):** Finale skeleton (`chapters/ch10/`), 7 relit painterly WebPs in `assets/art/finale/`, 3 Grand Batch stories (`f1..f3`), and 30 story SVGs in `assets/art/ch10/`.
- **M3B (complete, pushed):** 3 Bench Runs (Domino Board `MK_TOY_DOMINO`, Hospital Planner `MK_TOY_HOSPITAL`, Open Frontier Bench `MK_TOY_OPEN`), 3 non-MC Batch Tests (Order of Collapse, Emergency Ledger, First Experiment Card), Final Acid Test (`ride.html` + `ride-data.js`, 30 cumulative items across all 9 Batches in 4 tiers 8/8/8/6), and SymPy checks (`tests/dump_ch10.js`, `tests/verify_ch10.py`).
- **M3C & v2.0.0 prep (complete, pushed):**
  - 4 Finale Storeroom records (`semmelweis`, `meitner`, `lk99`, `montreal`) in `archive/records.js` + 12 Storeroom SVGs in `assets/art/ch10/rec-*.svg`.
  - `assets/js/drawers10.js` (4 Specimen Shelf cards + master dependency map Apparatus, 10-way Batch I–IX + Finale switch; `assets/css/shell.css` untouched).
  - Wired Finale into `chapters.js`, `store.js`, `index.html`, `kitchen.js`, `toys.html`, `checkrides.html`, and `chapters/ch9/index.html` closer link.
  - Bumped `sw.js` cache to `mk-v2.0` and `MK_BUILD` / footer build labels to `v2.0`; ran `tools/gen_pre.py` (**1083** precached files; verified `install`, `activate`, and `fetch` handlers intact in `sw.js`).
  - Created `tools/test_finale.py` (fixed home tile selector `[data-batch="10"]`) and updated drawer tab counts from 9 to 10 in `tools/test_ch3.py`–`tools/test_ch9.py`.
  - Fixed 6 typefloor failures on `chapters/ch10/f3/index.html#toy` (`chapters/ch10/f3/toys.js`) by raising SVG `<text>` font sizes to ≥21 px with clean 2-line wrapping so all text renders ≥16 px at 1024×768, 1180×820, and 1440×900.

**All 16 QA gates passed with 0 failures:**
- `tests/verify_answers.py`: **1702/1702** (+43 SymPy checks for Finale)
- `tools/grep_gates.py`: **0 failures** (308 shipped files, 333 total incl. vendor & docs)
- `tools/test_fit.py`: **9762/9762** (+219 checks for Finale routes & drawers)
- `tools/test_contrast.py`: **0 failures (594 states)** (+36 states for Finale fresh/done)
- `tools/test_typefloor.py`: **0 failures (3240 states)** (+168 states for Finale across 4 viewports × 2 modes)
- `tools/test_v1.py`: **1763/1763**
- `tools/test_m1a.py`: **397/397**
- `tools/test_ch2.py`: **4179/4179**
- `tools/test_ch3.py`: **4224/4224**
- `tools/test_ch4.py`: **4303/4303**
- `tools/test_ch5.py`: **4250/4250**
- `tools/test_ch6.py`: **4300/4300**
- `tools/test_ch7.py`: **4309/4309**
- `tools/test_ch8.py`: **4317/4317**
- `tools/test_ch9.py`: **4325/4325**
- `tools/test_finale.py`: **1314/1314**

### Decisions, assumptions & parked items (M3 / Finale)
1. **Folder name:** Used `chapters/ch10/` (matching `chapters.js` `n: 10, roman: 'F'` and `assets/art/ch10/` for story/Storeroom SVGs), while keeping the 7 relit painterly WebPs in `assets/art/finale/`.
2. **Teaser video (parked):** No teaser video generated; intro HTML/CSS left clean with no broken media references.
3. **Drawer tab counts:** Updated `.b2-batchtabs [data-b]` assertions from 9 to 10 in `tools/test_ch3.py` through `tools/test_ch9.py`.
4. **Open Frontier Bench SVG text wrapping:** Wrapped `firstTest` lines in `chapters/ch10/f3/toys.js` at 44 chars across up to 2 lines with `font-size="21"` so every SVG text element clears the 16 px floor at 1024×768.
5. **Backups:** Packed `v2.0.0-rc` to the persistent store, verified with `sha256sum -c`, and pruned `v1.10.0-m1` so exactly two release backups remain (`v1.11.0-m2` and `v2.0.0-rc`; `art/` untouched).

## M2 · Batch IX · Long Chains & Molecules That Heal — 15-Gate Verification (Dec 30, 2026 ET)

All 15 gates passed with **0 failures**:
- `tests/verify_answers.py`: **1659/1659** (+53 SymPy checks for Batch IX)
- `tools/grep_gates.py`: **0 failures** (288 shipped files, up from 260)
- `tools/test_fit.py`: **9543/9543** (+465 checks for Batch IX routes & drawers)
- `tools/test_contrast.py`: **0 failures (558 states)** (+66 states for Batch IX fresh/done)
- `tools/test_typefloor.py`: **0 failures (3072 states)** (+336 states for Batch IX across 4 viewports × 2 modes)
- `tools/test_v1.py`: **1763/1763**
- `tools/test_m1a.py`: **397/397**
- `tools/test_ch2.py`: **4179/4179**
- `tools/test_ch3.py`: **4224/4224**
- `tools/test_ch4.py`: **4303/4303**
- `tools/test_ch5.py`: **4250/4250**
- `tools/test_ch6.py`: **4300/4300**
- `tools/test_ch7.py`: **4309/4309**
- `tools/test_ch8.py`: **4317/4317**
- `tools/test_ch9.py`: **4325/4325**

Fixes applied before final M2C sign-off:
- `chapters/ch9/ride-data.js`: closed missing `)` on `T({ id: 'x3', ... })`.
- `chapters/ch9/ride.html`: fixed kicker, locked count (`subDone(9, ...)`), and back-button label from Batch VIII copy-paste.
- `chapters/ch9/f1..f5/toys.js`: added `set` and `bad` state payloads to all `check`-based missions so `solve()` and `fail()` test hooks work cleanly.
- `tools/test_ch9.py`: fixed Batch VIII copy-paste references (`MK.ch(9)`, `MK_RIDE.ch == 9`, real-click tests for `MK_TOY_ISOMER` and `MK_TOY_EXTRACT`, Batch VIII closer link check, screenshot dir `/workspace/mk-b9-qa`).

## M1 · Batch VIII · Electron Traffic — 14-Gate Verification (Dec 30, 2026 ET)

All 14 gates passed with **0 failures**:
- `tests/verify_answers.py`: **1606/1606** (+47 SymPy checks for Batch VIII)
- `tools/grep_gates.py`: **0 failures** (260 shipped files, up from 232)
- `tools/test_fit.py`: **9078/9078** (+465 checks for Batch VIII routes & drawers)
- `tools/test_contrast.py`: **0 failures (492 states)** (+66 states for Batch VIII fresh/done)
- `tools/test_typefloor.py`: **0 failures (2736 states)** (+336 states for Batch VIII across 4 viewports × 2 modes)
- `tools/test_v1.py`: **1763/1763**
- `tools/test_m1a.py`: **397/397**
- `tools/test_ch2.py`: **4179/4179**
- `tools/test_ch3.py`: **4224/4224**
- `tools/test_ch4.py`: **4303/4303**
- `tools/test_ch5.py`: **4250/4250**
- `tools/test_ch6.py`: **4300/4300**
- `tools/test_ch7.py`: **4309/4309**
- `tools/test_ch8.py`: **4317/4317**

Fixes applied before final M1C sign-off:
- `assets/js/drawers8.js`: aligned Apparatus markup to `.mk-app-grid` / `figure.mk-app` / `.mk-app-art` (fixing 16 typefloor failures where the thumbnail SVG scaled text to 5 px) and ensured `addTab()` restores all 8 batch tabs when opening via older Batch I–VII drawers.
- `chapters/ch8/f3/toys.js`: raised `≥ 4.50 V` SVG label from `font-size="18"` to `font-size="22"` so it stays ≥ 16 px at 1024×768.
- `chapters/ch8/f2/story.js`: added `{NAME}` token in panel 1 so player-name substitution is covered in VIII.2.
- `tools/test_contrast.py`: added Batch VIII unlock calls to the `done` state setup.

## M1 · Batch VIII · Electron Traffic (target v1.10.0, Dec 30, 2026 ET)

- **M1A (complete, pushed):** Copied the 9 relit WebP visuals + `MANIFEST.md` from `origin/wip/m8-batch8-art` into `assets/art/batch8/`. Built `chapters/ch8/` skeleton (`index.html`, `ch8.css`, `ch8lib.js`, `ch8-data.js`, `ch8-keys.js`, `f1..f5/index.html`), all 5 Bench File stories (VIII.1–VIII.5, 50 panels), and 50 bespoke Swatch C scientific story SVGs (`assets/art/ch8/f1-p1.svg` .. `f5-p10.svg`). `grep_gates` 0 failures.
- **M1B (complete, pushed):** Built all 5 interactive Bench Runs (`Electron Tracker`, `Metal Ladder`, `Cell Builder`, `Plating Bath`, `Hull Bench`), all 5 non-multiple-choice Batch Tests (`Balance the Traffic`, `Ladder Detective`, `Wake the Radio`, `Plating Run`, `Refit Plan`), 10 Recipe Code cards in `assets/js/deck-data.js` (double-escaped KaTeX/mhchem verified via Node), Acid Test VIII (`ride.html`, `ride-data.js`, 30 items 8/8/8/6), `tests/dump_ch8.js`, and `tests/verify_ch8.py` wired into `tests/verify_answers.py`. `verify_answers` passed **1606/1606** (0 failed); `grep_gates` 0 failures.
- **M1C (code complete, pushed WIP — full 14-gate run & backup rotation pending):** Added 5 Storeroom records in `archive/records.js` + 15 Storeroom SVGs (`assets/art/ch8/rec-*.svg`), built `assets/js/drawers8.js` (live Standard-Potential Scale Apparatus + 32 Specimen Shelf cards, 8-way Batch I–VIII delegation, portrait 3-column shelf rule scoped to `data-spec8` with `shell.css` untouched), wired Batch VIII into `chapters.js`, `store.js`, `index.html`, and `chapters/ch7/index.html` closer link, ran `tools/gen_pre.py` (912 precached files; confirmed `install`, `activate`, `fetch` handlers intact in `sw.js`), created `tools/test_ch8.py`, and updated `test_ch3..7.py`, `test_fit.py`, `test_contrast.py`, and `test_typefloor.py` for 8 batches.

### Decisions and assumptions (M1)

1. **Hull Bench corrosion model:** Modeled sacrificial zinc blocks at 1.5 kg each (45 credits), marine paint at 120 credits, bare steel corrosion current at 0.60 A, scratched paint at 0.30 A, and intact paint at 0.09 A, giving exact Faraday lifetimes verified by SymPy: 170.8 days (1 block scratched, short of 180-day season), 341.6 days (2 blocks scratched, minimum-cost 210 cr season-safe refit), and 569.4 days (1 block intact paint).
2. **VIII.3 art consistency:** Story panel VIII.3.3 and Specimen Shelf card explicitly depict Volta's stacked zinc/copper pile throwing an electric spark across the leads, matching the corrected `thumb-viii3.webp` art.
3. **Cache and build label:** Kept `mk-v1.9` and `build v1.9` across all pages per instructions; the v2.0.0 Finale release bumps both once.
4. **Batch VII closer link:** Updated `chapters/ch7/index.html` closer link from `../ch7/index.html` to `../ch8/index.html` so Batch VII flows naturally into Batch VIII.
5. **Drawer tab counts:** Updated `.b2-batchtabs [data-b]` assertions from 7 to 8 in `tools/test_ch3.py` through `tools/test_ch7.py`.

---

# Matter Kitchen · v2 build log

Integration branch: `wip/v2-build`. Nothing on this branch is published; `main` stays at v1.9.0 until Alex says to publish. Times are ET.

## M0 · Relit art and gold label fix (Dec 30, 2026 ET)

- Created the integration branch from `main` and copied exactly the 73 files changed on `origin/wip/art-relight`: 72 images (55 WebPs and 17 Batch I JPEGs) and `docs/art-manifests/relight-audit.md`. No branch was merged. Every image keeps its filename, format and pixel dimensions.
- Added the approved gold-label backing to `assets/css/shared.css`. `assets/css/shell.css` is untouched.
- Updated the handover docs to point to the relit Batch VIII art on `origin/wip/m8-batch8-art`, Batch IX art on `origin/wip/m9-batch9-art` and Finale art on `origin/wip/m10-finale-art` (`assets/art/finale/`).

### Decisions and assumptions

1. **Cache and build label:** images were replaced at the same paths, and the service-worker cache remains `mk-v1.9` and the build label remains "build v1.9" during the integration build. The final v2.0.0 release step must bump both together (`sw.js` cache name and `MK_BUILD`) so iPads fetch the new images and CSS. `tools/gen_pre.py` was run: the precache list is unchanged at 810 files, and the install, activate and fetch handlers are all present.
2. **Label CSS used exactly as approved.** The given selector matches the gold label on every home banner for Batches I to VII in both orientations, so it was not changed. Batch VII is the lowest at 5.82:1 on the glyphs. Measuring every pixel of the whole text rectangle, including space between letters, gives a lowest value of 4.72:1, still above 4.5:1. The approved 55% backing was kept rather than darkened further.
3. **Doc updates beyond the handover file.** README-FIRST.md, README.md, STATUS.md, docs/HANDOVER.md, docs/MASTER-SCRIPT-AND-ART-PLAN.md and handover/ONBOARDING-PROMPT.md were all corrected. The owner ledger gained a dated section G with Alex's latest decisions; its earlier section F is retained as history. The old `wip/m8-batch8` branch is left on GitHub as superseded history.
4. **Copied folder includes manifests.** When later units bring in their art, each art folder's `MANIFEST.md` may come along with the WebPs so the art stays tracked.
5. **Relight audit kept as delivered, apart from one wording fix (item 10).** It is a chronological record, and its earlier sections describe earlier stages; its later sections record the pullback and the 16 additional images. The label fix it marks as not applied is now applied in M0.
6. **Finale folder name.** Finale art stays in `assets/art/finale/`; no rename to `batch10`.
7. **Milestone plan.** The milestones listed in STATUS.md are a working plan and may be adjusted as the build goes. Everything stays on one integration branch.
8. **Backups.** After M0 the store holds the v1.9.0 baseline and v1.9.1-m0, so nothing was pruned. Later milestones prune the oldest release backup after packing and verifying the new one. The separate art backups are untouched, and no remote backup branches were deleted in M0.
9. **Usage.** Alex said usage does not need checking during this run, so it was not checked.
10. **One wording change in the relight audit.** The first grep gate flagged line 178 of `docs/art-manifests/relight-audit.md`. This was a false positive: an ordinary number written as a word appeared near a credential-related word. The sentence was reworded without changing its meaning, and the gate then passed with 0 failures. The art files themselves remain identical to the art branch.
11. **QA reports.** The test runs produced the same tracked reports, so there was nothing to restore.

### Gold label contrast

Playwright at 1180 × 820 and 768 × 1024 (touch). Background pixels were read from screenshots with only the label's text colour made transparent. No label overflows, none overlaps its title, and each label has the same number of lines as before the fix (the longer labels wrap onto two lines). Art is fully shown with `object-fit: contain`.

| Batch | Lines (landscape / portrait) | Landscape: glyphs / whole text area | Portrait: glyphs / whole text area |
|---|---|---|---|
| I | 2 / 2 | 6.65:1 / 6.38:1 | 6.57:1 / 6.38:1 |
| II | 2 / 2 | 6.61:1 / 5.51:1 | 6.61:1 / 5.51:1 |
| III | 1 / 1 | 6.88:1 / 6.88:1 | 6.88:1 / 6.88:1 |
| IV | 1 / 1 | 7.74:1 / 6.81:1 | 7.74:1 / 6.81:1 |
| V | 2 / 2 | 6.76:1 / 6.58:1 | 6.83:1 / 6.58:1 |
| VI | 2 / 2 | 7.52:1 / 5.29:1 | 7.50:1 / 5.29:1 |
| VII | 2 / 2 | 5.87:1 / 4.72:1 | 5.82:1 / 4.72:1 |

### QA gates

All 13 gates match the v1.9.0 counts.

| Gate | Result |
|---|---|
| verify_answers | 1559/1559 |
| grep_gates | 0 failures (232 shipped files) |
| test_fit | 8613/8613 |
| test_contrast | 0 failures (426 states) |
| test_typefloor | 0 failures (2400 states) |
| test_v1 | 1763/1763 |
| test_m1a | 397/397 |
| test_ch2 | 4179/4179 |
| test_ch3 | 4224/4224 |
| test_ch4 | 4303/4303 |
| test_ch5 | 4250/4250 |
| test_ch6 | 4300/4300 |
| test_ch7 | 4309/4309 |

### Parked

Nothing parked in M0.
