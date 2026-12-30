# Relight audit of the existing art (night-for-day)

Branch wip/art-relight, cut from main at v1.9.0. Nothing here is published. sw.js, the build label and all code are untouched.

## Why

Owner rule: AI-generated night scenes and dark interiors often come out far too dark for the human eye. Fix them with Hollywood night-for-day: readable midtones, a cool moonlit or blue-hour key, warm practical lights that read clearly, clear silhouettes, and visible shadow detail. Do not wash the frame out; it should still read as night or dusk, with small areas of rich dark.

## Method

- Measured: every raster image the app ships, 140 files under assets/art/ (Batch I to VII painterly WebPs, the Batch I story panels and Storeroom JPGs in ch1/, and the cast portraits). Batches II to VII story panels in ch2/ to ch7/ are SVG, not raster, so they are not in this audit. Reference sheets in refs/ are not shipped.

- Stats: luma is Rec. 709 (0.2126 R + 0.7152 G + 0.0722 B), 0 to 255. For each image: median luma, mean luma, and the share of pixels with luma below 40.

- Swap rule: an image was relit when its median was under 30 or more than 70% of its pixels were below 40. That picked 56 images. Ranks 57 to 72 (median 30 to 40) are borderline and were left alone.

- Graded, not regenerated: a regeneration test of the darkest image (batch5/closer.webp), using the original as the reference with night-for-day lighting language, came back even darker. A tonal grade also keeps composition, faces, costumes, hair colours and the painterly brushwork exactly as they were, and adds no text. So all 56 were graded.

- The grade: a luminance curve that lifts shadows and midtones and eases back to the original in the highlights, so the black point stays at black and bright practical lights (lantern flames, furnace glow) are not blown out. Hue is kept by scaling the colour channels together. Colour noise in the lifted shadows was smoothed slightly. No cool tint was added, because the scenes already carry blue night walls and warm lantern light, and the lift brings both out. Each file was saved in its original format, with the same filename and pixel dimensions, and nothing was cropped. The WebPs were saved at quality 90 and the JPGs at quality 80 (progressive), matching or slightly above the originals.

- Result: every graded image has a median of about 65 to 66 (target 55 to 95) and 4.6% to 26.1% of pixels below 40 (target under 40%). All 56 were viewed side by side with the originals before being accepted.

- Size: the 56 files grow from 7.40 MB to 9.77 MB (+2.38 MB), because lifted shadow detail compresses less well.


## Swapped images (56), darkest first

| Rank | File (under assets/art/) | Size | Median before | Mean before | %<40 before | Method | Median after | Mean after | %<40 after | Scene |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | batch5/closer.webp | 1280x720 WEBP | 11.3 | 20.0 | 86.8 | graded | 65.4 | 70.2 | 23.5 | night / lantern-lit interior |
| 2 | batch6/thumb-vi3.webp | 960x720 WEBP | 11.6 | 20.9 | 87.1 | graded | 65.6 | 74.1 | 11.6 | night / lantern-lit interior |
| 3 | batch5/banner.webp | 1280x720 WEBP | 11.6 | 19.3 | 88.6 | graded | 65.5 | 72.8 | 9.1 | night / lantern-lit interior |
| 4 | batch4/banner.webp | 1280x720 WEBP | 12.0 | 25.7 | 80.4 | graded | 65.6 | 78.3 | 14.1 | night / lantern-lit interior |
| 5 | batch6/thumb-vi4.webp | 960x720 WEBP | 12.1 | 20.5 | 87.4 | graded | 65.9 | 73.0 | 12.3 | night / lantern-lit interior |
| 6 | batch6/thumb-vi2.webp | 960x720 WEBP | 12.4 | 19.2 | 89.5 | graded | 65.5 | 72.5 | 6.7 | night / lantern-lit interior |
| 7 | batch2/banner.webp | 1280x720 WEBP | 12.7 | 21.1 | 86.8 | graded | 65.3 | 71.8 | 17.0 | night / lantern-lit interior |
| 8 | batch5/thumb-v3.webp | 960x720 WEBP | 12.8 | 18.8 | 89.5 | graded | 65.2 | 71.1 | 11.4 | night / lantern-lit interior |
| 9 | batch6/thumb-vi1.webp | 960x720 WEBP | 12.9 | 22.1 | 85.5 | graded | 65.4 | 74.2 | 9.8 | night / lantern-lit interior |
| 10 | batch5/thumb-v2.webp | 960x720 WEBP | 13.2 | 28.9 | 81.9 | graded | 65.5 | 79.7 | 9.3 | night / lantern-lit interior |
| 11 | batch5/thumb-v1.webp | 960x720 WEBP | 13.2 | 22.9 | 85.0 | graded | 65.5 | 74.2 | 11.2 | night / lantern-lit interior |
| 12 | batch3/thumb-iii3.webp | 960x720 WEBP | 13.7 | 21.1 | 87.5 | graded | 65.5 | 69.9 | 18.6 | night / lantern-lit interior |
| 13 | batch7/opener.webp | 1280x720 WEBP | 14.2 | 27.7 | 77.4 | graded | 65.4 | 78.9 | 12.7 | night / lantern-lit interior |
| 14 | batch3/banner.webp | 1280x720 WEBP | 14.6 | 25.7 | 82.8 | graded | 65.6 | 73.5 | 20.3 | night / lantern-lit interior |
| 15 | batch5/thumb-v5.webp | 960x720 WEBP | 15.4 | 26.0 | 81.7 | graded | 65.5 | 74.2 | 14.1 | night / lantern-lit interior |
| 16 | batch3/thumb-iii5.webp | 960x720 WEBP | 15.6 | 25.0 | 84.7 | graded | 65.7 | 72.5 | 14.4 | night / lantern-lit interior |
| 17 | batch7/thumb-vii3.webp | 960x720 WEBP | 16.0 | 25.5 | 84.6 | graded | 65.5 | 74.7 | 6.0 | night / lantern-lit interior |
| 18 | batch3/thumb-iii2.webp | 960x720 WEBP | 16.0 | 28.6 | 79.0 | graded | 65.6 | 75.3 | 20.9 | night / lantern-lit interior |
| 19 | batch7/banner.webp | 1280x720 WEBP | 16.0 | 25.5 | 82.1 | graded | 65.1 | 74.2 | 9.1 | night / lantern-lit interior |
| 20 | batch7/thumb-vii5.webp | 960x720 WEBP | 16.1 | 26.7 | 82.5 | graded | 65.7 | 76.3 | 4.7 | night / lantern-lit interior |
| 21 | batch6/thumb-acid.webp | 960x720 WEBP | 16.4 | 38.1 | 75.6 | graded | 65.4 | 80.7 | 26.1 | night / lantern-lit interior |
| 22 | batch6/thumb-vi5.webp | 960x720 WEBP | 16.4 | 28.9 | 78.4 | graded | 65.5 | 76.6 | 12.8 | night / lantern-lit interior |
| 23 | batch6/banner.webp | 1280x720 WEBP | 16.5 | 22.3 | 89.7 | graded | 65.6 | 70.0 | 11.0 | night / lantern-lit interior |
| 24 | batch4/thumb-iv3.webp | 960x720 WEBP | 16.9 | 26.1 | 83.3 | graded | 65.4 | 74.1 | 7.8 | night / lantern-lit interior |
| 25 | batch1/thumb-i3.webp | 960x720 WEBP | 17.0 | 23.3 | 89.1 | graded | 65.3 | 70.4 | 10.8 | night / lantern-lit interior |
| 26 | batch5/thumb-acid.webp | 960x720 WEBP | 17.0 | 37.8 | 75.7 | graded | 65.3 | 80.9 | 22.1 | night / lantern-lit interior |
| 27 | batch7/closer.webp | 1280x720 WEBP | 17.3 | 34.1 | 71.8 | graded | 65.7 | 81.7 | 11.4 | night / lantern-lit interior |
| 28 | batch1/banner.webp | 1280x720 WEBP | 17.6 | 27.0 | 79.4 | graded | 65.7 | 72.4 | 19.8 | night / lantern-lit interior |
| 29 | batch1/thumb-i1.webp | 960x720 WEBP | 17.7 | 23.3 | 87.7 | graded | 65.9 | 69.7 | 13.0 | night / lantern-lit interior |
| 30 | batch4/thumb-iv2.webp | 960x720 WEBP | 18.0 | 30.4 | 76.7 | graded | 65.6 | 75.8 | 16.2 | night / lantern-lit interior |
| 31 | batch7/thumb-vii4.webp | 960x720 WEBP | 18.2 | 26.5 | 83.6 | graded | 65.3 | 73.0 | 6.5 | night / lantern-lit interior |
| 32 | batch3/thumb-iii4.webp | 960x720 WEBP | 18.4 | 29.1 | 81.1 | graded | 65.4 | 73.3 | 16.6 | night / lantern-lit interior |
| 33 | batch4/thumb-iv1.webp | 960x720 WEBP | 18.7 | 29.0 | 79.8 | graded | 65.5 | 74.2 | 11.5 | night / lantern-lit interior |
| 34 | batch3/thumb-iii1.webp | 960x720 WEBP | 18.9 | 29.3 | 79.0 | graded | 65.4 | 73.8 | 15.6 | night / lantern-lit interior |
| 35 | batch2/thumb-ii2.webp | 960x720 WEBP | 19.0 | 31.8 | 81.0 | graded | 65.7 | 76.9 | 6.1 | night / lantern-lit interior |
| 36 | batch4/closer.webp | 1280x720 WEBP | 19.1 | 32.1 | 74.5 | graded | 65.6 | 75.8 | 20.2 | night / lantern-lit interior |
| 37 | batch7/thumb-vii1.webp | 960x720 WEBP | 19.4 | 30.3 | 76.8 | graded | 65.1 | 75.9 | 6.2 | night / lantern-lit interior |
| 38 | batch3/closer.webp | 1280x720 WEBP | 19.6 | 45.8 | 67.5 | graded | 65.5 | 86.4 | 18.8 | daylit lab interior, dark edges |
| 39 | batch7/thumb-vii2.webp | 960x720 WEBP | 19.9 | 31.6 | 79.3 | graded | 65.5 | 76.5 | 5.0 | night / lantern-lit interior |
| 40 | batch2/thumb-ii5.webp | 960x720 WEBP | 20.4 | 28.5 | 79.7 | graded | 65.6 | 71.6 | 14.7 | night / lantern-lit interior |
| 41 | batch2/opener.webp | 1280x720 WEBP | 20.9 | 31.8 | 76.2 | graded | 65.6 | 75.5 | 9.5 | night / lantern-lit interior |
| 42 | batch1/thumb-i2.webp | 960x720 WEBP | 21.1 | 34.6 | 74.4 | graded | 65.4 | 78.5 | 6.3 | night / lantern-lit interior |
| 43 | batch7/thumb-acid.webp | 960x720 WEBP | 21.5 | 43.5 | 68.9 | graded | 65.4 | 84.1 | 15.1 | night / lantern-lit interior |
| 44 | batch4/thumb-acid.webp | 960x720 WEBP | 21.7 | 43.5 | 69.6 | graded | 65.5 | 81.8 | 22.7 | night / lantern-lit interior |
| 45 | batch2/thumb-ii4.webp | 960x720 WEBP | 22.4 | 38.6 | 69.6 | graded | 65.6 | 77.8 | 21.0 | night / lantern-lit interior |
| 46 | batch2/closer.webp | 1280x720 WEBP | 22.6 | 40.4 | 68.3 | graded | 65.5 | 81.8 | 10.8 | night / lantern-lit interior |
| 47 | batch5/thumb-v4.webp | 960x720 WEBP | 23.1 | 40.3 | 68.1 | graded | 65.4 | 82.8 | 4.6 | night / lantern-lit interior |
| 48 | batch2/thumb-ii1.webp | 960x720 WEBP | 23.4 | 33.1 | 74.7 | graded | 65.5 | 71.8 | 20.4 | night / lantern-lit interior |
| 49 | ch1/p40.jpg | 576x433 JPEG | 24.4 | 40.5 | 72.7 | graded | 65.7 | 78.4 | 15.1 | dim interior with characters |
| 50 | batch4/thumb-iv5.webp | 960x720 WEBP | 24.6 | 44.4 | 67.2 | graded | 65.5 | 81.2 | 19.8 | night / lantern-lit interior |
| 51 | batch3/thumb-acid.webp | 960x720 WEBP | 25.1 | 47.9 | 66.9 | graded | 65.5 | 82.7 | 20.6 | night / lantern-lit interior |
| 52 | ch1/p47.jpg | 576x432 JPEG | 25.4 | 37.3 | 72.5 | graded | 65.6 | 76.3 | 8.2 | dim interior with characters |
| 53 | batch2/thumb-acid.webp | 960x720 WEBP | 25.8 | 45.1 | 66.9 | graded | 65.5 | 81.3 | 19.1 | night / lantern-lit interior |
| 54 | batch2/thumb-ii3.webp | 960x720 WEBP | 28.1 | 47.2 | 67.1 | graded | 65.4 | 81.0 | 17.7 | night / lantern-lit interior |
| 55 | ch1/p52.jpg | 576x432 JPEG | 28.3 | 42.8 | 64.1 | graded | 65.7 | 80.1 | 4.9 | dim interior with characters |
| 56 | ch1/p4.jpg | 576x432 JPEG | 29.9 | 44.4 | 63.8 | graded | 65.6 | 77.6 | 13.5 | dim interior with characters |

## Unchanged images (84)

| Rank | File (under assets/art/) | Size | Median | Mean | %<40 | Status | Note |
|---|---|---|---|---|---|---|---|
| 57 | ch1/a8.jpg | 576x432 JPEG | 30.2 | 49.7 | 60.7 | unchanged | borderline, left for owner decision |
| 58 | ch1/p45.jpg | 576x432 JPEG | 30.3 | 40.5 | 65.8 | unchanged | borderline, left for owner decision |
| 59 | ch1/p17.jpg | 576x432 JPEG | 30.8 | 45.6 | 65.0 | unchanged | borderline, left for owner decision |
| 60 | batch1/thumb-i4.webp | 960x720 WEBP | 31.5 | 38.6 | 62.9 | unchanged | borderline, left for owner decision |
| 61 | ch1/p5.jpg | 576x432 JPEG | 32.3 | 47.4 | 59.9 | unchanged | borderline, left for owner decision |
| 62 | ch1/p53.jpg | 576x432 JPEG | 33.3 | 56.0 | 55.9 | unchanged | borderline, left for owner decision; intro gate background, under a dark gradient |
| 63 | ch1/p16.jpg | 576x432 JPEG | 34.8 | 54.3 | 57.2 | unchanged | borderline, left for owner decision |
| 64 | ch1/p42.jpg | 576x432 JPEG | 35.4 | 47.8 | 60.4 | unchanged | borderline, left for owner decision |
| 65 | ch1/p25.jpg | 576x432 JPEG | 36.5 | 48.7 | 57.3 | unchanged | borderline, left for owner decision |
| 66 | ch1/a1.jpg | 576x432 JPEG | 36.7 | 44.8 | 56.5 | unchanged | borderline, left for owner decision |
| 67 | batch6/closer.webp | 1280x720 WEBP | 37.4 | 47.1 | 53.6 | unchanged | borderline, left for owner decision |
| 68 | ch1/p50.jpg | 576x432 JPEG | 38.1 | 53.4 | 52.5 | unchanged | borderline, left for owner decision |
| 69 | ch1/p10.jpg | 576x432 JPEG | 38.7 | 51.9 | 51.6 | unchanged | borderline, left for owner decision |
| 70 | ch1/p26.jpg | 576x432 JPEG | 39.2 | 50.1 | 51.4 | unchanged | borderline, left for owner decision |
| 71 | batch5/opener.webp | 1280x720 WEBP | 39.4 | 44.8 | 51.0 | unchanged | borderline, left for owner decision |
| 72 | ch1/p2.jpg | 576x432 JPEG | 39.8 | 50.4 | 50.5 | unchanged | borderline, left for owner decision |
| 73 | ch1/p36.jpg | 576x432 JPEG | 42.0 | 57.9 | 46.4 | unchanged | moody but readable |
| 74 | ch1/p24.jpg | 576x432 JPEG | 42.3 | 56.8 | 47.1 | unchanged | moody but readable |
| 75 | batch4/thumb-iv4.webp | 960x720 WEBP | 42.7 | 53.2 | 47.7 | unchanged | moody but readable |
| 76 | ch1/p28.jpg | 576x433 JPEG | 43.5 | 56.7 | 46.2 | unchanged | moody but readable |
| 77 | ch1/p54.jpg | 576x432 JPEG | 43.6 | 52.5 | 45.6 | unchanged | moody but readable |
| 78 | batch1/closer.webp | 1280x720 WEBP | 44.3 | 65.1 | 46.7 | unchanged | moody but readable |
| 79 | batch1/opener.webp | 1280x720 WEBP | 45.1 | 75.6 | 46.1 | unchanged | moody but readable |
| 80 | ch1/p7.jpg | 576x432 JPEG | 45.2 | 60.4 | 45.4 | unchanged | moody but readable |
| 81 | ch1/p51.jpg | 576x432 JPEG | 45.8 | 63.9 | 44.3 | unchanged | moody but readable |
| 82 | ch1/p9.jpg | 576x432 JPEG | 45.9 | 61.1 | 42.4 | unchanged | moody but readable |
| 83 | ch1/p49.jpg | 576x432 JPEG | 47.0 | 64.1 | 42.6 | unchanged | moody but readable |
| 84 | ch1/p33.jpg | 576x432 JPEG | 47.4 | 68.1 | 39.5 | unchanged | moody but readable |
| 85 | ch1/p32.jpg | 576x432 JPEG | 47.6 | 68.8 | 39.8 | unchanged | moody but readable |
| 86 | ch1/p35.jpg | 576x432 JPEG | 48.8 | 59.1 | 38.4 | unchanged | moody but readable |
| 87 | ch1/p8.jpg | 576x432 JPEG | 48.8 | 58.5 | 37.2 | unchanged | moody but readable |
| 88 | ch1/p22.jpg | 576x432 JPEG | 49.2 | 57.5 | 33.0 | unchanged | moody but readable; Kitchen shelf background, under a dark gradient |
| 89 | batch6/opener.webp | 1280x720 WEBP | 49.8 | 55.4 | 36.3 | unchanged | moody but readable |
| 90 | ch1/p43.jpg | 576x432 JPEG | 51.7 | 71.3 | 37.5 | unchanged | moody but readable |
| 91 | ch1/p29.jpg | 576x432 JPEG | 52.7 | 71.0 | 37.2 | unchanged | moody but readable |
| 92 | ch1/a2.jpg | 576x432 JPEG | 55.4 | 69.1 | 35.0 | unchanged | moody but readable |
| 93 | ch1/p30.jpg | 576x432 JPEG | 55.5 | 74.9 | 35.1 | unchanged | moody but readable |
| 94 | ch1/p48.jpg | 576x432 JPEG | 56.3 | 69.0 | 31.4 | unchanged | moody but readable |
| 95 | ch1/p12.jpg | 576x432 JPEG | 57.8 | 79.2 | 38.8 | unchanged | moody but readable |
| 96 | batch1/thumb-i5.webp | 960x720 WEBP | 58.7 | 70.1 | 37.1 | unchanged | moody but readable |
| 97 | ch1/p21.jpg | 576x432 JPEG | 61.4 | 80.7 | 33.3 | unchanged | bright enough |
| 98 | ch1/p11.jpg | 576x432 JPEG | 63.4 | 81.0 | 32.9 | unchanged | bright enough |
| 99 | batch4/opener.webp | 1280x720 WEBP | 63.8 | 78.4 | 29.7 | unchanged | bright enough |
| 100 | ch1/p41.jpg | 576x432 JPEG | 66.2 | 82.9 | 22.2 | unchanged | bright enough |
| 101 | ch1/p34.jpg | 576x432 JPEG | 66.8 | 81.8 | 17.7 | unchanged | bright enough |
| 102 | ch1/p13.jpg | 576x432 JPEG | 68.1 | 75.2 | 32.5 | unchanged | bright enough |
| 103 | ch1/p1.jpg | 576x432 JPEG | 70.3 | 86.2 | 27.5 | unchanged | bright enough |
| 104 | ch1/p6.jpg | 576x432 JPEG | 72.6 | 86.9 | 19.8 | unchanged | bright enough |
| 105 | batch3/opener.webp | 1280x720 WEBP | 75.8 | 92.8 | 16.0 | unchanged | bright enough |
| 106 | ch1/p23.jpg | 576x432 JPEG | 80.0 | 94.6 | 11.8 | unchanged | bright enough |
| 107 | ch1/a5.jpg | 576x432 JPEG | 81.5 | 91.3 | 3.7 | unchanged | bright enough |
| 108 | ch1/p15.jpg | 576x432 JPEG | 83.4 | 96.6 | 20.6 | unchanged | bright enough |
| 109 | ch1/p18.jpg | 576x432 JPEG | 84.1 | 96.5 | 18.8 | unchanged | bright enough |
| 110 | ch1/p27.jpg | 576x432 JPEG | 85.4 | 100.1 | 27.1 | unchanged | bright enough |
| 111 | ch1/p3.jpg | 576x432 JPEG | 87.0 | 95.0 | 14.3 | unchanged | bright enough |
| 112 | ch1/p37.jpg | 576x432 JPEG | 88.0 | 86.0 | 19.8 | unchanged | bright enough |
| 113 | ch1/a7.jpg | 576x432 JPEG | 99.3 | 110.1 | 10.9 | unchanged | bright enough |
| 114 | ch1/a4.jpg | 576x432 JPEG | 109.3 | 111.6 | 5.9 | unchanged | bright enough |
| 115 | ch1/p44.jpg | 576x432 JPEG | 118.3 | 111.4 | 18.0 | unchanged | bright enough |
| 116 | ch1/p38.jpg | 576x432 JPEG | 125.7 | 106.9 | 25.6 | unchanged | bright enough |
| 117 | ch1/p31.jpg | 576x432 JPEG | 127.2 | 110.7 | 11.5 | unchanged | bright enough |
| 118 | ch1/p14.jpg | 576x432 JPEG | 128.5 | 130.3 | 2.2 | unchanged | bright enough |
| 119 | ch1/p46.jpg | 576x432 JPEG | 131.4 | 117.6 | 8.6 | unchanged | bright enough |
| 120 | ch1/p20.jpg | 576x432 JPEG | 139.4 | 132.4 | 4.4 | unchanged | bright enough |
| 121 | ch1/a6.jpg | 576x432 JPEG | 141.4 | 115.9 | 16.9 | unchanged | bright enough |
| 122 | ch1/p39.jpg | 576x432 JPEG | 142.0 | 110.7 | 27.0 | unchanged | bright enough |
| 123 | cast/priestley.jpg | 480x362 JPEG | 149.5 | 119.4 | 25.8 | unchanged | bright enough |
| 124 | cast/dalton.jpg | 480x349 JPEG | 152.6 | 125.8 | 15.5 | unchanged | bright enough |
| 125 | cast/boyle.jpg | 480x356 JPEG | 157.0 | 118.0 | 27.8 | unchanged | bright enough |
| 126 | ch1/a3.jpg | 576x432 JPEG | 158.3 | 138.0 | 5.0 | unchanged | bright enough |
| 127 | cast/lavoisier.jpg | 480x368 JPEG | 161.2 | 130.5 | 15.7 | unchanged | bright enough |
| 128 | cast/marie-anne-lavoisier.jpg | 480x354 JPEG | 166.1 | 152.2 | 1.7 | unchanged | bright enough |
| 129 | cast/proust.jpg | 480x352 JPEG | 169.1 | 131.9 | 22.5 | unchanged | bright enough |
| 130 | cast/avogadro.jpg | 480x360 JPEG | 170.7 | 126.1 | 27.2 | unchanged | bright enough |
| 131 | cast/cannizzaro.jpg | 480x364 JPEG | 173.6 | 130.1 | 25.4 | unchanged | bright enough |
| 132 | cast/avram-lab.jpg | 480x365 JPEG | 215.1 | 157.3 | 12.1 | unchanged | bright enough |
| 133 | cast/cass-halfsmile.jpg | 480x282 JPEG | 220.7 | 166.4 | 14.4 | unchanged | bright enough |
| 134 | cast/cass-sceptic.jpg | 480x371 JPEG | 222.7 | 188.4 | 7.4 | unchanged | bright enough |
| 135 | cast/cass-examiner.jpg | 480x342 JPEG | 223.2 | 173.4 | 9.8 | unchanged | bright enough |
| 136 | cast/cass.jpg | 480x450 JPEG | 223.2 | 183.1 | 7.7 | unchanged | bright enough |
| 137 | ch1/p19.jpg | 576x432 JPEG | 224.1 | 171.1 | 8.6 | unchanged | bright enough |
| 138 | cast/mo-beaker.jpg | 480x417 JPEG | 225.4 | 187.7 | 0.7 | unchanged | bright enough |
| 139 | cast/cubey.jpg | 480x236 JPEG | 232.3 | 204.6 | 0.5 | unchanged | bright enough |
| 140 | cast/mo-larr.jpg | 480x615 JPEG | 235.7 | 190.9 | 0.8 | unchanged | bright enough |

## Breakage-risk check

- Tests: no test hashes or byte-size-checks the art. The SHA-256 checks in tools/ are used for login credentials and release archives. The browser suites (test_fit, test_v1, test_m1a, test_ch2 to test_ch7) only check that each image loads (naturalWidth > 0) and, for story panels, that the aspect ratio is 4:3. Same filename, format and dimensions keep all of that valid. All four swapped ch1 panels keep their size (576x432, or 576x433 for p40).
- Service worker: sw.js serves cache-first (cache.match first, network only on a miss). The precache list from tools/gen_pre.py holds paths only, and the paths did not change, so the list stays correct. But iPads that already installed the app will keep serving the old dark images from the mk-v1.9 cache until the cache name changes.
- Dimensions: no CSS or HTML hard-codes image pixel sizes that would change. Banner and thumbnail img tags carry width/height attributes that match the files, and the banner uses object-fit: contain. The only CSS backgrounds that use art are ch1/p53.jpg (intro gate) and ch1/p22.jpg (Kitchen shelf), and neither was swapped.
- Contrast: tools/test_contrast.py skips text that sits on a photo, so it will not catch text over art. Banner titles and labels are drawn over the bottom of the banner art, under a dark gradient (rgba(6,14,17,.88) at the bottom). Estimated contrast behind that text on the graded banners: the parchment title stays at 4.7:1 or better everywhere; the gold 16 px label drops to about 3.3 to 3.9:1 in small spots on the Batch I, III and IV banners (Batch III was already about 3.8:1 before). Worth a look on the iPad before publishing.

## What publishing needs (later, only on the owner's word)

1. Copy or merge this branch's 56 image files and this manifest onto the release branch. Do not change sw.js content beyond the steps below.
2. Bump the service worker cache name in sw.js (currently mk-v1.9) together with MK_BUILD in assets/js/store.js (currently v1.9), so installed iPads fetch the relit images.
3. Run python3 tools/gen_pre.py, then check that sw.js still has its install, activate and fetch handlers.
4. Rerun all 13 QA gates and confirm the usual counts.
5. Check the banner label contrast on the Batch I, III and IV banners in the browser.
6. Keep exactly two backups, commit as albucur <albucur@users.noreply.github.com>, and publish only when the owner says so.

## Open decisions for the owner

- The 9 Batch VIII WebPs on wip/m8-batch8 are not in the live app and were not swapped. They are just as dark (median 15 to 25, 67% to 92% of pixels below 40) and should be relit before Batch VIII is built.
- Whether to also relight the borderline group, ranks 57 to 72 (median 30 to 40).
- Whether the graded look is bright enough, or too bright, compared with the night-for-day intent.

## Brightness pullback (owner feedback 2026-12-30)

Owner feedback: the night-for-day relight was "a bit overdone in brightness". The relit images were pulled back to be darker and moodier while staying readable. This is not a return to the old near-black.

**Method.** Each of the 56 swaps was regraded from its ORIGINAL file on main (not darkened from the first graded file), with the same grade as before: a luminance curve that lifts shadows and midtones and eases back to the original between luminance 0.55 and 0.90, the black point kept at black, hue kept by scaling the channels together, and the same slight chroma smoothing in lifted shadows. Only the per-image gamma is gentler (less shadow and midtone lift), solved per image so the saved file lands at median 46.5. Same filenames, exact dimensions and formats: WebP RGB quality 90 method 6, and the four ch1 story panels as progressive JPEG quality 80, as before. Nothing cropped.

**New target:** median luma about 45-48, with roughly 30-45% of pixels below luma 40 (Rec. 709, measured on the saved files).

**Result:** pullback median 46.5-46.5 (first relight 65.1-65.9); 33.5% to 43.3% of pixels below 40. True blacks stay black, and the bright practical lights (lantern flames, furnace glow, window light) stay close to the first relight. The "after" columns in the swapped-images table above are the first relight and are kept for reference.

| File | Original median | First relight median | First relight %<40 | Pullback median | Pullback mean | Pullback %<40 | Gamma |
|---|---|---|---|---|---|---|---|
| `batch1/banner.webp` | 17.6 | 65.7 | 19.8% | 46.5 | 54.8 | 41.6% | 0.634 |
| `batch1/thumb-i1.webp` | 17.7 | 65.9 | 13.0% | 46.5 | 51.4 | 36.6% | 0.636 |
| `batch1/thumb-i2.webp` | 21.1 | 65.4 | 6.3% | 46.5 | 60.5 | 35.1% | 0.676 |
| `batch1/thumb-i3.webp` | 17.0 | 65.3 | 10.8% | 46.5 | 52.3 | 35.7% | 0.623 |
| `batch2/banner.webp` | 12.7 | 65.3 | 17.0% | 46.5 | 54.4 | 39.9% | 0.563 |
| `batch2/closer.webp` | 22.6 | 65.5 | 10.8% | 46.5 | 64.2 | 38.6% | 0.698 |
| `batch2/opener.webp` | 20.9 | 65.6 | 9.5% | 46.5 | 57.4 | 38.0% | 0.676 |
| `batch2/thumb-acid.webp` | 25.8 | 65.5 | 19.1% | 46.5 | 64.5 | 41.8% | 0.738 |
| `batch2/thumb-ii1.webp` | 23.4 | 65.5 | 20.4% | 46.5 | 54.7 | 40.8% | 0.707 |
| `batch2/thumb-ii2.webp` | 19.0 | 65.7 | 6.1% | 46.5 | 58.8 | 35.0% | 0.653 |
| `batch2/thumb-ii3.webp` | 28.1 | 65.4 | 17.7% | 46.5 | 64.3 | 39.4% | 0.767 |
| `batch2/thumb-ii4.webp` | 22.4 | 65.6 | 21.0% | 46.5 | 61.0 | 42.1% | 0.695 |
| `batch2/thumb-ii5.webp` | 20.4 | 65.6 | 14.7% | 46.5 | 53.7 | 39.5% | 0.67 |
| `batch3/banner.webp` | 14.6 | 65.6 | 20.3% | 46.5 | 56.3 | 41.5% | 0.592 |
| `batch3/closer.webp` | 19.6 | 65.5 | 18.8% | 46.5 | 70.2 | 42.2% | 0.659 |
| `batch3/thumb-acid.webp` | 25.1 | 65.5 | 20.6% | 46.5 | 66.6 | 42.6% | 0.731 |
| `batch3/thumb-iii1.webp` | 18.9 | 65.4 | 15.6% | 46.5 | 56.2 | 40.1% | 0.649 |
| `batch3/thumb-iii2.webp` | 16.0 | 65.6 | 20.9% | 46.5 | 58.0 | 42.7% | 0.611 |
| `batch3/thumb-iii3.webp` | 13.7 | 65.5 | 18.6% | 46.5 | 52.5 | 40.9% | 0.579 |
| `batch3/thumb-iii4.webp` | 18.4 | 65.4 | 16.6% | 46.5 | 56.2 | 39.0% | 0.642 |
| `batch3/thumb-iii5.webp` | 15.6 | 65.7 | 14.4% | 46.5 | 54.8 | 41.1% | 0.607 |
| `batch4/banner.webp` | 12.0 | 65.6 | 14.1% | 46.5 | 60.6 | 40.1% | 0.555 |
| `batch4/closer.webp` | 19.1 | 65.6 | 20.2% | 46.5 | 58.6 | 41.1% | 0.652 |
| `batch4/thumb-acid.webp` | 21.7 | 65.5 | 22.7% | 46.5 | 65.8 | 42.9% | 0.686 |
| `batch4/thumb-iv1.webp` | 18.7 | 65.5 | 11.5% | 46.5 | 56.4 | 39.5% | 0.647 |
| `batch4/thumb-iv2.webp` | 18.0 | 65.6 | 16.2% | 46.5 | 58.3 | 41.0% | 0.638 |
| `batch4/thumb-iv3.webp` | 16.9 | 65.4 | 7.8% | 46.5 | 56.1 | 37.0% | 0.621 |
| `batch4/thumb-iv5.webp` | 24.6 | 65.5 | 19.8% | 46.5 | 64.6 | 42.5% | 0.724 |
| `batch5/banner.webp` | 11.6 | 65.5 | 9.1% | 46.5 | 54.7 | 33.6% | 0.548 |
| `batch5/closer.webp` | 11.3 | 65.4 | 23.5% | 46.5 | 53.5 | 41.0% | 0.542 |
| `batch5/thumb-acid.webp` | 17.0 | 65.3 | 22.1% | 46.5 | 64.8 | 42.4% | 0.625 |
| `batch5/thumb-v1.webp` | 13.2 | 65.5 | 11.2% | 46.5 | 56.3 | 38.9% | 0.572 |
| `batch5/thumb-v2.webp` | 13.2 | 65.5 | 9.3% | 46.5 | 62.2 | 37.9% | 0.571 |
| `batch5/thumb-v3.webp` | 12.8 | 65.2 | 11.4% | 46.5 | 53.1 | 38.8% | 0.564 |
| `batch5/thumb-v4.webp` | 23.1 | 65.4 | 4.6% | 46.5 | 64.6 | 34.2% | 0.704 |
| `batch5/thumb-v5.webp` | 15.4 | 65.5 | 14.1% | 46.5 | 56.7 | 40.7% | 0.602 |
| `batch6/banner.webp` | 16.5 | 65.6 | 11.0% | 46.5 | 51.9 | 36.7% | 0.617 |
| `batch6/thumb-acid.webp` | 16.4 | 65.4 | 26.1% | 46.5 | 65.1 | 43.3% | 0.615 |
| `batch6/thumb-vi1.webp` | 12.9 | 65.4 | 9.8% | 46.5 | 56.3 | 37.7% | 0.567 |
| `batch6/thumb-vi2.webp` | 12.4 | 65.5 | 6.7% | 46.5 | 54.1 | 35.4% | 0.559 |
| `batch6/thumb-vi3.webp` | 11.6 | 65.6 | 11.6% | 46.5 | 56.1 | 37.6% | 0.547 |
| `batch6/thumb-vi4.webp` | 12.1 | 65.9 | 12.3% | 46.5 | 54.9 | 38.5% | 0.557 |
| `batch6/thumb-vi5.webp` | 16.4 | 65.5 | 12.8% | 46.5 | 58.9 | 39.9% | 0.616 |
| `batch7/banner.webp` | 16.0 | 65.1 | 9.1% | 46.5 | 56.6 | 35.0% | 0.61 |
| `batch7/closer.webp` | 17.3 | 65.7 | 11.4% | 46.5 | 63.8 | 38.6% | 0.629 |
| `batch7/opener.webp` | 14.2 | 65.4 | 12.7% | 46.5 | 61.2 | 38.1% | 0.584 |
| `batch7/thumb-acid.webp` | 21.5 | 65.4 | 15.1% | 46.5 | 67.2 | 42.3% | 0.684 |
| `batch7/thumb-vii1.webp` | 19.4 | 65.1 | 6.2% | 46.5 | 58.0 | 36.0% | 0.656 |
| `batch7/thumb-vii2.webp` | 19.9 | 65.5 | 5.0% | 46.5 | 58.2 | 36.7% | 0.665 |
| `batch7/thumb-vii3.webp` | 16.0 | 65.5 | 6.0% | 46.5 | 56.5 | 35.1% | 0.61 |
| `batch7/thumb-vii4.webp` | 18.2 | 65.3 | 6.5% | 46.5 | 54.9 | 34.4% | 0.641 |
| `batch7/thumb-vii5.webp` | 16.1 | 65.7 | 4.7% | 46.5 | 57.8 | 33.8% | 0.613 |
| `ch1/p4.jpg` | 29.9 | 65.6 | 13.5% | 46.5 | 60.2 | 40.1% | 0.788 |
| `ch1/p40.jpg` | 24.4 | 65.7 | 15.1% | 46.5 | 61.0 | 40.0% | 0.724 |
| `ch1/p47.jpg` | 25.4 | 65.6 | 8.2% | 46.5 | 58.2 | 33.5% | 0.734 |
| `ch1/p52.jpg` | 28.3 | 65.7 | 4.9% | 46.5 | 61.7 | 35.4% | 0.768 |

## Borderline images (2026-12-30)

The 16 borderline images, ranks 57 to 72 (original median 30 to 40), were lifted to the current target of median luma about 46.5. Each was graded directly from its original on main with the same method as the brightness pullback, so composition, faces, colours and framing are unchanged and no text was added. Same filenames, dimensions and formats: RGB WebP quality 90 method 6, and ch1 JPGs as progressive JPEG quality 80. Nothing was cropped. All 16 were accepted. With the earlier 56, this branch now changes 72 images. The earlier sections above record the earlier stages; where they say these 16 were left alone, this section supersedes them.

| Rank | File (under assets/art/) | Size and format | Original median | New median | New mean | New %<40 | Gamma | Decision |
|---|---|---|---|---|---|---|---|---|
| 57 | `ch1/a8.jpg` | 576x432 JPEG | 30.2 | 46.5 | 64.7 | 41.6% | 0.793 | swapped |
| 58 | `ch1/p45.jpg` | 576x432 JPEG | 30.3 | 46.5 | 55.8 | 41.6% | 0.793 | swapped |
| 59 | `ch1/p17.jpg` | 576x432 JPEG | 30.8 | 46.5 | 60.8 | 38.5% | 0.799 | swapped |
| 60 | `batch1/thumb-i4.webp` | 960x720 WEBP | 31.5 | 46.6 | 52.9 | 39.1% | 0.811 | swapped |
| 61 | `ch1/p5.jpg` | 576x432 JPEG | 32.3 | 46.5 | 60.8 | 41.3% | 0.818 | swapped |
| 62 | `ch1/p53.jpg` | 576x432 JPEG | 33.3 | 46.5 | 69.0 | 39.9% | 0.83 | swapped |
| 63 | `ch1/p16.jpg` | 576x432 JPEG | 34.8 | 46.5 | 65.2 | 39.5% | 0.848 | swapped |
| 64 | `ch1/p42.jpg` | 576x432 JPEG | 35.4 | 46.5 | 58.7 | 33.1% | 0.857 | swapped |
| 65 | `ch1/p25.jpg` | 576x432 JPEG | 36.5 | 46.5 | 58.5 | 34.1% | 0.871 | swapped |
| 66 | `ch1/a1.jpg` | 576x432 JPEG | 36.7 | 46.5 | 54.4 | 38.2% | 0.873 | swapped |
| 67 | `batch6/closer.webp` | 1280x720 WEBP | 37.4 | 46.5 | 55.7 | 41.3% | 0.883 | swapped |
| 68 | `ch1/p50.jpg` | 576x432 JPEG | 38.1 | 46.5 | 61.9 | 40.1% | 0.889 | swapped |
| 69 | `ch1/p10.jpg` | 576x432 JPEG | 38.7 | 46.5 | 59.1 | 42.2% | 0.9 | swapped |
| 70 | `ch1/p26.jpg` | 576x432 JPEG | 39.2 | 46.5 | 57.1 | 39.1% | 0.904 | swapped |
| 71 | `batch5/opener.webp` | 1280x720 WEBP | 39.4 | 46.5 | 51.6 | 39.6% | 0.908 | swapped |
| 72 | `ch1/p2.jpg` | 576x432 JPEG | 39.8 | 46.5 | 57.3 | 34.2% | 0.911 | swapped |

These 16 files grow by 63.9 KB in total.

### Text contrast over CSS backgrounds

Measured in the browser at 1180 × 820 and 768 × 1024, comparing main with a combined local checkout holding all relit art. Values are the minimum contrast ratio over the text glyphs.

| Element | Viewport | Main minimum | Graded minimum |
|---|---|---|---|
| Intro kicker (ch1/p53.jpg) | 1180 × 820 | 7.51:1 | 6.97:1 |
| Intro title (ch1/p53.jpg) | 1180 × 820 | 11.47:1 | 10.65:1 |
| Intro console lines (ch1/p53.jpg) | 1180 × 820 | 10.31:1 | 9.76:1 |
| Intro Enter button (ch1/p53.jpg) | 1180 × 820 | 9.11:1 | 9.11:1 |
| Intro kicker (ch1/p53.jpg) | 768 × 1024 | 7.52:1 | 6.98:1 |
| Intro title (ch1/p53.jpg) | 768 × 1024 | 12.03:1 | 11.15:1 |
| Intro console lines (ch1/p53.jpg) | 768 × 1024 | 10.30:1 | 9.73:1 |
| Intro Enter button (ch1/p53.jpg) | 768 × 1024 | 9.11:1 | 9.11:1 |

- ch1/p53.jpg (intro gate): every measured text element stays well above 4.5:1, so the graded image was accepted. In the Batch I story, this panel has its dialogue in a separate text column.
- ch1/p22.jpg (Kitchen shelf): its original median is already 49.2, so it was not among the 16 borderline images and was not changed. Main and this branch have the same file. Shelf card text sits on opaque cards; sampled cards measured at least 7.09:1 at both sizes.

### Banner label contrast (no fix applied)

The gold 16 px banner labels fall below 4.5:1 in small spots on most banners, already on main, and the relit art lowers them further. Recommended fix for a later change: give only the gold label a dark translucent background in CSS outside assets/css/shell.css, for example `body .mk-banner-slot.has-art .mk-banner-text span { background: rgba(6,14,17,.55); border-radius: 4px; padding: 1px 4px; box-decoration-break: clone; -webkit-box-decoration-break: clone; }`. A trial injected into the browser raised every Batch I to VII gold label to at least 5.82:1 at both sizes. Assets and CSS on this branch otherwise remain as they were.

When publishing, take all 72 changed images plus this manifest from this branch, and follow the publishing steps above.
