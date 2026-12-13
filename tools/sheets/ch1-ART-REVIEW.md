# Matter Kitchen · Chapter I Art Review (Stage M1A)

Date: Dec 13, 2026 (ET). Reviewer: Grok Bot (each contact sheet viewed once).

## What was generated

| Batch | Calls | Output |
|---|---|---|
| Cast model sheets | 3 | refs/model-sheet-avram.jpg (both Avram canonicals + swatch passed), refs/model-sheet-cass.jpg (default, sceptic, examiner look, half-smile), refs/model-sheet-mo-cubey.jpg |
| Historical model sheets | 2 | refs/model-sheet-hist-a.jpg (Lavoisier, Marie-Anne Paulze Lavoisier, Priestley, Dalton), refs/model-sheet-hist-b.jpg (Avogadro, Cannizzaro, Proust, Boyle). No Avram refs; "NO modern people, NO teenagers". |
| Lab 2x2 sheets | 11 + 3 rerolls | tools/sheets/ch1-lab-01..11.jpg, ch1-lab-r1..r3.jpg. Refs: avram-arena-drums, avram-bunk-stretch, model-sheet-cass, model-sheet-mo-cubey, style swatch (5 is the tool's working maximum; 6 refs returned HTTP 400). |
| Historical 2x2 sheets | 6 | tools/sheets/ch1-hist-01..06.jpg. Refs: the two historical model sheets only. |
| Test calls (discarded) | 3 | reference-count probe |

Total image calls: 28. Sheet-to-panel map: tools/prompts-ch1/sheet-map.json. Prompts: tools/prompts-ch1/*.txt. Crops: python3 tools/crop_ch1.py (uses tools/crop_sheet.py and tools/prompts-ch1/overrides.json).

Output: 54 story panels assets/art/ch1/p1..p54.jpg and 8 STOREROOM thumbnails a1..a8.jpg, all 576x432 JPEG q80 (avg about 45 KB); 15 cast portraits in assets/art/cast/ (480 px wide).

## Rerolls and fixes (severe defects only)

| Panel | Defect | Fix |
|---|---|---|
| p24, p25, p37, p42, p43, p44 | Avram drawn twice in one panel (two canonical refs read as two boys) | Rerolled on ch1-lab-r1 / r2 with "exactly ONE boy with blue hair" |
| p11 | A second face-bearing cube (Cubey must appear once per chapter, in p20) plus a corner digit | Rerolled (r2) |
| p3 | Avram stood in for Cass | Rerolled (r3) |
| p22 | Cass in the examiner look (glasses, bun) outside CASS ASKS | Rerolled (r3) |
| p8, p54 | Weaker first takes | Spare-slot alternates used |
| p8, p9, p12, p13, p24, p25, p37, p42, p54, a1, a4, a7 | Small panel digits drawn in a corner | Cropped away (overrides.json crop boxes, re-fit to 4:3) |

## Kept minor flaws (log; candidates for a later patch pass)

1. p19: Cass on a plain parchment background (model-sheet look) instead of the workshop. Reroll attempt put faces on the beakers, so the first take is kept. PATCH-LIST.
2. p41: Cass wears the examiner glasses outside CASS ASKS. Reroll attempt put a face on a jar, so the first take is kept. PATCH-LIST.
3. p18: Avram wears a lab coat and green gloves (blended with Mo's look); Cass correct.
4. p1, p3, p14, a7: small floating ball-and-stick molecule icons in the sky or background; decorative, no text.
5. p22: Cass wears a red long-sleeve under her apron (Avram's colour) rather than a dark tee.
6. p27: Proust and Berthollet resemble the Lavoisier / Priestley model faces (period look); captions name them.
7. a2: the "three chemists" triptych repeats the Lavoisier face in two of the three frames.
8. p28 / a6: Dalton's look differs a little between young and old panels (intended age gap).
9. Cubey: appears only in p20 (lower left of the salt pan) as scripted; no other face-bearing crystals in the final set.

No mangled faces, no readable text, logos or captions, no teen-safety issues in the kept set. Historical sheets show no modern people or teenagers.

## Alternates on file (not used)

tools/sheets/alt/: p20-alt, p28-alt, p38-alt, p46-alt (and the used p8-alt, p54-alt). tools/sheets/reroll/ keeps every reroll crop, including the rejected p18, p19 and p41 takes.
