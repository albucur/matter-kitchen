#!/usr/bin/env python3
"""Write chapters/ch1/f1..f5/index.html from one template."""
import os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
E = '</' + 'script>'
L = [
 (1, 'The Sealed Scale', 'SEALED SCALE', 'The Leaky Ledger', ''),
 (2, 'Seawater Is a Crowd', 'STILL &amp; PAN', 'The Sundown Ration', ''),
 (3, 'Fixed Ratios', 'RATIO FORGE', 'The Glaze Lab', ''),
 (4, 'Counting by Weighing', 'MOLE COUNTER', 'The Cargo Manifest', ''),
 (5, 'Air Has Weight', 'BALLOON BENCH', 'The Signal Balloon', ' · STRETCH'),
]
JS = ['store', 'admin']
for f, title, toy, field, stretch in L:
    r = '../../../'
    s = lambda src: '<script src="' + src + '">' + E
    h = f'''<!doctype html>
<html lang="en" data-root="{r}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0a1230">
<title>Matter Kitchen · I.{f} {title}</title>
<link rel="stylesheet" href="{r}assets/vendor/katex/katex.min.css">
<link rel="stylesheet" href="{r}assets/css/shared.css">
<link rel="stylesheet" href="{r}assets/css/deck.css">
<link rel="stylesheet" href="{r}assets/css/admin.css">
<link rel="stylesheet" href="../ch1.css">
</head>
<body class="mk-lesson">
<header class="mk-top"><a class="mk-btn mk-btn-sm" data-return href="../index.html">Back</a><h1><span class="mk-eyebrow">Chapter I · File I.{f}{stretch}</span><span class="mk-ttl"><span class="mk-code">I.{f}</span> {title.upper()}</span></h1><div class="mk-ribbon"></div><div class="mk-build">build v1.1</div></header>
<main class="mk-wrap">
  <nav class="mk-tabs" role="tablist" aria-label="Lesson sections"><button type="button" data-tab="story" role="tab">STORY</button><button type="button" data-tab="toy" role="tab">TOY</button><button type="button" data-tab="field" role="tab">BATCH TEST</button><button type="button" data-tab="log" role="tab">BATCH NOTES</button></nav>
  <section data-panel="story" id="story" class="mk-tabpanel"><div id="story-root"></div></section>
  <section data-panel="toy" id="toy" class="mk-tabpanel" hidden><h2 class="mk-paneltitle">TOY · {toy}</h2><div id="toy-root"></div></section>
  <section data-panel="field" id="field" class="mk-tabpanel" hidden><h2 class="mk-paneltitle">BATCH TEST · {field}</h2><div id="field-root"></div></section>
  <section data-panel="log" id="log" class="mk-tabpanel" hidden><h2 class="mk-paneltitle">BATCH NOTES</h2><div id="log-root"></div></section>
</main>
{s(r + 'assets/js/store.js')}
{s(r + 'assets/js/admin.js')}
{s(r + 'assets/vendor/katex/katex.min.js')}
{s(r + 'assets/vendor/katex/contrib/mhchem.min.js')}
{s(r + 'assets/vendor/katex/contrib/auto-render.min.js')}
{s(r + 'assets/js/math.js')}
{s(r + 'assets/js/deck-data.js')}
{s(r + 'assets/js/icons.js')}
{s(r + 'assets/js/deck.js')}
{s(r + 'assets/js/decktab.js')}
{s(r + 'assets/js/chapters.js')}
{s(r + 'assets/js/prof-answers.js')}
<script>window.MK_LESSON = {{ ch: 1, f: {f} }};{E}
{s('../ch1lib.js')}
{s('../ch1-keys.js')}
{s('story.js')}
{s('toys.js')}
{s('field.js')}
<script>MKCH.init();{E}
</body>
</html>
'''
    open(os.path.join(ROOT, 'chapters/ch1/f%d/index.html' % f), 'w').write(h)
print('wrote 5 lesson pages')
