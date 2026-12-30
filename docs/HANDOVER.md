# Matter Kitchen · HANDOVER (zero start)

**Updated Dec 30, 2026 (ET) for v2.0.0-rc on `wip/v2-build` (`main` stays at v1.9.0 until Alex says to publish).** For a Grok Bot on a different account with no memory, no skills, no box files and no history. Start with README-FIRST.md, then docs/WORKFLOW-RULES.md, docs/OWNER-RULES-LEDGER.md and STATUS.md, then this file. Where older documents in this repo (handover/, docs/plans/, older sections of CHANGES.md) describe v1.2, the navy theme, cropping art sheets or a cloud-agent publish step, **this file and the ledger's newest sections win**.

## Contents
1. Current state · 2. Links, people, identity · 3. Rules that matter most · 4. Repo layout · 5. Architecture · 6. Anatomy of a Batch · 7. How to add the next Batch (Batch VIII) · 8. Art · 9. Character references · 10. Fresh-box setup and the 13 QA gates · 11. Release, publish and backups · 12. Passcodes and secrets · 13. Roadmap · 14. Glossary · Appendix: historical handover notes (v1.2.1)

## 1. Current state

- **v2.0.0-rc is complete and verified on `wip/v2-build` (NOT published to `main` yet; `main` remains at v1.9.0 until Alex approves publish):** All 10 units (Batches I–IX + Finale · The Grand Batch) are built with relit art and the gold-label backing fix. Cache `mk-v2.0`, label "build v2.0", 1083 precached files (`install`, `activate`, `fetch` handlers intact). All 16 QA gates pass with 0 failures (counts in STATUS.md and docs/BUILD-LOG-v2.md). Store backups: `v1.11.0-m2` and `v2.0.0-rc`.
- **Next: Batch VIII · Electron Traffic (v1.10.0).** The 9 exact-slot painterly WebPs are already on the remote branch `origin/wip/m8-batch8-art` under `assets/art/batch8/`, relit and with the corrected VIII.3 spark. **Do not regenerate them.** Batch IX art is on `origin/wip/m9-batch9-art` (`assets/art/batch9/`) and Finale art is on `origin/wip/m10-finale-art` (`assets/art/finale/`).
- Then Batch IX · Long Chains & Molecules That Heal (v1.11.0) and Finale · The Grand Batch (v2.0.0).
- Full scripts and art briefs: **docs/MASTER-SCRIPT-AND-ART-PLAN.md**.

## 2. Links, people, identity

- Repo (public): https://github.com/albucur/matter-kitchen · Live: https://albucur.github.io/matter-kitchen/index.html (GitHub Pages from `main`, root, `.nojekyll`; not Vercel). Batch pages: `/chapters/chN/index.html`.
- **Owner: Alex Bucur.** He decides what gets built and when it is published. Usage-conscious: no wasteful reruns, progress notes only at real milestones (every 10 to 20 minutes at most). Times in America/New_York (ET).
- **Learner:** Alex's son, about 14. In the app he is the player, default name **Avi**, which the player can change. Never hard-code "Avram" in anything the player sees.
- Git identity for every commit: `albucur <albucur@users.noreply.github.com>`.
- Push: `GIT_TERMINAL_PROMPT=0 git push "https://x-access-token:${MATTER_KITCHEN_GITHUB_TOKEN}@github.com/albucur/matter-kitchen.git" <branch>`. The token lives only in the environment variable. Never print it, write it to a file, or put it in a remote URL saved in `.git/config`.

## 3. Rules that matter most

Full text: docs/WORKFLOW-RULES.md and docs/OWNER-RULES-LEDGER.md (authority). The locked list:

1. Swatch C, Apothecary Brass and Midnight Teal (hexes in README-FIRST.md and ledger section E).
2. Fixed 1180 × 820 landscape frame, no page scroll; portrait fallback checked at 768 × 1024.
3. 16 px font floor everywhere (tools/test_typefloor.py). Chart labels that would shrink go into a 16 px HTML key under the chart.
4. Never crop art; exact-slot images only (banner, opener, closer 1280 × 720; thumbnails 960 × 720 as shipped).
5. Native Naming Bible; "lesson" banned in player-facing text; no school words; no aviation / physics carry-overs; no hard-coded "Avram".
6. Player name dynamic: `MK.name()`, default "Avi".
7. Ice hockey is the primary analogy; drums and volleyball secondary. Only the player has blue hair streaks; never mix characters up (docs/CHARACTER-GUIDE.md).
8. Batch Tests are never multiple choice.
9. Keep `assets/css/shell.css` untouched; scope Batch-specific layout fixes to that Batch's `drawersN.js`.
10. Clean `drawersN.js` delegation: the new file adds its own Batch tab to Apparatus and Specimen Shelf and passes earlier tabs to the previous drawers, so Batch I and all earlier Batches keep working.
11. After `python3 tools/gen_pre.py`, check `sw.js` still has all 3 event handlers (`install`, `activate`, `fetch`) after `/*PRE-END*/`.
12. Keep exactly two release backups in your persistent store.
13. Publish on Alex's command only.
14. Check usage between milestones; stop before the limit.
15. Clean publish report without commit hashes.
16. No secrets in any file.

## 4. Repo layout

| Path | What |
|---|---|
| README-FIRST.md, STATUS.md, CHANGES.md, PATCH-LIST.md, README.md | Entry point and living docs |
| docs/ | WORKFLOW-RULES.md, OWNER-RULES-LEDGER.md, HANDOVER.md, MASTER-SCRIPT-AND-ART-PLAN.md, CHARACTER-GUIDE.md, CURRICULUM-OUTLINE.md, art-bluehair-audit.md, plans/ (M0 proposal, Batch I script and plan, V1 decision log) |
| index.html | THE KITCHEN home: Batch panes, player name, DEMO MODE, build label |
| chapters/ch1/ … chapters/ch7/ | One folder per live Batch (see section 6) |
| deck/, archive/, admin/, toys.html, checkrides.html | RECIPE CODE vault, STOREROOM (`archive/records.js`), Professor console, indexes |
| assets/js/ | store.js (save model, `MK_BUILD`), name.js (`MK.name()`), ui.js, kitchen.js, frame.js, drawers.js (Batch I) … drawers7.js (Batch VII), deck*.js, ride*.js, save*.js, admin*.js, icons.js, math.js, units.js, chapters.js (Batch table: set `built:true` when a Batch ships) |
| assets/css/ | theme.css (Swatch C tokens), **shell.css (shared frame; do not edit)**, shared and page styles |
| assets/art/batchN/ | Painterly WebPs: banner, opener, closer, thumb-…1 to 5, thumb-acid |
| assets/art/chN/ | Story panels (`fK-pN.svg`; Batch I uses painted JPGs) and Storeroom art (`rec-*`) |
| assets/vendor/katex/, assets/fonts/ | Offline KaTeX 0.16.22 + mhchem and fonts |
| sw.js | Service worker, cache name, precache list between `/*PRE-START*/` and `/*PRE-END*/` |
| refs/ | refs/avram-arena-drums.png, refs/avram-bunk-stretch.png (canonical player refs), model sheets, style swatch, **refs/character-kit/** |
| tests/ | verify_answers.py + verify_ch2 … verify_ch7.py, dump_chN.js, constants.json, answer-keys/ |
| tools/ | Playwright suites (test_fit, test_contrast, test_typefloor, test_v1, test_m1a, test_ch2 … test_ch7), grep_gates.py, visible_strings.py, gen_pre.py, setup_box.sh, run_all_gates.sh (older subset), pack_release.sh, verify_archive.sh, set_passcodes.sh |
| handover/ | Skills to re-install, planning documents, screenshots, older prompts. Not served by the app |

## 5. Architecture

- **100 % static, no build step.** Plain HTML with script tags.
- **Frame:** Swatch C frame (theme.css + shell.css): 64 px top bar, art column, scrolling text column, 64 px Bench Instructions bar with the Go ring; portrait fallback stacks them.
- **Service worker:** stale-while-revalidate for same-origin GETs. On every release that changes served files, bump `const CACHE = 'mk-vX.Y'` in sw.js and `MK_BUILD` in assets/js/store.js together (v1.9.0 uses `mk-v1.9` / `v1.9`), run `python3 tools/gen_pre.py`, then **check the tail of sw.js**: the `install`, `activate` and `fetch` handlers must all still be there. In v1.9.0 a bad regeneration dropped them and the offline checks hung.
- **Save model:** localStorage `mk.v1`; UI prefs `mk.ui.v1`; `REQ` in store.js lists the Bench Files each Batch needs. Writes are refused in Professor or Demo mode.
- **Math:** assets/js/math.js, vendored KaTeX + mhchem, delimiters \(…\) and \[…\] only, \ce{} for equations. In JSON data files every backslash must be doubled; in v1.9.0 single backslashes in Batch VII Recipe Code cards broke KaTeX.
- **Drawers:** Apparatus and Specimen Shelf are drawers. `drawers.js` holds Batch I; each later `drawersN.js` wraps `window.MKDrawers`, adds its Batch tab and delegates the other tabs to the previous module. Load order on pages matters; keep it.
- **Modes:** Demo Mode (hub button or `?demo=` link, stripped at once) and Professor Mode, both gated by SHA-256 hashes in assets/js/admin.js.

## 6. Anatomy of a Batch

Each Batch N (folder `chapters/chN/`) has:
- **Landing page** `index.html`: banner, opener, 5 Bench File tiles with thumbnails, Acid Test tile, Storeroom records, closer.
- **5 Bench Files** `f1/` … `f5/`, each with tabs STORY · BENCH RUN (toys.js) · RECIPE CODE · BATCH TEST (field.js) · BATCH NOTES. Story: 10 panels per Bench File in Batches II to VII (50 scientific SVG panels per Batch); Batch I has 54 painted panels.
- **5 Bench Runs**, interactive, failable, with orders, par and stars.
- **5 Batch Tests**, never multiple choice.
- **Acid Test N · Cass Asks**: `ride.html` + `ride-data.js`, 30 items in 4 tiers. Items must use the engine's field names (in v1.9.0 Acid Test VII items used a wrong schema and Commit items lacked their bar sims).
- **Storeroom**: 5 records per Batch (Batch I: 7, plus the rink-salt Cold Case filed under Batch IV), in `archive/records.js`, with 15 SVGs (thumb + 2 panels each).
- **Recipe Code cards** in `assets/js/deck-data.js`.
- **Apparatus and Specimen Shelf**: `assets/js/drawersN.js`, 32 Specimen Shelf cards per Batch, one live Apparatus diagram.
- **Art**: 9 painterly WebPs in `assets/art/batchN/` (Batch I has 8).
- **Batch table** entry in `assets/js/chapters.js` with `built:true`.

## 7. How to add the next Batch (Batch VIII · Electron Traffic, v1.10.0)

Only after Alex says go.
1. **Work on the integration branch** `wip/v2-build`, cut from `main` at v1.9.0 (otherwise branch from current `main`). Use `origin/wip/m8-batch8-art`: the relit art, with the corrected VIII.3 spark. The original `origin/wip/m8-batch8` holds the superseded dark art; it was cut from the v1.7.0 line and lacks Batches VI and VII. Do **not** merge either art branch. Copy only the art and its manifest:
   `git checkout origin/wip/m8-batch8-art -- assets/art/batch8/`
   Confirm 9 files: banner, opener, closer (1280 × 720), thumb-viii1 … thumb-viii5, thumb-acid (960 × 720).
2. **Read the spec**: docs/MASTER-SCRIPT-AND-ART-PLAN.md, Batch VIII in Section 3 (Bench Files VIII.1 Follow the Electron, VIII.2 Who Wants Them More?, VIII.3 The Pile, VIII.4 Running It Backwards, VIII.5 The Sacrificial Shield; Acid Test VIII), Section 4 (Storeroom dossiers), Section 5 (Bench Runs: Electron Tracker, Metal Ladder, Cell Builder, Plating Bath, Hull Bench; Apparatus: standard-potential scale), Section 6 (art manifest).
3. **Use Batch VII as the template**: copy the structure of `chapters/ch7/` to `chapters/ch8/`, `drawers7.js` to `drawers8.js` (eight-way Batch I–VIII switch, delegation intact), and follow how Batch VII was wired into index.html, chapters.js, deck-data.js, archive/records.js, toys.html, checkrides.html and the page script lists.
4. **Scientific SVGs**: 50 story panels and 15 Storeroom SVGs in `assets/art/ch8/`, labelled in live text, 16 px floor.
5. **Wire the home pane** for Batch VIII and bump cache and label to `mk-v1.10` / `v1.10` at release.
6. **Tests**: add `tests/verify_ch8.py` into verify_answers.py, `tests/dump_ch8.js`, `tools/test_ch8.py` (copy test_ch7.py and point every path, progress key, record and home pane at Batch VIII), and extend test_fit, test_contrast and test_typefloor to the ch8 routes and drawer states. Update build-label expectations in the regression suites.
7. **Run all gates** (14 once test_ch8 exists), look at every new screen in landscape and portrait, fix, rerun.
8. Update living docs, pack the release backup, rotate to two backups, push the work branch, and publish to `main` only on Alex's command.

## 8. Art

- **Current canon (since v1.3):** Swatch C mood, painterly and real, nothing cartoonish. Every image is made for its exact slot at its exact size. **Never crop, never slice sheets, never stretch.** No text inside images. If a visual cannot be made right, it is not used.
- Story panels and Storeroom illustrations in Batches II to VII are scientific SVGs; banners, openers, closers and thumbnails are painterly WebPs.
- Molecules and structures are drawn by code (image generators get bonds and angles wrong).
- Characters only from the canonical references (section 9). Only the player has blue hair streaks. Historical figures use historical model sheets only.
- All remaining painterly art is done. Copy only each unit's art folder (its WebPs and `MANIFEST.md`); do not merge the art branches and do not regenerate the art.
  - Batch VIII: 9 WebPs on `origin/wip/m8-batch8-art` (`assets/art/batch8/`), relit; VIII.3 shows the pile making an electric spark, not lighting a lamp.
  - Batch IX: 9 WebPs on `origin/wip/m9-batch9-art` (`assets/art/batch9/`).
  - Finale: 7 WebPs on `origin/wip/m10-finale-art` (`assets/art/finale/`).
- The older "crop sheets" pipeline in the appendix is history from v1; do not use it.

## 9. Character references

- **Guide:** docs/CHARACTER-GUIDE.md.
- **Kit in the repo:** refs/character-kit/ (README.md, avram/canonical/, yohan/canonical/, both/). The two canonical player images are also at refs/avram-arena-drums.png and refs/avram-bunk-stretch.png.
- **Model sheets:** refs/model-sheet-avram.jpg, model-sheet-cass.jpg, model-sheet-mo-cubey.jpg, model-sheet-hist-a.jpg, model-sheet-hist-b.jpg.
- **Skill copy:** handover/skills/kids-character-kit/ (SKILL.md + refs). `bash handover/skills/install-kit.sh` installs the kit into /workspace/shared-refs/character-kit/ where the skill expects it.
- Key rules: ice hockey first, then drums and volleyball; only the player (Avi) has blue hair streaks; never mix the characters up; never draw a face from words.

## 10. Fresh-box setup and the 13 QA gates

```bash
git clone https://github.com/albucur/matter-kitchen.git /workspace/matter-kitchen
cd /workspace/matter-kitchen && git fetch origin
node -v                                   # install Node 18+ if missing
bash tools/setup_box.sh                   # /workspace/pwenv: sympy + playwright; playwright install chromium
bash handover/skills/install-kit.sh
```
Manual setup if needed: `python3 -m venv /workspace/pwenv && /workspace/pwenv/bin/python -m pip install -r tests/requirements.txt && /workspace/pwenv/bin/python -m playwright install --with-deps chromium`.

Run from the repo root. Ask Alex for the Demo Mode passcode and pass it only as `MK_DEMO_PASS` in the shell environment.

| # | Command | Expected for v1.9.0 |
|---|---|---|
| 1 | `/workspace/pwenv/bin/python tests/verify_answers.py` | 1559 passed, 0 failed |
| 2 | `/workspace/pwenv/bin/python tools/grep_gates.py` | 0 failures (232 shipped files) |
| 3 | `/workspace/pwenv/bin/python tools/test_fit.py` | 8613 passed, 0 failed |
| 4 | `/workspace/pwenv/bin/python tools/test_contrast.py` | 0 failures (426 states) |
| 5 | `/workspace/pwenv/bin/python tools/test_typefloor.py` | 0 failures (2400 states) |
| 6 | `MK_DEMO_PASS='[YOUR_DEMO_PASSCODE]' /workspace/pwenv/bin/python tools/test_v1.py` | 1763 passed, 0 failed |
| 7 | `MK_DEMO_PASS='[YOUR_DEMO_PASSCODE]' /workspace/pwenv/bin/python tools/test_m1a.py` | 397 passed, 0 failed |
| 8 | `/workspace/pwenv/bin/python tools/test_ch2.py` | 4179 passed, 0 failed |
| 9 | `/workspace/pwenv/bin/python tools/test_ch3.py` | 4224 passed, 0 failed |
| 10 | `/workspace/pwenv/bin/python tools/test_ch4.py` | 4303 passed, 0 failed |
| 11 | `/workspace/pwenv/bin/python tools/test_ch5.py` | 4250 passed, 0 failed |
| 12 | `/workspace/pwenv/bin/python tools/test_ch6.py` | 4300 passed, 0 failed |
| 13 | `/workspace/pwenv/bin/python tools/test_ch7.py` | 4309 passed, 0 failed |

Each suite writes a report beside it (`tools/*-report.txt`, `tests/verify_answers-report.txt`) and screenshots to tools/shots/ (git-ignored). Suites can run in parallel waves, but give each one enough time to finish. `tools/run_all_gates.sh` is an older runner that covers only part of the list; run the 13 commands above.

## 11. Release, publish and backups

1. All gates green; docs current; cache and label bumped together; `gen_pre.py` run and the 3 sw.js handlers checked.
2. **Pack a backup** into your own store: `bash tools/pack_release.sh <version> "<what is in it>" /cursor/stores/<your-store-id>/backups/matter-kitchen/v<version>` gives `site-v<version>.tar.gz`, `.sha256`, `MANIFEST.txt`. Verify with `sha256sum -c`.
3. **Rotate:** keep exactly two release backups (current and previous). The previous account kept v1.8.0 and v1.9.0; those live in its own store, which you cannot reach, so pack your own baseline of v1.9.0 first.
4. **Publish only when Alex says so.** Merge the finished work branch into `main`, commit as `albucur <albucur@users.noreply.github.com>`, no force push, and push `main` with the token command in section 2. Push work-in-progress to `wip/` branches as you go so nothing is lost.
5. Poll the live URL until it returns HTTP 200 and sw.js shows the new cache name; check the Batch page.
6. **Report cleanly:** what is live, what changed, live links, an iPad checklist. No commit hashes unless something deviated.

## 12. Passcodes and secrets

- Passcodes are stored only as SHA-256 hashes in assets/js/admin.js. The plaintext is never in any file, PDF, log, commit or message.
- The Demo Mode passcode is known only to Alex. Ask him; use it only as `MK_DEMO_PASS` in the shell.
- `tools/grep_gates.py` fails on secret-looking tokens and on a plaintext passcode in a passcode context.
- The GitHub token is only `$MATTER_KITCHEN_GITHUB_TOKEN` in the environment.

## 13. Roadmap

| Unit | Version | State |
|---|---|---|
| Batches I to VII | v1.3.0 to v1.9.0 | Live |
| Batch VIII · Electron Traffic | v1.10.0 | Next; 9 relit WebPs ready on `origin/wip/m8-batch8-art` |
| Batch IX · Long Chains & Molecules That Heal | v1.11.0 | Code not started; 9 WebPs ready on `origin/wip/m9-batch9-art` |
| Finale · The Grand Batch | v2.0.0 | Code not started; 7 WebPs ready on `origin/wip/m10-finale-art` (`assets/art/finale/`) |

## 14. Glossary

THE KITCHEN: home · BATCH: a chapter · BENCH FILE: a unit inside a Batch · BENCH RUN: the interactive experiment (its goals are ORDERS) · BATCH TEST: short non-multiple-choice task · ACID TEST · CASS ASKS: the Batch exam (tiers Kitchen Bench, Foundry, Refinery, Kiln / Reactor) · RECIPE CODE: rules and equations cards (Lite / Deep Code) · APPARATUS: live diagrams drawer · SPECIMEN SHELF: molecules, substances, glassware drawer · STOREROOM, COLD CASES: records · MATERIAL UNLOCKED: the reward card · FINALE · THE GRAND BATCH: The Blank Run, The Final Acid Test, Still on the Bench · Saltmarsh Landing: the colony · Cubey: hidden salt crystal.

---

# Appendix: historical handover notes (v1.2.1 and v1.3 notes, kept for reference)

The text below is the previous handover. It describes the v1.2 era (Chapter I only, navy theme, sheet cropping, cloud-agent publishing). Use it only for background.

# Matter Kitchen · HANDOVER (zero start)

## v1.3 work in progress (Dec 24, 2026 ET): frame and THE KITCHEN

Done: rules and docs; Batch table (nine Batches and the Grand Batch); Swatch C tokens and local fonts; framed home (index.html, assets/js/kitchen.js); name, pop-up, back trail, toast, sound and units modules; 16 px floor on every page; wording gates.

Open: move Batch I pages into the frame (MKUI, MK.backTrail, assets/css/shell.css are ready; shell class is .mk-frame, the Bench Run stage keeps .mk-stage); exact-slot art (Batch banners, opening and closing art); Professor mode hash (still empty); Demo checks need MK_DEMO_PASS in the environment; store backup; push and publish. Nothing in v1.3 is committed to GitHub yet.

Rewritten Dec 13, 2026 (ET) for release v1.2.1 (docs release on top of the live v1.2 app). For a Grok Bot on a different account with no memory, no skills, no box files and no history. Start with README-FIRST.md, then docs/WORKFLOW-RULES.md (the rules are non-negotiable), then this file.

## Contents
1. The project · 2. Links and people · 3. Rules (pointer) · 4. Repo layout · 5. Architecture · 6. Lesson anatomy (lessons, toys, Batch Tests, RECIPE CODE, STOREROOM, CASS ASKS) · 7. How to add Chapter II (per-chapter recipe) · 8. Art pipeline · 9. Test suite, exact commands, expected counts · 10. Pack and publish (with the cloud-agent prompt template) · 11. Backups: where they are and how to recreate yours · 12. Passcodes · 13. Box-only material now in the repo, and what was left out · 14. Glossary · 15. Roadmap

## 1. The project

- **What:** Matter Kitchen, a complete first-principles chemistry course dressed as a survival adventure, for one learner, **Avram (14)**. Static, offline-first HTML / CSS / JS for iPad Safari. Sister of Build the Suit (physics; repo albucur/physics-workshop; patterns only, never reuse its physics content or art) and Keep It Alive (biology).
- **Owner:** **Alex Bucur** ("Alex"). He approves every plan before content and every release before it goes live. He is usage-conscious: no wasteful reruns, no chatter. (The brief and M0 proposal say "Gerry Hendley": a placeholder. Never use it in the app; the grep gate enforces this.)
- **Learner:** Avram, 14, an avid reader, very computer literate, allergic to condescension, lectures and rote. Personal tie-ins: ICE HOCKEY is the principal analogy source (target: at least one hockey beat per lesson); volleyball and drums are secondary (1 to 2 per chapter); video games stay in. Brand names are never used in the app.
- **Story:** Avram and Cass (colony quartermaster and examiner, about 17, speaker tag v, "as in catalyst") are stranded at Saltmarsh Landing with rock, air, seawater, sunlight and fire. The Matter Synthesizer unlocks one material per chapter (MATERIAL UNLOCKED card). Cast: Avram (a, blue hair, canon), Cass (v), Mo Larr (intern, f, lanky, oversized white lab coat, never mocked cruelly), Lavoisier's hologram (ghost guide, g, enters in IV.5; Dorothy Hodgkin stars in IX), the Synthesizer console (n), troublemakers Baron Rust, Flashpoint, Count Equilibrium, The Sludge, and Cubey the hidden salt crystal (one per chapter).
- **Curriculum:** 9 chapters plus a Finale, 5 lessons ("files") each with one STRETCH; unlocks: I clean water and salt · II the Element Map · III glass · IV soap · V iron and steel · VI ammonia and fertiliser · VII batteries · VIII polymers and fibres · IX medicine · Finale (KILL ONE RULE, ALL-UP SYNTHESIS, UNFINISHED BLUEPRINTS). Full chapter map: handover/plans/md-exports/matter-kitchen-m0-proposal.md (and docs/plans/m0-proposal.docx).
- **Approved M0 decisions** (all 16 defaults, Dec 13, 2026): ledger section B.

## 2. Links and people

- Repo (public): https://github.com/albucur/matter-kitchen · Live: https://albucur.github.io/matter-kitchen/index.html (GitHub Pages from main, root, `.nojekyll`; NOT Vercel)
- Sister app for patterns: https://github.com/albucur/physics-workshop (Build the Suit; the two Avram canonicals originally came from there)
- Navy theme reference (Lyceum app, Alex's choice): https://pearl-aurora-eagle-umbra.grok.me/
- Git identity for commits: `albucur <albucur@users.noreply.github.com>`. No other email addresses anywhere.
- The original account's store (not reachable from yours): `/cursor/stores/store-02b8ad84-d50a-4012-9e06-eea62a525d7d/backups/matter-kitchen/`. See section 11.

## 3. Rules

docs/WORKFLOW-RULES.md (read it now; it is also boxed at the top of README-FIRST.md) and docs/OWNER-RULES-LEDGER.md (the authority). Highlights you must not forget: build and test on your own box only; the cloud agent only publishes verified archives; conservative milestones; backups with SHA-256; living docs updated every milestone; no secrets, passcodes only as hashes; clean publish reporting; pings only at real milestones; content guardrails (offline KaTeX, no multiple choice, BONUS: label only, chemical safety, no rote); only Avram has blue hair; one-screen story panels; navy theme; hockey first.

## 4. Repo layout

| Path | What |
|---|---|
| index.html | Hub ("THE KITCHEN"): colony status board, chapter tiles, ALL TOYS / RECIPE CODE / checkride buttons, save / restore, DEMO MODE button, build label (3 second long press = Professor mode) |
| toys.html · checkrides.html | Index pages for all toys and Batch Tests, and all CASS ASKS checkrides |
| deck/index.html | RECIPE CODE vault page (cards from assets/js/deck-data.js) |
| archive/ (index.html, record.html, records.js) | STOREROOM: 8 Chapter I records and the unlock map |
| admin/index.html | Professor console |
| chapters/ch1/ | Chapter I. index.html = picker (lesson tiles, MATERIAL UNLOCKED card, CASS ASKS tile, STOREROOM thumbnails); ride.html + ride-data.js = CASS ASKS (30 items); ch1lib.js (library MKCH) + ch1.css + ch1-keys.js (answer keys); f1 to f5 = lessons (index.html, story.js, toys.js, field.js) |
| assets/js/ | Engine: store.js (save model), admin.js (Professor / Demo, hashes), admin-console.js, prof-answers.js (SHOW ANSWERS + PLUG THEM IN), chapters.js (chapter table), deck.js / deck-data.js / decktab.js (RECIPE CODE), ride.js / ride-config.js / ride-splash.js (CASS ASKS), save.js / savepanel.js (save code), intro.js, math.js (KaTeX helper), icons.js (inline SVG icons) |
| assets/css/ | shared.css (navy theme variables at the top), deck.css, ride.css, admin.css, intro.css |
| assets/art/ch1/ | p1 to p54.jpg story panels, a1 to a8.jpg STOREROOM thumbnails (576x432 JPEG q80) |
| assets/art/cast/ | 16 cast portraits (about 480 px wide) |
| assets/vendor/katex/ | KaTeX 0.16.22 + mhchem, local only |
| sw.js | Service Worker: `const CACHE = 'mk-vX.Y` and the precache list between `/*PRE-START*/` and `/*PRE-END*/` (178 entries; regenerate with `python3 tools/gen_pre.py`) |
| refs/ | avram-arena-drums.png, avram-bunk-stretch.png (canonical Avram), model-sheet-avram / cass / mo-cubey / hist-a / hist-b .jpg, style-swatch-forge-kitchen.png. Never delete. |
| tests/ | verify_answers.py (SymPy gate), dump_ch1.js (node dumps the shipped data), constants.json (pinned constants), answer-keys/ch1.json, requirements.txt, verify_answers-report.txt |
| tools/ | test_v1.py, test_fit.py, test_contrast.py, test_m1a.py, smoke_v1.py, grep_gates.py, gen_pre.py, set_passcodes.sh, setup_box.sh, run_all_gates.sh, pack_release.sh, verify_archive.sh; gen/ (gen_ch1_story.py, gen_ch1_pages.py, gen_ch1_hubpages.py); math/ch1_check.py (script math check, folded into the gate); docgen/ (Word review document builder: lib.py, build_ch1_doc.py); crop_ch1.py, crop_sheet.py, gen_pre.py (art and precache tools); prompts-ch1/ (all Chapter I art prompts, panel map, overrides); prompts-swatch/ (style swatch prompt); sheets/ (raw 2x2 art sheets, contact sheets, alternates, rerolls, ch1-ART-REVIEW.md); dev/engine-demo.html (dev fixture, not shipped) |
| docs/ | WORKFLOW-RULES.md, OWNER-RULES-LEDGER.md, HANDOVER.md, art-bluehair-audit.md, plans/ (ch1-script.md, ch1-checkride-plan.md, V1-DECISION-LOG.md, m0-proposal.docx) |
| handover/ | skills/ (kids-character-kit with refs, alex-mentor-voice), plans/ (the original brief, Chapter I script and plan .docx, M0 generator, Markdown exports), screenshots/ (4 representative), PUBLISH-PROMPT-TEMPLATE.md, ONBOARDING-PROMPT.md. Never served by the app and not in the precache list. |
| MANIFEST.txt | Written by tools/pack_release.sh: SHA-256 of every file in the release |

## 5. Architecture

- **100 % static, no build step.** Nothing is compiled; pages are HTML with ordinary script tags; generators in tools/gen/ write some pages and data files (never hand-edit generated output; see section 6).
- **Service Worker** `sw.js`: cache `mk-vX.Y`, precache list PRE, stale-while-revalidate. The visible build label `MK_BUILD` (in assets/js/store.js, shows "build vX.Y") and the cache name are bumped together on **every release that changes anything the app serves**. After changing or adding any shipped file, run `python3 tools/gen_pre.py`. Visitors see the old version once, then the update. The old cache is deleted on activate. (v1.2.1 changed no served file, so cache and label stay at v1.2.)
- **Save model:** localStorage key `mk.v1` (per chapter: subs, toy stars, ft stars, ex, ride); UI prefs `mk.ui.v1`; LITE / DEEP CODE `mk.scmode`. Save code format `MK1.<base64url JSON>.<6-hex CRC-32>`. `REQ` in store.js lists the lessons each chapter needs (add a chapter's lessons there when built). Writes are refused in Professor or Demo mode.
- **Lessons** open in any order. Tabs: STORY · TOY · RECIPE CODE · Batch Test · BATCH NOTES, each with an inline SVG icon (assets/js/icons.js, injected by decktab.js); deep links `#story`, `#story/5`, `#toy`, `#code`, `#field`, `#log`; `?from=` return links.
- **Story pager (v1.1):** chapters/ch1/ch1lib.js `renderStory` and the pager CSS at the end of ch1.css. One panel per screen: image left (about 58 % wide, sized from the visible height, object-fit contain), dialogue cards right; in portrait the image and nav sit on top and dialogue below. On the STORY tab the body has class `mk-fit` and is exactly 100dvh tall: nothing scrolls. Nav under the image: prev, dots, next, "n / N"; keyboard arrows, swipe and the last panel's TOY button also work. **Never change text sizes**; tools/test_fit.py asserts dialogue font = root font and that all 54 panels fit.
- **Theme:** navy dark mode. All colours are CSS variables at the top of assets/css/shared.css (--bg #070c22, --card #101b40, --paper-2 #15224f, ink #eef1fb, orange accent #ff7a3d, --on-accent #0a1230 for text on orange or gold). Filled buttons use dark text on orange. The math-tool and CASS ASKS simulation canvases stay light on purpose. tools/test_contrast.py enforces WCAG AA.
- **Modes:** Professor (long-press the build label; console at admin/) and Demo (hub button; magic link `?demo=<passcode>`, stripped at once). Both gated by SHA-256 hashes in assets/js/admin.js. Demo: everything opens, read-only, banner "DEMO MODE · Read-only · everything open · progress is not saved", EXIT leaves it. A wrong passcode waits 2, 4, 8 … seconds before the next try. Professor hash is empty, so Professor is locked.
- **Math:** one helper assets/js/math.js; KaTeX + mhchem local; delimiters `\( \)` and `\[ \]` only; chemical equations in `\ce{}`; throwOnError false. Dollar-dollar is grep-banned.
- **Hooks for tests and Professor tools:** every toy exposes `window.MK_TOY_<NAME>` with solve(missionId), fail(), state(), and registers missions in `window.MK_QZ`; winning calls `MKCH.win(stars)`; Batch Tests expose `window.MK_FIELD_*`.

## 6. Lesson anatomy

- **One lesson = four files + a page.** chapters/chN/fK/index.html (generated by tools/gen/gen_chN_pages.py), story.js (GENERATED from the chapter script Markdown by tools/gen/gen_chN_story.py: panel lines split on " · ", speaker tags n/a/v/f/g, untagged text italic narration, HIST panels get a brass ring), toys.js (hand written), field.js (hand written).
- **STORY panels:** 6 to 12 per lesson (Chapter I: 11/11/10/10/12 = 54), each a 4:3 JPEG plus 2 to 4 caption lines (about 40 words). The CRISIS line sits on panel 1.
- **TOY:** goal you can fail, constraint, hidden quantity, par and stars, failure that teaches, break-one-rule switch, 3 core missions plus 1 BONUS (OVERCLOCK) mission, the ƒ math-tool button, SHOW ANSWERS + PLUG THEM IN specs registered in MK_QZ. Built from the MKCH widgets (slider, entry with units, toggle, seg chooser, missions board, say box). Keys live in chapters/ch1/ch1-keys.js (one table per chapter: window.MK_CH1_KEYS), recomputed by tests/verify_answers.py from tests/constants.json.
- **Batch Test (field.js):** a 3 to 5 minute task with stars; NO multiple choice (stoppers, sliders, numeric entry with units, ordering). Chapter I: The Leaky Ledger, The Sundown Ration, The Glaze Lab, The Cargo Manifest, The Signal Balloon.
- **RECIPE CODE cards** (assets/js/deck-data.js, 18 for Chapter I): {id, ch, sub, kind, title, plain, lite, eq, sym [[tex, meaning, unit]], deep, deepNote, example, who, when, limits, stack, bonus, dir, tools}. LITE and DEEP CODE, symbol key, badge audit (VECTOR only on directional quantities; zero in Chapter I), DEPRECATED / ROLLED BACK cards, STACK LINK badge, Powers-of-ten math tool.
- **BATCH NOTES:** the changelog-style notes tab (tags NEW FEATURE, HARDWARE, THE NUMBERS, DEPRECATED, ROLLED BACK, WONTFIX, KEPT / FIX, SIDE EFFECT, LEDGER, NEXT), generated from the script. The MATERIAL UNLOCKED card is built from the UNLOCK table in gen_ch1_story.py (I.2's card stays sealed until the whole chapter is done, as scripted).
- **STOREROOM** (archive/records.js): list rows [chapter, TYPE, title, teaser, id, lessonIndex] plus record bodies; Chapter I has 8 (cold cases, rivalry file, holo-record, myth busted, field notes, deleted scene). Cold-case CLOSED IN buttons point to the hub until Chapters IV and V exist (PATCH 10).
- **CASS ASKS** (chapters/ch1/ride.html + ride-data.js, window.MK_RIDE.items): one engine, formats tools / commit / bug / plan / mc / argue, each item {id, tier, fmt, tags, gen(R), text, ask, unit, units, ans(v), cards, cardsAlt, sol, hint, snark, heavy...}. Chapter I: 30 items, tiers 8/8/8/6; tuning (draw, pass, splash, fuel, hint cost) in assets/js/ride-config.js; tier 4 is cloaked until a perfect tier 3; opens only after all five lessons are done (or Professor / Demo); tier 3 pass = BATCH CERTIFIED. The gate recomputes every answer over 200 seeds in SymPy. Heavy-math flags live in data only and must never show on screen.
- **Chapter table:** assets/js/chapters.js (title, people, material, lessons, built:true when shipped). Setting built:true makes the hub tile and lesson links live.

## 7. How to add Chapter II (per-chapter recipe)

Follow Part 4.2 of handover/plans/matter-kitchen-brief.md and these concrete steps. Start only after Alex approves each gate.
1. **Script and plan (no art, no app changes).** Write docs/plans/ch2-script.md in the exact structure of docs/plans/ch1-script.md (section 0 chapter-wide decisions and image-prompt rules; per lesson: story panels with image prompts, toy spec with missions and par, Batch Test, RECIPE CODE cards in LITE and DEEP, BATCH NOTES, MATERIAL UNLOCKED text, STOREROOM records; final "OPEN QUESTIONS (defaults used)") and docs/plans/ch2-checkride-plan.md (tiers, formats, tags, heavy flags, calibration matrix). Build the Word review document the same way as Chapter I (tools/docgen/build_ch1_doc.py; copy and adapt). Send it to Alex; wait for approval of the script and the plan. Hockey beat in every lesson.
2. **Verify the math** (copy tools/math/ch1_check.py to ch2_check.py) and pin new constants in tests/constants.json.
3. **Art** (section 8): new model sheets first (Chapter II historical figures: Bunsen, Kirchhoff, Mendeleev, Moseley; plus any new cast), then 2x2 sheets, crop, contact sheet, look once, reroll only real defects, blue-hair check, dual backup (store + staging branch).
4. **Build:** copy the three generators to gen_ch2_*.py (they hard-code chapter 1; parametrise the lesson table, titles and paths), write chapters/ch2/ (picker, lessons f1 to f5 toys.js and field.js, ch2-keys.js, ch2lib.js only if needed: prefer reusing ch1lib.js), ride-data.js with 30 items, add cards to deck-data.js, records to archive/records.js, set the chapter to built:true in chapters.js, add `2: ['f1'..'f5']` to REQ in store.js, wire the hub and console maps, repoint the cold-case CLOSED IN buttons when their chapters exist.
5. **Gate:** extend tests/dump_ch1.js, tests/verify_answers.py (a ch2 section), tools/test_v1.py (suites per chapter), test_fit.py (PANELS list), test_m1a, test_contrast. Update the expected counts in README-FIRST.md and this file.
6. **Release:** bump cache and label (mk-v2, "build v2"), run gen_pre.py, all gates, pack (section 10), update every living doc, ledger and decision log, back up, tell Alex (short, with chat-sized screenshots), and publish only when he says "publish".

## 8. Art pipeline

- **Style "Forge Kitchen":** bright coastal colony workshop; warm copper / brass / furnace orange against cobalt-blue flame and sea light; glowing ball-and-cloud molecules; painted anime / game-cinematic; NOT dark, NOT all-blue. The approved swatch is refs/style-swatch-forge-kitchen.png (prompt: tools/prompts-swatch/style-swatch-forge-kitchen.txt). The app UI is navy dark; the art stays bright.
- **Tool:** the bot's image-generation tool (the original used GenerateImage with `reference_image_paths`, aspect 4:3). It must accept reference images; the working maximum was **5** per call (6 returned HTTP 400). If it cannot take references, stop and ask Alex.
- **Order:** model sheets first (4 views, 2x2: front, three-quarter, side, close-up) → 2x2 story sheets (4 panels per call, "panel one (upper left) … panel four (lower right)") → crop → contact sheet → look once → reroll only severe defects → log kept flaws in tools/sheets/chN-ART-REVIEW.md.
- **Two kinds of sheets, never mixed.** LAB sheets pass Avram's two canonicals (refs/avram-arena-drums.png, refs/avram-bunk-stretch.png), the Cass and Mo model sheets and the swatch. HISTORICAL sheets pass only the two historical model sheets (refs/model-sheet-hist-a.jpg, hist-b.jpg) and say "NO modern people, NO teenagers"; never the Avram refs, or his face leaks onto historical figures. Each prompt file starts with KIND, QUADRANTS, REFS (absolute paths of the original box, `/workspace/matter-kitchen/refs/...`: map them to your clone) and ASPECT, then the prompt text. See tools/prompts-ch1/ch1-lab-01.txt and model-sheet-avram.txt as templates; tools/prompts-ch1/ch1-panels.json has every panel's script lines, short prompt and target file; sheet-map.json maps sheets to panels.
- **Prompt rules that worked:** state the character looks in words and pass the refs ("the blue-haired teen boy from references 1-2, same face as references"); say "exactly ONE boy with blue hair" (two canonicals read as two boys otherwise); "Absolutely NO labels, NO captions, NO speech bubbles, NO words, NO letters, NO numbers, NO logos, NO readable screens, NO text anywhere"; one clear action per panel; faces readable at 300 px; lower third calm; 4:3. Expect to keep about 8 of 12 quadrants.
- **Crop:** `python3 tools/crop_ch1.py` (uses tools/crop_sheet.py: trims the gutter, resizes to 576 px wide, JPEG q80; overrides.json swaps in rerolls or alternates and crops away stray corner digits; cast portraits come from the model sheets). Output: assets/art/chN/pK.jpg and aK.jpg, alternates to tools/sheets/alt/.
- **Canon checks after every batch:** only Avram has blue hair; Cass auburn (examiner glasses only on CASS ASKS); Mo light brown to ginger; Cubey appears once per chapter; no text in images; no gore or weapons aimed at people. docs/art-bluehair-audit.md records the Chapter I audit and the p52 / p53 redraw (Mo had been drawn in place of Avram and Cass).
- **Known kept flaws:** p19, p41, a2 (PATCH 7); full list in tools/sheets/ch1-ART-REVIEW.md.
- **Backups:** dual, immediately after each batch: store folder backups/matter-kitchen/art/<chapter-or-milestone>/ AND a non-main staging branch (the cloud agent pushes it).
- **Skill:** the kids-character-kit skill (handover/skills/kids-character-kit) holds the canonical looks and rules for Avram and Yohan; Avram's face only from it.

## 9. Test suite: exact commands and expected counts (v1.2 / v1.2.1)

Run from the repo root. `PY` = `/workspace/pwenv/bin/python` (made by tools/setup_box.sh). The Demo passcode is supplied by Alex and passed ONLY as an environment variable for the command. Each suite starts its own local http.server on a free port and writes screenshots to tools/shots/ (git-ignored) and a report beside it.

| # | Command | Expected | What it proves |
|---|---|---|---|
| 1 | `python3 tests/verify_answers.py` (needs sympy and node) | checks passed: 359 · failed: 0, exit 0 | Every answer key recomputed in SymPy: 30 CASS ASKS items over 200 seeds, toy and Batch Test keys, equation balances, worked examples, badge audit, 8 STOREROOM records |
| 2 | `PY tools/test_fit.py` | passed 5823 · failed 0 | All 54 panels fit one screen at 1180x750, 1024x700 and 820x1110; no clipping on toy, Batch Test, code, notes, picker, hub, ride; text size untouched; zero console errors, katex errors, off-site requests |
| 3 | `MK_DEMO_PASS=<ask Alex> PY tools/test_v1.py` | passed 1759 · failed 0 | 4 viewports (1024x768, 1180x820, 768x1024 touch, 1440x900), online and offline: every toy won and failed, every Batch Test, RECIPE CODE, STOREROOM, CASS ASKS tiers and the cloaked tier 4, Demo unlock (right, wrong, magic link stripped, persists, EXIT, Professor stays locked), build label "build v1.2", cache mk-v1.2 |
| 4 | `MK_DEMO_PASS=<ask Alex> PY tools/test_m1a.py` | 397 passed, 0 failed | Engine smoke over hub, deck, archive, admin, checkrides, dev fixture |
| 5 | `PY tools/test_contrast.py` | failures: 0 (38 page states) | WCAG AA 4.5:1 body, 3:1 large text |
| 6 | `python3 tools/grep_gates.py` | all gates 0; Professor hash empty; Demo hash is SHA-256 hex; plaintext passcode 0 | Forbidden BONUS phrasing, "Gerry" in UI, brand names, dollar-dollar delimiters, CDN, raw Markdown, secrets, passcode hygiene across the whole tree including docs and handover |

Shortcut: `MK_DEMO_PASS=<ask Alex> bash tools/run_all_gates.sh` runs 1 to 6 in the right order, prints a one-line summary (also written to tools/gates-summary.txt) and exits 0 only if all pass. `bash tools/verify_archive.sh <archive>` repeats the SHA-256 check and all gates on a fresh unpack. Also kept: tools/smoke_v1.py (quick smoke on a fixed port), tools/math/ch1_check.py (script math check; folded into gate 1).

Rules for the suites: run the SymPy gate first; when you bump a version, update the build-label and cache assertions in test_v1.py; when a chapter is added, add its panels and cases to the suites and refresh the expected counts here and in README-FIRST.md. Look at each new screen once. A passing headless run is not an iPad: keep STATUS.md's "please test on iPad" list.

## 10. Pack and publish

1. **Gates green on your box** (section 9). Docs current (rule e). For a release that changes the app: bump `mk-vX` in sw.js and `MK_BUILD` in assets/js/store.js together, run `python3 tools/gen_pre.py`, update test_v1.py assertions.
2. **Pack:** `bash tools/pack_release.sh <version> "<what is in it>" /cursor/stores/<your-store-id>/backups/matter-kitchen/v<version>` → `site-v<version>.tar.gz`, `.sha256`, `MANIFEST.txt`. The archive is flat (paths start with ./), contains the whole tree that belongs on main (site, docs, tests, tools, handover), and excludes tools/shots, caches and node_modules. Keep it under about 25 MB (v1.2.1 is about 22 MB).
3. **Verify from a fresh unpack:** `MK_DEMO_PASS=<ask Alex> bash tools/verify_archive.sh <archive>`. Copy the archive and its .sha256 to a publish folder such as /workspace/v<version>-publish/.
4. **Alex says "publish".** Give a fresh cloud-agent run the prompt below (also in handover/PUBLISH-PROMPT-TEMPLATE.md). Tell the cloud agent the path under which ITS VM sees your store (it was `/cursor/stores/bot/...` in the original setup).
5. After the report: record shas in STATUS.md, run a smoke of the changed pages against the live URL from your own box, and report to Alex cleanly (rule g).
6. Retention: keep the current and 1 to 2 previous archives and backup branches; ask Alex before the first prune.

### Cloud-agent publish prompt template

Use only after Alex has said "publish" and the archive passed every gate on your box (docs/WORKFLOW-RULES.md rule b). Fill: ARCHIVE_PATH (the path the cloud agent sees; your store may be mounted under a different path in its VM, so say so, e.g. "/cursor/stores/bot/..."), SHA256, VERSION (for example 1.2.1), COMMIT_MESSAGE, EXPECT_CACHE (the sw.js cache name, e.g. mk-v1.2), EXPECT_LABEL (the page build label, e.g. "build v1.2"), and any EXTRA_FILE_CHECKS.

---
Publish **Matter Kitchen v<VERSION>** from the verified store archive to `main` on https://github.com/albucur/matter-kitchen.

**Strict rule:** Do NOT modify, rebuild or regenerate any site code, docs or art. Do not run the test suites. Do not take or read screenshots. Only verify and publish the exact release archive below.

Archive: <ARCHIVE_PATH>
SHA-256 file: <ARCHIVE_PATH>.sha256   (expected SHA-256: <SHA256>)
Manifest: <MANIFEST_PATH>

Steps:
1. Verify the archive: `sha256sum` of the archive must equal <SHA256> (or `sha256sum -c` on the .sha256 file from its folder). **If it does not match, or the store path cannot be read, STOP immediately and report the exact error.**
2. Clone `albucur/matter-kitchen`, make sure you are on `main` in sync with `origin/main`, record the current short HEAD sha as OLD. **Create and push the safety branch `backup/main-OLD` from that commit and confirm it exists on GitHub before touching main.**
3. Replace the content of main with the archive: remove all tracked files from the working tree (keep `.git/`), extract the flat archive into the repo root (`tar -xzf <ARCHIVE_PATH> -C .`; there is no wrapper folder). Make sure `.nojekyll` and the `refs/` folder are present afterwards (restore them from the previous commit if the archive somehow lacks them). Verify these exist: `index.html`, `sw.js`, `.nojekyll`, `STATUS.md`, `README-FIRST.md`, `docs/WORKFLOW-RULES.md`, `refs/avram-arena-drums.png`, `assets/art/ch1/p1.jpg` <EXTRA_FILE_CHECKS>. Run `git status --short` and scan the staged diff for secret-looking strings (GitHub personal-access-token prefixes, API keys, private keys); stop and report if anything looks like a secret.
4. Commit **as albucur**: `git -c user.name=albucur -c user.email=albucur@users.noreply.github.com commit -m "<COMMIT_MESSAGE>"`. No `--force`, no `--no-verify`, no amending of pushed commits. Push to `origin main`.
5. Poll `https://albucur.github.io/matter-kitchen/index.html` (up to about 3 minutes, every 10 seconds) until it returns HTTP 200 and contains <EXPECT_LABEL>; also check that `https://albucur.github.io/matter-kitchen/sw.js` returns 200 and contains `<EXPECT_CACHE>`. (If Pages is not enabled yet: Settings > Pages > Deploy from a branch > main / root; if you cannot enable it, say so clearly.)
6. Make ONE small follow-up commit (same identity) that updates the top lines of `STATUS.md` to say v<VERSION> is live (date, ET) with the new main sha and the backup branch name; push it.
7. Report back: whether `backup/main-OLD` was pushed, the new main sha, file count, the live URL status (HTTP code, label and cache found), and anything that deviated. Keep it short; do not paste file contents.
---

After the report: record shas and hashes in STATUS.md (the cloud agent already did), then tell Alex ONLY what is live, what changed, the live link and an iPad checklist (rule g: no branch names, shas or hashes unless something deviated). Prune old backups only after asking Alex.


## 11. Backups: where they are and how a new account recreates its own

- **Original account (inaccessible to you):** store `/cursor/stores/store-02b8ad84-d50a-4012-9e06-eea62a525d7d/backups/matter-kitchen/` holds: v1, v1.1, v1.2 (and v1.2.1) release archives with SHA-256 and MANIFEST; art/m1-ch1 (final Chapter I art), art/m1-ch1-pre-bluehair-fix (pre-redraw p52 / p53), art/m1-swatch; m0-generator (copy now in handover/plans/m0-generator); the older working checkpoints m1-phase1, m1a, m1b (superseded, about 43 MB together, left out of the repo); the brief, M0 proposal and Chapter I script .docx/.pdf (the .docx and Markdown are now in the repo).
- **Everything needed to continue is in this repo.** The only things not in it are the superseded checkpoints, the PDFs (rebuildable from the .docx with LibreOffice), the cloud-agent transcripts, and the extra character-kit variations and Yohan images (see section 13).
- **Your own backups:** create `/cursor/stores/<your-store-id>/backups/matter-kitchen/` (your store id is in your own instructions). Pack a baseline of the clone with tools/pack_release.sh into `v1.2.1/` there, record its SHA-256 in STATUS.md, and after every milestone add vX/ with archive + .sha256 + MANIFEST.txt; art batches go to art/<chapter>/. Keep the previous 1 to 2, ask Alex before pruning. Also keep a recent copy of docs and handover outside the repo only if Alex asks.
- **Box replacement warning:** folders named dist, build, out, coverage or target, dot-caches (including ~/.cache/ms-playwright), /workspace/browser-cdp and /workspace/screenshots are wiped. After a replacement, re-run tools/setup_box.sh and re-clone the repo; nothing else is needed.

## 12. Passcodes

- Hashes only, in assets/js/admin.js: `/*MK_HASH_PROF*/` (empty = Professor locked) and `/*MK_HASH_DEMO*/` (SHA-256 of the Demo passcode). Alex set the Demo passcode on Dec 13, 2026 and has the plaintext; it is in no file here.
- To (re)set: in a fresh login shell, export `MK_DEMO_PASSCODE` and/or `MK_ADMIN_PASSWORD`, run `bash -lc 'tools/set_passcodes.sh'`. The script writes SHA-256 hashes only and never prints a value. Input is hashed exactly as typed (no trimming, no case folding).
- Professor mode is deferred until saved games and scores exist to watch. Do not guess or invent a passcode; ask Alex.
- grep_gates.py fails if a plaintext passcode appears as a standalone word in a passcode-ish context anywhere in the tree, including docs and handover. Describe passcodes in prose; never paste one.

## 13. Box-only material now in the repo (Dec 13, 2026 inventory)

| Was only on the old box or store | Now in the repo at |
|---|---|
| Test runners, grep gates, fit and contrast tests, set_passcodes.sh, generators, art tools, prompts, sheets (already in v1.2) | tools/, tests/ |
| Packer, setup and gate-runner scripts (were ad hoc) | tools/pack_release.sh, verify_archive.sh, run_all_gates.sh, setup_box.sh |
| Style swatch prompt | tools/prompts-swatch/ |
| Original brief (operating manual v1.1) | handover/plans/matter-kitchen-brief.md |
| Chapter I script and plan Word document + Markdown export | handover/plans/matter-kitchen-ch1-script-and-plan.docx, handover/plans/md-exports/ (source Markdown also in docs/plans/) |
| M0 proposal Word document + Markdown export + generator (build.py, chapters.py, lib.py) | docs/plans/m0-proposal.docx, handover/plans/md-exports/, handover/plans/m0-generator/ |
| Skills the project depends on | handover/skills/ (kids-character-kit with Yohan face lock and install-kit.sh that adds the canonical Avram refs from refs/, alex-mentor-voice) |
| Representative screenshots (hub, story panel in landscape and portrait, toy) | handover/screenshots/ |
| Publish prompt, onboarding prompt | handover/PUBLISH-PROMPT-TEMPLATE.md, handover/ONBOARDING-PROMPT.md |

**Left out on purpose:** tools/shots/ (45 MB of screenshots; regenerate by running the suites), node_modules and caches, test output, the superseded checkpoints (m1-phase1, m1a, m1b), the PDFs, the kids-character-kit Avram and Yohan variation images and hockey demo work (about 9 MB; they live on the old box at /workspace/shared-refs/character-kit/; ask Alex if you need them), unrelated skills (business voice, drum / guitar / heritage / attic / booklets).
There was no separate M1 style-swatch .docx: the approved swatch is the image refs/style-swatch-forge-kitchen.png with its prompt in tools/prompts-swatch/.

## 14. Glossary

STORY / TOY / RECIPE CODE / Batch Test / BATCH NOTES: the five lesson tabs · STOREROOM: archive of records · CASS ASKS: the checkride (tiers Kitchen Bench, Foundry, Refinery, Kiln / Reactor) · BATCH CERTIFIED: tier-3 pass · MATERIAL UNLOCKED: the per-chapter card · OVERCLOCK / BONUS: optional expert mission label · KILL ONE RULE: the break-one-rule switch on toys · STACK LINK: cross-reference to Build the Suit or Keep It Alive · LITE / DEEP CODE: simple and full forms of a card · Saltmarsh Landing: the colony · SIDE BURNER: the optional shelf (name approved, unused so far) · Cubey: hidden salt crystal.

## 15. Roadmap

M0 approved; M1 (engine + Chapter I) live as v1 / v1.1 / v1.2; **next M2 Chapter II "The Outer Shell"** (script and plan for approval first). M3 to M9 one chapter each; then the Finale, teaser and review PDFs. Professor mode when Alex provides its passcode. Open patches: PATCH-LIST.md. Current status and what waits on Alex: STATUS.md.
