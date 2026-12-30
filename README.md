# Matter Kitchen

A chemistry adventure course for Avram (14), built as a static, offline-first web app for iPad Safari. Sister app of Build the Suit (physics, albucur/physics-workshop) and Keep It Alive (biology).

Avram and Cass, the colony quartermaster, are stranded at Saltmarsh Landing with rock, air, seawater, sunlight and fire. Each chapter, Avram derives the chemistry that lets the colony's Matter Synthesizer make a material it cannot live without: clean water and salt, the Element Map, glass, soap, iron and steel, ammonia, batteries, polymers and medicine.

**New to this project (or a bot on another account)? Start with README-FIRST.md, then docs/WORKFLOW-RULES.md (non-negotiable workflow rules).**

- Repo: https://github.com/albucur/matter-kitchen (public)
- Live: https://albucur.github.io/matter-kitchen/index.html (GitHub Pages from main, root, .nojekyll; not Vercel)
- Current state: **v1.9.0** on main and served by Pages (Batches I to VII live; Swatch C frame; service-worker cache mk-v1.9). Next: Batch VIII · Electron Traffic (v1.10.0), whose relit art is on branch wip/m8-batch8-art. Batch IX art is on wip/m9-batch9-art and Finale art on wip/m10-finale-art. See STATUS.md.
- How the work is done: docs/HANDOVER.md. Workflow rules (non-negotiable): docs/WORKFLOW-RULES.md. Owner rules (authority): docs/OWNER-RULES-LEDGER.md. Decisions: docs/plans/V1-DECISION-LOG.md. Open fixes: PATCH-LIST.md. Release notes: CHANGES.md.

## Folder map

| Path | What |
|---|---|
| index.html · toys.html · checkrides.html | Hub, all toys and Batch Tests, all checkrides |
| chapters/ch1/ … chapters/ch7/ | One folder per live Batch: landing page, Acid Test (ride.html, ride-data.js), library, Bench Files f1–f5 (index.html, story.js, toys.js, field.js) |
| deck/ · archive/ · admin/ | RECIPE CODE vault, STOREROOM (records.js), Professor console |
| assets/js · assets/css | Engine (store, admin, math, deck, ride, save, intro…) and styles |
| assets/art/batch1 … batch7 · assets/art/ch1 … ch7 · assets/art/cast | Exact-slot painterly WebPs; story panels and Storeroom art; cast portraits |
| assets/vendor/katex | KaTeX 0.16.22 + mhchem (local, no CDN) |
| sw.js | Service Worker, cache mk-v1.9, PRE list of 810 files (tools/gen_pre.py) |
| tests/ | verify_answers.py (SymPy answer-key gate), dump_ch1.js, constants.json, answer-keys/ch1.json, requirements.txt |
| tools/ | setup_box.sh, run_all_gates.sh, pack_release.sh, verify_archive.sh, test_v1.py, test_fit.py (iPad fit check), test_contrast.py (WCAG AA), test_m1a.py, grep_gates.py, gen_pre.py, gen/ (page generators), set_passcodes.sh, art tools, dev fixture |
| README-FIRST.md | Zero-start entry point for a new bot |
| docs/ | WORKFLOW-RULES.md, HANDOVER.md, OWNER-RULES-LEDGER.md, MASTER-SCRIPT-AND-ART-PLAN.md, CHARACTER-GUIDE.md, CURRICULUM-OUTLINE.md, plans/ |
| handover/ | skills to re-install, planning documents, original brief, screenshots, publish and onboarding prompts |
| refs/ | Canonical references, model sheets, refs/character-kit/ (keep) |
