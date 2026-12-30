#!/usr/bin/env python3
"""Matter Kitchen · Finale · The Grand Batch suite (Playwright, headless Chromium).
   /workspace/pwenv/bin/python tools/test_finale.py
Viewports: 1180x820, 1024x768, 768x1024 (portrait), 1440x900.
Report: tools/test_finale-report.txt"""
import os, sys, subprocess, time, socket
from playwright.sync_api import sync_playwright
from urllib.parse import quote
os.makedirs('/workspace/mk-b10-qa', exist_ok=True)
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
def _free_port():
    s = socket.socket(); s.bind(('127.0.0.1', 0)); n = s.getsockname()[1]; s.close(); return n
PORT = _free_port(); BASE = 'http://127.0.0.1:%d/' % PORT
VIEWPORTS = [(1180, 820), (1024, 768), (768, 1024), (1440, 900)]
TABS = ['story/1', 'toy', 'field', 'log']
PAGES = ['chapters/ch10/index.html', 'chapters/ch10/ride.html'] + ['chapters/ch10/f%d/index.html#%s' % (f, t) for f in range(1, 4) for t in TABS] +         ['toys.html', 'checkrides.html', 'archive/index.html'] + ['archive/record.html?id=%s&from=ch10' % r for r in ('semmelweis', 'meitner', 'lk99', 'montreal')]
HOOK = {1: 'MK_TOY_DOMINO', 2: 'MK_TOY_HOSPITAL', 3: 'MK_TOY_OPEN'}
MIS = {1: ['m1', 'm2', 'm3', 'm4', 'm5'], 2: ['m1', 'm2', 'm3', 'm4', 'm5'], 3: ['m1', 'm2', 'm3', 'm4', 'm5']}
FH = {1: 'MK_FT_COLLAPSE', 2: 'MK_FT_LEDGER', 3: 'MK_FT_OPEN'}
PANELS = {1: 10, 2: 10, 3: 10}
fails, passes = [], 0
def ok(cond, msg):
    global passes
    if cond: passes += 1
    else: fails.append(msg)
PROBE = r"""() => {
  const out = { overflow: document.documentElement.scrollWidth - innerWidth, broken: [], katex: document.querySelectorAll('.katex-error').length };
  document.querySelectorAll('img').forEach(i => { if (i.getAttribute('src') && i.complete && i.naturalWidth === 0) out.broken.push(i.getAttribute('src')); });
  return out; }"""
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
for _ in range(50):
    try: socket.create_connection(('127.0.0.1', PORT), 0.2).close(); break
    except OSError: time.sleep(0.1)

def wire(page, errs, ext, bad):
    page.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    page.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    page.on('request', lambda r: ext.append(r.url) if not r.url.startswith(BASE) and not r.url.startswith('data:') and not r.url.startswith('blob:') else None)
    page.on('response', lambda r: bad.append('%d %s' % (r.status, r.url)) if r.status >= 400 else None)

def go(page, path):
    page.goto('about:blank'); page.goto(BASE + path); page.wait_for_load_state('networkidle'); page.wait_for_timeout(150)

def unlock_all_ch10(page):
    go(page, 'index.html?intro=off')
    page.evaluate("() => { for (let c = 1; c <= 9; c++) for (let i = 1; i <= 5; i++) MK.markDone(c, 'f' + i); for (let i = 1; i <= 3; i++) MK.markDone(10, 'f' + i); }")

try:
  with sync_playwright() as p:
    br = p.chromium.launch()
    for (w, h) in VIEWPORTS:
        tag = '%dx%d' % (w, h)
        for state in ('fresh', 'done'):
            ctx = br.new_context(viewport={'width': w, 'height': h}, has_touch=(w < h), service_workers='block')
            page = ctx.new_page(); errs, ext, bad = [], [], []
            wire(page, errs, ext, bad)
            if state == 'done': unlock_all_ch10(page)
            for pg in PAGES:
                errs.clear(); ext.clear(); bad.clear()
                go(page, pg)
                r = page.evaluate(PROBE)
                lab = '%s %s %s' % (tag, state, pg)
                ok(not errs, lab + ': console errors %s' % errs[:2])
                ok(not ext, lab + ': off-site requests %s' % ext[:2])
                ok(not bad, lab + ': failed requests %s' % bad[:2])
                ok(not r['broken'], lab + ': broken images %s' % r['broken'][:2])
                ok(r['katex'] == 0, lab + ': KaTeX errors %d' % r['katex'])
                ok(r['overflow'] <= 1, lab + ': horizontal overflow %d px' % r['overflow'])
                ok(page.locator('.mk-build').first.inner_text().strip() == 'build v2.0', lab + ': build label v2.0')
            ctx.close()

        # Interactive flows at each viewport
        ctx = br.new_context(viewport={'width': w, 'height': h}, has_touch=(w < h), service_workers='block')
        page = ctx.new_page(); errs, ext, bad = [], [], []
        wire(page, errs, ext, bad)
        go(page, 'index.html?intro=off')
        ok(page.locator('[data-ch="10"]').count() == 1, tag + ' home: Finale tile present')
        page.locator('[data-ch="10"]').first.click(); page.wait_for_timeout(120)
        ok(page.locator('a[href*="chapters/ch10/index.html"]').count() >= 1, tag + ' home: Finale opens to chapters/ch10')

        # Drawers: Apparatus (1) and Specimen Shelf (4) on Finale tab, plus all 9 older tabs intact
        def close_all():
            while page.locator('.mk-veil').count():
                page.locator('.mk-veil').last.locator('[data-close]').first.click(); page.wait_for_timeout(80)
        page.click('#appBtn'); page.wait_for_timeout(150)
        page.locator('.mk-veil [data-b="10"]').first.click(); page.wait_for_timeout(150)
        ok(page.locator('[data-app10]').count() == 1, tag + ' apparatus: Finale tab shows 1 live tool')
        page.locator('[data-app10="0"]').click(); page.wait_for_timeout(150)
        ok(page.locator('.b10-stage svg').count() == 1, tag + ' apparatus: Master dependency map opens')
        close_all()
        page.click('#shelfBtn'); page.wait_for_timeout(150)
        page.locator('.mk-veil [data-b="10"]').first.click(); page.wait_for_timeout(150)
        ok(page.locator('[data-spec10]').count() == 4, tag + ' specimen shelf: Finale tab shows 4 cards')
        page.locator('[data-spec10="0"]').click(); page.wait_for_timeout(150)
        ok(page.locator('.mk-spec-big svg').count() >= 1, tag + ' specimen shelf: Finale card opens drawing')
        close_all()

        # Dynamic player name
        go(page, 'chapters/ch10/f1/index.html#story/1')
        ok('Avram' not in page.inner_text('body'), tag + ' F.1 story: no hardcoded player name')
        page.evaluate("() => { MK.setName('Testkid'); }")
        go(page, 'chapters/ch10/f1/index.html#story/1')
        ok('Testkid' in page.inner_text('body'), tag + ' F.1 story: dynamic player name substituted')
        page.evaluate("() => { MK.setName('Avi'); }")

        # Solve all 3 Grand Batch parts (story, Bench Run, Batch Test)
        for f in range(1, 4):
            go(page, 'chapters/ch10/f%d/index.html#story/1' % f)
            for i in range(1, PANELS[f] + 1):
                page.evaluate('i => { location.hash = "#story/" + i; }', i); page.wait_for_timeout(30)
            go(page, 'chapters/ch10/f%d/index.html#toy' % f)
            page.evaluate('h => window[h].fail()', HOOK[f]); page.wait_for_timeout(60)
            ok(not page.evaluate('h => window[h].state()', HOOK[f])['done'][0], tag + ' F.%d: wrong answer refused' % f)
            for m in MIS[f]:
                page.evaluate('([h, m]) => window[h].solve(m)', [HOOK[f], m]); page.wait_for_timeout(60)
            ok(page.evaluate("f => MK.realSubDone(10, 'f' + f)", f), tag + ' F.%d: Grand Batch part marked done' % f)
            go(page, 'chapters/ch10/f%d/index.html#field' % f)
            page.evaluate('h => window[h].solve()', FH[f]); page.wait_for_timeout(80)
            ok('BATCH TEST' in page.inner_text('#field-result') and page.evaluate("f => MK.ch(10).ft['f' + f]", f) == 3, tag + ' F.%d: Batch Test solved for 3 stars' % f)

        go(page, 'chapters/ch10/index.html')
        ok(page.locator('.mk-closer img').count() == 1, tag + ' Finale landing: closer view on completion')
        ok(page.locator('.mk-rtile.sealed').count() == 0, tag + ' Finale landing: 4 Storeroom records open')
        ok('ONLINE' in page.inner_text('#unlock'), tag + ' Finale landing: FIELD HOSPITAL online')
        for rid in ('semmelweis', 'meitner', 'lk99', 'montreal'):
            go(page, 'archive/record.html?id=%s&from=ch10' % rid)
            ok('SEALED' not in page.inner_text('#rec') and page.locator('#rec .mk-panel').count() == 2, tag + ' Storeroom record %s opens with 2 panels' % rid)

        # Final Acid Test (4 tiers)
        def run_tier(tier, seed, good):
            go(page, 'chapters/ch10/ride.html')
            page.evaluate('([t, s]) => MK_RIDE_TEST.start(t, s)', [tier, seed]); page.wait_for_timeout(100)
            page.evaluate('() => MK_RIDE_TEST.skipSplash()'); page.wait_for_timeout(180)
            for _ in range(8):
                if page.evaluate('() => !MK_RIDE_TEST.current()') or page.locator('.mk-q-body').count() == 0: break
                page.evaluate('() => MK_RIDE_TEST.%s()' % ('solve' if good else 'fail')); page.wait_for_timeout(100)
                page.evaluate('() => MK_RIDE_TEST.next()'); page.wait_for_timeout(100)
            return page.evaluate('() => MK.ride(10)')
        go(page, 'chapters/ch10/ride.html')
        ok('EXAMINER IS WAITING' not in page.inner_text('#ride'), tag + ' Final Acid Test opens')
        ok(page.evaluate('() => MK_RIDE.ch') == 10, tag + ' Final Acid Test uses ch 10 item bank')
        r = run_tier(1, 3, False); ok(not (r.get('t1') or {}).get('passed'), tag + ' Final Acid Test: all-wrong tier 1 fails')
        r = run_tier(1, 1, True); ok((r.get('t1') or {}).get('perfect'), tag + ' Final Acid Test: tier 1 perfect')
        r = run_tier(2, 5, True); ok((r.get('t2') or {}).get('perfect'), tag + ' Final Acid Test: tier 2 perfect')
        r = run_tier(3, 4, True); ok((r.get('t3') or {}).get('perfect') and page.evaluate('MK.certified(10)'), tag + ' Final Acid Test: tier 3 certifies Finale')
        r = run_tier(4, 2, True); ok((r.get('t4') or {}).get('passed'), tag + ' Final Acid Test: tier 4 passes')
        ok(not errs, tag + ' Finale flows: console errors %s' % errs[:2])
        ctx.close()

    # Real clicks + Batch IX closer link + Demo Mode
    ctx = br.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block')
    page = ctx.new_page(); errs = []; page.on('pageerror', lambda e: errs.append(str(e)))
    go(page, 'chapters/ch10/f1/index.html#toy')
    page.locator('#toy-root button:text-is("CHECK")').click(); page.wait_for_timeout(80)
    ok(not page.evaluate('() => MK_TOY_DOMINO.state()')['done'][0], 'clicks: F.1 refuses check before E-neg is selected')
    page.locator('#toy-root button:text-is("E-neg")').click(); page.wait_for_timeout(80)
    page.locator('#toy-root button:text-is("CHECK")').click(); page.wait_for_timeout(80)
    st = page.evaluate('() => MK_TOY_DOMINO.state()')
    ok(st['done'][0] and st['active'] == 'm2', 'clicks: F.1 M1 clears by hand')
    go(page, 'chapters/ch10/f2/index.html#toy')
    page.locator('#toy-root button:text-is("CHECK")').click(); page.wait_for_timeout(80)
    ok(not page.evaluate('() => MK_TOY_HOSPITAL.state()')['done'][0], 'clicks: F.2 refuses blocked prerequisite order')
    page.locator('#toy-root button:text-is("Saline→Buffer & Glass→Med")').click(); page.wait_for_timeout(80)
    page.locator('#toy-root button:text-is("CHECK")').click(); page.wait_for_timeout(80)
    st = page.evaluate('() => MK_TOY_HOSPITAL.state()')
    ok(st['done'][0] and st['active'] == 'm2', 'clicks: F.2 M1 clears by hand')
    go(page, 'index.html?intro=off')
    page.evaluate("() => { for (let i = 1; i <= 5; i++) MK.markDone(9, 'f' + i); }")
    go(page, 'chapters/ch9/index.html')
    ok(page.locator('.mk-closer a[href="../ch10/index.html"]').count() == 1, 'Batch IX closer links on to Finale')
    ok(not errs, 'clicks: no page errors %s' % errs[:2])
    ctx.close()

    ctx = br.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block'); page = ctx.new_page()
    go(page, 'index.html?intro=off')
    DEMO = os.environ.get('MK_DEMO_PASS', ''); ok(bool(DEMO), 'demo: MK_DEMO_PASS is set')
    if DEMO:
        page.goto(BASE + 'index.html?intro=off&demo=' + quote(DEMO, safe='')); page.wait_for_load_state('networkidle'); page.wait_for_timeout(900)
        ok(page.evaluate('() => MKAdmin.isDemo()'), 'demo: Demo Mode unlocks')
        go(page, 'chapters/ch10/index.html')
        ok(page.locator('.mk-ridetile.locked').count() == 0 and page.locator('.mk-rtile.sealed').count() == 0, 'demo: Finale Acid Test and Storeroom open in Demo Mode')
        go(page, 'chapters/ch10/ride.html'); ok('EXAMINER IS WAITING' not in page.inner_text('#ride'), 'demo: Final Acid Test opens')
    ctx.close()
    br.close()
finally:
    srv.terminate()
rep = ['Matter Kitchen · Finale suite', 'passed %d · failed %d' % (passes, len(fails))] + ['FAIL ' + f for f in fails]
open(os.path.join(ROOT, 'tools', 'test_finale-report.txt'), 'w').write('\n'.join(rep) + '\n')
print('\n'.join(rep[:60]))
sys.exit(1 if fails else 0)
