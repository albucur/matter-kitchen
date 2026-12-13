# Cloud-agent publish prompt (copy, fill the <…> fields, paste into a FRESH cloud-agent run)

Use only after Alex has said "publish" and the archive passed every gate on your box (docs/WORKFLOW-RULES.md rule b). Fill: ARCHIVE_PATH (the path the cloud agent sees; your store may be mounted under a different path in its VM, so say so, e.g. "/cursor/stores/bot/..."), SHA256, VERSION (for example 1.2.1), COMMIT_MESSAGE, EXPECT_CACHE (the sw.js cache name, e.g. mk-v1.2), EXPECT_LABEL (the page build label, e.g. "build v1.2"), and any EXTRA_FILE_CHECKS.

---
Publish **Matter Kitchen v<VERSION>** from the verified store archive to `main` on https://github.com/albucur/matter-kitchen.

**Strict rule:** Do NOT modify, rebuild or regenerate any site code, docs or art. Do not run the test suites. Do not take or read screenshots. Only verify and publish the exact release archive below.

Archive: <ARCHIVE_PATH>
SHA-256 file: <ARCHIVE_PATH>.sha256   (expected SHA-256: <SHA256>)
Manifest: <MANIFEST_PATH>

Steps:
1. Verify the archive: `sha256sum` of the archive must equal <SHA256> (or `sha256sum -c` on the .sha256 file from its folder). **If it does not match, or the store path cannot be read, STOP immediately and report the exact error.**
2. Clone `albucur/matter-kitchen`, make sure you are on `main` in sync with `origin/main`, record the current short HEAD sha as OLD. **Create and push the safety branch `backup/main-OLD` from that commit and confirm it exists on GitHub before touching main.**
3. Replace the content of main with the archive: remove all tracked files from the working tree (keep `.git/`), extract the flat archive into the repo root (`tar -xzf <ARCHIVE_PATH> -C .`; there is no wrapper folder). Make sure `.nojekyll` and the `refs/` folder are present afterwards (restore them from the previous commit if the archive somehow lacks them). Verify these exist: `index.html`, `sw.js`, `.nojekyll`, `STATUS.md`, `README-FIRST.md`, `docs/WORKFLOW-RULES.md`, `refs/avram-arena-drums.png`, `assets/art/ch1/p1.jpg` <EXTRA_FILE_CHECKS>. Run `git status --short` and scan the staged diff for secret-looking strings (GitHub personal-access-token prefixes, API keys, private keys); stop and report if anything looks like a secret.
4. Commit **as albucur**: `git -c user.name=albucur -c user.email=albucur@users.noreply.github.com commit -m "<COMMIT_MESSAGE>"`. No `--force`, no `--no-verify`, no amending of pushed commits. Push to `origin main`.
5. Poll `https://albucur.github.io/matter-kitchen/index.html` (up to about 3 minutes, every 10 seconds) until it returns HTTP 200 and contains <EXPECT_LABEL>; also check that `https://albucur.github.io/matter-kitchen/sw.js` returns 200 and contains `<EXPECT_CACHE>`. (If Pages is not enabled yet: Settings > Pages > Deploy from a branch > main / root; if you cannot enable it, say so clearly.)
6. Make ONE small follow-up commit (same identity) that updates the top lines of `STATUS.md` to say v<VERSION> is live (date, ET) with the new main sha and the backup branch name; push it.
7. Report back: whether `backup/main-OLD` was pushed, the new main sha, file count, the live URL status (HTTP code, label and cache found), and anything that deviated. Keep it short; do not paste file contents.
---

After the report: record shas and hashes in STATUS.md (the cloud agent already did), then tell Alex ONLY what is live, what changed, the live link and an iPad checklist (rule g: no branch names, shas or hashes unless something deviated). Prune old backups only after asking Alex.
