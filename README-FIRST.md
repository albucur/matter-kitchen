# Matter Kitchen · README FIRST

## Read this first: rules updated Dec 24, 2026 (ET)

These override the older text below. Full list: docs/OWNER-RULES-LEDGER.md section E.

- Swatch C identity, fixed 1180 x 820 frame, 16 px floor (tools/test_typefloor.py).
- Exact-slot art at 2x, never cropped; cut what is not right.
- Native naming; "lesson" and school words never on screen; player name is MK.name(), default "Avi".
- Ice hockey first, then drums and volleyball.
- Two store backups. Publish with MATTER_KITCHEN_GITHUB_TOKEN on the owner's command; never print or store it.
- Nine Batches plus the Grand Batch: docs/CURRICULUM-OUTLINE.md.
- New in v1.3 (in progress): assets/css/theme.css, assets/css/shell.css, assets/js/{name,ui,units,kitchen}.js. Batch I pages still use the older page layout until they move into the frame.

Zero-start entry point. Dated Dec 13, 2026 (ET). Written for a Grok Bot on a different account that has no memory, no skills, no box files and no chat history from the account that built this. Everything you need is in this repository.

**What it is.** Matter Kitchen is a first-principles, interactive chemistry adventure for Avram (14), the son of the owner, **Alex Bucur**. Static, offline-first HTML / CSS / JS for iPad Safari. Sister app of Build the Suit (physics, repo albucur/physics-workshop) and Keep It Alive (biology). Avram and Cass, the colony quartermaster, are stranded at Saltmarsh Landing with rock, air, seawater, sunlight and fire; each chapter Avram derives the chemistry that lets the Matter Synthesizer make a material the colony needs (clean water and salt, the Element Map, glass, soap, iron and steel, ammonia, batteries, polymers, medicine). Nothing is memorised for its own sake.

- **Live:** https://albucur.github.io/matter-kitchen/index.html (GitHub Pages from `main`, root, `.nojekyll`; not Vercel)
- **Repo (public):** https://github.com/albucur/matter-kitchen
- **Version:** v1.2 is on main and served at the live URL (confirm the page says "build v1.2"). It has Chapter I complete, navy dark theme, one-screen story pager, tab icons, Demo mode unlocked with a hashed passcode; Professor mode still locked. **v1.2.1 is a docs-and-handover release** of the same app (this handover; the service-worker cache stays `mk-v1.2` and the label stays "build v1.2" because nothing the app serves changed).
- **Status and what waits on Alex:** STATUS.md.

> ## ⚠ WORKFLOW RULES — NON-NEGOTIABLE
> These are Alex's standing rules. Full text and reasons: **docs/WORKFLOW-RULES.md**. The authority behind them is **docs/OWNER-RULES-LEDGER.md** (if the two ever differ, the ledger wins; read both).
>
> 1. **(a) Build and test on YOUR OWN box. Never in a cloud agent.** All coding, tests, Playwright QA, screenshots and screenshot review happen on your box. The cloud agent never writes features, never runs the test cycle, never takes or reads screenshots.
> 2. **(b) The cloud agent ONLY publishes finished, verified work**: a numbered archive `site-vX.tar.gz` plus its SHA-256, in a fresh, short, focused run per publish. Push `backup/main-<current main sha>` first; verify the SHA-256 and STOP on a mismatch; replace main's content (keep `refs/` and `.nojekyll`); commit as `albucur <albucur@users.noreply.github.com>` with no `--force` and no `--no-verify`; push; follow-up commit updating `STATUS.md`; poll the live URL for HTTP 200 and the new cache name and build label. **Publish only when Alex says "publish".**
> 3. **(c) Conservative milestones.** Never publish partial milestones; publish completed sections, or when Alex asks. Never leave large amounts of work unsaved.
> 4. **(d) Backups with SHA-256** in your store after every milestone (archive + `.sha256` + `MANIFEST.txt`); keep the current and the previous 1 to 2, prune older ones only after asking Alex.
> 5. **(e) Keep the living docs current at every milestone:** STATUS.md, CHANGES.md, PATCH-LIST.md, README.md, docs/HANDOVER.md, docs/OWNER-RULES-LEDGER.md (and README-FIRST.md when the map changes).
> 6. **(f) No secrets, ever.** Passcodes only as SHA-256 hashes, injected from environment variables by `tools/set_passcodes.sh`; the plaintext is never in any file, log or message; `?demo=<passcode>` is stripped from the URL at once.
> 7. **(g) Clean publish reporting.** When a publish goes cleanly, tell Alex only: what is live, what changed, the live link, and an iPad test checklist. NO backup branch names, commit SHAs or archive hashes (those go in STATUS.md). Mention them only if something deviated or failed.
> 8. **(h) Progress pings only at real milestones**, at most every 10 to 20 minutes. Times to Alex in America/New_York (ET), labelled.
> 9. **(i) Content guardrails:** offline bundled KaTeX 0.16.22 + mhchem, ZERO CDN calls; math delimiters `\(…\)` and `\[…\]` only (never `$$`); the SymPy answer-key gate must pass; extra material is labelled `BONUS:` and nothing else; strict chemical safety (principle only, "never try this"); no rote memorisation; NO multiple-choice Batch Tests; the owner is Alex Bucur.
> 10. **(j) Art and layout canon:** ONLY Avram has blue hair; draw him only from the canonical refs (kids-character-kit), never from words. Every story panel plus its dialogue fits ONE iPad screen with header and tabs visible; text size is NOT to be changed; navy dark theme; the same tab icons everywhere.
> 11. **(k) Avram's tie-ins:** ice hockey is the PRINCIPAL personal analogy source (at least one hockey beat per lesson); volleyball and drums are secondary (1 to 2 per chapter); video games are fine.
> 12. **Approval gates:** Alex approves the plan before content, the script and checkride plan before art, and says "publish" before anything goes live.

---

## Repo map (what is where)

| Path | What |
|---|---|
| **README-FIRST.md** | This file |
| **docs/WORKFLOW-RULES.md** | The standing workflow rules in full (authority: docs/OWNER-RULES-LEDGER.md) |
| docs/OWNER-RULES-LEDGER.md | Every owner rule and decision, dated. The authority. |
| docs/HANDOVER.md | Architecture, lesson anatomy, how to add Chapter II, art pipeline, tests with expected counts, pack and publish, backups |
| STATUS.md · CHANGES.md · PATCH-LIST.md · README.md | Living docs |
| docs/plans/ | M0 proposal (.docx), Chapter I script and checkride plan (Markdown, the source the generators read), V1 decision log |
| docs/art-bluehair-audit.md | Blue-hair canon audit and the p52 / p53 redraw |
| index.html · toys.html · checkrides.html · deck/ · archive/ · admin/ | Hub and shared pages (RECIPE CODE vault, STOREROOM, Professor console) |
| chapters/ch1/ | Chapter I: picker, CASS ASKS (ride), lesson library, lessons f1 to f5 |
| assets/ (js, css, art, vendor/katex) | Engine, styles, 54 panels + 8 thumbnails + cast portraits, offline KaTeX |
| sw.js | Service Worker (cache name, precache list, regenerated by tools/gen_pre.py) |
| refs/ | Canonical reference images and model sheets (never delete) |
| tests/ | SymPy answer-key gate (verify_answers.py) and its data |
| tools/ | Playwright suites, grep gates, generators, art tools, prompts, contact sheets, and the helper scripts setup_box.sh, run_all_gates.sh, pack_release.sh, verify_archive.sh, set_passcodes.sh |
| **handover/** | Everything that used to live only on the old box: skills to re-install, planning documents (brief, M0 generator, Chapter I script .docx), representative screenshots, the publish-prompt template, the onboarding prompt. See handover/README.md |

## First session checklist (do these in order; report to Alex before building anything)

1. **Read, in this order:** this file → docs/WORKFLOW-RULES.md → docs/OWNER-RULES-LEDGER.md → STATUS.md → docs/HANDOVER.md → PATCH-LIST.md → docs/plans/V1-DECISION-LOG.md. Skim handover/plans/matter-kitchen-brief.md (the original operating manual; it calls the owner "Gerry", a placeholder: he is **Alex Bucur**).
2. **Clone** to your box: `git clone https://github.com/albucur/matter-kitchen.git /workspace/matter-kitchen` (public; no token needed to read). Do releases from a clean clone (e.g. `/workspace/mk-vN`), never in a folder named build, dist, out, coverage or target.
3. **Set up tools:** `bash tools/setup_box.sh` (creates the venv `/workspace/pwenv` with Playwright and SymPy and installs headless Chromium; needs python3, node and network). If you cannot install Chromium, tell Alex; do not skip the browser suites.
4. **Run every gate and confirm the counts.** Ask Alex for the Demo passcode (only he knows it); put it in your shell environment only, for that command, never in a file:
   `MK_DEMO_PASS='<passcode from Alex>' bash tools/run_all_gates.sh`
   Expected for v1.2 / v1.2.1:

   | Gate | Expected |
   |---|---|
   | tests/verify_answers.py (SymPy, node needed) | 359 passed, 0 failed |
   | tools/test_fit.py (iPad fit, 3 sizes) | 5823 passed, 0 failed |
   | tools/test_v1.py (4 viewports, online and offline, Demo checks) | 1759 passed, 0 failed |
   | tools/test_m1a.py (engine smoke) | 397 passed, 0 failed |
   | tools/test_contrast.py (WCAG AA) | 0 failures (38 page states) |
   | tools/grep_gates.py | all content gates 0; Professor hash empty; Demo hash is a SHA-256 hex; plaintext passcode 0 |

   If a count differs, stop and find out why before touching anything (docs/HANDOVER.md section 9 lists each suite and its flags).
5. **Re-install the skills** from handover/skills/ with your skill tool (see handover/skills/README.md): **kids-character-kit** first (and run `bash handover/skills/install-kit.sh`, which puts its reference images, including the two canonical Avram images copied from `refs/`, in `/workspace/shared-refs/character-kit/` so the skill's paths work), then alex-mentor-voice. They hold the canonical Avram look and Alex's teaching voice.
6. **Read the ledger and the rules again** (yes, again). Then check your image tool: it must accept reference images (up to 5 per call). If it cannot, stop and tell Alex; Avram's face is never drawn from words.
7. **Set up your own store backups** (docs/HANDOVER.md section 11): create `/cursor/stores/<your-store-id>/backups/matter-kitchen/`, and pack the current tree with `bash tools/pack_release.sh` to a `v1.2.1/` folder there (archive + .sha256 + MANIFEST) so you have a verified baseline. Record the SHA-256 in STATUS.md.
8. **Ask Alex for what only he knows:** the Demo passcode; whether a cloud-agent / GitHub publish route is available on this account and which repo access it has; whether Professor mode's passcode is ready (he deferred it until there are saved games and scores to watch); the results of his iPad checks (STATUS.md list); what to build next.
9. **Report back to Alex before building anything:** what you read, your gate counts, and your proposed first step. Wait for his answer.

## What's next

- **Milestone 2: Chapter II "The Outer Shell"** (unlock: the Element Map, derived, never memorised). Lessons II.1 Fingerprints of Light, II.2 Mendeleev's Gaps, II.3 Moseley's Numbers, II.4 Shell Stacker, II.5 Size and Greed (STRETCH); toys SPECTRUM SLEUTH, GAP HUNTER, SHELL STACKER, TREND RACER. Follow the per-chapter recipe in docs/HANDOVER.md section 7: script and CASS ASKS plan first, for Alex's approval; then art (new historical model sheets: Bunsen, Kirchhoff, Mendeleev, Moseley), then build, QA, docs, archive. Chapters III to IX and the Finale follow, one milestone each, in the order of the M0 proposal.
- **Professor mode** stays locked until Alex provides its passcode (PATCH-LIST 6). He wants it once there are saved games and scores to watch.
- **Open patches:** PATCH-LIST.md (art reroll candidates p19, p41, a2; cold-case buttons that point to the hub until Chapters IV and V exist; Alex's iPad checks; second art backup on a staging branch).
- **Never publish partial work.** Each chapter ships complete, and only after Alex says "publish".
