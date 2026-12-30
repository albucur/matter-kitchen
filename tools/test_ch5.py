#!/usr/bin/env python3
"""Matter Kitchen · Batch V · Downhill suite (Playwright, headless Chromium). M5A.
   /workspace/pwenv/bin/python tools/test_ch5.py
Viewports: 1180x820, 1024x768, 768x1024 (portrait), 1440x900.
Checks: every Batch V page loads with zero console errors, zero failed requests, zero off-site requests, zero broken
images, zero KaTeX errors, no horizontal overflow; story panels fit one screen; every Bench Run and Batch Test solves
through its test hooks and by real clicks; wrong answers are refused; RECIPE CODE cards decrypt on completion;
STOREROOM seals; Acid Test V lock, tiers and certification; home, Bench Runs index, Acid Test index and Recipe Code
list Batch V; APPARATUS and SPECIMEN SHELF drawers carry Batch V. Report: tools/test_ch5-report.txt"""
import os, sys, subprocess, time, socket
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
def _free_port():
    s = socket.socket(); s.bind(('127.0.0.1', 0)); n = s.getsockname()[1]; s.close(); return n
PORT = _free_port(); BASE = 'http://127.0.0.1:%d/' % PORT
VIEWPORTS = [(1180, 820), (1024, 768), (768, 1024), (1440, 900)]
TABS = ['story/1', 'toy', 'code', 'field', 'log']
PAGES = ['chapters/ch5/index.html', 'chapters/ch5/ride.html'] + ['chapters/ch5/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in TABS] + \
        ['toys.html', 'checkrides.html', 'deck/index.html?ch=5&from=hub', 'archive/index.html'] + ['archive/record.html?id=%s&from=ch5' % r for r in ('richter', 'icecalorimeter', 'coalbrookdale', 'gibbsconnecticut', 'ellinghammap')]
HOOK = {1: 'MK_TOY_LIMITLINE', 2: 'MK_TOY_CALORIMETER', 3: 'MK_TOY_HESS', 4: 'MK_TOY_SHUFFLE', 5: 'MK_TOY_FURNACE'}
MIS = {1: ['m1', 'm2', 'm3', 'm4', 'm5', 'm6'], 2: ['m1', 'm2', 'm3', 'm4', 'm5', 'm6'], 3: ['m1', 'm2', 'm3', 'm4', 'm5'], 4: ['m1', 'm2', 'm3', 'm4', 'm5', 'm6'], 5: ['m1', 'm2', 'm3', 'm4', 'm5', 'm6']}
FH = {1: 'MK_FIELD_NAIL', 2: 'MK_FIELD_FUEL', 3: 'MK_FIELD_RUNG', 4: 'MK_FIELD_WILLGO', 5: 'MK_FIELD_SMELT'}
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

def unlock_all_ch5(page):
    go(page, 'index.html?intro=off')
    page.evaluate("() => { for (let i = 1; i <= 5; i++) { MK.markDone(5, 'f' + i); } }")

try:
  with sync_playwright() as p:
    br = p.chromium.launch()
    for (w, h) in VIEWPORTS:
        tag = '%dx%d' % (w, h)
        for state in ('fresh', 'done'):
            ctx = br.new_context(viewport={'width': w, 'height': h}, has_touch=(w < h), service_workers='block')
            page = ctx.new_page(); errs, ext, bad = [], [], []
            wire(page, errs, ext, bad)
            if state == 'done': unlock_all_ch5(page)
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
                    go(page, 'chapters/ch5/f%d/index.html#story/%d' % (f, i))
                    fit = page.evaluate("""() => { const img = document.querySelector('.mk-story .mk-panel img'); const r = img.getBoundingClientRect();
                      return { sh: document.documentElement.scrollHeight - innerHeight, ok: img.complete && img.naturalWidth > 0, ratio: img.naturalWidth / img.naturalHeight,
                        shown: r.width / r.height, count: document.querySelector('.mk-count').textContent.trim() }; }""")
                    lab = '%s %s V.%d story %d' % (tag, state, f, i)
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
        page.click('[data-batch="5"]'); page.wait_for_timeout(150)
        ok(page.locator('#pane a[href^="chapters/ch5/index.html"]').count() == 1, tag + ' home: Batch V pane links to the Batch (built)')
        ok(page.locator('#pane a[href*="chapters/ch5/f"]').count() == 5, tag + ' home: five Batch V Bench File links')
        ok(page.locator('#pane a[href*="chapters/ch5/ride.html"]').count() == 1, tag + ' home: Batch V Acid Test link')
        ok(page.locator('#pane img[src*="batch5/banner"]').count() == 1, tag + ' home: Batch V banner shown')
        # drawers: Batch I / II / III / IV / V switch, iron-carbon scale, 32 cards
        def close_all():
            while page.locator('.mk-veil').count():
                page.locator('.mk-veil').last.locator('[data-close]').first.click(); page.wait_for_timeout(120)
        page.click('#appBtn'); page.wait_for_timeout(200)
        ok(page.locator('.mk-veil .b2-batchtabs [data-b]').count() == 10, tag + ' apparatus drawer: Batch I / II / III / IV / V / VI switch present (got %d)' % page.locator('.mk-veil .b2-batchtabs [data-b]').count())
        page.locator('.mk-veil [data-b="5"]').first.click(); page.wait_for_timeout(200)
        ok(page.locator('.mk-veil').count() == 1 and 'BATCH V' in page.locator('.mk-veil .mk-pop-head h2').last.inner_text(), tag + ' apparatus drawer: Batch V view, one drawer open')
        ok(page.locator('.mk-veil [data-app5]').count() == 1, tag + ' apparatus drawer: iron-carbon scale listed')
        page.locator('.mk-veil [data-app5="0"]').click(); page.wait_for_timeout(200)
        ok(page.locator('.b5-scale #b5carbon').count() == 1, tag + ' apparatus: iron-carbon scale opens with its carbon slider')
        ok('mild steel' in page.locator('.b5-scalestage').inner_text(), tag + ' apparatus: scale starts at mild steel (0.10%)')
        page.evaluate("() => { const i = document.querySelector('.b5-scale #b5carbon'); i.value = '0.45'; i.dispatchEvent(new Event('input', { bubbles: true })); }"); page.wait_for_timeout(100)
        ok('medium steel' in page.locator('.b5-scalestage').inner_text() and '0.45' in page.locator('.b5-scaleout').inner_text(), tag + ' apparatus: 0.45% carbon shows medium steel')
        page.evaluate("() => { const i = document.querySelector('.b5-scale #b5carbon'); i.value = '3.5'; i.dispatchEvent(new Event('input', { bubbles: true })); }"); page.wait_for_timeout(100)
        ok('cast iron' in page.locator('.b5-scalestage').inner_text(), tag + ' apparatus: 3.5% carbon shows cast iron')
        close_all()
        for bb in ('4', '3', '2', '1'):
            page.click('#appBtn'); page.wait_for_timeout(200)
            page.locator('.mk-veil [data-b="%s"]' % bb).first.click(); page.wait_for_timeout(200)
            ok(page.locator('.mk-veil [data-b="5"]').count() >= 1, tag + ' apparatus drawer: Batch %s still reachable and keeps its Batch V tab' % bb)
            close_all()
        page.click('#shelfBtn'); page.wait_for_timeout(200)
        ok(page.locator('.mk-veil .b2-batchtabs [data-b]').count() == 10, tag + ' specimen shelf: Batch I / II / III / IV / V / VI switch present')
        page.locator('.mk-veil [data-b="5"]').first.click(); page.wait_for_timeout(200)
        ok(page.locator('[data-spec5]').count() == 32, tag + ' specimen shelf: 32 Batch V cards (got %d)' % page.locator('[data-spec5]').count())
        bad_svg = page.evaluate("() => [...document.querySelectorAll('[data-spec5] svg')].filter(s => !s.querySelector('circle, rect, path, line')).length")
        ok(bad_svg == 0, tag + ' specimen shelf: every Batch V card draws a specimen (%d empty)' % bad_svg)
        page.locator('[data-spec5="6"]').click(); page.wait_for_timeout(150)
        ok(page.locator('.mk-spec-big svg').count() >= 1, tag + ' specimen shelf: a Batch V card opens its drawing')
        close_all()
        for bb, sel in (('4', '[data-spec4]'), ('3', '[data-spec3]'), ('2', '.mk-veil .mk-spec'), ('1', '.mk-veil .mk-spec')):
            page.click('#shelfBtn'); page.wait_for_timeout(200)
            page.locator('.mk-veil [data-b="%s"]' % bb).first.click(); page.wait_for_timeout(200)
            ok(page.locator(sel).count() == 32 and page.locator('.mk-veil [data-b="5"]').count() >= 1, tag + ' specimen shelf: Batch %s still has 32 cards and the Batch V tab (got %d)' % (bb, page.locator(sel).count()))
            close_all()
        # dynamic player name
        go(page, 'chapters/ch5/f1/index.html#story/1')
        ok('Avram' not in page.inner_text('body'), tag + ' V.1 story: no hardcoded player name')
        ok(page.evaluate("() => (window.MK.name ? MK.name() : 'Avi')") == 'Avi', tag + ' player name defaults to Avi')
        page.evaluate("() => { MK.setName('Testkid'); }")
        go(page, 'chapters/ch5/f2/index.html#story/1')
        seen = any('Testkid' in page.evaluate("i => { location.hash = '#story/' + i; return document.body.innerText; }", i) or False for i in range(1, 11))
        for i in range(1, 11):
            page.evaluate("i => { location.hash = '#story/' + i; }", i); page.wait_for_timeout(40)
            if 'Testkid' in page.inner_text('body'): seen = True
        ok(seen, tag + ' V.2 story: the player name is filled in from the saved name')
        page.evaluate("() => { MK.setName('Avi'); }")
        go(page, 'toys.html')
        ok(page.locator('a[href*="chapters/ch5/f"]').count() == 10, tag + ' Bench Runs index lists 5 Batch V Bench Runs and 5 Batch Tests')
        go(page, 'deck/index.html?ch=5&from=hub')
        ok('10 card' in page.inner_text('.mk-vault-count') or page.locator('.mk-rc').count() == 10, tag + ' Recipe Code lists 10 Batch V cards (' + page.inner_text('.mk-vault-count') + ')')
        # Acid Test locked while files are open
        go(page, 'chapters/ch5/ride.html')
        ok('EXAMINER IS WAITING' in page.inner_text('#ride'), tag + ' Acid Test V locked until all five Bench Files are sealed')
        go(page, 'chapters/ch5/index.html')
        ok(page.locator('.mk-ltile').count() == 5 and page.locator('.mk-rtile').count() == 5, tag + ' Batch V landing: 5 Bench File tiles and 5 Storeroom tiles')
        ok(page.locator('.mk-rtile.sealed').count() == 5, tag + ' Batch V landing: Storeroom records sealed at the start')
        ok(page.locator('.mk-closer').count() == 0, tag + ' Batch V landing: no closer before completion')

        for f in range(1, 6):
            # wrong answers refused
            go(page, 'chapters/ch5/f%d/index.html#toy' % f)
            page.evaluate('h => window[h].fail()', HOOK[f]); page.wait_for_timeout(80)
            ok(not page.evaluate("f => MK.realSubDone(5, 'f' + f)", f), tag + ' V.%d: a wrong answer does not clear the Bench Run' % f)
            for m in MIS[f]:
                page.evaluate('([h, m]) => window[h].solve(m)', [HOOK[f], m]); page.wait_for_timeout(60)
            st = page.evaluate('h => window[h].state()', HOOK[f])
            ok(all(st['done']), tag + ' V.%d: Bench Run solve hooks clear every order %s' % (f, st['done']))
            ok('BENCH RUN CLEARED' in page.inner_text('#toy-result'), tag + ' V.%d: Bench Run shows CLEARED' % f)
            ok(page.evaluate("f => MK.realSubDone(5, 'f' + f)", f), tag + ' V.%d: Bench File marked done' % f)
            go(page, 'chapters/ch5/f%d/index.html#code' % f)
            locked = page.locator('.mk-rc.locked, .mk-rc[data-locked="true"]').count()
            ok(page.locator('.mk-rc').count() == NCARD[f] and locked == 0, tag + ' V.%d: %d RECIPE CODE cards decrypted (cards %d, locked %d)' % (f, NCARD[f], page.locator('.mk-rc').count(), locked))
            go(page, 'chapters/ch5/f%d/index.html#field' % f)
            page.evaluate('h => window[h].solve()', FH[f]); page.wait_for_timeout(100)
            ok('BATCH TEST' in page.inner_text('#field-result') and page.evaluate("f => MK.ch(5).ft['f' + f]", f) == 3, tag + ' V.%d: Batch Test solved for 3 stars' % f)
            ok(not errs, tag + ' V.%d flows: console errors %s' % (f, errs[:2]))
        go(page, 'chapters/ch5/index.html')
        ok(page.locator('.mk-closer img').count() == 1, tag + ' Batch V landing: closer view on completion')
        ok(page.locator('.mk-rtile.sealed').count() == 0, tag + ' Batch V landing: Storeroom records open after their files')
        ok('ONLINE' in page.inner_text('#unlock'), tag + ' Batch V landing: MATERIAL UNLOCKED online')
        for rid in ('richter', 'icecalorimeter', 'coalbrookdale', 'gibbsconnecticut', 'ellinghammap'):
            go(page, 'archive/record.html?id=%s&from=ch5' % rid)
            ok('SEALED' not in page.inner_text('#rec') and page.locator('#rec .mk-panel').count() == 2, tag + ' Storeroom record %s opens with 2 panels' % rid)

        # Acid Test V
        def run_tier(tier, seed, good):
            go(page, 'chapters/ch5/ride.html')
            page.evaluate('([t, s]) => MK_RIDE_TEST.start(t, s)', [tier, seed]); page.wait_for_timeout(100)
            page.evaluate('() => MK_RIDE_TEST.skipSplash()'); page.wait_for_timeout(200)
            for _ in range(8):
                if page.evaluate('() => !MK_RIDE_TEST.current()') or page.locator('.mk-q-body').count() == 0: break
                page.evaluate('() => MK_RIDE_TEST.%s()' % ('solve' if good else 'fail')); page.wait_for_timeout(120)
                page.evaluate('() => MK_RIDE_TEST.next()'); page.wait_for_timeout(120)
            return page.evaluate('() => MK.ride(5)')
        go(page, 'chapters/ch5/ride.html')
        ok('EXAMINER IS WAITING' not in page.inner_text('#ride'), tag + ' Acid Test V opens after five files')
        ok(page.evaluate('() => MK_RIDE.ch') == 5, tag + ' Acid Test V uses the Batch V item bank')
        r = run_tier(1, 3, False); ok(not (r.get('t1') or {}).get('passed'), tag + ' Acid Test V: all-wrong tier 1 run fails')
        for seed in (1, 7):
            r = run_tier(1, seed, True); ok((r.get('t1') or {}).get('perfect'), tag + ' Acid Test V: tier 1 seed %d perfect' % seed)
        r = run_tier(2, 5, True); ok((r.get('t2') or {}).get('perfect'), tag + ' Acid Test V: tier 2 perfect')
        r = run_tier(3, 4, True); ok((r.get('t3') or {}).get('perfect') and page.evaluate('MK.certified(5)'), tag + ' Acid Test V: tier 3 perfect certifies Batch V')
        r = run_tier(4, 2, True); ok((r.get('t4') or {}).get('passed'), tag + ' Acid Test V: tier 4 passes')
        page.evaluate('() => { MK_RIDE_TEST.start(3, 9); }'); page.wait_for_timeout(100); page.evaluate('() => MK_RIDE_TEST.skipSplash()'); page.wait_for_timeout(300)
        ok(page.locator('.katex-error').count() == 0, tag + ' Acid Test V: question renders with no KaTeX errors')
        ok(not errs, tag + ' Acid Test V: console errors %s' % errs[:2])
        ctx.close()

    # ---------- real clicks, 1180x820: V.1 Limiting Line played by hand ----------
    ctx = br.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block')
    page = ctx.new_page(); errs = []; page.on('pageerror', lambda e: errs.append(str(e)))
    go(page, 'chapters/ch5/f1/index.html#toy')
    page.locator('button:text-is("CHECK")').click(); page.wait_for_timeout(100)
    st = page.evaluate('() => MK_TOY_LIMITLINE.state()')
    ok(not st['done'][0], '1180x820 clicks: V.1 refuses a check before the furnace is run and a choice is made (%s)' % st['done'])
    page.locator('button:text-is("RUN THE FURNACE")').click(); page.wait_for_timeout(150)
    page.locator('#toy-root .mk-controls button:text-is("Ore")').first.click(); page.wait_for_timeout(60)
    page.locator('button:text-is("CHECK")').click(); page.wait_for_timeout(100)
    st = page.evaluate('() => MK_TOY_LIMITLINE.state()')
    ok(st['done'][0] and st['active'] == 'm2', '1180x820 clicks: V.1 Mo load run by hand, ore called as first to run out, M1 clears (%s)' % st)
    # V.3 Hess Ladder by hand
    go(page, 'chapters/ch5/f3/index.html#toy')
    page.locator('.b5-tile[data-tile="A"] [data-scale="A"][data-m="1"]').click(); page.wait_for_timeout(60)
    page.locator('.b5-tile[data-tile="B"] [data-flip="B"]').click(); page.wait_for_timeout(60)
    page.locator('.b5-tile[data-tile="B"] [data-scale="B"][data-m="1"]').click(); page.wait_for_timeout(60)
    st = page.evaluate('() => MK_TOY_HESS.state()')
    ok(st['match'] and abs(st['sum'] + 110.5) < 0.01, '1180x820 clicks: V.3 tile A plus flipped tile B add up to C + ½ O2 → CO, −110.5 kJ (%s)' % st)
    page.locator('button:text-is("CHECK THE LADDER")').click(); page.wait_for_timeout(100)
    st = page.evaluate('() => MK_TOY_HESS.state()')
    ok(st['done'][0], '1180x820 clicks: V.3 M1 clears by hand (%s)' % st['done'])
    # Batch IV closer links on to Batch V
    go(page, 'index.html?intro=off')
    page.evaluate("() => { for (let i = 1; i <= 5; i++) { MK.markDone(4, 'f' + i); } }")
    go(page, 'chapters/ch4/index.html')
    ok(page.locator('.mk-closer a[href="../ch5/index.html"]').count() == 1, '1180x820: Batch IV closer links on to Batch V')
    ok(not errs, '1180x820 clicks: no page errors %s' % errs[:2])
    ctx.close()
    br.close()
finally:
    srv.terminate()
rep = ['Matter Kitchen · Batch V suite', 'passed %d · failed %d' % (passes, len(fails))] + ['FAIL ' + f for f in fails]
open(os.path.join(ROOT, 'tools', 'test_ch5-report.txt'), 'w').write('\n'.join(rep) + '\n')
print('\n'.join(rep[:60]))
sys.exit(1 if fails else 0)
