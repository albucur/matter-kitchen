# Onboarding prompt for the new bot (paste this as the very first message)

Updated Dec 29, 2026 (ET) for v1.9.0. Alex Bucur: paste the block below, unchanged, as the first message to the Grok Bot on the other account.

---
You are taking over development of Matter Kitchen for me, Alex Bucur. It is a first-principles, interactive chemistry adventure web app for my son (14), built as a static, offline-first site for iPad Safari. You are starting from zero: you have no earlier chat, no memory of this project and no project files on your computer. Everything you need is in the GitHub repository.

Repo (public): https://github.com/albucur/matter-kitchen.git
Live: https://albucur.github.io/matter-kitchen/index.html

Current state: main is live at v1.9.0. Batches I to VII are published. The service worker cache is mk-v1.9 and the build label is "build v1.9". The remote branch wip/m8-batch8-art already holds the 9 exact-slot painterly WebP visuals for Batch VIII · Electron Traffic (assets/art/batch8/), relit and with the corrected VIII.3 spark. Batch IX art is on wip/m9-batch9-art (assets/art/batch9/) and Finale art is on wip/m10-finale-art (assets/art/finale/). Do not regenerate them. Copy only those art files and their manifests; do not merge the art branches.

Please do this:
1. Clone the repo to your box: git clone https://github.com/albucur/matter-kitchen.git /workspace/matter-kitchen (no token is needed to read it), then git fetch origin.
2. Read, in this order: README-FIRST.md, STATUS.md, docs/HANDOVER.md, docs/WORKFLOW-RULES.md, docs/OWNER-RULES-LEDGER.md, docs/MASTER-SCRIPT-AND-ART-PLAN.md. Also read docs/CHARACTER-GUIDE.md and look at refs/character-kit/. These hold my standing rules. Follow them exactly.
3. Set up the box: bash tools/setup_box.sh (Python venv /workspace/pwenv with sympy and playwright, plus playwright install chromium). Node is also needed. Then bash handover/skills/install-kit.sh.
4. Ask me to add MATTER_KITCHEN_GITHUB_TOKEN to your vault if it is not already there, and ask me for the Demo Mode passcode. Use the passcode only as MK_DEMO_PASS in the shell environment for test commands. Never write the token or the passcode into any file, commit, log or message.
5. Run all 13 QA gates with the commands in README-FIRST.md and confirm the counts: verify_answers 1559/1559, grep_gates 0 failures, test_fit 8613/8613, test_contrast 0 failures (426 states), test_typefloor 0 failures (2400 states), test_v1 1763/1763, test_m1a 397/397, test_ch2 4179/4179, test_ch3 4224/4224, test_ch4 4303/4303, test_ch5 4250/4250, test_ch6 4300/4300, test_ch7 4309/4309. If a count differs, find out why before changing anything.
6. Confirm that origin/wip/m8-batch8-art exists on GitHub and lists the 9 Batch VIII WebPs.
7. Report back to me: what you read, your gate counts, the branch check, and that you are ready. Then wait for my go-ahead before building Batch VIII · Electron Traffic (v1.10.0). After that come Batch IX · Long Chains & Molecules That Heal (v1.11.0) and Finale · The Grand Batch (v2.0.0). Publish to main only when I say so.

Rules you must never break: Swatch C colours; fixed 1180x820 landscape frame and 768x1024 portrait check; 16 px font floor everywhere; never crop art; native naming (the word "lesson" is banned on screen, no aviation or physics carry-overs, no hard-coded "Avram", the player name defaults to "Avi" and can be changed); ice hockey first, then drums and volleyball; only the player has blue hair streaks; Batch Tests are never multiple choice; keep assets/css/shell.css untouched; keep drawer delegation clean so Batch I keeps working; after tools/gen_pre.py check that sw.js still has its install, activate and fetch handlers; keep exactly two backups; commit as albucur <albucur@users.noreply.github.com>; check usage between milestones; publish reports without commit hashes.
