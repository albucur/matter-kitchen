# Matter Kitchen · WORKFLOW RULES (non-negotiable)

> **Updated Dec 29, 2026 (ET), for v1.9.0.** The block directly below is the current locked rule set. Where anything further down, or anywhere else in the repo, differs, this block and ledger sections E and F win. Older text below that mentions a cloud-agent publish step, the navy theme or cropping art is history.

## Current locked rules (v1.9.0, Dec 29, 2026 ET)

1. **Visual identity: Swatch C, Apothecary Brass and Midnight Teal.** Void #060E11 · Screen #0B181E · Bench Panel #12242C · Raised #1A323D · Hairline #2B4956 · Burnished Brass #E5A93B (primary action, text #1B1203) · Go Flame Orange #F27430 (Go ring and prompts only) · Stamp Gold #E2C275 · Cass Steel Blue #5AA2E8 (Cass only) · Specimen Verdigris #4FD1B5 · Parchment #F3ECE0 · Text #ECF2F0 · Dim #99B3B8. Fonts: Barlow Semi Condensed and IBM Plex Mono, vendored.
2. **Frame:** fixed 1180 × 820 iPad landscape stage, no page scroll; portrait fallback checked at 768 × 1024.
3. **16 px font floor everywhere**, including badges, axis labels, subscripts and SVG text. Chart labels that would shrink move into a 16 px HTML key under the chart. Gate: tools/test_typefloor.py.
4. **Art:** exact-slot images only (shipped WebPs: banner, opener, closer 1280 × 720; thumbnails 960 × 720). **Never crop art**, never slice sheets, never stretch. Nothing cartoonish. If a visual cannot be made right, it is not used.
5. **Native Naming Bible** (player-facing): THE KITCHEN · BATCHES (Batch I to IX) · BENCH FILES and STEPS · FIRST LIGHT · BENCH RUNS (goals are ORDERS) · BATCH TESTS · ACID TESTS · CASS ASKS (Kitchen Bench, Foundry, Refinery, Kiln / Reactor) · RECIPE CODE, RECIPE CARD, CARD FILED · MEASURES & SYMBOLS · APPARATUS · STOREROOM, COLD CASES · SPECIMEN SHELF · {NAME}'S LAB NOTEBOOK · SIDE BURNER · LEAVE ONE OUT · BENCH INSTRUCTIONS · MATERIAL UNLOCKED · FINALE · THE GRAND BATCH (THE BLANK RUN, THE FINAL ACID TEST, STILL ON THE BENCH).
6. **"Lesson" is banned in anything the player sees**, as are school words (homework, quiz, worksheet, curriculum, grade) and aviation, rocketry or physics sister-app carry-overs (full list in tools/visible_strings.py). Gates: tools/grep_gates.py and tools/test_typefloor.py.
7. **Player name is dynamic:** MK.name(), default "Avi", set by the player. No hard-coded "Avram" in visible text, data or alt text; write {NAME} or {NAME_UC}.
8. **Characters:** ice hockey is the player's primary analogy; drums and volleyball are secondary. Only the player has blue hair streaks. Never mix the characters up. Faces only from the canonical references (docs/CHARACTER-GUIDE.md, refs/character-kit/).
9. **Batch Tests are never multiple choice.**
10. **Keep `assets/css/shell.css` untouched.** Put Batch-specific layout fixes in that Batch's own drawersN.js, scoped to that Batch.
11. **Clean drawer delegation:** each new drawersN.js adds its own Batch tab to Apparatus and Specimen Shelf and hands earlier tabs back to the earlier drawers, so Batch I and every earlier Batch keep working.
12. **Service worker:** after `python3 tools/gen_pre.py`, always check that sw.js still has all 3 event handlers (install, activate, fetch) and the end of the precache list. Bump the cache name and MK_BUILD together.
13. **Backups:** keep exactly two release backups (current and previous) in the persistent store, each with SHA-256 and MANIFEST.
14. **Publishing:** direct to GitHub with the token in the environment variable MATTER_KITCHEN_GITHUB_TOKEN, **only on Alex's command**. Commit as `albucur <albucur@users.noreply.github.com>`. Never print, write or commit the token. Work in progress goes to `wip/` branches.
15. **Usage:** check usage between milestones and stop before the limit. Never leave large amounts of work unsaved.
16. **Clean publish reporting:** tell Alex what is live, what changed, the live link and an iPad checklist. No commit hashes, branch names or archive hashes unless something deviated.
17. **No secrets, ever.** Passcodes only as SHA-256 hashes; plaintext only in the shell environment.
18. **Build and test on your own box.** Offline only: vendored KaTeX + mhchem, zero CDN calls, delimiters \(…\) and \[…\] only. Progress notes only at real milestones; times in ET.
19. **Curriculum:** nine Batches and the Finale (docs/CURRICULUM-OUTLINE.md, docs/MASTER-SCRIPT-AND-ART-PLAN.md). Live at v1.9.0: Batches I to VII. Next: Batch VIII (v1.10.0), Batch IX (v1.11.0), Finale (v2.0.0).

---

## Earlier text (Dec 24 and Dec 13, 2026), kept for reference


> **Updated Dec 24, 2026 (ET).** The rules below in this block override anything older further down (ledger section E is the authority).

## Standing rules locked Dec 23 to 24, 2026 (ET)

**Where this section differs from an older entry anywhere in this repo, this section wins.**

1. **Visual identity: Swatch C, Apothecary Brass and Midnight Teal.** Void #060E11 · Screen #0B181E · Bench Panel #12242C · Raised #1A323D · Hairline #2B4956 · Burnished Brass #E5A93B (primary action, text #1B1203) · Go Flame Orange #F27430 (Go ring and prompts only) · Stamp Gold #E2C275 · Cass Steel Blue #5AA2E8 (Cass only) · Specimen Verdigris #4FD1B5 · Parchment #F3ECE0 · Text #ECF2F0 · Dim #99B3B8. Type: Barlow Semi Condensed and IBM Plex Mono, vendored in assets/fonts. Tokens live in assets/css/theme.css.
2. **Frame:** fixed 1180 x 820 iPad landscape stage with no page scroll (64 px top bar, art column, scrolling text column, 64 px Bench Instructions bar with the Go ring), a portrait fallback, one centred pop-up standard with CLOSE, and a full back trail.
3. **16 px floor everywhere**, including badges, axis labels, subscripts and SVG text. Gate: tools/test_typefloor.py.
4. **Art:** every picture is made for its exact slot and form factor at 2x retina (banner, full page, thumbnail, panel). Never crop art and never crop sheets. Every Batch has opening and closing art; every landing page has proper thumbnails; molecules, substances and lab apparatus all have rich, real visuals. Nothing cartoonish. If a visual cannot be made right, it is not used. Think of a kid who has no chemistry lab. Keep to the character guide and never mix the characters up (only the player has blue streaks).
5. **Native naming** (player-facing): THE KITCHEN (home) · BATCHES (Batch I to IX) · BENCH FILES and STEPS · FIRST LIGHT · BENCH RUNS (goals are ORDERS) · BATCH TESTS · ACID TESTS · CASS ASKS (Kitchen Bench, Foundry, Refinery, Kiln / Reactor) · RECIPE CODE, RECIPE CARD, CARD FILED · MEASURES & SYMBOLS · APPARATUS · STOREROOM, COLD CASES · SPECIMEN SHELF · {NAME}'S LAB NOTEBOOK · SIDE BURNER · LEAVE ONE OUT · BENCH INSTRUCTIONS · MATERIAL UNLOCKED · FINALE · THE GRAND BATCH (THE BLANK RUN, THE FINAL ACID TEST, STILL ON THE BENCH).
6. **"Lesson" is an internal word only. It is banned in anything the player sees**, as are school words (homework, quiz, worksheet, curriculum, grade) and aviation, rocketry or sister-app carry-overs (checkride, all-up, kill one, Main Deck, origin stories, lost memories and the rest of the list in tools/visible_strings.py). Gates: tools/grep_gates.py and tools/test_typefloor.py.
7. **Player name is dynamic:** MK.name(), default "Avi", set by the player (1 to 16 characters). No hard-coded "Avram" in visible text, data or alt text; write {NAME} or {NAME_UC}.
8. **Character guide:** ice hockey is the player's primary analogy; drums and volleyball are secondary.
9. **Curriculum:** nine Batches and the Finale, anchored on a high-school chemistry ladder (docs/CURRICULUM-OUTLINE.md).
10. **Backups:** keep two store backups (current and previous), each with SHA-256 and manifest.
11. **Publishing:** direct to GitHub with the fine-grained token in the environment variable MATTER_KITCHEN_GITHUB_TOKEN, on the owner's command. The token is never printed or written to any file. This replaces the cloud-agent publish step. For the overnight run of Dec 23 to 24 the owner ordered tested versions pushed as work progresses and the final version published.
12. **Milestones** are reasonably sized and numbered; check usage before each new batch of work and stop at about 80 per cent. Decisions taken without the owner go in one Morning Report.

Dated Dec 13, 2026 (ET). Written for a Grok Bot on a different account that knows nothing about this project.

**Authority.** docs/OWNER-RULES-LEDGER.md is the authority. This file restates every ledger rule in working order and adds the operating details learned while building v1 to v1.2. If this file and the ledger ever disagree, follow the ledger, then fix this file the same day. Do not drop or soften a rule when you edit either file; add new owner rules to the ledger the day Alex gives them, and link them here.

Alex Bucur is the owner. (The original brief and the M0 proposal say "Gerry Hendley"; that was a placeholder. Always write and say **Alex Bucur / Alex**. The grep gate fails if "Gerry" appears in anything the app serves.)

---

## The rules

### (a) All building, testing, QA and screenshot review happen on YOUR box. Never in a cloud agent.
- Keep a working copy on your own box. All coding, generator runs, SymPy and Playwright suites, screenshots and screenshot review happen there, with your own tools.
- The cloud agent never writes features, never runs the full test and build cycle, never takes or reads screenshots or images. (Ledger C1.)
- Build each release from a clean clone in a folder such as `/workspace/vN-build` or `/workspace/mk-vN` (clean-clone releases, ledger A18). Never name a working folder `dist`, `build`, `out`, `coverage` or `target`, or use a dot-cache or `/workspace/screenshots` for anything durable: a box replacement wipes those.
- Look at a screenshot once, note what you saw, move on. Run long jobs in the background. After a crash, resume from the last saved milestone. (C6.)

### (b) The cloud agent ONLY publishes finished, verified work
1. A milestone passes every gate on your box (rule l below and docs/HANDOVER.md section 9).
2. Pack it as a numbered archive `site-vX.tar.gz` with its SHA-256 and MANIFEST in your persistent store (`tools/pack_release.sh`). Verify it from a fresh unpack (`tools/verify_archive.sh`).
3. Alex says "publish". Then, and only then, give a fresh, short, focused cloud-agent run this exact job (template: docs/HANDOVER.md section 10 and handover/PUBLISH-PROMPT-TEMPLATE.md):
   1. Verify the archive SHA-256. **Stop on a mismatch.**
   2. Clone albucur/matter-kitchen, note the current main sha, and **push `backup/main-<current main sha>` before touching main**; confirm it exists on GitHub.
   3. Replace main's content with the archive, **keeping `refs/` and `.nojekyll`** (both are also inside the archive).
   4. Commit as **albucur <albucur@users.noreply.github.com>** (`-c user.name=albucur -c user.email=albucur@users.noreply.github.com`), **no `--force`, no `--no-verify`, no amending pushed commits**, and push to `origin main`.
   5. Make a **follow-up commit updating STATUS.md** with the live state and the new sha; push.
   6. **Poll the live URL** https://albucur.github.io/matter-kitchen/index.html for HTTP 200 and for the new service-worker cache name (`sw.js` shows `mk-vX`) and the new build label (`build vX` in the page).
   7. Report back to you (shas included, for STATUS.md).
4. One fresh, small, focused cloud-agent run per publish. Never reuse a long run. (C2, A18.)
5. Rollback (`git push origin backup/...:main --force`) only with Alex's explicit approval.
6. The box has no GitHub push credentials of its own in the original setup. Never ask for, store or print a token. If your account differs, the rule is the same: the cloud agent publishes, you do not.

### (c) Conservative milestones; never publish partial milestones
- Split work into a few conservative milestones: not dozens of tiny rebuilds, not one giant run. Save a numbered version after each (store archive + SHA-256, optionally a `milestone/vNN` branch). (C3.)
- Publish only complete features or sections (never half a chapter), or when Alex asks. Never leave large amounts of work unsaved.
- Approval gates (A4): Alex approves the M0 proposal before content, the chapter script and checkride plan before art and full items, and the style swatch before any panel (the swatch is approved and lives in `refs/style-swatch-forge-kitchen.png`). Every publish needs his explicit "publish".

### (d) Backups with SHA-256; keep 1 to 2 previous
- After every milestone: archive + `.sha256` + `MANIFEST.txt` in `/cursor/stores/<your-store-id>/backups/matter-kitchen/vX/`. Verify on a fresh clone or unpack.
- Art: dual backup of every batch (raw sheets, crops, model sheets, prompts) to the store (`.../backups/matter-kitchen/art/<chapter-or-milestone>/`) AND to a non-main staging branch such as `staging/vN-art` (the cloud agent pushes the branch). (A16, C4.)
- `backup/main-<sha>` before every publish. Keep only the previous one or two backups (branches and archives); prune older ones, **asking Alex before the first prune**. (C4.)

### (e) Keep the living docs current at every milestone
STATUS.md (what is live, shas, test results, what waits on Alex, open questions, the "please test on iPad" list), CHANGES.md, PATCH-LIST.md (numbered open fixes; remind Alex when a patch pass comes up), README.md, docs/HANDOVER.md (good enough for a zero-knowledge bot), docs/OWNER-RULES-LEDGER.md (every new owner rule, the same day), docs/plans/ decision logs for judgment calls. The repo is the memory: what lives only in chat is lost. (C5.) Never credentials, passwords or tokens in any file.

### (f) No secrets; passcodes only as hashes
- Passcodes exist in the repo only as SHA-256 hashes in `assets/js/admin.js` (markers `MK_HASH_PROF` and `MK_HASH_DEMO`), written by `tools/set_passcodes.sh` from the environment variables `MK_ADMIN_PASSWORD` and `MK_DEMO_PASSCODE` in a fresh shell. Never echo, log, commit or message a plaintext passcode. (A14, A15, D2.)
- Tests read the Demo passcode from `MK_DEMO_PASS` in your shell only. Ask Alex for it; do not look for it in any file (it is not in any).
- The magic link `?demo=<passcode>` is hash-checked and the parameter is stripped from the address at once, right or wrong.
- The repo is public: no personal emails (only the noreply identity), no vault ids, no logins. Run `tools/grep_gates.py` (secret and passcode gates) every release.
- Professor mode stays LOCKED (empty hash) until Alex provides its passcode, which he has deferred until there are saved games and scores to watch.

### (g) Clean publish reporting
When a publish succeeds cleanly, tell Alex only: **what is live, what changed, the live link, and an iPad checklist.** No backup branch names, commit SHAs or archive hashes. They go in STATUS.md. Surface them only if something deviated or failed. (A19.)

### (h) Progress pings and communication
- Progress updates only at real milestones, at most every 10 to 20 minutes, unless something important happens. (C6.)
- Report every time in **America/New_York (ET)** with the zone label. (A21.)
- Questions to Alex are numbered, each with your recommendation and a default; he answers by number; record answers in STATUS.md ("Decided") and the ledger.
- Ask before irreversible or externally visible actions (publishing, pruning backups, renaming the repo).
- Never tell Alex to use "Reset Computer"; point only to "Update Bot's Computer", after everything is backed up and documented.

### (i) Content guardrails (ledger A1 to A13)
- **No rote.** Never make Avram memorise lists; every fact answers a felt question (why, where from, what constraint, what breaks). Mechanisms, not metaphors; constraints first; derive, then name; history as debugging; never dumb down. (A1, A2.)
- **One science stack:** STACK LINK lines to Build the Suit (physics, albucur/physics-workshop) and Keep It Alive (biology). (A3.)
- **Voice:** short visual beats (2 to 4 caption lines, about 40 words per panel, 6 to 12 panels per lesson), dry wit, at most one joke per panel; words live in HTML captions, never in images. (A5.)
- **Toys must be challenging:** a goal you can fail, a constraint, a hidden quantity, par and stars, a failure that teaches, a break-one-rule switch, a deterministic `window.MK_TOY_<name>` hook, calculus-free. (A7.)
- **Batch Tests: NO multiple choice**, 3 to 5 minutes, stars. (A8.)
- **RECIPE CODE:** LITE and DEEP CODE, SYMBOL KEY, tappable symbols, math-tool pop-ups, strict badge audit (VECTOR only on directional quantities such as dipoles, never on scalars), DEPRECATED cards, `?from=` return links. (A9.)
- **CASS ASKS:** 4 tiers (Kitchen Bench, Foundry, Refinery, Kiln/Reactor; tier 4 cloaked until a perfect tier 3), splash spec (2.5 s Canvas, SKIP, reduced motion, below 3 Hz flashing), units required, seeded RNG with a 200-seed sanity check, heavy-math flags in data only plus a Heavy-Math Quick Index in review PDFs. (A10.)
- **Copy guardrail:** mark extra material with `BONUS:` alone, with no other wording about where it comes from, in UI, copy or PDFs. The grep gate fails on the forbidden phrasings. (A11.)
- **Chemical safety:** principle only; no procedures, quantities or conditions for anything dangerous; "never try this" where tempting. (A12.)
- **Offline math:** KaTeX 0.16.22 + mhchem vendored in `assets/vendor/katex/`, one helper `assets/js/math.js`, delimiters `\( \)` and `\[ \]` only, never `$$`, chemical equations always in `\ce{}`. Zero CDN calls; zero `.katex-error`; works offline. (A13.)
- **Platform:** iPad Safari first; 100 % static; offline-capable via the Service Worker; touch targets 44 px or more; zero horizontal overflow at the test viewports. (A13.)
- **SymPy answer-key gate:** `python3 tests/verify_answers.py` must exit 0 before any milestone ships, and runs first in the regression. (A17.)
- **Owner name:** Alex Bucur (headings use "★ ALEX").
- **Deliverables for Alex on Windows:** review documents are Word .docx with real headings, repeating table headers, callouts, running header and "Page X of Y" footer, no raw Markdown; render to PDF and PNG and check before sending; back them up. (A20.)

### (j) Art canon and layout rules
- **Only Avram has blue hair** (blue streaks / blue top). Nobody else, ever. Cass has dark auburn hair, Mo Larr light brown to ginger, historical figures wigs or grey/brown. A cyan hologram rim-glow on historical figures is a glow, not blue hair. After every art batch, run the blue-hair check (docs/art-bluehair-audit.md). (Alex, Dec 13, 2026.)
- Avram's face comes only from the canonical refs (`refs/avram-arena-drums.png`, `refs/avram-bunk-stretch.png`, from the kids-character-kit skill in handover/skills/); never draw his face from words. Lab sheets and historical sheets are never mixed; historical prompts say "NO modern people, NO teenagers"; no text, letters, numbers or logos in any image; teen-safe art. (A16.)
- Cast rules: Cass is a teen peer, never romantic, flirty or sexualised; one rare half-smile per chapter, one full smile at the finale; the examiner look (glasses, bun) only on CASS ASKS; the intern is never mocked cruelly; no franchise names or look-alikes. (A6.)
- **iPad layout rule:** every story panel plus its dialogue must fit ONE iPad screen with the header and tab bar visible and no scrolling (proved by `tools/test_fit.py` at 1180x750, 1024x700, 820x1110). **Text size must not be changed** (dialogue font = root font size; the test asserts it). Alex's words: panels "WAY too big"; "Text size IS good, don't touch."
- **Navy dark theme** (palette from the Lyceum app, https://pearl-aurora-eagle-umbra.grok.me/): CSS variables at the top of `assets/css/shared.css`; WCAG AA enforced by `tools/test_contrast.py`.
- **Navigation like the Oil and Water sample, on dark:** prev arrow, dots, next arrow and "n / N" under the image. **Consistent inline-SVG tab icons** from `assets/js/icons.js` on every tab and heading.

### (k) Avram's personal tie-ins (owner update, Dec 13, 2026)
Ice hockey is his PRINCIPAL tie-in and primary analogy source (target: at least one hockey beat per lesson). Volleyball and drums are secondary (1 to 2 per chapter). Video games stay in. Brand names are not used in the app (grep-gated).

### (l) QA gate (ledger A17, C-rules)
Python SymPy gate first; then Playwright at the 4 viewports (1024x768, 1180x820, 768x1024 touch, 1440x900) plus the 3 iPad-visible sizes for the fit test; zero console and page errors, broken images, bad status codes, overflow; touch targets 44 px or more; every toy mission won and failed; every checkride item right and wrong; zero `.katex-error` and zero external requests, online and offline; content greps. Look at every new screen once. "Headless is not an iPad": keep the "please test on iPad" list in STATUS.md.

---

## Ledger coverage map (nothing dropped)

| Ledger rule | Where it lives above |
|---|---|
| A1 no rote · A2 mechanisms, constraints, derive then name · A3 one science stack | (i) |
| A4 approvals before content / art / panels | (c) |
| A5 voice and pacing · A6 cast rules · A16 art | (i), (j) |
| A7 toys · A8 Batch Tests · A9 RECIPE CODE · A10 CASS ASKS · A11 BONUS · A12 safety · A13 platform | (i) |
| A14 passcode hashes · A15 no secrets | (f) |
| A17 QA gate | (l), (i) |
| A18 clean-clone releases; cloud agent publishes only after "publish" | (a), (b) |
| A19 clean publish reporting | (g) |
| A20 Windows-friendly .docx | (i) |
| A21 times in ET | (h) |
| B1 to B16 (M0 decisions) | docs/OWNER-RULES-LEDGER.md section B (binding; summarised in docs/HANDOVER.md section 1) |
| C1 build on the box · C2 cloud agent publish-only · C3 milestones · C4 backups · C5 documentation · C6 cost and stability, pings | (a), (b), (c), (d), (e), (h) |
| D1 tie-ins · D2 Demo passcode | (k), (f) |
| D3 to D7 (iPad fit, navy and icons, blue-hair canon, Professor deferral, zero-start handover) | (j), (f), (b) and the ledger |
