# Skills to re-install (zero-start handover, Dec 13, 2026)

The original bot kept these as user skills (SKILL.md files with a name and description header). Your account has none of them. Re-install them with whatever skill-authoring tool you have (for example the skill-authoring skill: "create a skill named X with exactly this SKILL.md"), keeping the text unchanged except the path notes below.

| Skill | Install priority | Why |
|---|---|---|
| **kids-character-kit** | REQUIRED before any art | Locks Avram's face (and Yohan's) to Alex's approved pictures. Matter Kitchen art uses it for every Avram image. |
| alex-mentor-voice | Recommended | Alex's teaching / mentoring voice (Socratic, wit, respect). Use for any lesson text written in Alex's voice or addressed to a student. It is a draft v0.1 general guidance. Matter Kitchen's own caption voice is in docs/plans/ch1-script.md section 0 and the brief Part 2.1. |

## kids-character-kit: files and paths
- SKILL.md is the skill. It points at `/workspace/shared-refs/character-kit/`. Run `bash handover/skills/install-kit.sh` (or edit the paths in the skill to wherever you put the images): it copies `handover/skills/kids-character-kit/refs/character-kit/` to `/workspace/shared-refs/character-kit/` and adds the two canonical Avram images from `refs/`.
- Included: README.md (looks and hard rules), avram/canonical/ (only the earlier supporting ref is stored here; the two canonicals avram-arena-drums.png and avram-bunk-stretch.png live in refs/ at the repo root and install-kit.sh copies them in), both/avram-yohan-canonical-bunkbed.jpg, yohan/canonical/yohan-ski-fav.png (Yohan's face lock) and its style note.
- Not included (size): the approved variation images (avram/variations, yohan/variations) and a hockey demo; ask Alex if you need them. The README's variations list still refers to them.
- Hard rules from the skill that matter most here: only Avram has blue hair; never invent a face from words; if a reference is missing or unreadable, stop and tell Alex; the boys are at school overseas, so never place them in Falls Church; no logos or readable text in images.

## Other skills the old bot had (not needed here, not copied)
alex-bucur-business-voice (business writing), drum-lesson-videos, guitar-riff-videos, heritage-explainer-videos, hard-light-booklets, the-attic-media-vault, getting-started, tutor-getting-started. Matter Kitchen does not depend on them.
