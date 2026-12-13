# handover/ · everything that used to live only on the old box

Dated Dec 13, 2026 (ET). Part of the zero-start handover (v1.2.1). Not served by the app, not in the precache list. Start with ../README-FIRST.md.

| Path | What |
|---|---|
| ONBOARDING-PROMPT.md | The copy/paste first message Alex gives the new bot |
| PUBLISH-PROMPT-TEMPLATE.md | The exact cloud-agent publish job (fill the fields; fresh run per publish) |
| skills/ | Skills to re-install with your skill tool: kids-character-kit (SKILL.md + refs/character-kit images + install-kit.sh), alex-mentor-voice. See skills/README.md |
| plans/ | matter-kitchen-brief.md (the original operating manual v1.1), matter-kitchen-ch1-script-and-plan.docx (Word review document, Chapter I), m0-generator/ (Python that builds the M0 proposal .docx), md-exports/ (Markdown text of the M0 proposal and the Chapter I document). See plans/README.md |
| screenshots/ | 4 representative screenshots (JPEG) of v1.1 / v1.2 (hub, story panel landscape and portrait, toy), for orientation; regenerate the rest with the suites |

Rules for this folder: never put a secret or a plaintext passcode here (tools/grep_gates.py scans it). Keep it in sync when workflow rules or skills change.
