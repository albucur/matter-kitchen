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
