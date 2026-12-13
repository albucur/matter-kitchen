#!/usr/bin/env python3
"""Crop every Chapter I sheet (tools/prompts-ch1/sheet-map.json) into assets/art/ch1/pK.jpg and aK.jpg,
alternates into tools/sheets/alt/, cast portraits into assets/art/cast/, and build contact sheets."""
import json, subprocess, os, glob
from PIL import Image, ImageDraw
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
OVR = json.load(open('tools/prompts-ch1/overrides.json')) if os.path.exists('tools/prompts-ch1/overrides.json') else {}
m = json.load(open('tools/prompts-ch1/sheet-map.json'))
seen = set()
os.makedirs('tools/sheets/alt', exist_ok=True)
for s in m:
    outs = []
    for f in s['files']:
        if f in seen: outs.append('tools/sheets/alt/%s-alt.jpg' % f)
        else: seen.add(f); outs.append('assets/art/ch1/%s.jpg' % f)
    subprocess.run(['python3', 'tools/crop_sheet.py', 'tools/sheets/%s.jpg' % s['name']] + outs, check=True, capture_output=True)
# chosen alternates replace the first take
# Each override: {"src": path, "box": [x0, y0, x1, y1] fractions (optional)}; used to swap in a reroll or
# alternate take and to crop away stray corner digits. Sources are read before any panel is overwritten.
srcs = {f: Image.open(o['src']).convert('RGB') for f, o in OVR.items()}
for f, o in OVR.items():
    im = srcs[f]; w, h = im.size
    if o.get('box'):
        x0, y0, x1, y1 = o['box']; im = im.crop((round(x0 * w), round(y0 * h), round(x1 * w), round(y1 * h)))
    im = im.resize((576, 432), Image.LANCZOS)
    im.save('assets/art/ch1/%s.jpg' % f, 'JPEG', quality=80, optimize=True, progressive=True)
cast = [('refs/model-sheet-avram.jpg', ['-', '-', '-', 'avram-lab.jpg']),
        ('refs/model-sheet-cass.jpg', ['cass.jpg', 'cass-sceptic.jpg', 'cass-examiner.jpg', 'cass-halfsmile.jpg']),
        ('refs/model-sheet-mo-cubey.jpg', ['mo-larr.jpg', 'mo-beaker.jpg', '-', 'cubey.jpg']),
        ('refs/model-sheet-hist-a.jpg', ['lavoisier.jpg', 'marie-anne-lavoisier.jpg', 'priestley.jpg', 'dalton.jpg']),
        ('refs/model-sheet-hist-b.jpg', ['avogadro.jpg', 'cannizzaro.jpg', 'proust.jpg', 'boyle.jpg'])]
for src, outs in cast:
    subprocess.run(['python3', 'tools/crop_sheet.py', src] + [o if o == '-' else 'assets/art/cast/' + o for o in outs] + ['--width', '480', '--aspect', 'none'], check=True, capture_output=True)
order = ['p%d' % i for i in range(1, 55)] + ['a%d' % i for i in range(1, 9)]
paths = [('assets/art/ch1/%s.jpg' % f, f) for f in order] + [('tools/sheets/alt/' + x, x[:-4]) for x in sorted(os.listdir('tools/sheets/alt'))] + [('assets/art/cast/' + x, x[:-4]) for x in sorted(os.listdir('assets/art/cast'))]
for f in glob.glob('tools/sheets/ch1-contact-*.jpg'): os.remove(f)
TW, TH, cols = 320, 240, 6
for n in range(0, len(paths), 24):
    chunk = paths[n:n + 24]; rows = (len(chunk) + cols - 1) // cols
    sh = Image.new('RGB', (cols * TW, rows * (TH + 18)), 'white'); d = ImageDraw.Draw(sh)
    for k, (p, lab) in enumerate(chunk):
        im = Image.open(p).convert('RGB'); im.thumbnail((TW - 4, TH - 4))
        x, y = (k % cols) * TW, (k // cols) * (TH + 18); sh.paste(im, (x + 2, y + 2)); d.text((x + 4, y + TH), lab, fill='black')
    sh.save('tools/sheets/ch1-contact-%d.jpg' % (n // 24 + 1), quality=78)
s = [os.path.getsize(p) for p in glob.glob('assets/art/ch1/*.jpg')]
print(len(s), 'ch1 panels, avg %.1f KB, max %.1f KB' % (sum(s) / len(s) / 1024, max(s) / 1024))
print(sorted(set(Image.open(p).size for p in glob.glob('assets/art/ch1/*.jpg'))))
