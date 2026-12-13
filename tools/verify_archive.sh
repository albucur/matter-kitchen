#!/usr/bin/env bash
# Re-verify a release archive from a fresh unpack: SHA-256, secret/passcode gates, and the full gate suite on the unpacked copy.
#   MK_DEMO_PASS='<demo passcode>' bash tools/verify_archive.sh <path/to/site-vX.tar.gz>
set -euo pipefail
A="${1:?archive path}"; D="$(dirname "$A")"
( cd "$D" && sha256sum -c "$(basename "$A").sha256" )
T="$(mktemp -d /workspace/mk-verify-XXXXXX)"
tar -xzf "$A" -C "$T"
for f in index.html sw.js .nojekyll STATUS.md README-FIRST.md docs/WORKFLOW-RULES.md docs/HANDOVER.md; do [ -e "$T/$f" ] || { echo "MISSING $f"; exit 1; }; done
echo "Unpacked to $T"
bash "$T/tools/run_all_gates.sh" "$T"
echo "Fresh-unpack verification done in $T (delete it when finished)."
