#!/usr/bin/env bash
# Runs every Matter Kitchen gate in the order the workflow requires and prints one summary line.
#   MK_DEMO_PASS='<demo passcode, ask Alex>' bash tools/run_all_gates.sh [site-root]
# The Demo passcode is read from the environment ONLY. Never write it to a file, a log or a commit.
# Order: verify_answers (SymPy) -> test_fit -> test_v1 -> test_m1a -> test_contrast -> test_typefloor -> test_ch2 (Batch II) -> grep_gates.
# Exit code 0 only if everything passed. Reports land beside each suite (tests/verify_answers-report.txt, tools/*-report.txt).
set -uo pipefail
ROOT="$(cd "${1:-$(dirname "$0")/..}" && pwd)"
cd "$ROOT"
PY="${MK_PY:-/workspace/pwenv/bin/python}"
[ -x "$PY" ] || PY=python3
if [ -z "${MK_DEMO_PASS:-}" ]; then echo "MK_DEMO_PASS is not set in this shell: test_v1 and test_m1a cannot run their Demo checks. Ask Alex for the Demo passcode."; exit 2; fi
rc=0
GG_RC=0
run() { echo "=== $*"; "$@" >/tmp/mk-gate.out 2>&1; local r=$?; tail -n 3 /tmp/mk-gate.out; [ $r -eq 0 ] || { echo "FAILED (exit $r): $*"; rc=1; }; case "$*" in *grep_gates*) GG_RC=$r; cp /tmp/mk-gate.out tools/grep_gates-report.txt;; esac; }
run "$PY" tests/verify_answers.py
run "$PY" tools/test_fit.py
run "$PY" tools/test_v1.py
run "$PY" tools/test_m1a.py
run "$PY" tools/test_contrast.py
run "$PY" tools/test_typefloor.py
run "$PY" tools/test_ch2.py
run python3 tools/grep_gates.py
rm -f /tmp/mk-gate.out
GG_RC=$GG_RC python3 - <<'PYX'
import re
def g(p, rx):
    try: m = re.search(rx, open(p).read()); return m.groups() if m else None
    except OSError: return None
va = g('tests/verify_answers-report.txt', r'checks passed: (\d+) · failed: (\d+)')
fit = g('tools/test_fit-report.txt', r'passed (\d+) · failed (\d+)')
v1 = g('tools/test_v1-report.txt', r'passed (\d+) · failed (\d+)')
m1a = g('tools/test_m1a-report.txt', r'(\d+) passed, (\d+) failed')
con = g('tools/test_contrast-report.txt', r'failures: (\d+)')
ch2 = g('tools/test_ch2-report.txt', r'passed (\d+) · failed (\d+)')
f = lambda x, n: '%s/%d' % (x[0], int(x[0]) + int(x[1])) if x else 'n/a'
line = 'verify_answers %s · test_fit %s · test_v1 %s · test_m1a %s · test_contrast %s failures · test_ch2 %s · grep_gates %s' % (
    f(va, 0), f(fit, 0), f(v1, 0), f(m1a, 0), con[0] if con else 'n/a', f(ch2, 0), 'clean' if __import__('os').environ.get('GG_RC') == '0' else 'FAILED')
open('tools/gates-summary.txt', 'w').write(line + '\n')
print('SUMMARY:', line)
PYX
[ $rc -eq 0 ] && echo "ALL GATES PASSED" || echo "GATES FAILED"
exit $rc
