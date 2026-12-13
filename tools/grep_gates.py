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
ship = [f for f in files if '/assets/vendor/' not in f and not f.endswith(('.md', '.txt'))]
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
adm = open(os.path.join(ROOT, 'assets/js/admin.js')).read()
m1 = re.search(r"'([^']*)'\s*/\*MK_HASH_PROF\*/", adm); m2 = re.search(r"'([^']*)'\s*/\*MK_HASH_DEMO\*/", adm)
empty = bool(m1 and m2 and m1.group(1) == '' and m2.group(1) == '')
print('%-46s %s' % ('Professor and Demo hashes empty (locked)', 'yes' if empty else 'NO'))
if not empty: fails.append(('passcode hashes not empty', []))
envs = [v for v in (os.environ.get('MK_ADMIN_PASSWORD'), os.environ.get('MK_DEMO_PASSCODE')) if v]
if envs:
    hit = [os.path.relpath(f, ROOT) for f in files for v in envs if v in open(f, encoding='utf-8', errors='replace').read()]
    print('%-46s %d' % ('plaintext passcode in any file', len(hit)))
    if hit: fails.append(('plaintext passcode found', hit))
else:
    print('%-46s %s' % ('plaintext passcode comparison', 'skipped (no passcodes in env)'))
print('files scanned: %d shipped (%d total incl. vendor and docs)' % (len(ship), len(files)))
for label, hits in fails: print('FAIL', label, hits)
sys.exit(1 if fails else 0)
