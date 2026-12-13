#!/usr/bin/env bash
# Packs the whole repo tree (everything that belongs on main) into a numbered release archive.
#   bash tools/pack_release.sh <version> "<one-line contents>" <out-dir>
#   e.g. bash tools/pack_release.sh 1.2.1 "Docs release: zero-start handover" /cursor/stores/<store-id>/backups/matter-kitchen/v1.2.1
# Writes <out-dir>/site-v<version>.tar.gz, .sha256 and MANIFEST.txt (also placed at the archive root as MANIFEST.txt).
# Excludes: tools/shots, __pycache__, node_modules, .git, .DS_Store, and the MANIFEST.txt of the working tree (regenerated).
# The archive is FLAT (paths start with ./, no wrapper folder). Run the gates first: tools/run_all_gates.sh.
set -euo pipefail
V="${1:?version, e.g. 1.2.1}"; WHAT="${2:?one-line contents}"; OUT="${3:?output folder}"
cd "$(dirname "$0")/.."
mkdir -p "$OUT"
STAGE="$(mktemp -d /workspace/mk-pack-XXXXXX)"
tar --exclude=./tools/shots --exclude=__pycache__ --exclude=node_modules --exclude=.git --exclude=.DS_Store --exclude=./MANIFEST.txt -cf - . | tar -xf - -C "$STAGE"
GATES="(run tools/run_all_gates.sh)"; [ -f tools/gates-summary.txt ] && GATES="$(cat tools/gates-summary.txt)"
python3 - "$STAGE" "$V" "$WHAT" "$GATES" <<'PYX'
import os, sys, hashlib, datetime
stage, v, what, gates = sys.argv[1:5]
rows = []
for d, dirs, fs in os.walk(stage):
    dirs.sort()
    for f in sorted(fs):
        p = os.path.join(d, f)
        if os.path.relpath(p, stage) == 'MANIFEST.txt': continue
        rows.append('%s  ./%s' % (hashlib.sha256(open(p, 'rb').read()).hexdigest(), os.path.relpath(p, stage)))
rows.sort(key=lambda r: r.split('  ', 1)[1])
now = datetime.datetime.now().strftime('%b %d, %Y %I:%M %p ET')
head = 'Matter Kitchen site-v%s manifest\nBuilt on the box: %s\nContents: %s\nGates: %s\nFiles: %d\n\nsha256  path\n' % (v, now, what, gates, len(rows))
open(os.path.join(stage, 'MANIFEST.txt'), 'w').write(head + '\n'.join(rows) + '\n')
PYX
cp "$STAGE/MANIFEST.txt" "$OUT/MANIFEST.txt"
tar -C "$STAGE" -czf "$OUT/site-v$V.tar.gz" .
( cd "$OUT" && sha256sum "site-v$V.tar.gz" > "site-v$V.tar.gz.sha256" )
rm -rf "$STAGE"
ls -la "$OUT"; cat "$OUT/site-v$V.tar.gz.sha256"
