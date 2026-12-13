#!/usr/bin/env python3
"""Crop a 2x2 art sheet into four panels.

Usage: python3 tools/crop_sheet.py SHEET.jpg OUT_UL OUT_UR OUT_LL OUT_LR [--width 576] [--quality 80]
Use '-' for a quadrant you do not want. Finds the gutter near the centre (the lightest or most uniform
line in the middle 40-60 percent band), splits there, trims thin light or dark borders, and resizes.
"""
import sys, argparse
from PIL import Image, ImageStat

def line_score(im, axis, i):
    w, h = im.size
    box = (i, 0, i + 1, h) if axis == 'x' else (0, i, w, i + 1)
    st = ImageStat.Stat(im.crop(box).convert('L'))
    return st.stddev[0] - 0.15 * st.mean[0]   # uniform and light -> low score

def find_split(im, axis):
    n = im.size[0] if axis == 'x' else im.size[1]
    lo, hi = int(n * 0.40), int(n * 0.60)
    return min(range(lo, hi), key=lambda i: line_score(im, axis, i))

def is_border(im, axis, i):
    w, h = im.size
    box = (i, 0, i + 1, h) if axis == 'x' else (0, i, w, i + 1)
    st = ImageStat.Stat(im.crop(box).convert('L'))
    return st.stddev[0] < 9 and (st.mean[0] > 225 or st.mean[0] < 25)

def trim(im, maxfrac=0.08):
    w, h = im.size
    l, r, t, b = 0, w - 1, 0, h - 1
    while l < w * maxfrac and is_border(im, 'x', l): l += 1
    while r > w * (1 - maxfrac) and is_border(im, 'x', r): r -= 1
    while t < h * maxfrac and is_border(im, 'y', t): t += 1
    while b > h * (1 - maxfrac) and is_border(im, 'y', b): b -= 1
    pad = 3  # shave a few px past the detected edge to kill anti-aliased gutter lines
    return im.crop((min(l + pad, w // 4), min(t + pad, h // 4), max(r - pad + 1, 3 * w // 4), max(b - pad + 1, 3 * h // 4)))

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('sheet'); ap.add_argument('outs', nargs=4)
    ap.add_argument('--width', type=int, default=576); ap.add_argument('--quality', type=int, default=80)
    ap.add_argument('--aspect', default='4:3', help="centre-crop each panel to W:H ('none' keeps the trimmed shape)")
    a = ap.parse_args()
    im = Image.open(a.sheet).convert('RGB')
    im = trim(im, 0.04)
    sx, sy = find_split(im, 'x'), find_split(im, 'y')
    w, h = im.size
    boxes = [(0, 0, sx, sy), (sx + 1, 0, w, sy), (0, sy + 1, sx, h), (sx + 1, sy + 1, w, h)]
    for out, box in zip(a.outs, boxes):
        if out == '-': continue
        q = trim(im.crop(box))
        if a.aspect != 'none':
            aw, ah = (float(v) for v in a.aspect.split(':'))
            want = aw / ah; qw, qh = q.size
            if qw / qh > want:   # too wide: trim sides
                nw = round(qh * want); x0 = (qw - nw) // 2; q = q.crop((x0, 0, x0 + nw, qh))
            else:                # too tall: trim top and bottom
                nh = round(qw / want); y0 = (qh - nh) // 2; q = q.crop((0, y0, qw, y0 + nh))
        q = q.resize((a.width, round(q.height * a.width / q.width)), Image.LANCZOS)
        q.save(out, 'JPEG', quality=a.quality, optimize=True, progressive=True)
        print(out, q.size)

if __name__ == '__main__':
    main()
