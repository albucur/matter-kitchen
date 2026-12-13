# Matter Kitchen · HANDOVER

For a bot with zero knowledge of this project. Read this, then STATUS.md, then docs/OWNER-RULES-LEDGER.md. Last updated Dec 13, 2026 (ET), v1.2 (Milestone 1, Chapter I, iPad fit + navy dark mode + Demo mode unlocked) verified on the box.

## 1. The project

- What: Matter Kitchen, a complete chemistry course dressed as an adventure, for one learner, Avram (14). Static, offline-first HTML / CSS / JS for iPad Safari. Sister of Build the Suit (physics; repo albucur/physics-workshop) and Keep It Alive (biology).
- Owner: addressed as "Alex" in the brief and in STATUS.md headings (see PATCH-LIST item 5). He approves every plan before content and every release before it goes live; he is usage-conscious.
- Learner: Avram, 14. Allergic to condescension, lectures and rote. Personal tie-ins: ICE HOCKEY is the principal analogy source (owner update, Dec 13, 2026); volleyball and drums are secondary; video games stay in.
- Story: stranded at Saltmarsh Landing with rock, air, seawater, sunlight and fire. The Matter Synthesizer unlocks one material per chapter. Cast: Cass (examiner, about 17, speaker v), Mo Larr (intern, f), Lavoisier's hologram (ghost, g, enters IV.5), Avram (a), the Synthesizer console (n), troublemakers Baron Rust, Flashpoint, Count Equilibrium, The Sludge, and Cubey the hidden salt crystal (one per chapter).
- Curriculum: nine chapters plus a Finale, five lessons each with one STRETCH (see docs/plans/m0-proposal.docx).

## 2. Links

- Repo (planned, public): https://github.com/albucur/matter-kitchen
- Live (planned): https://albucur.github.io/matter-kitchen/index.html (GitHub Pages from main, root, .nojekyll; NOT Vercel)
- Sister app reference: https://github.com/albucur/physics-workshop (patterns only; never reuse its physics content or art)
- Persistent store backups: /cursor/stores/store-02b8ad84-d50a-4012-9e06-eea62a525d7d/backups/matter-kitchen/
- Working copy on the box: /workspace/matter-kitchen/

## 3. Standing workflow rules (owner, Dec 13, 2026)

1. Build on the box, not in the Cursor agent. All coding, test runs, typechecks, builds, screenshots and screenshot review happen on the box with its own tools. The CloudAgent never writes features, never runs the full test and build cycle, never takes or reads screenshots or images.
2. The CloudAgent only publishes finished, verified work. When a milestone passes all checks on the box, pack it as site-vNN.tar.gz, save it in the store and record its SHA-256. Then give a fresh, small CloudAgent run this exact job:
   a. Create backup branch backup/main-<current main sha> before touching main.
   b. Take archive X and verify SHA-256 Y. Stop if it doesn't match.
   c. Replace main's content with the archive, keeping the named folders (refs/, .nojekyll). Commit with message Z and push.
   d. Make a follow-up commit updating STATUS.md with the new sha.
   e. Run quick live checks (named URLs return 200, the version string shows) and report the shas.
3. Conservative milestones; numbered save after each (store archive + SHA-256, optionally a milestone/vNN branch). Never publish partial milestones; publish only when a feature or section is complete or the owner asks. Never leave large amounts of work unsaved.
4. Backups: backup/main-<sha> before every publish; keep only the previous one or two backups (branches and archives); prune older ones (ask before the first prune).
5. Keep STATUS.md, HANDOVER.md, README.md and PATCH-LIST.md current after every step. Never put credentials, passwords or tokens in any file.
6. Cost and stability: look at each screenshot once and note it; run long jobs in the background; after a crash resume from the last saved milestone; progress updates only at real milestones (every 10 to 20 minutes at most).
7. Publishing needs the owner's explicit "publish". Clean publishes are reported without branch names, SHAs or hashes (they still go in STATUS.md).

## 4. Architecture (built in v1)

- 100 % static site, no build step, Service Worker sw.js with cache mk-vN and precache list PRE; build label MK_BUILD shows "build vN". Every release bumps both.
- Save model: localStorage key mk.v1 (per chapter: subs, toy stars, ft stars, ex, ride); UI prefs mk.ui.v1; LITE / DEEP CODE in mk.scmode. Save code MK1.<base64url JSON>.<6-hex CRC-32>.
- Lesson tabs: STORY · TOY · RECIPE CODE · Batch Test · BATCH NOTES, each with an inline SVG icon from assets/js/icons.js (decktab.js sets them); deep links #story #story/5 #toy #code #field #log. Lessons open in any order.
- v1.1 story pager (chapters/ch1/ch1lib.js renderStory, CSS at the end of ch1.css): one panel per screen, image left and dialogue right (portrait: stacked), prev / dots / next / "n / N" under the image. On the STORY tab body gets class mk-fit and is exactly 100dvh tall, so nothing scrolls; the image column width is min(58%, (100dvh - 12rem) x 4/3) and the image is object-fit contain. Do not change text sizes; tools/test_fit.py asserts dialogue font = root font and that every panel fits at 1180x750, 1024x700 and 820x1110.
- v1.1 theme: navy dark mode. All colours are CSS variables at the top of assets/css/shared.css (--bg #070c22, --card #101b40, --paper-2 #15224f, --slate #eef1fb ink, --copper / --furnace orange accent, --on-accent #0a1230 for text on orange or gold fills). Filled buttons use dark text on orange; white text only on --cobalt, --ok-fill, --bad-fill. tools/test_contrast.py enforces WCAG AA. Math-tool and CASS ASKS simulation canvases stay light on purpose.
- Toys expose window.MK_TOY_<NAME> hooks and register missions in window.MK_QZ; winning calls MKCH.win(stars).
- RECIPE CODE cards {id, ch, sub, kind, title, plain, eq, sym, who, when, limits, bonus, stack}; badge audit (VECTOR only for directional quantities).
- CASS ASKS checkrides: one engine (fmt: tools, commit, bug, plan, mc, argue), ride-config.js holds draw / pass rules, ride-splash.js the Canvas splash.
- Formulas: KaTeX + mhchem vendored in assets/vendor/katex/ (KaTeX 0.16.22 + mhchem), one helper assets/js/math.js, delimiters \( \) and \[ \] only, throwOnError false. Chemical equations always in \ce{}.
- Professor Mode (long-press build label) and Demo Mode (hub button, ?demo= magic link): passcodes stored only as SHA-256 hashes, injected from environment values MK_ADMIN_PASSWORD and MK_DEMO_PASSCODE in a fresh shell, never printed. Since v1.2 the Demo hash is set (Demo mode works from the hub button and from ?demo=<passcode>, which is stripped from the URL); the Professor hash is still empty, so Professor mode is locked. Input is hashed exactly as typed. Tests read the Demo passcode from MK_DEMO_PASS in the shell only.

## 5. File map

| Path | What |
|---|---|
| STATUS.md · README.md · PATCH-LIST.md · CHANGES.md | Living docs |
| docs/HANDOVER.md · docs/OWNER-RULES-LEDGER.md · docs/plans/V1-DECISION-LOG.md | This file; owner rules; every v1 judgment call |
| docs/plans/ch1-script.md · ch1-checkride-plan.md · m0-proposal.docx | Approved Chapter I script and checkride plan; M0 proposal |
| index.html · toys.html · checkrides.html · deck/ · archive/ · admin/ | Hub and shared pages |
| chapters/ch1/index.html | Chapter I picker (lesson tiles, MATERIAL UNLOCKED, CASS ASKS tile, STOREROOM thumbnails); generated by tools/gen/gen_ch1_hubpages.py |
| chapters/ch1/ride.html · ride-data.js | CASS ASKS page (locked until all five files are done) and the 30 items |
| chapters/ch1/ch1lib.js · ch1.css · ch1-keys.js | Lesson library (MKCH), lesson styles, toy and Batch Test answer keys |
| chapters/ch1/fN/index.html | Lesson page (generated by tools/gen/gen_ch1_pages.py) |
| chapters/ch1/fN/story.js | Story panels, BATCH NOTES, crisis and unlock card (generated from the script by tools/gen/gen_ch1_story.py) |
| chapters/ch1/fN/toys.js · field.js | Toy (window.MK_TOY_*) and Batch Test (window.MK_FIELD_*), both registered in MK_QZ |
| assets/js/deck-data.js · archive/records.js | 18 RECIPE CODE cards; 8 STOREROOM records |
| assets/js/*.js · assets/css/*.css | Engine and styles (see M1A notes in STATUS history) |
| assets/art/ch1 · assets/art/cast · refs/ | Panels p1–p54, thumbnails a1–a8; cast portraits; canonical refs and model sheets |
| sw.js | Cache mk-v1.2; PRE list regenerated by python3 tools/gen_pre.py (178 entries) |
| tests/verify_answers.py · dump_ch1.js · constants.json · answer-keys/ch1.json | Answer-key gate (node dumps the shipped data; SymPy recomputes) |
| tools/test_v1.py · test_fit.py · test_contrast.py · test_m1a.py · grep_gates.py | Playwright suites and content gates; reports beside them |
| tools/dev/engine-demo.html | Dev fixture, not shipped (tools/ is outside PRE) |

## 6. Build / test / publish procedure

1. Work in /workspace/matter-kitchen (design) and, for releases, a clean clone at /workspace/vN-build (never a folder named build, dist, out, coverage or target, which a box replacement wipes).
2. Per chapter: script and checkride plan → owner approval → art (prompts in tools/prompts-chN/, model sheets first, 2×2 sheets at 4:3, crop to 576 px JPEG q80, contact sheet, look once, log kept flaws, dual backup to store art/<chapter>/ and a non-main staging branch) → build → QA → docs → store archive.
3. QA gate: python3 tests/verify_answers.py exits 0 first; then Playwright suites at 1024×768, 1180×820, 768×1024 (touch) and 1440×900: zero console / page errors, broken images, bad status codes, overflow; touch targets 44 px or more; every toy mission won and failed; every checkride item right and wrong; zero .katex-error and zero external requests, online and offline; content greps (forbidden copy phrasing, brands, secrets, raw Markdown).
4. Package: site-vNN.tar.gz + .sha256 + manifest into the store folder vNN-<label>/; verify on a fresh clone.
5. Publish (only after the owner says publish): the CloudAgent job in section 3, item 2.
6. Review documents for the owner are Word .docx (real headings, repeating table headers, callouts, running header, Page X of Y), checked as PDF and PNG before sending, and backed up to the store.

## 7. Art rules (short)

- Forge Kitchen style: bright coastal colony workshop, warm copper / brass / furnace orange against cobalt-blue flame and sea light; glowing ball-and-cloud molecules; not dark, not all-blue.
- Lab sheets pass Avram's two canonical refs + swatch + cast sheets; Avram's face is never drawn from words. Historical-only sheets never get the Avram refs and say "NO modern people, NO teenagers". No text in any image.

## 8. Current state

v1.1 (Chapter I complete) is built and verified on the box and packed in the store as backups/matter-kitchen/v1.1/site-v1.1.tar.gz (v1 stays in backups/matter-kitchen/v1/) with .sha256 and MANIFEST.txt. Nothing is on GitHub yet; the parent publishes with the CloudAgent job in section 3 after the owner says publish. Professor and Demo modes stay locked until the passcodes are set (PATCH 6).

To change Chapter I content: edit docs/plans/ch1-script.md (story and BATCH NOTES) and rerun python3 tools/gen/gen_ch1_story.py; edit toys/field/ride/card data directly; then run python3 tests/verify_answers.py, python3 tools/gen_pre.py, /workspace/pwenv/bin/python tools/test_v1.py and python3 tools/grep_gates.py. Bump mk-vN and MK_BUILD for every release. Also run /workspace/pwenv/bin/python tools/test_fit.py and tools/test_contrast.py.

## 9. Roadmap

1. Owner approves swatch, Chapter I script and plan (or answers by number).
2. Cast model sheets (Cass, Mo Larr, Avram lab look, troublemakers, Cubey; Chapter I historical figures), dual backup.
3. Chapter I art (about 54 panels + 8 STOREROOM thumbnails).
4. M1 engine: hub, Story / Toy / RECIPE CODE / Batch Test / BATCH NOTES, CASS ASKS with splash, Professor + Demo modes, save code, Service Worker, KaTeX + mhchem, answer-key gate; Chapter I lessons, toys, Batch Tests and full checkride items.
5. QA, store archive site-v1 (done), owner preview, publish on "publish".
6. M2 to M9: one chapter per milestone. Final: Finale, teaser, review PDFs.
