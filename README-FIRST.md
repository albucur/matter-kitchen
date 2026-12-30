# Matter Kitchen · README FIRST

**Zero-start entry point. Updated Dec 30, 2026 (ET) for v2.0.0 release candidate on `wip/v2-build` (`main` still at v1.9.0; not published).** Written for a Grok Bot on a different account that has no memory, no skills, no box files and no chat history from the account that built this. Everything you need is in this repository.

> **Current truth (Dec 30, 2026 ET):** **v2.0.0 is build-complete and QA-verified on `wip/v2-build` (NOT published to `main` yet; `main` stays at v1.9.0 until Alex says to publish).** All 10 units are built and verified: Batches I–IX plus the Finale (The Grand Batch), with relit art across all batches and the gold-label backing fix. Service-worker cache `mk-v2.0`, build label "build v2.0", 1083 files in the precache list (`install`, `activate`, `fetch` handlers intact). All 16 QA gates passed with 0 failures (counts in STATUS.md and docs/BUILD-LOG-v2.md). Store backups: `v1.11.0-m2` and `v2.0.0-rc` (`art/` untouched). Publish to `main` only when Alex gives the go-ahead.

## Read in this order

1. **README-FIRST.md** (this file)
2. **docs/WORKFLOW-RULES.md**: the standing workflow rules (non-negotiable)
3. **docs/OWNER-RULES-LEDGER.md**: every owner rule and decision, dated. The authority; if anything differs, the ledger wins.
4. **STATUS.md**: what is live, gate results, what waits on Alex
5. **docs/HANDOVER.md**: architecture, how to add the next Batch, art, the 13 QA gates with exact commands and counts, publish, backups, character references
6. **docs/MASTER-SCRIPT-AND-ART-PLAN.md**: the full curriculum, scripts, Storeroom dossiers, Bench Run specs and art briefs for all nine Batches and the Finale (including Batch VIII, Batch IX and the Finale)
7. **docs/CHARACTER-GUIDE.md** and **refs/character-kit/**: the canonical character guide and reference images
8. Skim: docs/CURRICULUM-OUTLINE.md, CHANGES.md, PATCH-LIST.md, docs/plans/V1-DECISION-LOG.md

## What it is

Matter Kitchen is a first-principles, interactive chemistry adventure for the owner's son (14). Static, offline-first HTML / CSS / JS for iPad Safari. Sister app of Build the Suit (physics, repo albucur/physics-workshop) and Keep It Alive (biology). The player (default name **Avi**, set by the player) and Cass, the colony quartermaster, are stranded at Saltmarsh Landing with rock, air, seawater, sunlight and fire. Each Batch the player derives the chemistry that lets the Matter Synthesizer make a material the colony needs. Nothing is memorised for its own sake.

- **Owner:** **Alex Bucur** ("Alex"). He approves what gets built and says when to publish. He is usage-conscious.
- **Live:** https://albucur.github.io/matter-kitchen/index.html (GitHub Pages from `main`, root, `.nojekyll`; not Vercel)
- **Repo (public):** https://github.com/albucur/matter-kitchen
- **Batch pages:** https://albucur.github.io/matter-kitchen/chapters/ch1/index.html … `ch7/index.html`

## Live inventory (v1.9.0)

| Batch | Release | Bench Files | Bench Runs | Batch Tests | Acid Test | Storeroom records | Specimen Shelf | Story panels | Painterly WebPs |
|---|---|---|---|---|---|---|---|---|---|
| I · What Is Stuff? | v1.3.0 | 5 | 5 | 5 | I · Cass Asks | 7 (+1 rink-salt Cold Case filed under IV) | 32 | 54 painted | 8 |
| II · The Outer Shell | v1.4.0 | 5 | 5 | 5 | II · Cass Asks | 5 | 32 | 50 SVG | 9 |
| III · Sticking Together | v1.5.0 | 5 | 5 | 5 | III · Cass Asks | 5 | 32 | 50 SVG | 9 |
| IV · Shape Is Everything | v1.6.0 | 5 | 5 | 5 | IV · Cass Asks | 6 | 32 | 50 SVG | 9 |
| V · Downhill | v1.7.0 | 5 | 5 | 5 | V · Cass Asks | 5 | 32 | 50 SVG | 9 |
| VI · Speed Limits | v1.8.0 | 5 | 5 | 5 | VI · Cass Asks | 5 | 32 | 50 SVG | 9 |
| VII · Acids and Bases | v1.9.0 | 5 | 5 | 5 | VII · Cass Asks | 5 | 32 | 50 SVG | 9 |

## Roadmap (remaining)

| Order | Unit | Target version | State |
|---|---|---|---|
| 1 | **Batch VIII · Electron Traffic** | v1.10.0 | Not built. The 9 relit painterly WebPs are ready on `origin/wip/m8-batch8-art` |
| 2 | **Batch IX · Long Chains & Molecules That Heal** | v1.11.0 | Not built. The 9 painterly WebPs are ready on `origin/wip/m9-batch9-art` (`assets/art/batch9/`) |
| 3 | **Finale · The Grand Batch** (The Blank Run, The Final Acid Test, Still on the Bench) | v2.0.0 | Not built. The 7 painterly WebPs are ready on `origin/wip/m10-finale-art` (`assets/art/finale/`) |

Build only when Alex says go. Publish only on Alex's command.

## Locked standing rules (short form; full text in docs/WORKFLOW-RULES.md and ledger section E)

1. **Swatch C, Apothecary Brass and Midnight Teal:** Void #060E11 · Screen #0B181E · Bench Panel #12242C · Raised #1A323D · Hairline #2B4956 · Burnished Brass #E5A93B (primary action, text #1B1203) · Go Flame Orange #F27430 (Go ring and prompts only) · Stamp Gold #E2C275 · Cass Steel Blue #5AA2E8 (Cass only) · Specimen Verdigris #4FD1B5 · Parchment #F3ECE0 · Text #ECF2F0 · Dim #99B3B8. Fonts Barlow Semi Condensed and IBM Plex Mono (vendored).
2. **Frame:** fixed 1180 × 820 iPad landscape stage, no page scroll; portrait fallback checked at 768 × 1024.
3. **16 px font floor everywhere**, including badges, axis labels, subscripts and SVG text. When a chart label would shrink, move it into a 16 px HTML key under the chart.
4. **Never crop art.** Every picture is made for its exact slot (shipped WebPs: banner, opener, closer 1280 × 720; thumbnails 960 × 720). If a visual cannot be made right, it is not used.
5. **Native Naming Bible** (THE KITCHEN, BATCHES, BENCH FILES, BENCH RUNS, BATCH TESTS, ACID TESTS, CASS ASKS, RECIPE CODE, APPARATUS, STOREROOM, SPECIMEN SHELF …). **"lesson" is banned in anything the player sees**, as are school words and aviation / physics sister-app carry-overs.
6. **Player name is dynamic:** `MK.name()`, default "Avi", set by the player. No hard-coded "Avram" in visible text, data or alt text; write `{NAME}` / `{NAME_UC}`.
7. **Characters:** ice hockey is the player's primary analogy, drums and volleyball secondary. Only the player has blue hair streaks. Never mix the characters up. Faces only from the canonical reference images.
8. **Batch Tests are never multiple choice.**
9. **Keep `assets/css/shell.css` untouched.** Batch-specific layout fixes go in that Batch's own `drawersN.js`, scoped to that Batch.
10. **Clean drawer delegation:** each new `drawersN.js` adds its own Batch tab and hands earlier tabs back to the earlier drawers, so Batch I and every earlier Batch keep working.
11. **After `python3 tools/gen_pre.py`, always check that `sw.js` still ends with all 3 event handlers** (`install`, `activate`, `fetch`) and the closing of the precache list.
12. **Backups:** keep exactly two release backups (current and previous) in your persistent store, each with SHA-256 and MANIFEST.
13. **Publish on Alex's command only**, directly to GitHub with the token in `$MATTER_KITCHEN_GITHUB_TOKEN`. Never print, write or commit the token.
14. **Check usage between milestones** and stop before the limit.
15. **Clean publish report:** what is live, what changed, the live link, an iPad checklist. No commit hashes, branch names or archive hashes unless something deviated.
16. **No secrets, ever.** Passcodes live only as SHA-256 hashes; the plaintext goes in the shell environment only.
17. Build and test on your own box. Offline only: vendored KaTeX 0.16.22 + mhchem, zero CDN calls, math delimiters \(…\) and \[…\] only.

## Fresh-box bootstrap

```bash
git clone https://github.com/albucur/matter-kitchen.git /workspace/matter-kitchen
cd /workspace/matter-kitchen
git fetch origin
node -v            # Node is needed by the data dumps; install Node 18+ if missing
bash tools/setup_box.sh   # creates /workspace/pwenv with sympy + playwright and runs: playwright install chromium
# If setup_box.sh cannot run, do it by hand:
#   python3 -m venv /workspace/pwenv
#   /workspace/pwenv/bin/python -m pip install -r tests/requirements.txt
#   /workspace/pwenv/bin/python -m playwright install --with-deps chromium
bash handover/skills/install-kit.sh   # puts the character-kit reference images in /workspace/shared-refs/character-kit/
```

Do not put the venv or clones in folders named build, dist, out, coverage or target, or in dot-caches; a box replacement wipes those.

## The 13 QA gates (run from the repo root)

Ask Alex for the Demo Mode passcode. Put it in the shell environment for the command only (`MK_DEMO_PASS`), never in a file, log or commit.

```bash
PY=/workspace/pwenv/bin/python
$PY tests/verify_answers.py                 # SymPy answer keys          expect 1559/1559
$PY tools/grep_gates.py                     # banned words, secrets      expect 0 failures
$PY tools/test_fit.py                       # iPad fit                   expect 8613/8613
$PY tools/test_contrast.py                  # WCAG AA                    expect 0 failures (426 states)
$PY tools/test_typefloor.py                 # 16 px floor                expect 0 failures (2400 states)
MK_DEMO_PASS='[YOUR_DEMO_PASSCODE]' $PY tools/test_v1.py    # Batch I + Demo + offline   expect 1763/1763
MK_DEMO_PASS='[YOUR_DEMO_PASSCODE]' $PY tools/test_m1a.py   # engine smoke               expect 397/397
$PY tools/test_ch2.py                       # Batch II                   expect 4179/4179
$PY tools/test_ch3.py                       # Batch III                  expect 4224/4224
$PY tools/test_ch4.py                       # Batch IV                   expect 4303/4303
$PY tools/test_ch5.py                       # Batch V                    expect 4250/4250
$PY tools/test_ch6.py                       # Batch VI                   expect 4300/4300
$PY tools/test_ch7.py                       # Batch VII                  expect 4309/4309
```

The browser suites take several minutes each; run long ones in the background and let them finish (a too-short timeout once cut two suites off just before the end). Look at each new screen once, in landscape and portrait.

## First session checklist (report to Alex before building anything)

1. Clone, read the files listed above, set up the box.
2. Run the 13 gates and confirm the counts. If a count differs, find out why before touching anything.
3. Confirm `origin/wip/m8-batch8-art` exists and holds the 9 Batch VIII WebPs (`git ls-tree -r --name-only origin/wip/m8-batch8-art assets/art/batch8/`).
4. Set up your own store backups: `/cursor/stores/<your-store-id>/backups/matter-kitchen/` (docs/HANDOVER.md, backups section).
5. Ask Alex for what only he knows: the Demo Mode passcode (shell only), and to add `MATTER_KITCHEN_GITHUB_TOKEN` to your vault if it is not there.
6. Report back: what you read, your gate counts, and that you are ready. **Wait for Alex's go-ahead** before building Batch VIII.

## Repo map

| Path | What |
|---|---|
| README-FIRST.md · STATUS.md · CHANGES.md · PATCH-LIST.md · README.md | Entry point and living docs |
| docs/ | WORKFLOW-RULES.md, OWNER-RULES-LEDGER.md, HANDOVER.md, MASTER-SCRIPT-AND-ART-PLAN.md, CHARACTER-GUIDE.md, CURRICULUM-OUTLINE.md, art-bluehair-audit.md, plans/ |
| index.html | THE KITCHEN (home): Batch panes, player name, DEMO MODE, build label |
| chapters/ch1 … ch7/ | One folder per Batch: landing page (index.html), Acid Test (ride.html, ride-data.js), library (chNlib.js, chN.css, chN-data.js, chN-keys.js), Bench Files f1 to f5 (index.html, story.js, toys.js, field.js) |
| deck/ · archive/ · admin/ · toys.html · checkrides.html | RECIPE CODE vault, STOREROOM (archive/records.js), Professor console, indexes |
| assets/js/ | Engine: store, name, ui, kitchen, frame, drawers.js (Batch I) … drawers7.js (Batch VII), deck, ride, save, admin, icons |
| assets/css/ | theme.css (Swatch C tokens), shell.css (shared frame; keep untouched), page styles |
| assets/art/batch1 … batch7/ | Exact-slot painterly WebPs per Batch |
| assets/art/ch1 … ch7/ | Story panels and Storeroom illustrations |
| assets/vendor/katex · assets/fonts | Offline KaTeX + mhchem, vendored fonts |
| sw.js | Service worker: cache name and precache list (tools/gen_pre.py) |
| refs/ | Canonical Avram references, model sheets, style swatch, refs/character-kit/ |
| tests/ · tools/ | SymPy gate, Playwright suites, grep gates, generators, setup / pack scripts |
| handover/ | Skills to re-install, planning documents, screenshots, older prompts |
