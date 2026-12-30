# Matter Kitchen · OWNER RULES LEDGER

**This ledger is the authority. Newest standing rules: section E, which overrides older entries.** docs/WORKFLOW-RULES.md restates the workflow rules in working order and maps every rule here to its place (coverage map at the bottom of that file); README-FIRST.md boxes them at the top. Never drop or soften a rule here; add new ones the same day.

Every owner rule and decision, dated (ET). New rules are added the same day. The brief (docs: matter-kitchen-brief.md, v1.1, Dec 12, 2026) is the base.

## A. Non-negotiables from the brief

1. No rote: never make Avram memorise lists; every fact answers a felt question (why, where from, what constraint, what breaks).
2. Mechanisms, not metaphors; constraints first; derive, then name; history as debugging; never dumb down.
3. One science stack: STACK LINK lines to Build the Suit (physics) and Keep It Alive (biology).
4. M0 approval before content; script and checkride plan approval before art and full items; style swatch approval before any panel.
5. Voice: short visual beats (2 to 4 caption lines, about 40 words per panel, 6 to 12 panels per lesson), dry wit, at most one joke per panel; words in HTML captions, never in images.
6. Cast rules: Cass is a teen peer, never romantic, flirty or sexualised; rare half-smile per chapter, one full smile at the finale; examiner look only on CASS ASKS. The intern is never mocked cruelly. No franchise names or look-alikes.
7. Toys must be challenging: failable goal, constraint, hidden quantity, par and stars, failure that teaches, break-one-rule switch, deterministic window.MK_TOY_<name> hook, calculus-free.
8. Batch Tests: no multiple choice, 3 to 5 minutes, stars.
9. RECIPE CODE: LITE and DEEP CODE, SYMBOL KEY, tappable symbols, math-tool pop-ups, strict badge audit (VECTOR only on directional quantities such as dipoles; never on scalars), DEPRECATED cards, ?from= return links.
10. CASS ASKS: 4 tiers, splash spec (2.5 s Canvas, SKIP, reduced motion, below 3 Hz), units required, seeded RNG with 200-seed sanity, heavy-math flags in data only plus a Heavy-Math Quick Index in review PDFs.
11. Copy guardrail: mark extra material with BONUS: alone, with no other phrasing about where it comes from, in UI, copy or PDFs. Automated grep for the forbidden phrasing in the test suite.
12. Chemical safety: principle only; no procedures, quantities or conditions for anything dangerous; "never try this" where tempting.
13. iPad Safari first; 100 % static, offline-capable; zero CDN calls; KaTeX + mhchem vendored; touch targets 44 px or more; zero horizontal overflow at 4 viewports.
14. Passcodes as SHA-256 hashes only, from environment values; never written anywhere in plaintext.
15. No secrets anywhere; secret grep every release; the repo is public.
16. Art: Avram's face only from the canonical refs, never from words; lab and historical sheets never mixed; historical prompts say "NO modern people, NO teenagers"; no text in images; teen-safe art; dual backup of every art batch (store + non-main staging branch).
17. QA gate: Playwright at 4 viewports; Python answer-key gate (verify_answers.py exits 0) before any milestone ships; every new screen looked at once.
18. Clean-clone releases; overlay archives with sha256 and manifest in the store; CloudAgent publishes only after the owner says publish.
19. Clean publish reporting: no branch names, SHAs or hashes to the owner unless something deviated.
20. Windows-friendly deliverables: Word .docx with real headings, repeating table headers, callouts, running header and Page X of Y footer, no raw Markdown.
21. Times reported in America/New_York (ET).

## B. M0 decisions (approved Dec 13, 2026, all 16 defaults)

1. Hub: the Matter Synthesizer at Saltmarsh Landing.
2. Ghost guide: Lavoisier's hologram, entering in IV.5; Dorothy Hodgkin stars in Chapter IX.
3. Anchor book: none as the spine; The Disappearing Spoon for STOREROOM stories (Napoleon's Buttons optional for VIII and IX); BONUS: marks extra material.
4. Nine chapters plus the Finale (VII and VIII not merged).
5. Tier names Kitchen Bench → Foundry → Refinery → Kiln / Reactor with splashes 100 °C · 1,500 °C · 450 °C at 200 atm · 3,000 °C and up.
6. Nucleus: isotope notation, cross-app links and STOREROOM records (Meitner) only, plus the cloaked tier 4; no nuclear lessons.
7. Repo albucur/matter-kitchen, public, GitHub Pages (not Vercel).
8. Batch Tests from Chapter I onward.
9. Five lessons per chapter (45 total) with one STRETCH each; move to the optional shelf only if playtesting shows it is too hard.
10. Moles and gases in I, acids / bases / pH in IV, spectra opening II.
11. Cast names approved: Cass, Mo Larr, Baron Rust, Flashpoint, Count Equilibrium, The Sludge, Cubey.
12. Reuse the two Build the Suit Avram canonicals (arena drums, bunk stretch), copied into refs/ in M1.
13. M1 starts with a single Forge Kitchen style swatch for approval.
14. Optional shelf name: SIDE BURNER.
15. Haber's wartime work: one calm caption in VI.5 plus one STOREROOM record; factual, never graphic.
16. DEMO MODE button on the hub from v1.

## C. Standing workflow rules (owner, Dec 13, 2026)

1. Build on the box, not in the Cursor agent: keep a working copy there; all coding, test runs, typechecks, builds, screenshots and screenshot review on the box. The CloudAgent never writes features, never runs the full test and build cycle, never takes or reads screenshots or images.
2. The CloudAgent only publishes finished, verified work: pack each passing milestone as a numbered archive (site-vNN.tar.gz) in the persistent store with its SHA-256; then a short exact job: (a) create backup/main-<current main sha>; (b) verify the archive SHA-256, stop on mismatch; (c) replace main's content with the archive, keeping named folders, commit with the given message, push; (d) follow-up commit updating STATUS.md with the new sha; (e) quick live checks (named URLs return 200, version string shows) and report the shas. One fresh, small, focused CloudAgent run per publish.
3. Conservative milestones; save a numbered version after each (store archive + SHA-256, optionally a milestone/vNN branch); publish only complete features or sections, or when the owner asks; never leave large amounts of work unsaved.
4. Backups: create backup/main-<sha> before every publish; keep only the previous one or two backups (branches and archives) and prune older ones.
5. Documentation: STATUS.md current after every step (what's live, shas, test results, what waits on the owner, open questions, please-test checklist); HANDOVER.md and README.md good enough for a zero-knowledge bot; a patch list; never credentials, passwords or tokens in any file.
6. Cost and stability: look at a screenshot once, note it, move on; run long jobs in the background; resume from the last saved milestone after a crash; progress updates only at real milestones (every 10 to 20 minutes at most) unless something important happens.

7. Publish details (brief 3.7, confirmed in practice Dec 13, 2026): the cloud agent pushes backup/main-<current main sha> and confirms it exists before touching main; verifies the archive SHA-256 and stops on a mismatch; replaces main keeping refs/ and .nojekyll; commits as albucur <albucur@users.noreply.github.com> with no --force, no --no-verify and no amending of pushed commits; pushes; makes a follow-up commit updating STATUS.md; polls the live URL for HTTP 200 and the new sw.js cache name and build label. Rollback by force-push only with the owner's explicit approval.
8. Never push to main without the owner's explicit OK ("publish"). Never ask for, store or print a token. Ask before irreversible or externally visible actions (publishing, pruning backups, renaming the repo). Never tell the owner to use "Reset Computer"; point only to "Update Bot's Computer" after everything is backed up and documented.
9. Questions to the owner are numbered, each with a recommendation and a default; he answers by number; answers are recorded in STATUS.md and here. The repo is the memory: what lives only in chat is lost.

## D. Owner updates

1. (Dec 13, 2026) Avram's tie-ins: ice hockey is his PRINCIPAL personal tie-in and primary analogy source; volleyball and drums are secondary; video games stay in. Applies to the Chapter I script and every future script (target: at least one hockey beat per lesson; volleyball and drums one or two per chapter).
2. (Dec 13, 2026) Demo-mode passcode set by Alex; stored only as a SHA-256 hash in assets/js/admin.js. Professor mode stays locked until Alex provides its passcode.
3. (Dec 13, 2026, after the iPad test of v1) Art panels were "WAY too big": every story panel plus its text must fit ONE iPad screen with its heading and buttons (header and tab bar) visible, no scrolling. "Text size IS good, don't touch." Done in v1.1 (tools/test_fit.py proves all 54 panels at 3 iPad sizes).
4. (Dec 13, 2026) Navigation like the Oil and Water sample (prev arrow, dots, next arrow, n / N counter) but NOT on a white background; icons on the tabs, consistent through the whole app; dark mode style, the ideal being the navy of the Lyceum app (https://pearl-aurora-eagle-umbra.grok.me/). Done in v1.1.
5. (Dec 13, 2026) Blue-hair canon: only Avram has blue streaks. Anyone else drawn with blue hair must be regenerated; Avram is fine as is. The audit found no blue-haired non-Avram character; it found p52 and p53 showing Mo where the script says Avram (and Cass), and Alex said "yes" to redrawing both (done in v1.1; docs/art-bluehair-audit.md).
6. (Dec 13, 2026) Professor mode: deferred. "We'll worry about professor mode later as we don't have any saved games and scores to watch." It stays locked (empty hash) until Alex provides the passcode.
7. (Dec 13, 2026) Zero-start handover: after all tests and publishing, update all files in GitHub, including everything a bot on another account would need from the local computer; update the handover, status and read-me-first files; make it a "zero start" handover for an account that knows nothing about this app; hand over the workflow rules prominently so they do not get lost; provide a short copy/paste onboarding pointer for the new bot's first message. Done in v1.2.1: README-FIRST.md, docs/WORKFLOW-RULES.md, docs/HANDOVER.md, handover/ (skills, plans, screenshots, publish template, ONBOARDING-PROMPT.md). Alex has two Grok Bot accounts; the other has no memory, box files, skills or chat history from this one.

## E. Standing rules locked Dec 23 to 24, 2026 (ET)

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

## F. Zero-start handover at v1.9.0 (Dec 29, 2026 ET)

State recorded: **v1.9.0 live on `main`**, Batches I to VII published; cache `mk-v1.9`; 810 precached files; all 13 QA gates at 0 failures. Next: Batch VIII · Electron Traffic (v1.10.0), whose 9 painterly WebPs are already on `origin/wip/m8-batch8`; then Batch IX · Long Chains & Molecules That Heal (v1.11.0) and Finale · The Grand Batch (v2.0.0).

Alex asked (Dec 29, 2026) for a zero-start handover for a bot on another account with no context and no files, with everything pushed to GitHub and the status and read-me-first files current. Alex confirmed that reference photos and character kits may be kept in the repo.

Rules confirmed in practice while building Batches II to VII (these restate and extend section E; nothing in E is dropped):

1. Portrait fallback is checked at 768 × 1024 alongside the fixed 1180 × 820 landscape frame.
2. 16 px floor: chart labels that would shrink move into a 16 px HTML key under the chart (first done for the V.2 Fuel Trial).
3. `assets/css/shell.css` stays untouched; Batch-specific layout fixes live in that Batch's own drawersN.js, scoped to that Batch (portrait Specimen Shelf uses 3 columns).
4. Each new drawersN.js delegates earlier Batch tabs to the earlier drawers, so Batch I and all earlier Batches keep working.
5. After `python3 tools/gen_pre.py`, check that sw.js still has its install, activate and fetch handlers.
6. Pre-built art on a `wip/` branch is reused, never regenerated.
7. Keep exactly two release backups in the persistent store.
8. Publish on Alex's command only; clean publish reports carry no commit hashes.
9. Check usage between milestones and stop before the limit.
10. No secret, token or plaintext passcode in any committed file, PDF, report or prompt.

## G. Relit art and the full v2 build (Dec 29 to 30, 2026 ET)

1. Night scenes and dark interiors use Hollywood night-for-day: readable midtones and clear silhouettes, without washing the frame out. After the first relight, Alex found it a bit overdone in brightness; the art was pulled back to a middle brightness of about 46 (of 255), which he approved.
2. The gold banner label fix is approved: a soft dark backing behind the gold label only, in `assets/css/shared.css`; `assets/css/shell.css` stays untouched.
3. Alex approved building everything through Batch VIII, Batch IX and the Finale (v2.0.0), starting with the relit art for Batches I to VII. Work in reasonable milestones on `wip/v2-build`, push tested milestones to GitHub, and keep two backups, pruning the oldest after each new one. Do not publish until Alex says so. Make reasonable assumptions and highlight them in the morning report; park anything blocked and work around it. Alex said usage need not be checked during this run.
4. Superseding the Batch VIII art location recorded in section F: Batch VIII art is on `origin/wip/m8-batch8-art`; Batch IX art is on `origin/wip/m9-batch9-art`; Finale art is on `origin/wip/m10-finale-art` (`assets/art/finale/`).
