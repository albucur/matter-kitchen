#!/usr/bin/env python3
"""Player-facing wording gate. Extracts the strings a player can actually see from shipped files (HTML text nodes and
alt / title / aria-label / placeholder / content attributes; string literals in JS; CSS content:) and scans them for
banned words. Comments, identifiers, class names, ids, paths and event names are not scanned.
Run alone to list every hit:  python3 tools/visible_strings.py"""
import os, re, sys
from html.parser import HTMLParser

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
SKIP_DIRS = {'tools', 'docs', 'refs', 'tests', 'handover', '.git', 'node_modules', 'video', 'audio', 'vendor'}
ATTRS = {'alt', 'title', 'aria-label', 'placeholder', 'content', 'data-title', 'data-label'}

# A banned word only counts when it stands alone: not glued to - _ . / # to form a class, id, file name or URL.
def word(w):
    return re.compile(r'(?<![A-Za-z0-9_#./=-])(?:' + w + r')(?![A-Za-z0-9_/=-]|\.[A-Za-z0-9])', re.I)

RULES = [
    ('player-facing "lesson"', word(r'lessons?')),
    ('player-facing school words', word(r'homework|quiz|quizzes|worksheets?|curriculum|grades?')),
    ('aviation / sister-app carry-overs', re.compile(
        r'(?<![A-Za-z0-9_#./=-])(?:check-?rides?|flight[- ]certified|all-up|kill one|main deck|origin stor(?:y|ies)|'
        r'lost memor(?:y|ies)|missions?|sorties?|pre-?flight|cockpit|lift-?off|launch(?:es|ed)?|blueprints?|nostos|law decrypted)'
        r'(?![A-Za-z0-9_/=]|\.[A-Za-z0-9])', re.I)),
    ('hard-coded "Avram"', word(r"avram(?:'s|’s)?")),
]

class _Vis(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True); self.out = []; self.skip = None; self.buf = []
    def handle_starttag(self, tag, attrs):
        for k, v in attrs:
            if k in ATTRS and v and not (tag == 'meta' and k == 'content' and 'width=' in v): self.out.append((self.getpos()[0], v))
        if tag in ('script', 'style'): self.skip = tag; self.buf = []; self.start = self.getpos()[0]
    def handle_endtag(self, tag):
        if tag == self.skip:
            if tag == 'script':
                for ln, s in js_strings(''.join(self.buf)): self.out.append((self.start + ln - 1, s))
            self.skip = None
    def handle_data(self, d):
        if self.skip: self.buf.append(d)
        elif d.strip(): self.out.append((self.getpos()[0], d))

def markup_to_text(s):
    """A JS string that holds markup: keep text and visible attributes, drop tags."""
    if '<' not in s and '="' not in s: return s
    attrs = ' '.join(m.group(2) for m in re.finditer(r'\b(alt|title|aria-label|placeholder)="([^"]*)"?', s))
    t = re.sub(r'<[^<>]*>', ' ', s)
    t = re.sub(r'<[A-Za-z/][^<>]*$', ' ', t)          # tag cut off by string concatenation
    t = re.sub(r'^[^<>"]*"[^<>]*>', ' ', t)           # tail of a tag opened in an earlier string
    t = re.sub(r'\b(class|id|href|src|type|data-[\w-]+|for|role)="[^"]*"?', ' ', t)
    return t + ' ' + attrs

def js_strings(src):
    out, i, n, line, last = [], 0, len(src), 1, ''
    while i < n:
        c = src[i]
        if c == '\n': line += 1; i += 1; continue
        if src.startswith('//', i):
            j = src.find('\n', i); i = n if j < 0 else j; continue
        if src.startswith('/*', i):
            j = src.find('*/', i + 2); j = n if j < 0 else j + 2; line += src.count('\n', i, j); i = j; continue
        if c in '\'"`':
            j, buf, start = i + 1, [], line
            while j < n and src[j] != c:
                if src[j] == '\\' and j + 1 < n:
                    e = src[j + 1]; buf.append(' ' if e in 'nrt' else e); j += 2; continue
                if src[j] == '\n':
                    if c != '`': break
                    line += 1
                buf.append(src[j]); j += 1
            out.append((start, ''.join(buf))); i = j + 1; last = 'a'; continue
        if c == '/' and (last == '' or last in '(,=:[!&|?{};+-*%<>~^'):   # regex literal
            j, cls = i + 1, False
            while j < n and src[j] != '\n':
                if src[j] == '\\': j += 2; continue
                if src[j] == '[': cls = True
                elif src[j] == ']': cls = False
                elif src[j] == '/' and not cls: break
                j += 1
            i = j + 1; last = 'a'; continue
        if not c.isspace(): last = 'a' if (c.isalnum() or c in '_$)]') else c
        i += 1
    return out

def visible(path):
    src = open(path, encoding='utf-8', errors='replace').read()
    ext = os.path.splitext(path)[1].lower()
    if ext == '.html':
        p = _Vis(); p.feed(src); p.close(); return [(l, markup_to_text(s)) for l, s in p.out]
    if ext == '.js': return [(l, markup_to_text(s)) for l, s in js_strings(src)]
    if ext in ('.json', '.webmanifest'): return [(i, s) for i, s in enumerate(src.split('\n'), 1)]
    if ext == '.css': return [(src.count('\n', 0, m.start()) + 1, m.group(2)) for m in re.finditer(r'content\s*:\s*(["\'])(.*?)\1', src)]
    return []

def shipped():
    for d, dirs, fs in os.walk(ROOT):
        dirs[:] = [x for x in dirs if x not in SKIP_DIRS and not x.startswith('.')]
        for f in sorted(fs):
            if os.path.splitext(f)[1].lower() in ('.html', '.js', '.css', '.json', '.webmanifest'): yield os.path.join(d, f)

def scan():
    res = {label: [] for label, _ in RULES}
    for f in shipped():
        for line, s in visible(f):
            if f.endswith(('.js', '.html')) and re.fullmatch(r'[a-z][A-Za-z0-9_]*', s): continue   # a bare property or route key
            for label, rx in RULES:
                for m in rx.finditer(s):
                    res[label].append((os.path.relpath(f, ROOT), line, m.group(0), s[max(0, m.start() - 50):m.end() + 50].strip()))
    return res

if __name__ == '__main__':
    r = scan(); n = 0
    for label, hits in r.items():
        print('%-46s %d' % (label, len(hits))); n += len(hits)
        for h in hits: print('   %s:%d [%s] %s' % h)
    sys.exit(1 if n else 0)
