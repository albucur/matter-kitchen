#!/usr/bin/env bash
# One-time setup of a fresh box for Matter Kitchen work (Python venv with Playwright + SymPy, headless Chromium).
# Usage:  bash tools/setup_box.sh            (creates /workspace/pwenv; safe to re-run)
# Needs: python3 (3.10+), network access, and node (for tests/dump_ch1.js; any recent node works).
# NOTE: do not put the venv or browsers in a folder named dist, build, out, coverage or target, or in a dot-cache:
# a box replacement wipes those. /workspace/pwenv is fine; the Playwright browser cache (~/.cache/ms-playwright)
# is a dot-cache, so re-run this script after any box replacement.
set -euo pipefail
VENV="${MK_VENV:-/workspace/pwenv}"
cd "$(dirname "$0")/.."
command -v node >/dev/null || { echo "node is required (tests/dump_ch1.js)"; exit 1; }
python3 -m venv "$VENV"
"$VENV/bin/python" -m pip install --upgrade pip
"$VENV/bin/python" -m pip install -r tests/requirements.txt
"$VENV/bin/python" -m playwright install chromium
echo "OK. Use $VENV/bin/python for tools/test_*.py; plain python3 (with sympy) is enough for tests/verify_answers.py and tools/grep_gates.py."
