# handover/plans · planning documents

Dated Dec 13, 2026 (ET). Read-only background; the working copies that tools read are in docs/plans/.

| File | What |
|---|---|
| matter-kitchen-brief.md | The original operating manual (brief v1.1, Dec 12, 2026): mission, philosophy, 6-layer chapter loop, CASS ASKS, modes, architecture, QA, backup and publish workflow, milestone cadence, communication rules. **It calls the owner "Gerry Hendley", a placeholder: the owner is Alex Bucur.** Where it differs from docs/OWNER-RULES-LEDGER.md (for example the overlay-archive publish in brief 3.6, replaced by full numbered archives), the ledger wins. |
| matter-kitchen-ch1-script-and-plan.docx | Word review document for Chapter I (script, toys, Batch Tests, cards, checkride plan), built by tools/docgen/build_ch1_doc.py from docs/plans/ch1-script.md and ch1-checkride-plan.md |
| md-exports/matter-kitchen-ch1-script-and-plan.md | Markdown text export of that .docx |
| md-exports/matter-kitchen-m0-proposal.md | Markdown text export of docs/plans/m0-proposal.docx (the approved Milestone 0 proposal: concept, cast, the 9-chapter map with lessons and toys, checkride ladder, 16 open questions) |
| m0-generator/ | build.py, chapters.py, lib.py: the Python that wrote the M0 proposal .docx (needs python-docx; it expects to be run from /workspace/mk-m0 and writes /workspace/matter-kitchen-m0-proposal.docx: edit those two paths). chapters.py holds the nine-chapter curriculum data. |

Note: there was no separate Milestone 1 style-swatch document; the approved swatch is refs/style-swatch-forge-kitchen.png (prompt in tools/prompts-swatch/).
