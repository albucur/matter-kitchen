# Batch VIII · Electron Traffic — Art Manifest

- **Branch:** `wip/m8-batch8-art` (cut from `origin/main` at v1.9.0)
- **Target release:** v1.10.0
- **Source:** only the 9 existing WebPs from `assets/art/batch8/` on `origin/wip/m8-batch8`. That older branch was not merged.
- **Format:** Exact-slot painterly WebP (RGB, Pillow `quality=90, method=6`), zero cropping, zero stretching, Swatch C palette (Apothecary Brass & Midnight Teal), zero text in art.
- **Count:** 9 / 9 slots done and visually verified. Eight slots are tonal relights of the existing art; `thumb-viii3.webp` was later regenerated to correct the science (see below).

| Slot ID | Filename | Dimensions | Aspect | Status | Brief (from Master Plan) |
|---|---|---|---|---|---|
| `batch8-banner` | `assets/art/batch8/banner.webp` | 1280 × 720 | 16:9 | done | Wide banner: Zinc, copper and a stacked pile with wires |
| `batch8-opener` | `assets/art/batch8/opener.webp` | 1280 × 720 | 16:9 | done | Opening page: A dead radio mast and a rust-streaked hull |
| `batch8-closer` | `assets/art/batch8/closer.webp` | 1280 × 720 | 16:9 | done | Closing page: Radio lamp lit; the repaired boat riding clean |
| `batch8-thumb-viii1` | `assets/art/batch8/thumb-viii1.webp` | 960 × 720 | 4:3 | done | VIII.1 · Follow the Electron: rusty nail in blue solution |
| `batch8-thumb-viii2` | `assets/art/batch8/thumb-viii2.webp` | 960 × 720 | 4:3 | done | VIII.2 · Who Wants Them More? four metal strips in four dishes |
| `batch8-thumb-viii3` | `assets/art/batch8/thumb-viii3.webp` | 960 × 720 | 4:3 | done | VIII.3 · The Pile: zinc and copper stack making an electric spark |
| `batch8-thumb-viii4` | `assets/art/batch8/thumb-viii4.webp` | 960 × 720 | 4:3 | done | VIII.4 · Running It Backwards: bubbles rising from two electrodes |
| `batch8-thumb-viii5` | `assets/art/batch8/thumb-viii5.webp` | 960 × 720 | 4:3 | done | VIII.5 · The Sacrificial Shield: zinc block on a ship's hull |
| `batch8-thumb-acid` | `assets/art/batch8/thumb-acid.webp` | 960 × 720 | 4:3 | done | Acid Test VIII: Cass's examiner clipboard beside Batch VIII's unlocked materials (battery and zinc block) |

## Prompts & Style References

- **Style lock:** Existing Batch VIII oil-on-canvas impasto paintings: midnight teal glazed ceramic tile walls or the nocturnal Saltmarsh quay, weathered timber/stone, glowing verdigris-brass hurricane lantern, copper and zinc, zero text/labels/logos. These paintings were later used as the style reference for Batch IX.
- The original generation prompts were not recorded on `wip/m8-batch8`. The entries below are the slot briefs from `docs/MASTER-SCRIPT-AND-ART-PLAN.md` Section 6, used as tracking references; they are not the original prompts.

### `banner.webp` (1280 × 720, 16:9)
> Wide banner: Zinc, copper and a stacked pile with wires. Reused existing painting; tonal relight only.

### `opener.webp` (1280 × 720, 16:9)
> Opening page: A dead radio mast and a rust-streaked hull. Reused existing painting; tonal relight only.

### `closer.webp` (1280 × 720, 16:9)
> Closing page: Radio lamp lit; the repaired boat riding clean. Reused existing painting; tonal relight only.

### `thumb-viii1.webp` (960 × 720, 4:3)
> VIII.1 · Follow the Electron: rusty nail in blue solution. Reused existing painting; tonal relight only.

### `thumb-viii2.webp` (960 × 720, 4:3)
> VIII.2 · Who Wants Them More? four metal strips in four dishes. Reused existing painting; tonal relight only.

### `thumb-viii3.webp` (960 × 720, 4:3)
> VIII.3 · The Pile: zinc and copper stack. Original slot (since replaced): existing painting of the pile lighting a lamp; tonal relight only. The current file is described at the end of this manifest.

### `thumb-viii4.webp` (960 × 720, 4:3)
> VIII.4 · Running It Backwards: bubbles rising from two electrodes. Reused existing painting; tonal relight only.

### `thumb-viii5.webp` (960 × 720, 4:3)
> VIII.5 · The Sacrificial Shield: zinc block on a ship's hull. Reused existing painting; tonal relight only.

### `thumb-acid.webp` (960 × 720, 4:3)
> Acid Test VIII: Cass's examiner clipboard beside Batch VIII's unlocked materials (battery and zinc block). Reused existing painting; tonal relight only.

## Completeness Check

- `docs/MASTER-SCRIPT-AND-ART-PLAN.md` Section 6 lists 3 page images (banner, opening page, closing page), 5 Bench File thumbnails and 1 Acid Test tile for Batch VIII. `docs/HANDOVER.md` sections 6 to 8 require the same 9 painterly WebPs under the filenames above. All 9 are present; nothing is missing.
- The master plan is an earlier review draft and gives older sizes and formats. Current approved slots, as in `docs/HANDOVER.md` and Batches II–VII, are the 1280 × 720 and 960 × 720 WebPs used here.
- Story panels (50 scientific SVGs) and Storeroom illustrations (15 SVGs) go into `assets/art/ch8/` during the Batch VIII code build.
- Specimen Shelf cards (the plan lists 20; shipped Batches have 32) and the Apparatus diagram are drawn in code in `assets/js/drawers8.js`, as in previous Batches. The plan lists 8 new historical model sheets for Batch VIII; no new model sheet is required by the current handover art list.

## Notes for Bolt-In (v1.10.0)
- Copy `assets/art/batch8/` from this branch onto the v1.10.0 build branch cut from current `main`: `git checkout origin/wip/m8-batch8-art -- assets/art/batch8/` (remove or keep `MANIFEST.md` as desired; keep `sw.js` precache updated via `tools/gen_pre.py`, then check that the install, activate and fetch handlers are still in `sw.js`).
- Prefer these relit files over the original dark files on `wip/m8-batch8`. The original dark files remain unchanged on that branch.
- Story panels (50 scientific SVGs) and Storeroom illustrations (15 SVGs) are generated during the Batch VIII code build, matching Batches II–VII.
- All 9 images passed visual inspection beside their originals. No text, logos or people were seen.
- Code, `sw.js`, the build label and `main` are untouched.

## Night-for-Day Relight (2026-12-29)

Owner note: AI-generated night scenes and dark interiors were coming out too dark for the eye to read. All 9 slots were relit with the same tonal-grade method as the existing live art, documented in `docs/art-manifests/relight-audit.md` on `wip/art-relight`, so Batch VIII matches the other batches.

**Method.** Graded, not regenerated. A per-image gamma curve on luminance lifts shadows and midtones, chosen so the median reaches about 66, and eases back to the original between luminance 0.55 and 0.90 to protect bright practical lights. The black point stays black. Hue is kept by scaling the RGB channels together, so the Swatch C teal and brass remain. Colour noise in the lifted shadows was smoothed slightly (Gaussian blur, sigma 3, on chroma, weighted toward originally dark pixels). No cool tint was added: the existing cool blue night and teal walls and the warm lantern light both become clearer with the lift. Composition, brushwork and framing are unchanged. Output is RGB WebP, quality 90, method 6, at the same filename and exact size, with no cropping. Every result was viewed beside its original before acceptance.

**Target:** median luma about 60–66, and under 30% of pixels below luma 40, while still reading as night or dusk. Luma is Rec. 709 on 8-bit sRGB values (0.2126 R + 0.7152 G + 0.0722 B). After values were measured on the saved WebP files.

| File | Before median | Before mean | Before % < 40 | After median | After mean | After % < 40 | Gamma | Treatment |
|---|---|---|---|---|---|---|---|---|
| `banner.webp` | 20.5 | 29.0 | 79.2% | 65.6 | 73.3 | 8.6% | 0.536 | tonal grade |
| `opener.webp` | 18.0 | 22.8 | 88.9% | 65.6 | 69.6 | 8.0% | 0.510 | tonal grade |
| `closer.webp` | 15.1 | 19.6 | 91.6% | 65.6 | 69.1 | 8.7% | 0.478 | tonal grade |
| `thumb-viii1.webp` | 22.6 | 32.3 | 75.5% | 65.6 | 73.9 | 10.4% | 0.558 | tonal grade |
| `thumb-viii2.webp` | 24.0 | 33.7 | 73.9% | 65.6 | 73.9 | 11.2% | 0.572 | tonal grade |
| `thumb-viii3.webp` | 19.3 | 29.8 | 78.2% | 65.6 | 74.7 | 11.2% | 0.524 | tonal grade |
| `thumb-viii4.webp` | 21.2 | 29.6 | 77.8% | 65.6 | 72.5 | 11.7% | 0.544 | tonal grade |
| `thumb-viii5.webp` | 21.1 | 30.2 | 75.7% | 65.6 | 73.4 | 12.9% | 0.542 | tonal grade |
| `thumb-acid.webp` | 24.7 | 48.3 | 67.3% | 65.8 | 85.0 | 13.4% | 0.579 | tonal grade |

Total size: 1.89 MB before, 2.08 MB after.

## Brightness pullback (owner feedback 2026-12-30)

Owner feedback: the night-for-day relight was "a bit overdone in brightness". The relit images were pulled back to be darker and moodier while staying readable. This is not a return to the old near-black.

**Method.** Each of the 9 files was regraded from its ORIGINAL on `origin/wip/m8-batch8` (`assets/art/batch8/`), not darkened from the first graded file, with the same tonal grade as the first relight and a gentler per-image gamma, solved so the saved file lands at median 46.5. Black point kept, hue kept, highlights protected, same chroma smoothing. RGB WebP quality 90 method 6, same filenames and exact sizes, nothing cropped.

**New target:** median luma about 45-48, with roughly 30-45% of pixels below luma 40 (Rec. 709, measured on the saved files).

**Result:** pullback median 46.5-46.5 (first relight 65.6-65.8); 35.2% to 41.0% of pixels below 40. The relight table above records the first relight and is kept for reference.

| File | Original median | First relight median | First relight %<40 | Pullback median | Pullback mean | Pullback %<40 | Gamma |
|---|---|---|---|---|---|---|---|
| `batch8/banner.webp` | 20.5 | 65.6 | 8.6% | 46.5 | 54.9 | 37.2% | 0.672 |
| `batch8/closer.webp` | 15.1 | 65.6 | 8.7% | 46.5 | 50.8 | 35.7% | 0.599 |
| `batch8/opener.webp` | 18.0 | 65.6 | 8.0% | 46.5 | 51.1 | 35.2% | 0.639 |
| `batch8/thumb-acid.webp` | 24.7 | 65.8 | 13.4% | 46.5 | 68.2 | 41.0% | 0.726 |
| `batch8/thumb-viii1.webp` | 22.6 | 65.6 | 10.4% | 46.5 | 55.8 | 38.2% | 0.699 |
| `batch8/thumb-viii2.webp` | 24.0 | 65.6 | 11.2% | 46.5 | 55.8 | 38.8% | 0.716 |
| `batch8/thumb-viii3.webp` | 19.3 | 65.6 | 11.2% | 46.5 | 56.7 | 37.8% | 0.657 |
| `batch8/thumb-viii4.webp` | 21.2 | 65.6 | 11.7% | 46.5 | 54.4 | 38.4% | 0.682 |
| `batch8/thumb-viii5.webp` | 21.1 | 65.6 | 12.9% | 46.5 | 55.3 | 38.6% | 0.679 |

## Scientific correction: thumb-viii3.webp (2026-12-30)

- The previous `thumb-viii3.webp` showed the voltaic pile wired into a flame lamp, which a pile cannot power. It was regenerated in the same painterly Swatch C style.
- The new image shows a voltaic pile of alternating silver-grey zinc and orange copper discs with cloth separators. A copper wire runs from the top terminal to a blue electric spark at the bottom terminal, with a trailing coil of wire and spare zinc and copper discs on the bench. The oil lantern on the left is a separate light source and is not connected to the pile. No text.
- The full 4:3 image was downscaled to 960 × 720 with no cropping and saved as RGB WebP, quality 90, method 6. Same filename and size.
- Median luma 46.5 (previous version 46.5), mean 55.6, 36.7% of pixels below luma 40. The minimum stays at true black.
