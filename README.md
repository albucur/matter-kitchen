# Matter Kitchen

A chemistry adventure course for Avram (14), built as a static, offline-first web app for iPad Safari. Sister app of Build the Suit (physics, albucur/physics-workshop) and Keep It Alive (biology).

Avram and Cass, the colony quartermaster, are stranded at Saltmarsh Landing with rock, air, seawater, sunlight and fire. Each chapter, Avram derives the chemistry that lets the colony's Matter Synthesizer make a material it cannot live without: clean water and salt, the Element Map, glass, soap, iron and steel, ammonia, batteries, polymers and medicine.

- Repo: https://github.com/albucur/matter-kitchen (public)
- Live (after publish): https://albucur.github.io/matter-kitchen/index.html (GitHub Pages from main, root, .nojekyll; not Vercel)
- Current state: v1.2 (Chapter I complete, one-screen story pager, tab icons, navy dark mode, Demo mode unlocked) verified on the box; not yet published. See STATUS.md.
- How the work is done: docs/HANDOVER.md. Owner rules: docs/OWNER-RULES-LEDGER.md. Decisions: docs/plans/V1-DECISION-LOG.md. Open fixes: PATCH-LIST.md. Release notes: CHANGES.md.

## Folder map

| Path | What |
|---|---|
| index.html · toys.html · checkrides.html | Hub, all toys and Batch Tests, all checkrides |
| chapters/ch1/ | Chapter I picker (index.html), CASS ASKS (ride.html, ride-data.js), lesson library (ch1lib.js, ch1.css, ch1-keys.js), lessons f1–f5 (index.html, story.js, toys.js, field.js) |
| deck/ · archive/ · admin/ | RECIPE CODE vault, STOREROOM (records.js), Professor console |
| assets/js · assets/css | Engine (store, admin, math, deck, ride, save, intro…) and styles |
| assets/art/ch1 · assets/art/cast | 54 story panels + 8 STOREROOM thumbnails; cast portraits |
| assets/vendor/katex | KaTeX 0.16.22 + mhchem (local, no CDN) |
| sw.js | Service Worker, cache mk-v1.2, PRE list (tools/gen_pre.py) |
| tests/ | verify_answers.py (SymPy answer-key gate), dump_ch1.js, constants.json, answer-keys/ch1.json, requirements.txt |
| tools/ | test_v1.py, test_fit.py (iPad fit check), test_contrast.py (WCAG AA), test_m1a.py, grep_gates.py, gen_pre.py, gen/ (page generators), set_passcodes.sh, art tools, dev fixture |
| docs/ | HANDOVER.md, OWNER-RULES-LEDGER.md, plans/ (M0 proposal, Ch I script and checkride plan, V1 decision log) |
| refs/ | Canonical references and model sheets (keep) |
