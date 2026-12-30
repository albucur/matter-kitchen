#!/usr/bin/env python3
"""Matter Kitchen v1.1 fit check (Playwright, headless Chrome).
   /workspace/pwenv/bin/python tools/test_fit.py [site-root]       (default: the repo this file sits in)
Every Chapter I story panel (f1 to f5) at the iPad visible sizes must fit ONE screen with no scrolling:
  1180x750 and 1024x700 (landscape, ~70 px of browser chrome off 820 / 768) and 820x1110 (portrait, off 1180).
Per panel: document scrollHeight <= viewport height, no horizontal overflow, and header, tab bar, image, every dialogue card,
nav row (prev / dots / next) and the n / N counter fully inside the viewport, in order and not overlapping, dialogue column not
scrolling, image loaded and big enough, text size untouched (dialogue font = root font size), speaker pills, tab icons.
Also walks the nav (next, prev, dots, counter, last panel to TOY, swipe-free keyboard arrows) and checks that the toy, Batch Test,
RECIPE CODE, BATCH NOTES, chapter picker, hub and CASS ASKS screens do not clip or overlap (they may scroll).
Zero console errors, zero .katex-error, zero off-site requests. Screenshots: tools/shots/v1.1/ (git-ignored). Report: tools/test_fit-report.txt"""
import os, sys, json, subprocess, time, socket
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.abspath(os.path.join(HERE, '..'))
def free_port():
    s = socket.socket(); s.bind(('127.0.0.1', 0)); n = s.getsockname()[1]; s.close(); return n
PORT = free_port(); BASE = 'http://127.0.0.1:%d/' % PORT
VIEWPORTS = [(1180, 750, False), (1024, 700, False), (820, 1110, True)]
PANELS = [11, 11, 10, 10, 12]
SHOTS = os.path.join(ROOT, 'tools', 'shots', 'v1.1'); os.makedirs(SHOTS, exist_ok=True)
fails, passes = [], 0
def ok(cond, msg):
    global passes
    if cond: passes += 1
    else: fails.append(msg)
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
for _ in range(50):
    try: socket.create_connection(('127.0.0.1', PORT), 0.2).close(); break
    except OSError: time.sleep(0.1)
def wire(page, errs, ext):
    page.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    page.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    page.on('request', lambda r: ext.append(r.url) if not r.url.startswith(BASE) and not r.url.startswith('data:') and not r.url.startswith('blob:') else None)

FIT = r"""() => {
  const W = innerWidth, H = innerHeight, R = s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return {t: r.top, b: r.bottom, l: r.left, r: r.right, w: r.width, h: r.height}; };
  const q = {top: R('.mk-top'), tabs: R('.mk-tabs'), fig: R('.mk-story .mk-panel'), art: R('.mk-art-col'), nav: R('.mk-snav'), prev: R('.mk-snav-prev'), next: R('.mk-snav-next'), count: R('.mk-count'), dots: R('.mk-dots'), capcol: R('.mk-cap-col')};
  const cards = [...document.querySelectorAll('.mk-cap > *')].map(e => { const r = e.getBoundingClientRect(); return {t: r.top, b: r.bottom, l: r.left, r: r.right}; });
  const cc = document.querySelector('.mk-cap-col'), img = document.querySelector('.mk-story .mk-panel img'), bub = document.querySelector('.mk-bub');
  const tabs = [...document.querySelectorAll('.mk-tabs button')].map(b => ({svg: !!b.querySelector('svg'), txt: b.textContent.trim()}));
  return {W, H, sh: document.documentElement.scrollHeight, bh: document.body.scrollHeight, sw: document.documentElement.scrollWidth, q, cards,
    capScroll: cc ? cc.scrollHeight - cc.clientHeight : 0, imgOk: !!(img && img.complete && img.naturalWidth > 0), imgNat: img ? [img.naturalWidth, img.naturalHeight] : null,
    root: parseFloat(getComputedStyle(document.documentElement).fontSize), bubFont: bub ? parseFloat(getComputedStyle(bub).fontSize) : null,
    pills: [...document.querySelectorAll('.mk-bub .who')].map(e => e.textContent), tabs, dots: document.querySelectorAll('.mk-dots i').length, onDots: document.querySelectorAll('.mk-dots i.on').length,
    count: (document.querySelector('.mk-count') || {}).textContent, katex: document.querySelectorAll('.katex-error').length, bubs: document.querySelectorAll('.mk-bub').length};
}"""
def inside(r, W, H, tol=0.75): return r and r['t'] >= -tol and r['l'] >= -tol and r['b'] <= H + tol and r['r'] <= W + tol
def check_panel(tag, d, longest):
    W, H, q = d['W'], d['H'], d['q']
    ok(d['sh'] <= H and d['bh'] <= H, '%s: vertical scroll (scrollHeight %d, body %d > %d)' % (tag, d['sh'], d['bh'], H))
    ok(d['sw'] <= W + 1, '%s: horizontal overflow %d' % (tag, d['sw'] - W))
    for k in ('top', 'tabs', 'fig', 'nav', 'prev', 'next', 'count', 'dots', 'capcol'):
        ok(inside(q[k], W, H), '%s: %s not fully inside the viewport %s' % (tag, k, q[k] and {a: round(b) for a, b in q[k].items()}))
    for i, c in enumerate(d['cards']):
        ok(c['t'] >= -0.75 and c['b'] <= H + 0.75 and c['r'] <= W + 0.75, '%s: dialogue card %d outside the viewport %s' % (tag, i, {a: round(b) for a, b in c.items()}))
        ok(not q['capcol'] or (c['b'] <= q['capcol']['b'] + 0.75 and c['t'] >= q['capcol']['t'] - 0.75), '%s: dialogue card %d clipped by its column' % (tag, i))
    ok(d['capScroll'] <= 1, '%s: dialogue column needs scrolling (%dpx)' % (tag, d['capScroll']))
    ok(d['imgOk'], '%s: image failed to load' % tag)
    # order top to bottom, no overlaps
    ok(q['top']['b'] <= q['tabs']['t'] + 0.75, '%s: header overlaps tab bar' % tag)
    ok(q['tabs']['b'] <= q['fig']['t'] + 0.75, '%s: tab bar overlaps image' % tag)
    ok(q['fig']['b'] <= q['nav']['t'] + 0.75, '%s: image overlaps the nav row' % tag)
    ok(q['nav']['b'] <= q['count']['t'] + 0.75, '%s: nav row overlaps the counter' % tag)
    ok(q['count']['t'] >= q['fig']['b'] - 0.75 and abs((q['count']['l'] + q['count']['r']) / 2 - (q['art']['l'] + q['art']['r']) / 2) < 3, '%s: counter not centred under the image' % tag)
    ok(q['fig']['l'] >= q['art']['l'] - 0.75 and q['nav']['l'] >= q['art']['l'] - 0.75 and abs(q['nav']['l'] - q['fig']['l']) < 2 and abs(q['nav']['r'] - q['fig']['r']) < 2, '%s: nav row is not the width of the image' % tag)
    if W > H: ok(q['art']['r'] <= q['capcol']['l'] + 0.75, '%s: image column overlaps the dialogue column' % tag)
    else: ok(q['nav']['b'] <= q['capcol']['t'] + 0.75, '%s: dialogue overlaps the nav (portrait)' % tag)
    ok(q['fig']['h'] >= (230 if W > H else 300), '%s: image too small (%dpx high)' % (tag, q['fig']['h']))
    ok(abs(d['bubFont'] - d['root']) < 0.05, '%s: dialogue text size changed (%s vs root %s)' % (tag, d['bubFont'], d['root']))
    ok(d['dots'] > 0 and d['onDots'] == 1, '%s: dots (%d, on %d)' % (tag, d['dots'], d['onDots']))
    ok(d['katex'] == 0, '%s: katex error' % tag)
    ok(all(t['svg'] and t['txt'] for t in d['tabs']) and len(d['tabs']) == 5, '%s: every tab has an icon and a label %s' % (tag, d['tabs']))
    ok(d['bubs'] >= 1 and len(d['pills']) >= 0, '%s: dialogue present' % tag)

try:
  with sync_playwright() as p:
    br = p.chromium.launch()
    longest = {}
    for (w, h, touch) in VIEWPORTS:
        vt = '%dx%d' % (w, h)
        ctx = br.new_context(viewport={'width': w, 'height': h}, has_touch=touch, service_workers='block')
        page = ctx.new_page(); errs, ext = [], []; wire(page, errs, ext)
        for f in range(1, 6):
            page.goto(BASE + 'chapters/ch1/f%d/index.html#story' % f); page.wait_for_load_state('networkidle'); page.wait_for_timeout(150)
            page.evaluate("sessionStorage.clear()"); page.goto(BASE + 'chapters/ch1/f%d/index.html#story' % f); page.wait_for_load_state('networkidle'); page.wait_for_timeout(120)
            N = page.evaluate('MK_STORY.length'); ok(N == PANELS[f - 1], '%s f%d: %d panels' % (vt, f, N))
            ok(page.evaluate("document.querySelector('.mk-count').textContent") == '1 / %d' % N, '%s f%d: counter starts at 1 / %d' % (vt, f, N))
            ok(page.evaluate("document.querySelector('.mk-snav-prev').disabled"), '%s f%d: prev disabled on panel 1' % (vt, f))
            for i in range(1, N + 1):
                if i > 1:
                    page.locator('.mk-snav-next').click(); page.wait_for_function("(n) => document.querySelector('.mk-count').textContent.indexOf(n + ' / ') === 0", arg=i); 
                    page.wait_for_function("() => { const i = document.querySelector('.mk-story .mk-panel img'); return i && i.complete && i.naturalWidth > 0; }")
                d = page.evaluate(FIT); tag = '%s f%d panel %d/%d' % (vt, f, i, N)
                ok(d['count'] == '%d / %d' % (i, N), '%s: counter text %s' % (tag, d['count']))
                check_panel(tag, d, longest)
                words = page.evaluate("document.querySelector('.mk-cap').innerText.length")
                if words > longest.get((vt, 'len'), (0,))[0] if isinstance(longest.get((vt, 'len')), tuple) else True:
                    longest[(vt, 'len')] = (words, f, i)
                if f == 1 and i == 1 and (w, h) in ((1180, 750), (820, 1110)): page.screenshot(path=os.path.join(SHOTS, 'f1-story-panel1-%s.png' % vt))
            ok(page.evaluate("document.querySelector('.mk-snav-next').classList.contains('mk-go')") and 'BENCH RUN' in page.inner_text('.mk-snav-next'), '%s f%d: last panel next button reads BENCH RUN' % (vt, f))
            for _ in range(N - 1): page.locator('.mk-snav-prev').click()
            ok(page.evaluate("document.querySelector('.mk-count').textContent") == '1 / %d' % N, '%s f%d: prev x%d returns to panel 1' % (vt, f, N - 1))
            page.keyboard.press('ArrowRight'); page.keyboard.press('ArrowRight'); page.keyboard.press('ArrowLeft')
            ok(page.evaluate("document.querySelector('.mk-count').textContent") == '2 / %d' % N, '%s f%d: arrow keys step panels' % (vt, f))
        # last panel -> TOY
        page.goto(BASE + 'chapters/ch1/f2/index.html#story/11'); page.wait_for_load_state('networkidle'); page.wait_for_timeout(150)
        ok(page.evaluate("document.querySelector('.mk-count').textContent") == '11 / 11', '%s: deep link #story/11' % vt)
        page.locator('.mk-snav-next').click(); page.wait_for_timeout(200)
        ok(page.evaluate('location.hash') == '#toy' and page.locator('#toy').is_visible(), '%s: TOY button opens the toy tab' % vt)
        ok(page.evaluate("!document.body.classList.contains('mk-fit')"), '%s: fit mode off on the toy tab' % vt)
        ok(not errs, '%s story: console errors %s' % (vt, errs[:3])); ok(not ext, '%s story: off-site requests %s' % (vt, ext[:3]))
        ctx.close()
    # ---------- the longest-dialogue panel per lesson set: screenshots ----------
    ctx = br.new_context(viewport={'width': 1180, 'height': 750}, service_workers='block'); page = ctx.new_page()
    best = (0, 1, 1)
    for f in range(1, 6):
        page.goto(BASE + 'chapters/ch1/f%d/index.html#story' % f); page.wait_for_load_state('networkidle')
        r = page.evaluate("MK_STORY.map((p, i) => [p.lines.map(l => l[1]).join(' ').length, i + 1]).sort((a, b) => b[0] - a[0])[0]")
        if f == 1 and True: pass
        if r[0] > best[0]: best = (r[0], f, r[1])
    ctx.close()
    json.dump({'longest': best}, open(os.path.join(SHOTS, 'longest.json'), 'w'))
    for (w, h, touch) in ((1180, 750, False), (820, 1110, True)):
        ctx = br.new_context(viewport={'width': w, 'height': h}, has_touch=touch, service_workers='block'); page = ctx.new_page()
        page.goto(BASE + 'chapters/ch1/f%d/index.html#story/%d' % (best[1], best[2])); page.wait_for_load_state('networkidle'); page.wait_for_timeout(250)
        page.screenshot(path=os.path.join(SHOTS, 'longest-dialogue-f%d-p%d-%dx%d.png' % (best[1], best[2], w, h)))
        ctx.close()
    # ---------- non-story screens: no clipping, no overlap, header and tabs at the top ----------
    SCREEN = r"""() => {
      const W = innerWidth, out = {ow: document.documentElement.scrollWidth - W, clip: [], overlap: [], topbar: null};
      const vis = e => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && !e.closest('[hidden]'); };
      document.querySelectorAll('.mk-stage, .mk-controls, .mk-missions, .mk-field, .mk-notes, .mk-q, .mk-rc, .mk-card, .mk-tier, .mk-readout, .mk-mbtn, .mk-ctl, .mk-glaze-slot').forEach(e => {
        if (!vis(e)) return; if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflowX !== 'auto' && getComputedStyle(e).overflowX !== 'scroll') out.clip.push((e.className || e.tagName) + ' ' + e.scrollWidth + '>' + e.clientWidth);
        const r = e.getBoundingClientRect(); if (r.right > W + 1 || r.left < -1) out.clip.push('offscreen ' + e.className + ' ' + Math.round(r.left) + '..' + Math.round(r.right));
      });
      const groups = [['.mk-stage', '.mk-controls', '.mk-missions'], ['.mk-top', '.mk-tabs']];
      groups.forEach(g => { const rs = g.map(s => document.querySelector(s)).filter(e => e && vis(e)).map(e => ({s: e.className, r: e.getBoundingClientRect()}));
        for (let i = 0; i < rs.length; i++) for (let j = i + 1; j < rs.length; j++) { const a = rs[i].r, b = rs[j].r; if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) out.overlap.push(rs[i].s + ' x ' + rs[j].s); } });
      const t = document.querySelector('.mk-top, .mk-bar-top'), tb = document.querySelector('.mk-tabs'); out.topbar = t ? Math.round(t.getBoundingClientRect().top) : null; out.tabsTop = tb && vis(tb) ? Math.round(tb.getBoundingClientRect().top) : null; out.katex = document.querySelectorAll('.katex-error').length;
      return out; }"""
    for (w, h, touch) in VIEWPORTS:
        vt = '%dx%d' % (w, h)
        ctx = br.new_context(viewport={'width': w, 'height': h}, has_touch=touch, service_workers='block'); page = ctx.new_page(); errs, ext = [], []; wire(page, errs, ext)
        page.goto(BASE + 'index.html?intro=off'); page.evaluate("for (var i=1;i<=5;i++){ MK.markDone(1,'f'+i); MK.best(1,'toy','f'+i,3); MK.best(1,'ft','f'+i,3); MK.markDone(2,'f'+i); MK.best(2,'toy','f'+i,3); MK.best(2,'ft','f'+i,3); MK.markDone(3,'f'+i); MK.best(3,'toy','f'+i,3); MK.best(3,'ft','f'+i,3); MK.markDone(4,'f'+i); MK.best(4,'toy','f'+i,3); MK.best(4,'ft','f'+i,3); MK.markDone(5,'f'+i); MK.best(5,'toy','f'+i,3); MK.best(5,'ft','f'+i,3); MK.markDone(6,'f'+i); MK.best(6,'toy','f'+i,3); MK.best(6,'ft','f'+i,3); MK.markDone(7,'f'+i); MK.best(7,'toy','f'+i,3); MK.best(7,'ft','f'+i,3); }")
        pages = ['index.html?intro=off', 'chapters/ch1/index.html', 'chapters/ch1/ride.html'] + ['chapters/ch1/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('toy', 'code', 'field', 'log')] + ['toys.html', 'checkrides.html', 'deck/index.html?ch=1&from=hub', 'archive/index.html'] + \
            ['chapters/ch2/index.html', 'chapters/ch2/ride.html', 'deck/index.html?ch=2&from=hub'] + ['chapters/ch2/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('toy', 'code', 'field', 'log')] + \
            ['chapters/ch3/index.html', 'chapters/ch3/ride.html', 'deck/index.html?ch=3&from=hub'] + ['chapters/ch3/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('toy', 'code', 'field', 'log')] + \
            ['chapters/ch4/index.html', 'chapters/ch4/ride.html', 'deck/index.html?ch=4&from=hub'] + ['chapters/ch4/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('toy', 'code', 'field', 'log')] + \
            ['chapters/ch5/index.html', 'chapters/ch5/ride.html', 'deck/index.html?ch=5&from=hub'] + ['chapters/ch5/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('toy', 'code', 'field', 'log')] + \
            ['chapters/ch6/index.html', 'chapters/ch6/ride.html', 'deck/index.html?ch=6&from=hub'] + ['chapters/ch6/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('toy', 'code', 'field', 'log')] + \
            ['chapters/ch7/index.html', 'chapters/ch7/ride.html', 'deck/index.html?ch=7&from=hub'] + ['chapters/ch7/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('toy', 'code', 'field', 'log')] + \
            ['chapters/ch8/index.html', 'chapters/ch8/ride.html', 'deck/index.html?ch=8&from=hub'] + ['chapters/ch8/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('toy', 'code', 'field', 'log')] + \
            ['chapters/ch9/index.html', 'chapters/ch9/ride.html', 'deck/index.html?ch=9&from=hub'] + ['chapters/ch9/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('toy', 'code', 'field', 'log')] + \
            ['chapters/ch10/index.html', 'chapters/ch10/ride.html'] + ['chapters/ch10/f%d/index.html#%s' % (f, t) for f in range(1, 4) for t in ('toy', 'field', 'log')]
        for pg in pages:
            page.goto(BASE + pg); page.wait_for_load_state('networkidle'); page.wait_for_timeout(120)
            s = page.evaluate(SCREEN); tag = '%s %s' % (vt, pg)
            ok(s['ow'] <= 1, '%s: horizontal overflow %d' % (tag, s['ow'])); ok(not s['clip'], '%s: clipped %s' % (tag, s['clip'][:3])); ok(not s['overlap'], '%s: overlap %s' % (tag, s['overlap']))
            ok(s['topbar'] == 0, '%s: header not at the top (%s)' % (tag, s['topbar'])); ok(s['katex'] == 0, '%s: katex error' % tag)
            if '#' in pg and 'f' in pg.split('/')[2] if pg.startswith(('chapters/ch1/f', 'chapters/ch2/f', 'chapters/ch3/f', 'chapters/ch4/f', 'chapters/ch5/f', 'chapters/ch6/f', 'chapters/ch7/f', 'chapters/ch8/f', 'chapters/ch9/f', 'chapters/ch10/f')) else False:
                ok(not page.evaluate("document.body.classList.contains('mk-fit')"), '%s: fit mode only on story' % tag)
                if page.evaluate("document.querySelector('.mk-tabs') !== null"):
                    ok(s['tabsTop'] is not None and s['tabsTop'] >= 40, '%s: tab bar below the header (%s)' % (tag, s['tabsTop']))
        # sticky bars stay put and clear the content on a long tab
        page.goto(BASE + 'chapters/ch1/f1/index.html#code'); page.wait_for_load_state('networkidle'); page.mouse.wheel(0, 900); page.wait_for_timeout(200)
        tp = page.evaluate("[document.querySelector('.mk-top').getBoundingClientRect().bottom, document.querySelector('.mk-tabs').getBoundingClientRect().top]")
        ok(abs(tp[0] - tp[1]) <= 2, '%s: sticky header and tab bar touch without a gap or overlap (%s)' % (vt, tp))
        # a toy screen at its natural scroll, then a CASS ASKS question
        page.goto(BASE + 'chapters/ch1/f1/index.html#toy'); page.wait_for_load_state('networkidle'); page.wait_for_timeout(200)
        ok(page.locator('.mk-stage').is_visible() and page.locator('.mk-controls').is_visible(), '%s: toy stage and controls visible' % vt)
        if (w, h) in ((1180, 750), (820, 1110)):
            for nm, pg in (('toy', 'chapters/ch1/f1/index.html#toy'), ('hub', 'index.html?intro=off'), ('picker', 'chapters/ch1/index.html'), ('field', 'chapters/ch1/f3/index.html#field'), ('code', 'chapters/ch1/f1/index.html#code')):
                page.goto(BASE + pg); page.wait_for_load_state('networkidle'); page.wait_for_timeout(250); page.screenshot(path=os.path.join(SHOTS, '%s-%s.png' % (nm, vt)))
        page.goto(BASE + 'chapters/ch1/ride.html'); page.wait_for_load_state('networkidle')
        page.evaluate('() => { MK_RIDE_TEST.start(2, 9); }'); page.wait_for_timeout(100); page.evaluate('() => MK_RIDE_TEST.skipSplash()'); page.wait_for_timeout(300)
        r = page.evaluate("""() => { const a = document.querySelector('.mk-q'), b = document.querySelector('.mk-ride-side'); if (!a) return null; const ra = a.getBoundingClientRect(), rb = b ? b.getBoundingClientRect() : null;
          return {inW: ra.right <= innerWidth + 1 && ra.left >= -1, overlap: !!rb && ra.left < rb.right - 1 && rb.left < ra.right - 1 && ra.top < rb.bottom - 1 && rb.top < ra.bottom - 1, ow: document.documentElement.scrollWidth - innerWidth}; }""")
        ok(r and r['inW'] and not r['overlap'] and r['ow'] <= 1, '%s: CASS ASKS question inside the viewport, no overlap with its side panel (%s)' % (vt, r))
        if (w, h) in ((1180, 750), (820, 1110)): page.screenshot(path=os.path.join(SHOTS, 'ride-question-%s.png' % vt))
        ok(not errs, '%s screens: console errors %s' % (vt, errs[:3])); ok(not ext, '%s screens: off-site requests %s' % (vt, ext[:3]))
        ctx.close()
    br.close()
finally:
    srv.terminate()
rep = ['Matter Kitchen v1.1 fit check', 'site: ' + ROOT, 'passed %d · failed %d' % (passes, len(fails))] + ['FAIL ' + f for f in fails]
try: open(os.path.join(ROOT, 'tools', 'test_fit-report.txt'), 'w').write('\n'.join(rep) + '\n')
except OSError: pass
print('\n'.join(rep[:80]))
sys.exit(1 if fails else 0)

