# Matter Kitchen · PATCH LIST

Numbered open fixes and requests. Remind the owner when a patch pass comes up.

| # | Item | Source | State |
|---|---|---|---|
| 1 | Verify "(check)" facts before captioning: Marie-Anne Paulze Lavoisier studying under Jacques-Louis David; Lothar Meyer's words on Cannizzaro's pamphlet | Ch I script | Closed in v1: teacher not named, Meyer paraphrased (decision log D7.1). Reopen only to add a verified quote |
| 2 | Fold tools/math/ch1_check.py into tests/verify_answers.py with tests/constants.json | M1 | Done in v1 (359 checks) |
| 3 | Write the full Chapter I CASS ASKS item bank (30 items) with 200-seed sanity | M1 | Done in v1 |
| 4 | Pin and vendor a KaTeX version (with mhchem) and record it in HANDOVER.md | M1 engine | Done: KaTeX 0.16.22 + mhchem |
| 5 | Owner name in docs | M1 Phase 1 | Closed: Alex Bucur, headings ★ ALEX |
| 6 | Passcodes: Demo passcode set in v1.2 (stored as a SHA-256 hash only). Professor passcode still not provided, so Professor mode stays locked until MK_ADMIN_PASSWORD is set and tools/set_passcodes.sh is run in a fresh shell | M1 / Alex | Demo done in v1.2; Professor open, waiting on ★ ALEX |
| 7 | Art flaws p19 (Cass on a plain background), p41 (examiner glasses outside CASS ASKS) and the RIVALRY FILE thumbnail a2 | M1A art | Accepted for v1 and v1.1; reroll in a later art pass if wanted |
| 8 | Second art backup on a non-main staging branch (the box cannot push) | M1A | Open: do it in the publish run |
| 9 | Word review sheet for Chapter I (optional) | M1B | Not done; archive and QA took priority |
| 10 | Cold-case CLOSED IN buttons point to the hub until Chapters IV and V exist; repoint them when those chapters ship | M1B | Open (later chapters) |
| 11 | iPad hands-on checks (see STATUS.md) | M1B | Open, waiting on ★ ALEX after publish |
| 12 | Art panels too big; story needed scrolling on iPad | Alex, iPad test of v1 | Done in v1.1: one-panel pager that fits 1180x750, 1024x700 and 820x1110 (tools/test_fit.py) |
| 13 | Story nav like Oil and Water (prev, dots, next, n / N) on a dark background | Alex | Done in v1.1 |
| 14 | Icons on every tab, consistent across the app | Alex | Done in v1.1 (inline SVG in icons.js) |
| 15 | Navy dark mode from the Lyceum palette | Alex | Done in v1.1; Alex to confirm the look on the iPad |
| 16 | p52 and p53 showed Mo instead of Avram | Blue-hair audit | Done in v1.1 (redrawn); p19, p41, a2 still accepted as-is (item 7) |
| 17 | Demo passcode | Alex, Dec 13 | Done in v1.2 (hashed) |
| 18 | Zero-start handover for a bot on another account | Alex, Dec 13 | Done in v1.2.1 (README-FIRST.md, docs/WORKFLOW-RULES.md, docs/HANDOVER.md, handover/) |
| 19 | Professor mode (needs its passcode) | Alex, Dec 13 | Deferred by Alex until there are saved games and scores to watch; see item 6 |
