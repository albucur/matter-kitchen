# Matter Kitchen · CHARACTER GUIDE

Updated Dec 29, 2026 (ET), for v1.9.0. Read this before drawing, generating or checking any picture with a person in it.

## Rules for Matter Kitchen art

1. **The player** (default name **Avi**, about 14) is Alex's son Avram. **Only the player has blue hair streaks.** Anyone else drawn with blue hair must be regenerated.
2. **The player's personal tie-ins: ice hockey first**, then **drums** and **volleyball** (secondary); video games are fine, brand names never. Aim for at least one hockey beat per Bench File; volleyball and drums one or two per Batch.
3. **Never mix the characters up.** The player, Cass and Mo Larr are different people with different faces, hair and clothes. An earlier audit (docs/art-bluehair-audit.md) found panels where Mo had been drawn where the script says the player and Cass.
4. **Faces only from the canonical reference images**, never from a written description. If a reference is missing or unreadable, stop and tell Alex.
5. **Cass** (about 17): colony quartermaster and examiner, auburn hair, teen peer, never romantic. Examiner look (glasses low, hair pinned, clipboard) only on the Acid Test.
6. **Mo Larr** (about 19): helper, light brown to ginger hair, oversized white lab coat, never mocked cruelly.
7. **Historical figures** use the historical model sheets only (refs/model-sheet-hist-a.jpg, refs/model-sheet-hist-b.jpg), never the player's references.
8. **Yohan** (Alex's younger son, 9) is not a Matter Kitchen character. His references are in the kit only because the shared kit covers both boys. He never has blue hair.
9. No text, labels, logos or captions inside images. Painterly and real, nothing cartoonish. Never crop art.

## Reference files in this repo

| File | What |
|---|---|
| refs/avram-arena-drums.png | Canonical player reference: at the drum kit under arena spotlights, blue hair |
| refs/avram-bunk-stretch.png | Canonical player reference: bunk-bed morning, same face and blue hair |
| refs/character-kit/avram/canonical/avram-arena-drums.png, avram-bunk-stretch.png | The same two canonicals inside the kit |
| refs/character-kit/avram/canonical/avram-ref-earlier-supporting.png | Supporting only |
| refs/character-kit/both/avram-yohan-canonical-bunkbed.jpg | Both boys, supporting |
| refs/character-kit/yohan/canonical/yohan-ski-fav.png | Yohan face lock (not used in Matter Kitchen) |
| refs/model-sheet-avram.jpg, model-sheet-cass.jpg, model-sheet-mo-cubey.jpg | Lab cast model sheets |
| refs/model-sheet-hist-a.jpg, model-sheet-hist-b.jpg | Historical model sheets |
| handover/skills/kids-character-kit/ | Copy of the kids-character-kit skill; `bash handover/skills/install-kit.sh` installs the kit to /workspace/shared-refs/character-kit/ |

Alex confirmed that the reference photos and character kits may be kept in this repo.

## Shared character-kit README (copied from the kit)

# Character kit: Avram and Yohan

Shared by every bot on this computer. Skill: `kids-character-kit`.
Alex locked these looks on 29 Nov 2026. Do not redraw a face from a description.

## Avram (~14, drums)
Canonical, Alex said he loves these:
- `avram/canonical/avram-arena-drums.png` — at the kit under arena spotlights, red long-sleeve, bright blue hair, big grin, painted/graphic-novel
- `avram/canonical/avram-bunk-stretch.png` — bunk-bed morning, arms up, same face and blue hair, red long-sleeve

Supporting only (do not prefer over the two above):
- `avram/canonical/avram-ref-earlier-supporting.png`
- `both/avram-yohan-canonical-bunkbed.jpg` (Heritage, both boys)

Look: teen, lean face, tan-olive skin, swept dark hair with a bright BLUE top/streaks, dark brows, big grin. Not a little kid.

## Yohan (9, guitar)
Alex, 29 Nov 2026: "The skiing one is truly the closest!" That file is the one true face lock. Judge every Yohan image against it. Hockey and laughing are supporting only.
- `yohan/canonical/yohan-ski-fav.png` — FACE LOCK / PRIMARY. Orange/grey ski jacket, goggles on forehead, snow. Fair/light-olive skin, NO freckles, thick dark curls, big dark-brown eyes, strong brows, round young face, open excited mouth.
- `yohan/canonical/yohan-hockey.png` — red helmet and jersey, arms up, same young face, small closed-mouth smile.
- `yohan/canonical/yohan-laughing.png` — laughing, eyes closed, someone's arm around him. Use for expression only; he reads a little older here, so do not lock age from this one.

Also pass `both/avram-yohan-canonical-bunkbed.jpg` (bottom bunk) whenever both boys or Yohan's dorm appear.

Keep Yohan clearly 9: round face, chubby cheeks, thick curls. Never teen, never Avram's blue hair.

## Style
Warm illustrated cartoon / graphic-novel still. Clean ink or painted edges, soft painterly color. Not photoreal. Match the canonical images, not a new style, unless the scene is a historical flashback that does not include the boys.

## Hard rules
- Always pass the canonical files in `reference_image_paths`. If a ref is missing or unreadable, STOP and tell Alex. Never invent a likeness.
- Kids are at school overseas. Do not place them in Falls Church.
- No logos, no readable fake text, no burned-in captions on new refs.
- Guitar: on the FRONT, right-handed, neck to the viewer's right, six tuners in a line, blank headstock, hands not twisted.
- Drums: kit oriented correctly, sticks in hands, no fake badges on toms.
- Variations that keep the face live in `avram/variations/` and `yohan/variations/`. Only keep a variation if the face still matches. Reject and do not save drift.

## Variations inventory (29 Nov 2026)

All 960x720, 4:3. One generate each; no face-retry needed. No rejects this batch.

### Avram (`avram/variations/`)
Judged against `avram-arena-drums.png` and `avram-bunk-stretch.png`.
- `avram-closeup-smile.png` — close-up, slight smile, red long-sleeve. Face matches (lean teen, blue top, dark sides, dark brows, tan-olive). Nit: gaze is slightly off-camera, not dead-on; warm window light makes the skin a bit more golden.
- `avram-kit-practice.png` — practice kit in a plain rehearsal room, sticks in both hands, kit oriented correctly, no badges. Face is a strong match to the arena canonical. Nit: pose and framing are close to the arena shot.
- `avram-standing-sticks.png` — 3/4 standing, sticks in both hands, red long-sleeve. Face is the same kid. Nit: slightly smoother/narrower than the painted canonicals; closed smile rather than the big grin.
- `avram-bunk-relaxed.png` — sitting on the lower bunk, eyes open, looking toward camera, not the stretch pose. Face is a strong match. Nit: crew-neck red shirt, no undershirt V.

### Yohan (`yohan/variations/`)
Judged first against `yohan-ski-fav.png` (true face lock). Hockey and laughing used only as supporting refs. All four read closer to ski-fav (round, young, chubby cheeks, tight curls, big eyes) than to the longer/older laughing face.
- `yohan-closeup-navy.png` — close-up, navy t-shirt, no jacket or goggles. Closest face match of the set; same round 9-year-old face and open expression as ski-fav. Nit: skin a touch more golden than ski-fav.
- `yohan-strat-front.png` — facing camera in a dorm bunk room, black Strat on the front, right-handed, neck to viewer's right, six tuners in a line, blank headstock, hands not twisted. Face still clearly the ski-fav kid. Nits: eyes a bit more stylized/large; room is more decorated (string lights, abstract posters) than the canonical bunk room.
- `yohan-bunk-guitar.png` — sitting on the lower bunk with the guitar, relaxed, clearly 9. Face matches ski-fav well. Nit: headstock is 3+3, not six tuners in a line (guitar accuracy, not a face miss).
- `yohan-standing-guitar.png` — 3/4 standing, navy t-shirt, guitar held correctly (front, right-handed, neck to viewer's right, six-in-a-line blank headstock, hands not twisted). Face matches ski-fav. Nit: slightly flatter/simpler style and a bit larger cartoon eyes than the ski portrait.
