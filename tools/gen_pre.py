#!/usr/bin/env python3
"""Regenerate the PRE precache list in sw.js from the files that ship (pages, scripts, styles, KaTeX, art).
Run from anywhere: python3 tools/gen_pre.py"""
import os, re
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SHIP_EXT = {'.html', '.js', '.css', '.jpg', '.jpeg', '.png', '.webp', '.svg', '.woff2', '.woff', '.json'}
SKIP_DIRS = {'tools', 'docs', 'refs', 'tests', 'handover', '.git', 'node_modules', 'video', 'audio'}
files = []
for d, dirs, fs in os.walk(ROOT):
    rel = os.path.relpath(d, ROOT)
    dirs[:] = sorted(x for x in dirs if x not in SKIP_DIRS and not x.startswith('.'))
    for f in sorted(fs):
        p = os.path.normpath(os.path.join(rel, f)).replace(os.sep, '/')
        if p == 'sw.js' or os.path.splitext(f)[1].lower() not in SHIP_EXT: continue
        files.append('./' + p)
files = ['./'] + sorted(files, key=lambda p: (p.count('/'), p))
sw = open(os.path.join(ROOT, 'sw.js')).read()
body = '\n'.join("  '%s'," % p for p in files)
sw = re.sub(r'/\*PRE-START\*/.*?/\*PRE-END\*/', '/*PRE-START*/\n' + body + '\n  /*PRE-END*/', sw, flags=re.S)
open(os.path.join(ROOT, 'sw.js'), 'w').write(sw)
print(len(files), 'files in PRE')
