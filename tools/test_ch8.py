#!/usr/bin/env python3
"""Matter Kitchen · Batch VIIII · Electron Traffic suite (Playwright, headless Chromium). M6.
   /workspace/pwenv/bin/python tools/test_ch8.py
Viewports: 1180x820, 1024x768, 768x1024 (portrait), 1440x900.
Checks: every Batch VIII page loads with zero console errors, zero failed requests, zero off-site requests, zero broken
images, zero KaTeX errors, no horizontal overflow; story panels fit one screen; every Bench Run and Batch Test solves
through its test hooks and by real clicks; wrong answers are refused; RECIPE CODE cards decrypt on completion;
STOREROOM seals; Acid Test VIII lock, tiers and certification; home, Bench Runs index, Acid Test index and Recipe Code
list Batch VIII; APPARATUS and SPECIMEN SHELF drawers carry Batch VIII. Report: tools/test_ch8-report.txt"""
import os, sys, subprocess, time, socket
from playwright.sync_api import sync_playwright
from urllib.parse import quote
os.makedirs('/workspace/mk-b8-qa', exist_ok=True)
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
def _free_port():
    s = socket.socket(); s.bind(('127.0.0.1', 0)); n = s.getsockname()[1]; s.close(); return n
PORT = _free_port(); BASE = 'http://127.0.0.1:%d/' % PORT
VIEWPORTS = [(1180, 820), (1024, 768), (768, 1024), (1440, 900)]
TABS = ['story/1', 'toy', 'code', 'field', 'log']
PAGES = ['chapters/ch8/index.html', 'chapters/ch8/ride.html'] + ['chapters/ch8/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in TABS] + \
        ['toys.html', 'checkrides.html', 'deck/index.html?ch=8&from=hub', 'archive/index.html'] + ['archive/record.html?id=%s&from=ch8' % r for r in ('frogpile', 'potashburst', 'bookbinder', 'shipweed', 'twins1886')]
HOOK = {1: 'MK_TOY_ELECTRON', 2: 'MK_TOY_LADDER8', 3: 'MK_TOY_CELL', 4: 'MK_TOY_PLATING', 5: 'MK_TOY_HULL'}
MIS = {1: ['m1', 'm2', 'm3', 'm4', 'm5'], 2: ['m1', 'm2', 'm3', 'm4', 'm5'], 3: ['m1', 'm2', 'm3', 'm4', 'm5'], 4: ['m1', 'm2', 'm3', 'm4', 'm5'], 5: ['m1', 'm2', 'm3', 'm4', 'm5']}
FH = {1: 'MK_FT_TRAFFIC', 2: 'MK_FT_LADDER8', 3: 'MK_FT_RADIO', 4: 'MK_FT_PLATING', 5: 'MK_FT_REFIT'}
PANELS = {1: 10, 2: 10, 3: 10, 4: 10, 5: 10}
NCARD = {1: 2, 2: 2, 3: 2, 4: 2, 5: 2}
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

def unlock_all_ch8(page):
    go(page, 'index.html?intro=off')
    page.evaluate("() => { for (let i = 1; i <= 5; i++) { MK.markDone(8, 'f' + i); } }")

try:
  with sync_playwright() as p:
    br = p.chromium.launch()
    for (w, h) in VIEWPORTS:
        tag = '%dx%d' % (w, h)
        for state in ('fresh', 'done'):
            ctx = br.new_context(viewport={'width': w, 'height': h}, has_touch=(w < h), service_workers='block')
            page = ctx.new_page(); errs, ext, bad = [], [], []
            wire(page, errs, ext, bad)
            if state == 'done': unlock_all_ch8(page)
            for pg in PAGES:
                errs.clear(); ext.clear(); bad.clear()
                go(page, pg)
                r = page.evaluate(PROBE)
                lab = '%s %s %s' % (tag, state, pg)
                ok(not errs, lab + ': console errors %s' % errs[:2]); ok(not bad, lab + ': failed requests %s' % bad[:2]); ok(not ext, lab + ': off-site requests %s' % ext[:2])
                ok(not r['broken'], lab + ': broken images %s' % r['broken'][:3]); ok(r['katex'] == 0, lab + ': KaTeX errors')
                ok(r['overflow'] <= 1, lab + ': horizontal overflow %d px' % r['overflow'])
                ok(page.locator('.mk-frame').count() == 1, lab + ': one .mk-frame shell')
                ok(page.locator('.mk-build').first.inner_text().strip() == 'build v2.0', lab + ': build label v1.5')
            # story panels fit one screen (all panels of every file), landscape and portrait
            for f in range(1, 6):
                for i in range(1, PANELS[f] + 1):
                    go(page, 'chapters/ch8/f%d/index.html#story/%d' % (f, i))
                    fit = page.evaluate("""() => { const img = document.querySelector('.mk-story .mk-panel img'); const r = img.getBoundingClientRect();
                      return { sh: document.documentElement.scrollHeight - innerHeight, ok: img.complete && img.naturalWidth > 0, ratio: img.naturalWidth / img.naturalHeight,
                        shown: r.width / r.height, count: document.querySelector('.mk-count').textContent.trim() }; }""")
                    lab = '%s %s VIII.%d story %d' % (tag, state, f, i)
                    ok(fit['ok'], lab + ': panel image loads')
                    ok(abs(fit['ratio'] - 4 / 3) < 0.01, lab + ': panel art is 4:3 (%.3f)' % fit['ratio'])
                    ok(fit['sh'] <= 1, lab + ': story fits one screen (overflow %d px)' % fit['sh'])
                    ok(fit['count'] == '%d / 10' % i, lab + ': counter %s' % fit['count'])
            ctx.close()

        # ---------- flows at this viewport ----------
        ctx = br.new_context(viewport={'width': w, 'height': h}, service_workers='block')
        page = ctx.new_page(); errs, ext, bad = [], [], []
        wire(page, errs, ext, bad)
        go(page, 'index.html?intro=off')
        page.click('[data-batch="8"]'); page.wait_for_timeout(150)
        ok(page.locator('#pane a[href^="chapters/ch8/index.html"]').count() == 1, tag + ' home: Batch VIII pane links to the Batch (built)')
        ok(page.locator('#pane a[href*="chapters/ch8/f"]').count() == 5, tag + ' home: five Batch VIII Bench File links')
        ok(page.locator('#pane a[href*="chapters/ch8/ride.html"]').count() == 1, tag + ' home: Batch VIII Acid Test link')
        ok(page.locator('#pane img[src*="batch8/banner"]').count() == 1, tag + ' home: Batch VIII banner shown')
        # drawers: six-way Batch switch, blood-breath loop, 32 cards
        def close_all():
            while page.locator('.mk-veil').count():
                page.locator('.mk-veil').last.locator('[data-close]').first.click(); page.wait_for_timeout(120)
        page.click('#appBtn'); page.wait_for_timeout(200)
        ok(page.locator('.mk-veil .b2-batchtabs [data-b]').count() == 10, tag + ' apparatus drawer: Batch I to VI switch present (got %d)' % page.locator('.mk-veil .b2-batchtabs [data-b]').count())
        page.locator('.mk-veil [data-b="8"]').first.click(); page.wait_for_timeout(200)
        ok(page.locator('.mk-veil').count() == 1 and 'BATCH VII' in page.locator('.mk-veil .mk-pop-head h2').last.inner_text().upper(), tag + ' apparatus drawer: Batch VIII view, one drawer open')
        ok(page.locator('.mk-veil [data-app8]').count() == 1, tag + ' apparatus drawer: blood-breath loop listed')
        page.locator('.mk-veil [data-app8="0"]').click(); page.wait_for_timeout(200)
        ok(page.locator('.mk-veil').count() == 2 and page.locator('.mk-veil').last.locator('svg').count() >= 1, tag + ' apparatus: blood-breath loop opens')
        stage = page.locator('.mk-veil').last
        before = stage.inner_html()
        selA = stage.locator('.b8-a')
        ok(selA.count() >= 1, tag + ' apparatus: standard-potential scale has a control')
        if selA.count():
            selA.select_option('mg'); page.wait_for_timeout(250)
            ok(stage.inner_html() != before, tag + ' apparatus: scale updates when metal changed')
        close_all()
        for bb in ('7', '6', '5', '4', '3', '2', '1'):
            page.click('#appBtn'); page.wait_for_timeout(200)
            page.locator('.mk-veil [data-b="%s"]' % bb).first.click(); page.wait_for_timeout(200)
            ok(page.locator('.mk-veil [data-b="8"]').count() >= 1, tag + ' apparatus drawer: Batch %s still reachable and keeps the Batch VIII tab' % bb)
            close_all()
        page.click('#shelfBtn'); page.wait_for_timeout(200)
        ok(page.locator('.mk-veil .b2-batchtabs [data-b]').count() == 10, tag + ' specimen shelf: Batch I to VI switch present')
        page.locator('.mk-veil [data-b="8"]').first.click(); page.wait_for_timeout(200)
        ok(page.locator('[data-spec8]').count() == 32, tag + ' specimen shelf: 32 Batch VIII cards (got %d)' % page.locator('[data-spec8]').count())
        bad_svg = page.evaluate("() => [...document.querySelectorAll('[data-spec8] svg')].filter(s => !s.querySelector('circle, rect, path, line')).length")
        ok(bad_svg == 0, tag + ' specimen shelf: every Batch VIII card draws a specimen (%d empty)' % bad_svg)
        page.locator('[data-spec8="6"]').click(); page.wait_for_timeout(150)
        ok(page.locator('.mk-spec-big svg').count() >= 1, tag + ' specimen shelf: a Batch VIII card opens its drawing')
        close_all()
        for bb, sel in (('7', '[data-spec7]'), ('6', '[data-spec6]'), ('5', '[data-spec5]'), ('4', '[data-spec4]'), ('3', '[data-spec3]'), ('2', '.mk-veil .mk-spec'), ('1', '.mk-veil .mk-spec')):
            page.click('#shelfBtn'); page.wait_for_timeout(200)
            page.locator('.mk-veil [data-b="%s"]' % bb).first.click(); page.wait_for_timeout(200)
            ok(page.locator(sel).count() == 32 and page.locator('.mk-veil [data-b="8"]').count() >= 1, tag + ' specimen shelf: Batch %s still has 32 cards and the Batch VIII tab (got %d)' % (bb, page.locator(sel).count()))
            close_all()
        # dynamic player name
        go(page, 'chapters/ch8/f1/index.html#story/1')
        ok('Avram' not in page.inner_text('body'), tag + ' VIII.1 story: no hardcoded player name')
        ok(page.evaluate("() => (window.MK.name ? MK.name() : 'Avi')") == 'Avi', tag + ' player name defaults to Avi')
        page.evaluate("() => { MK.setName('Testkid'); }")
        go(page, 'chapters/ch8/f2/index.html#story/1')
        seen = any('Testkid' in page.evaluate("i => { location.hash = '#story/' + i; return document.body.innerText; }", i) or False for i in range(1, 11))
        for i in range(1, 11):
            page.evaluate("i => { location.hash = '#story/' + i; }", i); page.wait_for_timeout(40)
            if 'Testkid' in page.inner_text('body'): seen = True
        ok(seen, tag + ' VIII.2 story: the player name is filled in from the saved name')
        page.evaluate("() => { MK.setName('Avi'); }")
        go(page, 'toys.html')
        ok(page.locator('a[href*="chapters/ch8/f"]').count() == 10, tag + ' Bench Runs index lists 5 Batch VIII Bench Runs and 5 Batch Tests')
        go(page, 'deck/index.html?ch=8&from=hub')
        ok('10 card' in page.inner_text('.mk-vault-count') or page.locator('.mk-rc').count() == 10, tag + ' Recipe Code lists 10 Batch VIII cards (' + page.inner_text('.mk-vault-count') + ')')
        # Acid Test locked while files are open
        go(page, 'chapters/ch8/ride.html')
        ok('EXAMINER IS WAITING' in page.inner_text('#ride'), tag + ' Acid Test VIII locked until all five Bench Files are sealed')
        go(page, 'chapters/ch8/index.html')
        ok(page.locator('.mk-ltile').count() == 5 and page.locator('.mk-rtile').count() == 5, tag + ' Batch VIII landing: 5 Bench File tiles and 5 Storeroom tiles')
        ok(page.locator('.mk-rtile.sealed').count() == 5, tag + ' Batch VIII landing: Storeroom records sealed at the start')
        ok(page.locator('.mk-closer').count() == 0, tag + ' Batch VIII landing: no closer before completion')

        for f in range(1, 6):
            # wrong answers refused
            go(page, 'chapters/ch8/f%d/index.html#toy' % f)
            page.evaluate('h => window[h].fail()', HOOK[f]); page.wait_for_timeout(80)
            ok(not page.evaluate("f => MK.realSubDone(8, 'f' + f)", f), tag + ' VIII.%d: a wrong answer does not clear the Bench Run' % f)
            for m in MIS[f]:
                page.evaluate('([h, m]) => window[h].solve(m)', [HOOK[f], m]); page.wait_for_timeout(60)
            st = page.evaluate('h => window[h].state()', HOOK[f])
            ok(all(st['done']), tag + ' VIII.%d: Bench Run solve hooks clear every order %s' % (f, st['done']))
            ok('BENCH RUN CLEARED' in page.inner_text('#toy-result'), tag + ' VIII.%d: Bench Run shows CLEARED' % f)
            ok(page.evaluate("f => MK.realSubDone(8, 'f' + f)", f), tag + ' VIII.%d: Bench File marked done' % f)
            go(page, 'chapters/ch8/f%d/index.html#code' % f)
            locked = page.locator('.mk-rc.locked, .mk-rc[data-locked="true"]').count()
            ok(page.locator('.mk-rc').count() == NCARD[f] and locked == 0, tag + ' VIII.%d: %d RECIPE CODE cards decrypted (cards %d, locked %d)' % (f, NCARD[f], page.locator('.mk-rc').count(), locked))
            go(page, 'chapters/ch8/f%d/index.html#field' % f)
            page.evaluate('h => window[h].solve()', FH[f]); page.wait_for_timeout(100)
            ok('BATCH TEST' in page.inner_text('#field-result') and page.evaluate("f => MK.ch(8).ft['f' + f]", f) == 3, tag + ' VIII.%d: Batch Test solved for 3 stars' % f)
            ok(not errs, tag + ' VIII.%d flows: console errors %s' % (f, errs[:2]))
        go(page, 'chapters/ch8/index.html')
        ok(page.locator('.mk-closer img').count() == 1, tag + ' Batch VIII landing: closer view on completion')
        ok(page.locator('.mk-rtile.sealed').count() == 0, tag + ' Batch VIII landing: Storeroom records open after their files')
        ok('ONLINE' in page.inner_text('#unlock'), tag + ' Batch VIII landing: MATERIAL UNLOCKED online')
        for rid in ('frogpile', 'potashburst', 'bookbinder', 'shipweed', 'twins1886'):
            go(page, 'archive/record.html?id=%s&from=ch8' % rid)
            ok('SEALED' not in page.inner_text('#rec') and page.locator('#rec .mk-panel').count() == 2, tag + ' Storeroom record %s opens with 2 panels' % rid)

        # Acid Test VIII
        def run_tier(tier, seed, good):
            go(page, 'chapters/ch8/ride.html')
            page.evaluate('([t, s]) => MK_RIDE_TEST.start(t, s)', [tier, seed]); page.wait_for_timeout(100)
            page.evaluate('() => MK_RIDE_TEST.skipSplash()'); page.wait_for_timeout(200)
            for _ in range(8):
                if page.evaluate('() => !MK_RIDE_TEST.current()') or page.locator('.mk-q-body').count() == 0: break
                page.evaluate('() => MK_RIDE_TEST.%s()' % ('solve' if good else 'fail')); page.wait_for_timeout(120)
                page.evaluate('() => MK_RIDE_TEST.next()'); page.wait_for_timeout(120)
            return page.evaluate('() => MK.ride(8)')
        go(page, 'chapters/ch8/ride.html')
        ok('EXAMINER IS WAITING' not in page.inner_text('#ride'), tag + ' Acid Test VIII opens after five files')
        ok(page.evaluate('() => MK_RIDE.ch') == 8, tag + ' Acid Test VIII uses the Batch VIII item bank')
        r = run_tier(1, 3, False); ok(not (r.get('t1') or {}).get('passed'), tag + ' Acid Test VIII: all-wrong tier 1 run fails')
        for seed in (1, 7):
            r = run_tier(1, seed, True); ok((r.get('t1') or {}).get('perfect'), tag + ' Acid Test VIII: tier 1 seed %d perfect' % seed)
        r = run_tier(2, 5, True); ok((r.get('t2') or {}).get('perfect'), tag + ' Acid Test VIII: tier 2 perfect')
        r = run_tier(3, 4, True); ok((r.get('t3') or {}).get('perfect') and page.evaluate('MK.certified(8)'), tag + ' Acid Test VIII: tier 3 perfect certifies Batch VIII')
        r = run_tier(4, 2, True); ok((r.get('t4') or {}).get('passed'), tag + ' Acid Test VIII: tier 4 passes')
        page.evaluate('() => { MK_RIDE_TEST.start(3, 9); }'); page.wait_for_timeout(100); page.evaluate('() => MK_RIDE_TEST.skipSplash()'); page.wait_for_timeout(300)
        ok(page.locator('.katex-error').count() == 0, tag + ' Acid Test VIII: question renders with no KaTeX errors')
        ok(not errs, tag + ' Acid Test VIII: console errors %s' % errs[:2])
        ctx.close()

    # ---------- real clicks, 1180x820: VIII.1 and VIII.4 played by hand; Apparatus, Shelf, Measures, Demo Mode; portrait ----------
    ctx = br.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block')
    page = ctx.new_page(); errs = []; page.on('pageerror', lambda e: errs.append(str(e)))
    go(page, 'chapters/ch8/f1/index.html#toy')
    page.locator('#toy-root button:text-is("CHECK")').click(); page.wait_for_timeout(100)
    ok(not page.evaluate('() => MK_TOY_ELECTRON.state()')['done'][0], 'clicks: VIII.1 refuses a check before the proton is passed')
    page.locator('#toy-root .mk-slider .mk-step[aria-label="More"]').first.click(); page.wait_for_timeout(80)
    page.locator('#toy-root .mk-slider .mk-step[aria-label="More"]').first.click(); page.wait_for_timeout(100)
    page.locator('#toy-root button:text-is("CHECK")').click(); page.wait_for_timeout(100)
    st = page.evaluate('() => MK_TOY_ELECTRON.state()')
    ok(st['done'][0] and st['active'] == 'm2', 'clicks: VIII.1 M1 clears by hand (%s)' % st)
    go(page, 'chapters/ch8/f4/index.html#toy')
    page.locator('#toy-root button:text-is("CHECK")').click(); page.wait_for_timeout(100)
    ok(not page.evaluate('() => MK_TOY_PLATING.state()')['done'][0], 'clicks: VIII.4 refuses a check before the pH is entered')
    page.locator('#toy-root .mk-entry input').fill('1.19'); page.locator('#toy-root button:text-is("CHECK")').click(); page.wait_for_timeout(100)
    st = page.evaluate('() => MK_TOY_PLATING.state()')
    ok(st['done'][0] and st['active'] == 'm2', 'clicks: VIII.4 plating bath 1.19 g clears M1 by hand (%s)' % st)
    for (w, h) in ((1180, 820), (768, 1024)):
        page.set_viewport_size({'width': w, 'height': h})
        go(page, 'index.html?intro=off')
        for sel, attr, n, kind in (('#appBtn', 'data-app8', 1, 'Apparatus'), ('#shelfBtn', 'data-spec8', 32, 'Specimen Shelf')):
            page.click(sel); page.wait_for_timeout(120); page.locator('.mk-veil [data-b="8"]').first.click(); page.wait_for_timeout(200)
            got = page.locator('.mk-veil [%s]' % attr).count(); ok(got == n, '%dx%d %s: Batch VIII tab shows %d (got %d)' % (w, h, kind, n, got))
            page.locator('.mk-veil [%s]' % attr).first.click(); page.wait_for_timeout(200)
            ok(page.evaluate('() => document.documentElement.scrollWidth - innerWidth') <= 1, '%dx%d %s: no horizontal overflow' % (w, h, kind))
            page.screenshot(path='/workspace/mk-b8-qa/%s-%dx%d.png' % (kind.split()[0].lower(), w, h))
            while page.locator('.mk-veil').count():
                page.locator('.mk-veil').last.locator('[data-close]').first.click(); page.wait_for_timeout(100)
        for name, path in (('landing', 'chapters/ch8/index.html'), ('story', 'chapters/ch8/f1/index.html#story/5'), ('run-collide', 'chapters/ch8/f1/index.html#toy'), ('run-hill', 'chapters/ch8/f2/index.html#toy'), ('run-rack', 'chapters/ch8/f3/index.html#toy'), ('run-tank', 'chapters/ch8/f4/index.html#toy'), ('run-plant', 'chapters/ch8/f5/index.html#toy'), ('test-pick', 'chapters/ch8/f3/index.html#field'), ('home', 'index.html?intro=off')):
            go(page, path)
            if 'ch8' in path: ok(page.locator('.mk-build').first.inner_text().strip() == 'build v2.0', '%dx%d %s: build v2.0' % (w, h, name))
            ok(page.evaluate('() => document.documentElement.scrollWidth - innerWidth') <= 1, '%dx%d %s: no horizontal overflow' % (w, h, name))
            page.screenshot(path='/workspace/mk-b8-qa/%s-%dx%d.png' % (name, w, h))
        go(page, 'chapters/ch8/ride.html'); page.evaluate("() => { for (let i = 1; i <= 5; i++) MK.markDone(8, 'f' + i); }"); go(page, 'chapters/ch8/ride.html')
        page.evaluate('() => MK_RIDE_TEST.start(3, 4)'); page.wait_for_timeout(100); page.evaluate('() => MK_RIDE_TEST.skipSplash()'); page.wait_for_timeout(300)
        page.screenshot(path='/workspace/mk-b8-qa/acid-%dx%d.png' % (w, h))
    # Batch VII closer links on to Batch VIII
    go(page, 'index.html?intro=off')
    page.evaluate("() => { for (let i = 1; i <= 5; i++) { MK.markDone(7, 'f' + i); } }")
    go(page, 'chapters/ch7/index.html')
    ok(page.locator('.mk-closer a[href="../ch8/index.html"]').count() == 1, 'Batch VII closer links on to Batch VIII')
    ok(not errs, 'clicks: no page errors %s' % errs[:2])
    ctx.close()
    # Demo Mode opens Batch VIII without saved progress
    ctx = br.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block'); page = ctx.new_page()
    go(page, 'index.html?intro=off')
    DEMO = os.environ.get('MK_DEMO_PASS', ''); ok(bool(DEMO), 'demo: MK_DEMO_PASS is set in the environment')
    if DEMO:
        page.goto(BASE + 'index.html?intro=off&demo=' + quote(DEMO, safe='')); page.wait_for_load_state('networkidle'); page.wait_for_timeout(900)
        ok(page.evaluate('() => MKAdmin.isDemo()'), 'demo: Demo Mode unlocks')
        go(page, 'chapters/ch8/index.html')
        ok(page.locator('.mk-ridetile.locked').count() == 0 and page.locator('.mk-rtile.sealed').count() == 0, 'demo: Batch VIII Acid Test and Storeroom open in Demo Mode')
        go(page, 'chapters/ch8/ride.html'); ok('EXAMINER IS WAITING' not in page.inner_text('#ride'), 'demo: Acid Test VIII opens')
        ok(page.evaluate('() => !MK.realSubDone(8, "f1")'), 'demo: no progress saved')
    ctx.close()
    br.close()
finally:
    srv.terminate()
rep = ['Matter Kitchen · Batch VIII suite', 'passed %d · failed %d' % (passes, len(fails))] + ['FAIL ' + f for f in fails]
open(os.path.join(ROOT, 'tools', 'test_ch8-report.txt'), 'w').write('\n'.join(rep) + '\n')
print('\n'.join(rep[:60]))
sys.exit(1 if fails else 0)
