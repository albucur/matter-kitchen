# Matter Kitchen · OWNER RULES LEDGER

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

## D. Owner updates

1. (Dec 13, 2026) Avram's tie-ins: ice hockey is his PRINCIPAL personal tie-in and primary analogy source; volleyball and drums are secondary; video games stay in. Applies to the Chapter I script and every future script (target: at least one hockey beat per lesson; volleyball and drums one or two per chapter).
2. (Dec 13, 2026) Demo-mode passcode set by Alex; stored only as a SHA-256 hash in assets/js/admin.js. Professor mode stays locked until Alex provides its passcode.
