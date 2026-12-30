#!/usr/bin/env python3
"""16 px type floor (Playwright, Chromium). No visible text may compute below 16 px, on every page, in the tab states,
in the pop-ups, at four viewports. SVG text is measured as it lands on screen (font size x SVG scale).
Also checks, on the same states: horizontal overflow, page scroll of the framed home in landscape, console errors,
and banned player-facing words in the rendered text and labels. Ignored: 1 px screen-reader / KaTeX MathML spacers.
Run from the site root:  /workspace/pwenv/bin/python tools/test_typefloor.py"""
import os, sys, subprocess, time, socket
from playwright.sync_api import sync_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
import visible_strings
def _free_port():
    s = socket.socket(); s.bind(('127.0.0.1', 0)); n = s.getsockname()[1]; s.close(); return n
PORT = _free_port(); BASE = 'http://127.0.0.1:%d/' % PORT
VIEWPORTS = [(1024, 768), (1180, 820), (768, 1024), (1440, 900)]
PAGES = ['index.html?intro=off', 'index.html?intro=on', 'toys.html', 'checkrides.html', 'deck/index.html?from=hub', 'deck/index.html?ch=1&from=hub',
         'admin/index.html', 'archive/index.html', 'archive/record.html?id=none', 'archive/record.html?id=phlogcase', 'archive/record.html?id=oxygen',
         'chapters/ch1/index.html', 'chapters/ch1/ride.html'] + ['chapters/ch1/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('story/1', 'toy', 'code', 'field', 'log')] + \
         ['deck/index.html?ch=2&from=hub', 'chapters/ch2/index.html', 'chapters/ch2/ride.html'] + ['chapters/ch2/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('story/1', 'story/5', 'toy', 'code', 'field', 'log')] + \
         ['archive/record.html?id=' + r for r in ('twoneons', 'spa', 'sunfirst', 'holes', 'numbering')] + \
         ['deck/index.html?ch=3&from=hub', 'chapters/ch3/index.html', 'chapters/ch3/ride.html'] + ['chapters/ch3/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('story/1', 'story/5', 'toy', 'code', 'field', 'log')] + \
         ['archive/record.html?id=' + r for r in ('cube', 'pauling', 'beach', 'salt', 'cake')] + \
         ['deck/index.html?ch=4&from=hub', 'chapters/ch4/index.html', 'chapters/ch4/ride.html'] + ['chapters/ch4/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('story/1', 'story/5', 'toy', 'code', 'field', 'log')] + \
         ['archive/record.html?id=' + r for r in ('pockels', 'chevreul', 'arrhenius', 'frozenpoints', 'shapeslecture', 'rinksalt')] + \
         ['deck/index.html?ch=5&from=hub', 'chapters/ch5/index.html', 'chapters/ch5/ride.html'] + ['chapters/ch5/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('story/1', 'story/5', 'toy', 'code', 'field', 'log')] + \
         ['archive/record.html?id=' + r for r in ('richter', 'icecalorimeter', 'coalbrookdale', 'gibbsconnecticut', 'ellinghammap')] + \
         ['deck/index.html?ch=6&from=hub', 'chapters/ch6/index.html', 'chapters/ch6/ride.html'] + ['chapters/ch6/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('story/1', 'story/5', 'toy', 'code', 'field', 'log')] + \
         ['deck/index.html?ch=7&from=hub', 'chapters/ch7/index.html', 'chapters/ch7/ride.html'] + ['chapters/ch7/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('story/1', 'story/5', 'toy', 'code', 'field', 'log')] + \
         ['deck/index.html?ch=8&from=hub', 'chapters/ch8/index.html', 'chapters/ch8/ride.html'] + ['chapters/ch8/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('story/1', 'story/5', 'toy', 'code', 'field', 'log')] + \
         ['archive/record.html?id=' + r for r in ('frogpile', 'potashburst', 'bookbinder', 'shipweed', 'twins1886')] + \
         ['deck/index.html?ch=9&from=hub', 'chapters/ch9/index.html', 'chapters/ch9/ride.html'] + ['chapters/ch9/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('story/1', 'story/5', 'toy', 'code', 'field', 'log')] + \
         ['archive/record.html?id=' + r for r in ('wohler', 'giants', 'eightmice', 'hodgkin', 'elion')] + \
         ['chapters/ch10/index.html', 'chapters/ch10/ride.html'] + ['chapters/ch10/f%d/index.html#%s' % (f, t) for f in range(1, 4) for t in ('story/1', 'story/5', 'toy', 'field', 'log')] + \
         ['archive/record.html?id=' + r for r in ('semmelweis', 'meitner', 'lk99', 'montreal')] + \
         ['archive/record.html?id=' + r for r in ('lechatelier', 'wheatalarm', 'haberbosch', 'otherrecord', 'temperaturelaw')]

PROBE = r"""() => {
  const bad = [], seen = new Set();
  const shown = el => { for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return false; } return true; };
  const spacer = el => !!el.closest('.katex-mathml, .mk-sr, .vlist-s');
  const size = (el, pseudo) => { let px = parseFloat(getComputedStyle(el, pseudo).fontSize);
    if (el instanceof SVGElement && el.getScreenCTM) { const m = el.getScreenCTM(); if (m) px *= Math.hypot(m.a, m.b); } return px; };
  const note = (el, text, px) => { const k = (el.getAttribute('class') || el.tagName) + '|' + text.slice(0, 30); if (!seen.has(k)) { seen.add(k); bad.push(px.toFixed(1) + 'px <' + el.tagName.toLowerCase() + ' class="' + (el.getAttribute('class') || '') + '"> ' + text.slice(0, 40)); } };
  const words = [];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    const t = n.nodeValue.replace(/[\s\u200b]+/g, ' ').trim(), el = n.parentElement;
    if (!t || !el || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|OPTION|TITLE|DESC)$/i.test(el.nodeName) || spacer(el) || !shown(el)) continue;
    const r = document.createRange(); r.selectNodeContents(n); const b = r.getBoundingClientRect(); if (b.width <= 1 || b.height <= 1) continue;
    words.push(t); const px = size(el); if (px < 15.95) note(el, t, px);
  }
  document.querySelectorAll('input:not([type=hidden]):not([type=range]):not([type=checkbox]):not([type=radio]), textarea, select').forEach(el => { if (shown(el) && el.getBoundingClientRect().width > 1) { const px = size(el); if (px < 15.95) note(el, el.value || el.placeholder || '(field)', px); } });
  document.querySelectorAll('body *').forEach(el => ['::before', '::after'].forEach(p => { const c = getComputedStyle(el, p).content; if (c && /^".*[A-Za-z0-9].*"$/.test(c) && shown(el) && el.getBoundingClientRect().width > 1) { const px = size(el, p); if (px < 15.95) note(el, p + ' ' + c, px); } }));
  document.querySelectorAll('[alt], [aria-label], [title], [placeholder]').forEach(el => ['alt', 'aria-label', 'title', 'placeholder'].forEach(a => { if (el.getAttribute(a)) words.push(el.getAttribute(a)); }));
  words.push(document.title);
  return { bad, words: words.join('\n'), overflow: document.documentElement.scrollWidth - innerWidth, scrollY: document.documentElement.scrollHeight - innerHeight };
}"""

fails, checked = [], 0
def check(page, label, home=False, land=False):
    global checked
    checked += 1
    r = page.evaluate(PROBE)
    if r['bad']: fails.append('%s: %d below 16 px: %s' % (label, len(r['bad']), ' | '.join(r['bad'][:4])))
    if r['overflow'] > 1: fails.append('%s: horizontal overflow %d px' % (label, r['overflow']))
    if home and land and r['scrollY'] > 1: fails.append('%s: page scrolls %d px in landscape' % (label, r['scrollY']))
    for name, rx in visible_strings.RULES:
        hit = [l for l in r['words'].split('\n') if rx.search(l)]
        if hit: fails.append('%s: %s on screen: %s' % (label, name, hit[0][:90]))

srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    for _ in range(50):
        try: socket.create_connection(('127.0.0.1', PORT), 0.2).close(); break
        except OSError: time.sleep(0.1)
    with sync_playwright() as p:
        br = p.chromium.launch()
        for (w, h) in VIEWPORTS:
            for mode in ('', 'demo'):
                ctx = br.new_context(viewport={'width': w, 'height': h}, service_workers='block')
                if mode: ctx.add_init_script("try { sessionStorage.setItem('mk.mode','demo') } catch (e) {}")
                page = ctx.new_page(); errs = []
                page.on('pageerror', lambda e: errs.append(str(e)))
                page.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
                for pg in PAGES:
                    errs.clear()
                    tag = '%dx%d %s %s' % (w, h, mode or 'player', pg)
                    page.goto('about:blank'); page.goto(BASE + pg); page.wait_for_load_state('networkidle'); page.wait_for_timeout(120)
                    check(page, tag, home=pg.startswith('index.html'), land=w > h and not mode)
                    if errs: fails.append('%s: errors %s' % (tag, errs[:2]))
                # home states: every Batch pane and every pop-up
                page.goto(BASE + 'index.html?intro=off'); page.wait_for_load_state('networkidle'); tag = '%dx%d %s home' % (w, h, mode or 'player')
                for n in range(1, 11):
                    page.click('[data-batch="%d"]' % n); check(page, '%s batch %d' % (tag, n), home=True, land=w > h and not mode)
                page.click('[data-batch="1"]')
                for sel in ('#menuBtn', '#nbBtn', '#appBtn', '#shelfBtn', '[data-card]'):
                    page.click(sel); check(page, tag + ' pop ' + sel)
                    if sel == '[data-card]': page.click('.mk-unit[data-unit="mol"]'); check(page, tag + ' unit card'); page.keyboard.press('Escape')
                    page.keyboard.press('Escape')
                    if page.locator('.mk-veil').count(): fails.append(tag + ' pop-up did not close: ' + sel)
                page.click('#menuBtn'); page.click('#saveBtn'); check(page, tag + ' save panel')
                # Batch II drawer states: Apparatus and Specimen Shelf, Batch I and Batch II tabs, one look-closer view
                page.goto(BASE + 'index.html?intro=off'); page.wait_for_load_state('networkidle')
                for sel, kind in (('#appBtn', 'app'), ('#shelfBtn', 'shelf')):
                    page.click(sel); page.wait_for_timeout(120)
                    page.locator('.mk-veil [data-b="2"]').first.click(); page.wait_for_timeout(150)
                    check(page, tag + ' Batch II drawer ' + kind)
                    big = page.locator('.mk-veil [data-app2="3"]') if kind == 'app' else page.locator('.mk-veil .mk-spec button, .mk-veil .mk-spec').first
                    if big.count():
                        big.first.click(); page.wait_for_timeout(150); check(page, tag + ' Batch II drawer ' + kind + ' look closer')
                        if kind == 'app' and page.locator('.mk-veil .b2-cell[data-sym="Na"]').count():
                            page.locator('.mk-veil .b2-cell[data-sym="Na"]').last.click(); page.wait_for_timeout(80); check(page, tag + ' Batch II Element Map tapped')
                    while page.locator('.mk-veil').count():
                        page.locator('.mk-veil').last.locator('[data-close]').first.click(); page.wait_for_timeout(100)
                # Batch III drawer states: Apparatus and Specimen Shelf, Batch III tab, one look-closer view
                page.goto(BASE + 'index.html?intro=off'); page.wait_for_load_state('networkidle')
                for sel, kind in (('#appBtn', 'app'), ('#shelfBtn', 'shelf')):
                    page.click(sel); page.wait_for_timeout(120)
                    page.locator('.mk-veil [data-b="3"]').first.click(); page.wait_for_timeout(150)
                    check(page, tag + ' Batch III drawer ' + kind)
                    big = page.locator('.mk-veil [data-app3="0"]') if kind == 'app' else page.locator('.mk-veil [data-spec3]').first
                    if big.count():
                        big.first.click(); page.wait_for_timeout(150); check(page, tag + ' Batch III drawer ' + kind + ' look closer')
                    while page.locator('.mk-veil').count():
                        page.locator('.mk-veil').last.locator('[data-close]').first.click(); page.wait_for_timeout(100)
                # Batch V drawer states: Apparatus and Specimen Shelf, Batch V tab, one look-closer view
                page.goto(BASE + 'index.html?intro=off'); page.wait_for_load_state('networkidle')
                for sel, kind in (('#appBtn', 'app'), ('#shelfBtn', 'shelf')):
                    page.click(sel); page.wait_for_timeout(120)
                    page.locator('.mk-veil [data-b="5"]').first.click(); page.wait_for_timeout(150)
                    check(page, tag + ' Batch V drawer ' + kind)
                    big = page.locator('.mk-veil [data-app5="0"]') if kind == 'app' else page.locator('.mk-veil [data-spec5]').first
                    if big.count():
                        big.first.click(); page.wait_for_timeout(150); check(page, tag + ' Batch V drawer ' + kind + ' look closer')
                    else: fails.append(tag + ' Batch V drawer ' + kind + ': nothing to open')
                    while page.locator('.mk-veil').count():
                        page.locator('.mk-veil').last.locator('[data-close]').first.click(); page.wait_for_timeout(100)
                # Batch IX drawer states: Apparatus and Specimen Shelf, Batch IX tab, one look-closer view
                page.goto(BASE + 'index.html?intro=off'); page.wait_for_load_state('networkidle')
                for sel, kind in (('#appBtn', 'app'), ('#shelfBtn', 'shelf')):
                    page.click(sel); page.wait_for_timeout(120)
                    page.locator('.mk-veil [data-b="9"]').first.click(); page.wait_for_timeout(150)
                    check(page, tag + ' Batch IX drawer ' + kind)
                    big = page.locator('.mk-veil [data-app9="0"]') if kind == 'app' else page.locator('.mk-veil [data-spec9]').first
                    if big.count():
                        big.first.click(); page.wait_for_timeout(150); check(page, tag + ' Batch IX drawer ' + kind + ' look closer')
                    else: fails.append(tag + ' Batch IX drawer ' + kind + ': nothing to open')
                    while page.locator('.mk-veil').count():
                        page.locator('.mk-veil').last.locator('[data-close]').first.click(); page.wait_for_timeout(100)
                # Batch VIII drawer states: Apparatus and Specimen Shelf, Batch VIII tab, one look-closer view
                page.goto(BASE + 'index.html?intro=off'); page.wait_for_load_state('networkidle')
                for sel, kind in (('#appBtn', 'app'), ('#shelfBtn', 'shelf')):
                    page.click(sel); page.wait_for_timeout(120)
                    page.locator('.mk-veil [data-b="8"]').first.click(); page.wait_for_timeout(150)
                    check(page, tag + ' Batch VIII drawer ' + kind)
                    big = page.locator('.mk-veil [data-app8="0"]') if kind == 'app' else page.locator('.mk-veil [data-spec8]').first
                    if big.count():
                        big.first.click(); page.wait_for_timeout(150); check(page, tag + ' Batch VIII drawer ' + kind + ' look closer')
                    else: fails.append(tag + ' Batch VIII drawer ' + kind + ': nothing to open')
                    while page.locator('.mk-veil').count():
                        page.locator('.mk-veil').last.locator('[data-close]').first.click(); page.wait_for_timeout(100)
                # Batch VII drawer states: Apparatus and Specimen Shelf, Batch VII tab, one look-closer view
                page.goto(BASE + 'index.html?intro=off'); page.wait_for_load_state('networkidle')
                for sel, kind in (('#appBtn', 'app'), ('#shelfBtn', 'shelf')):
                    page.click(sel); page.wait_for_timeout(120)
                    page.locator('.mk-veil [data-b="7"]').first.click(); page.wait_for_timeout(150)
                    check(page, tag + ' Batch VII drawer ' + kind)
                    big = page.locator('.mk-veil [data-app7="0"]') if kind == 'app' else page.locator('.mk-veil [data-spec7]').first
                    if big.count():
                        big.first.click(); page.wait_for_timeout(150); check(page, tag + ' Batch VII drawer ' + kind + ' look closer')
                    else: fails.append(tag + ' Batch VII drawer ' + kind + ': nothing to open')
                    while page.locator('.mk-veil').count():
                        page.locator('.mk-veil').last.locator('[data-close]').first.click(); page.wait_for_timeout(100)
                # Batch VI drawer states: Apparatus and Specimen Shelf, Batch VI tab, one look-closer view
                page.goto(BASE + 'index.html?intro=off'); page.wait_for_load_state('networkidle')
                for sel, kind in (('#appBtn', 'app'), ('#shelfBtn', 'shelf')):
                    page.click(sel); page.wait_for_timeout(120)
                    page.locator('.mk-veil [data-b="6"]').first.click(); page.wait_for_timeout(150)
                    check(page, tag + ' Batch VI drawer ' + kind)
                    big = page.locator('.mk-veil [data-app6="0"]') if kind == 'app' else page.locator('.mk-veil [data-spec6]').first
                    if big.count():
                        big.first.click(); page.wait_for_timeout(150); check(page, tag + ' Batch VI drawer ' + kind + ' look closer')
                    else: fails.append(tag + ' Batch VI drawer ' + kind + ': nothing to open')
                    while page.locator('.mk-veil').count():
                        page.locator('.mk-veil').last.locator('[data-close]').first.click(); page.wait_for_timeout(100)
                ctx.close()
        br.close()
finally:
    srv.terminate()
rep = ['Matter Kitchen type floor', 'states checked: %d · failures: %d' % (checked, len(fails))] + ['FAIL ' + f for f in fails]
open(os.path.join(ROOT, 'tools', 'test_typefloor-report.txt'), 'w').write('\n'.join(rep) + '\n')
print('\n'.join(rep[:42])); print('failures: %d' % len(fails))
sys.exit(1 if fails else 0)
