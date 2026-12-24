#!/usr/bin/env python3
"""Write chapters/ch1/index.html (chapter picker) and chapters/ch1/ride.html (CASS ASKS)."""
import os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
E = '</' + 'script>'
r = '../../'
def s(src): return '<script src="' + src + '">' + E
HEAD = lambda title, css: f'''<!doctype html>
<html lang="en" data-root="{r}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0a1230">
<title>{title}</title>
<link rel="stylesheet" href="{r}assets/vendor/katex/katex.min.css">
<link rel="stylesheet" href="{r}assets/css/shared.css">
''' + ''.join(f'<link rel="stylesheet" href="{c}">\n' for c in css) + '</head>\n'
picker = HEAD('Matter Kitchen · Chapter I · What Is Stuff?', [r + 'assets/css/admin.css', 'ch1.css']) + f'''<body>
<header class="mk-top"><a class="mk-btn mk-btn-sm" data-return href="{r}index.html">Back</a><h1>CHAPTER I · WHAT IS STUFF? <span class="mk-sub">Material: clean water and salt</span></h1><div class="mk-ribbon"></div></header>
<main class="mk-wrap" id="ch">
  <section class="mk-ch-hero"><img src="{r}assets/art/ch1/p1.jpg" alt="{NAME} and Cass at the colony kitchen bench beside a brass balance and a pot of seawater" width="576" height="432">
    <div><p class="mk-brief">The colony has seawater, driftwood and a broken Synthesizer. Before it can cook anything, it needs a ledger that balances: what stuff is made of, how much of it there is, and how to count atoms by weighing.</p>
    <p class="mk-small">People in this chapter: Lavoisier · Marie-Anne Paulze Lavoisier · Priestley · Proust · Dalton · Avogadro · Cannizzaro</p>
    <div id="unlock"></div></div></section>
  <h2 class="mk-h2i" data-icon="book">LESSON FILES</h2><div class="mk-lgrid" id="lessons"></div>
  <h2 class="mk-h2i" data-icon="ride">CASS ASKS · CHECKRIDE</h2><div id="ride"></div>
  <h2 class="mk-h2i" data-icon="archive">STOREROOM · CHAPTER I</h2><div class="mk-rgrid" id="records"></div>
</main>
<div class="mk-build">build v1.2</div>
{s(r + 'assets/js/store.js')}
{s(r + 'assets/js/admin.js')}
{s(r + 'assets/js/chapters.js')}
{s(r + 'assets/js/icons.js')}
{s(r + 'archive/records.js')}
<script>
(function () {{
  function esc(s) {{ return String(s).replace(/[&<>"]/g, function (c) {{ return {{ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }}[c]; }}); }}
  MKAdmin.mountReturns({{ href: '../../index.html', label: 'THE KITCHEN' }});
  var c = MKCh.get(1), first = [1, 12, 23, 33, 43], R = '../../';
  function stars(n) {{ return '<span class="mk-stars" aria-label="' + n + ' of 3 stars">' + '★★★'.slice(0, n) + '<span class="mk-dim">' + '★★★'.slice(n) + '</span></span>'; }}
  function paint() {{
    document.getElementById('lessons').innerHTML = c.lessons.map(function (l, i) {{
      var f = 'f' + l.f, done = MK.subDone(1, f), st = MK.lessonStars(1, f);
      return '<a class="mk-ltile' + (done ? ' done' : '') + '" href="f' + l.f + '/index.html"><img src="' + R + 'assets/art/ch1/p' + first[i] + '.jpg" alt="" width="576" height="432" loading="lazy"><span class="mk-lbody"><span class="mk-kind">' + MKIcons.svg('story', 16) + l.code + (l.stretch ? ' · STRETCH' : '') + '</span><b>' + esc(l.title) + '</b><span class="mk-small">TOY: ' + esc(l.toy) + ' · BATCH TEST: ' + esc(l.field) + '</span>' + stars(st) + '</span></a>';
    }}).join('');
    var all = MK.chapterDone(1) || MKAdmin.unlockAll(), n = c.lessons.filter(function (l) {{ return MK.subDone(1, 'f' + l.f); }}).length;
    document.getElementById('unlock').innerHTML = '<div class="mk-unlock' + (all ? ' on' : '') + '"><span class="mk-kind">' + MKIcons.svg(all ? 'unlock' : 'lock', 16) + 'MATERIAL UNLOCKED · ' + n + ' of 5 files done</span><h3>CLEAN WATER AND SALT' + (all ? ' (ONLINE)' : '') + '</h3><p>' + (all ? 'Two jars glowing. Colony WATER: green.' + (MK.certified(1) ? ' BATCH CERTIFIED.' : ' Pass CASS ASKS tier 3 to certify the batch.') : 'SEALED · finish all Chapter I files to light the jars.') + '</p></div>';
    var rideOpen = all, ride = MK.ride(1);
    document.getElementById('ride').innerHTML = '<a class="mk-ridetile' + (rideOpen ? '' : ' locked') + '" href="ride.html?from=ch1"><img src="' + R + 'assets/art/cast/cass-examiner.jpg" alt="Cass, the examiner" width="96" height="96"><span><b>' + MKIcons.svg('ride', 24) + 'CASS ASKS</b><span>' + (rideOpen ? 'Four tiers: Kitchen Bench, Foundry, Refinery and one more nobody mentions. ' + (ride.t1 && ride.t1.passed ? 'Tier 1 passed.' : '') : 'Opens when all five lesson files are done. You can look, but the examiner won\u2019t ask yet.') + '</span></span></a>';
    document.getElementById('records').innerHTML = MK_RECORDS.list.filter(function (x) {{ return x[0] === 1; }}).map(function (x) {{
      var open = MK.subDone(1, 'f' + x[5]) || MKAdmin.unlockAll(), rec = MK_RECORDS.recs[x[4]];
      return '<a class="mk-rtile' + (open ? '' : ' sealed') + '" href="' + R + 'archive/record.html?id=' + x[4] + '&amp;from=ch1"><img src="' + rec.thumb.replace('../', R) + '" alt="" width="288" height="216" loading="lazy"><span class="mk-kind">' + MKIcons.svg('archive', 16) + esc(x[1]) + (rec.bonus ? ' · BONUS' : '') + '</span><b>' + (open ? esc(x[2]) : 'SEALED · finish I.' + x[5]) + '</b></a>';
    }}).join('');
  }}
  paint(); window.addEventListener('mk:restore', paint); window.addEventListener('pageshow', paint);
}})();
{E}
</body>
</html>
'''
ride = HEAD('Matter Kitchen · Chapter I · CASS ASKS', [r + 'assets/css/deck.css', r + 'assets/css/ride.css', r + 'assets/css/admin.css']) + f'''<body>
<header class="mk-top"><a class="mk-btn mk-btn-sm" data-return href="index.html">Back</a><h1>CASS ASKS · CHAPTER I <span class="mk-sub">What Is Stuff? · the checkride</span></h1><div class="mk-ribbon"></div></header>
<main class="mk-wrap"><div id="ride"></div></main>
<div class="mk-build">build v1.2</div>
{s(r + 'assets/js/store.js')}
{s(r + 'assets/js/admin.js')}
{s(r + 'assets/vendor/katex/katex.min.js')}
{s(r + 'assets/vendor/katex/contrib/mhchem.min.js')}
{s(r + 'assets/vendor/katex/contrib/auto-render.min.js')}
{s(r + 'assets/js/math.js')}
{s(r + 'assets/js/deck-data.js')}
{s(r + 'assets/js/chapters.js')}
{s(r + 'assets/js/icons.js')}
{s(r + 'assets/js/deck.js')}
{s('ride-data.js')}
{s(r + 'assets/js/ride-config.js')}
{s(r + 'assets/js/ride-splash.js')}
{s(r + 'assets/js/ride.js')}
<script>
MKAdmin.mountReturns({{ href: 'index.html', label: 'Chapter I' }});
(function () {{
  var host = document.getElementById('ride');
  if (MK.chapterDone(1) || MKAdmin.unlockAll()) {{ MKRide.mount(host); return; }}
  var n = MKCh.get(1).lessons.filter(function (l) {{ return MK.subDone(1, 'f' + l.f); }}).length;
  host.innerHTML = '<div class="mk-card mk-ride-locked"><h2>THE EXAMINER IS WAITING</h2><p>CASS ASKS opens when all five Chapter I lesson files are done. You have ' + n + ' of 5.</p><p><a class="mk-btn mk-btn-hot" href="index.html">BACK TO CHAPTER I</a></p></div>';
}})();
{E}
</body>
</html>
'''
open(os.path.join(ROOT, 'chapters/ch1/index.html'), 'w').write(picker)
open(os.path.join(ROOT, 'chapters/ch1/ride.html'), 'w').write(ride)
print('ok')
