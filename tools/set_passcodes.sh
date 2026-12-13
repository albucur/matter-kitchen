#!/usr/bin/env bash
# Writes the SHA-256 hashes of MK_ADMIN_PASSWORD and MK_DEMO_PASSCODE into assets/js/admin.js.
# Reads the values from the environment only; never echoes, logs or saves a plaintext passcode.
# Usage (fresh login shell so the environment is current):  bash -lc 'tools/set_passcodes.sh'
set -euo pipefail
cd "$(dirname "$0")/.."
f=assets/js/admin.js
set_hash() { # $1 = env var name, $2 = marker
  local name="$1" marker="$2" h
  if [ -z "${!name:-}" ]; then echo "$name is not set; leaving that mode locked."; return 0; fi
  h=$(printf '%s' "${!name}" | sha256sum | cut -d' ' -f1)
  python3 - "$f" "$marker" "$h" <<'PY'
import sys, re
f, marker, h = sys.argv[1:]
s = open(f).read()
s2 = re.sub(r"'[0-9a-f]*' /\*" + marker + r"\*/", "'" + h + "' /*" + marker + "*/", s)
open(f, 'w').write(s2)
PY
  echo "$name hash written."
}
set_hash MK_ADMIN_PASSWORD MK_HASH_PROF
set_hash MK_DEMO_PASSCODE MK_HASH_DEMO
