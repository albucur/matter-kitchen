---
name: kids-character-kit
description: >-
  Use whenever drawing, generating, or checking a picture of Alex's sons Avram
  (~14, drums, blue hair) or Yohan (9, guitar, dark curls), including pose/scene
  variations that must keep the same face. Shared by every bot.
---
# Kids character kit (Avram and Yohan)

Lock the boys' faces to Alex's approved pictures. Never invent a likeness from a description.

## Where the files are
All bots on this computer share `/workspace/shared-refs/character-kit/`.
Read `README.md` there first. It lists every canonical file and the look notes.

- Avram canonical (Alex: "I love these"): `avram/canonical/avram-arena-drums.png` and `avram/canonical/avram-bunk-stretch.png`
- Yohan face lock: `yohan/canonical/yohan-ski-fav.png`. Alex, 29 Nov 2026: "The skiing one is truly the closest!" Judge every Yohan image against it. `yohan-hockey.png` and `yohan-laughing.png` are supporting only. The laughing one makes him look older, so never lock age from it.
- Both boys: `both/avram-yohan-canonical-bunkbed.jpg`
- Approved variations, once they exist: `avram/variations/`, `yohan/variations/`

Older copies also live under `/workspace/shared-refs/` (Heritage bunk-bed set) and the music-video work folders. Prefer the character-kit canonicals.

## Every new image of a boy
1. Confirm the canonical files exist and open. If any needed ref is missing or unreadable, stop and tell Alex. Do not generate a stand-in.
2. For Avram, pass both canonicals in `reference_image_paths`. For Yohan, pass `yohan-ski-fav.png` first as the face lock, and the other two only as support. Add the bunk-bed both-shot when both boys or a dorm scene appear. Add one approved variation only if the new pose is close to it.
3. In the prompt, name the locked traits and the new pose/scene/clothes. Say to keep the same face, age, hair, and skin as the references. Do not describe a new face.
4. Style: warm illustrated cartoon / graphic-novel still, painterly, not photoreal, matching the canonicals. A historical flashback may use another period style only when the boys are not in the frame.
5. After generating, look at the face against the canonicals. For Yohan, compare to the ski picture first. Check age, hair (Avram blue; Yohan dark curls, no blue), skin, eyes, brows, face shape. If it drifted, regenerate once or twice, then keep the closest or report the miss. Do not save a drifted face into `variations/`.
6. Save a keeper to `avram/variations/` or `yohan/variations/` with a short name (`avram-kit-practice.png`), and add a line to the README.

## Locked looks
- **Avram:** nearly 14, treat as a teen. Lean face, tan-olive skin, swept dark hair with a bright blue top, dark brows, big grin. Default red long-sleeve in the canonicals.
- **Yohan:** clearly 9, matching the ski picture. Round face, chubby cheeks, thick dark curls, big dark-brown eyes, strong brows, fair/light-olive skin, no freckles. Never a teen and never Avram's blue hair.

## Hard rules
- They are at school overseas. Do not place them in Falls Church.
- No logos, no readable fake text, no burned-in captions on new refs.
- Guitar on the front, right-handed, neck to the viewer's right, six tuners in a line, blank headstock, hands not twisted.
- Drum kit oriented correctly, sticks in the hands, no fake badges on the toms.
- Do not publish, post, or send the pictures anywhere unless Alex explicitly asks.
