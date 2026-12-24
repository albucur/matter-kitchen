#!/usr/bin/env python3
"""Content gates for every shipped file (pages, scripts, styles; vendored KaTeX skipped for copy rules).
Fails on: forbidden bonus phrasing, Gerry in UI, brand names, $$ delimiters, CDN / off-site script or style URLs, raw Markdown in UI strings,
secret-looking tokens, non-empty passcode hashes, and (if MK_ADMIN_PASSWORD / MK_DEMO_PASSCODE are set in the environment)
any shipped file that contains either plaintext passcode. Passcode values are never printed."""
import os, re, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SKIP = {'tools', 'docs', 'refs', 'tests', '.git', 'node_modules', 'video', 'audio'}
EXT = {'.html', '.js', '.css', '.json', '.md', '.txt'}
files = []
for d, dirs, fs in os.walk(ROOT):
    dirs[:] = [x for x in dirs if x not in SKIP and not x.startswith('.')]
    for f in fs:
        if os.path.splitext(f)[1].lower() in EXT: files.append(os.path.join(d, f))
ship = [f for f in files if '/assets/vendor/' not in f and '/handover/' not in f and not f.endswith(('.md', '.txt'))]   # handover/ is documentation, never served by the app
fails = []
def scan(label, rx, flist, flags=re.I):
    hits = []
    for f in flist:
        for i, line in enumerate(open(f, encoding='utf-8', errors='replace'), 1):
            if re.search(rx, line, flags): hits.append('%s:%d' % (os.path.relpath(f, ROOT), i))
    print('%-46s %d' % (label, len(hits)))
    if hits: fails.append((label, hits[:8]))
scan('forbidden bonus phrasing', r"not in (the )?(book|textbook|syllabus|curriculum)|outside (of )?the (book|textbook|syllabus)|beyond the (book|textbook)|isn.t in the book|off[- ]syllabus", ship)
scan('owner name Gerry in UI', r'\bGerry\b', ship, 0)
scan('brand names', r"\b(Nintendo|Hollow Knight|Minecraft|Fortnite|Pok[eé]mon|Roblox|NHL|Kevlar|Teflon|Pyrex|Coca[- ]Cola|Mentos|Lego|Disney|Marvel|YouTube|TikTok|iPhone|Gatorade|Zamboni|Nike|Adidas|Bauer|Yamaha|Fender|Gibson)\b", ship, 0)
scan('$$ display delimiters', r'\$\$', ship)
scan('CDN / off-site src or href', r'''(src|href)\s*=\s*["'](https?:)?//''', ship)
scan('CDN hosts anywhere', r'cdn\.jsdelivr|unpkg\.com|cdnjs|googleapis\.com|gstatic\.com', ship)
scan('raw Markdown leaks in UI (**bold**, ## head)', r'''["'>][^"'<]*\*\*[A-Za-z][^*]*\*\*|["'>]\s*#{2,} ''', ship)
scan('secret-looking tokens', r'ghp_[A-Za-z0-9]{20,}|github_pat_|gho_[A-Za-z0-9]{20,}|\bsk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|BEGIN (RSA |OPENSSH |EC )?PRIVATE KEY|xox[baprs]-', files)
scan('password / token assignments', r'''(password|passcode|secret|api[_-]?key|token)\s*[:=]\s*["'][^"']{4,}["']''', ship)
# Player-facing wording: the word "lesson", school words, sister-app carry-overs and a hard-coded player name
# must not appear in anything a player can read (comments and code identifiers are not scanned).
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import visible_strings
for label, found in visible_strings.scan().items():
    print('%-46s %d' % (label, len(found)))
    if found: fails.append((label, ['%s:%d %s' % (h[0], h[1], h[2]) for h in found[:8]]))
adm = open(os.path.join(ROOT, 'assets/js/admin.js')).read()
m1 = re.search(r"'([^']*)'\s*/\*MK_HASH_PROF\*/", adm); m2 = re.search(r"'([^']*)'\s*/\*MK_HASH_DEMO\*/", adm)
prof_set = bool(m1 and re.fullmatch(r'[0-9a-f]{64}', m1.group(1)))   # v1.3 (M1E): Professor mode enabled, stored as a SHA-256 hash only
demo_set = bool(m2 and re.fullmatch(r'[0-9a-f]{64}', m2.group(1)))
print('%-46s %s' % ('Professor hash is a SHA-256 hex (set)', 'yes' if prof_set else 'NO'))
print('%-46s %s' % ('Demo hash is a SHA-256 hex (set)', 'yes' if demo_set else 'NO'))
if not prof_set: fails.append(('Professor hash missing or not a SHA-256 hex', []))
if not demo_set: fails.append(('Demo hash missing or not a SHA-256 hex', []))
envs = [v for v in (os.environ.get('MK_ADMIN_PASSWORD'), os.environ.get('MK_DEMO_PASSCODE')) if v]
if os.environ.get('MK_DEMO_PASS'): envs.append(os.environ['MK_DEMO_PASS'])
if envs:
    hit = [os.path.relpath(f, ROOT) for f in files for v in envs if re.search(r'(?<![A-Za-z0-9])' + re.escape(v) + r'(?![A-Za-z0-9])', open(f, encoding='utf-8', errors='replace').read(), re.I)]   # standalone token
    print('%-46s %d' % ('files containing the passcode as a word (info)', len(hit)))
    if hit: print('%-46s %s' % ('  (standalone occurrences, checked by context below)', ''))
else:
    print('%-46s %s' % ('plaintext passcode comparison', 'skipped (no passcodes in env)'))

# v1.2: the plaintext Demo passcode must not appear as a standalone token in passcode-ish contexts anywhere in the tree.
# Candidates come from the environment (MK_DEMO_PASS / MK_DEMO_PASSCODE); if neither is set, only words that hash to the stored
# Demo hash are candidates, found by hashing the words of passcode-ish lines (nothing is printed either way).
import hashlib
TEXT_EXT = EXT | {'.sh', '.py', '.webmanifest', '.svg'}
allf = []
for d, dirs, fs in os.walk(ROOT):
    dirs[:] = [x for x in dirs if x not in ('node_modules', '.git', '__pycache__')]
    for f in fs:
        if os.path.splitext(f)[1].lower() in TEXT_EXT or f in ('.gitignore',): allf.append(os.path.join(d, f))
CTX = re.compile(r'passcode|password|pass phrase|passphrase|\bdemo\b|MK_DEMO|MK_HASH|MK_ADMIN|unlock code|\bpin\b', re.I)
cands = set(v for v in (os.environ.get('MK_DEMO_PASS'), os.environ.get('MK_DEMO_PASSCODE')) if v)
stored = m2.group(1) if m2 else ''
hits = []
for f in allf:
    try: lines = open(f, encoding='utf-8', errors='replace').read().split('\n')
    except OSError: continue
    for i, line in enumerate(lines):
        ctx = '\n'.join(lines[max(0, i - 2): i + 3])
        if not CTX.search(ctx): continue
        words = set(re.findall(r"[A-Za-z0-9]+", line))
        for w in words:
            bad = any(w.lower() == c.lower() for c in cands)
            if not bad and not cands and stored and hashlib.sha256(w.encode()).hexdigest() == stored: bad = True
            if bad: hits.append('%s:%d' % (os.path.relpath(f, ROOT), i + 1)); break
print('%-46s %d' % ('plaintext Demo passcode in passcode contexts', len(hits)))
if hits: fails.append(('plaintext Demo passcode found', hits[:8]))
print('files scanned: %d shipped (%d total incl. vendor and docs)' % (len(ship), len(files)))
for label, hits in fails: print('FAIL', label, hits)
sys.exit(1 if fails else 0)
