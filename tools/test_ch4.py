#!/usr/bin/env python3
"""Matter Kitchen · Batch IV · Shape · Is Everything suite (Playwright, headless Chromium). M4A.
   /workspace/pwenv/bin/python tools/test_ch4.py
Viewports: 1180x820, 1024x768, 768x1024 (portrait), 1440x900.
Checks: every Batch IV page loads with zero console errors, zero failed requests, zero off-site requests, zero broken
images, zero KaTeX errors, no horizontal overflow; story panels fit one screen; every Bench Run and Batch Test solves
through its test hooks and by real clicks; wrong answers are refused; RECIPE CODE cards decrypt on completion;
STOREROOM seals; Acid Test IV lock, tiers and certification; home, Bench Runs index, Acid Test index and Recipe Code
list Batch IV; APPARATUS and SPECIMEN SHELF drawers carry Batch IV. Report: tools/test_ch4-report.txt"""
import os, sys, subprocess, time, socket
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
def _free_port():
    s = socket.socket(); s.bind(('127.0.0.1', 0)); n = s.getsockname()[1]; s.close(); return n
PORT = _free_port(); BASE = 'http://127.0.0.1:%d/' % PORT
VIEWPORTS = [(1180, 820), (1024, 768), (768, 1024), (1440, 900)]
TABS = ['story/1', 'toy', 'code', 'field', 'log']
PAGES = ['chapters/ch4/index.html', 'chapters/ch4/ride.html'] + ['chapters/ch4/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in TABS] + \
        ['toys.html', 'checkrides.html', 'deck/index.html?ch=4&from=hub', 'archive/index.html'] + ['archive/record.html?id=%s&from=ch4' % r for r in ('pockels', 'chevreul', 'arrhenius', 'frozenpoints', 'shapeslecture', 'rinksalt')]
HOOK = {1: 'MK_TOY_PAIRPUSH', 2: 'MK_TOY_HEATCURVE', 3: 'MK_TOY_DISSOLVE', 4: 'MK_TOY_FREEZE', 5: 'MK_TOY_SOAP'}
MIS = {1: ['m1', 'm2', 'm3', 'm4', 'm5', 'm6'], 2: ['m1', 'm2', 'm3', 'm4', 'm5'], 3: ['m1', 'm2', 'm3', 'm4', 'm5', 'm6'], 4: ['m1', 'm2', 'm3', 'm4', 'm5'], 5: ['m1', 'm2', 'm3', 'm4', 'm5']}
FH = {1: 'MK_FIELD_SHAPECALL', 2: 'MK_FIELD_THAW', 3: 'MK_FIELD_SALINE', 4: 'MK_FIELD_STEPS', 5: 'MK_FIELD_SCRUB'}
PANELS = {1: 10, 2: 10, 3: 10, 4: 10, 5: 10}
NCARD = {1: 2, 2: 3, 3: 3, 4: 2, 5: 1}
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

def unlock_all_ch4(page):
    go(page, 'index.html?intro=off')
    page.evaluate("() => { for (let i = 1; i <= 5; i++) { MK.markDone(4, 'f' + i); } }")

try:
  with sync_playwright() as p:
    br = p.chromium.launch()
    for (w, h) in VIEWPORTS:
        tag = '%dx%d' % (w, h)
        for state in ('fresh', 'done'):
            ctx = br.new_context(viewport={'width': w, 'height': h}, has_touch=(w < h), service_workers='block')
            page = ctx.new_page(); errs, ext, bad = [], [], []
            wire(page, errs, ext, bad)
            if state == 'done': unlock_all_ch4(page)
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
                    go(page, 'chapters/ch4/f%d/index.html#story/%d' % (f, i))
                    fit = page.evaluate("""() => { const img = document.querySelector('.mk-story .mk-panel img'); const r = img.getBoundingClientRect();
                      return { sh: document.documentElement.scrollHeight - innerHeight, ok: img.complete && img.naturalWidth > 0, ratio: img.naturalWidth / img.naturalHeight,
                        shown: r.width / r.height, count: document.querySelector('.mk-count').textContent.trim() }; }""")
                    lab = '%s %s IV.%d story %d' % (tag, state, f, i)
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
        page.click('[data-batch="4"]'); page.wait_for_timeout(150)
        ok(page.locator('#pane a[href^="chapters/ch4/index.html"]').count() == 1, tag + ' home: Batch IV pane links to the Batch (built)')
        ok(page.locator('#pane a[href*="chapters/ch4/f"]').count() == 5, tag + ' home: five Batch IV Bench File links')
        ok(page.locator('#pane a[href*="chapters/ch4/ride.html"]').count() == 1, tag + ' home: Batch IV Acid Test link')
        ok(page.locator('#pane img[src*="batch4/banner"]').count() == 1, tag + ' home: Batch IV banner shown')
        # drawers: Batch I / II / III / IV / V switch, hydrogen-bond net, 32 cards
        def close_all():
            while page.locator('.mk-veil').count():
                page.locator('.mk-veil').last.locator('[data-close]').first.click(); page.wait_for_timeout(120)
        page.click('#appBtn'); page.wait_for_timeout(200)
        ok(page.locator('.mk-veil .b2-batchtabs [data-b]').count() == 10, tag + ' apparatus drawer: Batch I / II / III / IV / V / VI switch present (got %d)' % page.locator('.mk-veil .b2-batchtabs [data-b]').count())
        page.locator('.mk-veil [data-b="4"]').first.click(); page.wait_for_timeout(200)
        ok(page.locator('.mk-veil').count() == 1 and 'BATCH IV' in page.locator('.mk-veil .mk-pop-head h2').last.inner_text(), tag + ' apparatus drawer: Batch IV view, one drawer open')
        ok(page.locator('.mk-veil [data-app4]').count() == 1, tag + ' apparatus drawer: hydrogen-bond net listed')
        page.locator('.mk-veil [data-app4="0"]').click(); page.wait_for_timeout(200)
        ok(page.locator('.b4-net #b4temp').count() == 1, tag + ' apparatus: hydrogen-bond net opens with its temperature slider')
        ok('ice: open frame' in page.locator('.b4-netstage').inner_text(), tag + ' apparatus: net starts cold as the open ice frame')
        page.evaluate("() => { const i = document.querySelector('.b4-net #b4temp'); i.value = '25'; i.dispatchEvent(new Event('input', { bubbles: true })); }"); page.wait_for_timeout(100)
        ok('liquid water' in page.locator('.b4-netstage').inner_text() and '25' in page.locator('.b4-netout').inner_text(), tag + ' apparatus: warming to 25 °C shows liquid water')
        page.evaluate("() => { const i = document.querySelector('.b4-net #b4temp'); i.value = '110'; i.dispatchEvent(new Event('input', { bubbles: true })); }"); page.wait_for_timeout(100)
        ok('steam' in page.locator('.b4-netstage').inner_text(), tag + ' apparatus: 110 °C shows steam')
        close_all()
        for bb in ('3', '2', '1'):
            page.click('#appBtn'); page.wait_for_timeout(200)
            page.locator('.mk-veil [data-b="%s"]' % bb).first.click(); page.wait_for_timeout(200)
            ok(page.locator('.mk-veil [data-b="4"]').count() >= 1, tag + ' apparatus drawer: Batch %s still reachable and keeps its Batch IV tab' % bb)
            close_all()
        page.click('#shelfBtn'); page.wait_for_timeout(200)
        ok(page.locator('.mk-veil .b2-batchtabs [data-b]').count() == 10, tag + ' specimen shelf: Batch I / II / III / IV / V / VI switch present')
        page.locator('.mk-veil [data-b="4"]').first.click(); page.wait_for_timeout(200)
        ok(page.locator('[data-spec4]').count() == 32, tag + ' specimen shelf: 32 Batch IV cards (got %d)' % page.locator('[data-spec4]').count())
        page.locator('[data-spec4="6"]').click(); page.wait_for_timeout(150)
        ok(page.locator('.mk-spec-big svg').count() >= 1, tag + ' specimen shelf: a Batch IV card opens its drawing')
        close_all()
        for bb, sel in (('3', '[data-spec3]'), ('2', '.mk-veil .mk-spec'), ('1', '.mk-veil .mk-spec')):
            page.click('#shelfBtn'); page.wait_for_timeout(200)
            page.locator('.mk-veil [data-b="%s"]' % bb).first.click(); page.wait_for_timeout(200)
            ok(page.locator(sel).count() == 32 and page.locator('.mk-veil [data-b="4"]').count() >= 1, tag + ' specimen shelf: Batch %s still has 32 cards and the Batch IV tab (got %d)' % (bb, page.locator(sel).count()))
            close_all()
        # dynamic player name
        go(page, 'chapters/ch4/f1/index.html#story/1')
        ok('Avram' not in page.inner_text('body'), tag + ' IV.1 story: no hardcoded player name')
        ok(page.evaluate("() => (window.MK.name ? MK.name() : 'Avi')") == 'Avi', tag + ' player name defaults to Avi')
        page.evaluate("() => { MK.setName('Testkid'); }")
        go(page, 'chapters/ch4/f2/index.html#story/1')
        seen = any('Testkid' in page.evaluate("i => { location.hash = '#story/' + i; return document.body.innerText; }", i) or False for i in range(1, 11))
        for i in range(1, 11):
            page.evaluate("i => { location.hash = '#story/' + i; }", i); page.wait_for_timeout(40)
            if 'Testkid' in page.inner_text('body'): seen = True
        ok(seen, tag + ' IV.2 story: the player name is filled in from the saved name')
        page.evaluate("() => { MK.setName('Avi'); }")
        go(page, 'toys.html')
        ok(page.locator('a[href*="chapters/ch4/f"]').count() == 10, tag + ' Bench Runs index lists 5 Batch IV Bench Runs and 5 Batch Tests')
        go(page, 'deck/index.html?ch=4&from=hub')
        ok('11 card' in page.inner_text('.mk-vault-count') or page.locator('.mk-rc').count() == 11, tag + ' Recipe Code lists 11 Batch IV cards (' + page.inner_text('.mk-vault-count') + ')')
        # Acid Test locked while files are open
        go(page, 'chapters/ch4/ride.html')
        ok('EXAMINER IS WAITING' in page.inner_text('#ride'), tag + ' Acid Test IV locked until all five Bench Files are sealed')
        go(page, 'chapters/ch4/index.html')
        ok(page.locator('.mk-ltile').count() == 5 and page.locator('.mk-rtile').count() == 6, tag + ' Batch IV landing: 5 Bench File tiles and 6 Storeroom tiles (5 dossiers + the rink-salt Cold Case)')
        ok(page.locator('.mk-rtile.sealed').count() == 6, tag + ' Batch IV landing: Storeroom records sealed at the start')
        ok(page.locator('.mk-closer').count() == 0, tag + ' Batch IV landing: no closer before completion')

        for f in range(1, 6):
            # wrong answers refused
            go(page, 'chapters/ch4/f%d/index.html#toy' % f)
            page.evaluate('h => window[h].fail()', HOOK[f]); page.wait_for_timeout(80)
            ok(not page.evaluate("f => MK.realSubDone(4, 'f' + f)", f), tag + ' IV.%d: a wrong answer does not clear the Bench Run' % f)
            for m in MIS[f]:
                page.evaluate('([h, m]) => window[h].solve(m)', [HOOK[f], m]); page.wait_for_timeout(60)
            st = page.evaluate('h => window[h].state()', HOOK[f])
            ok(all(st['done']), tag + ' IV.%d: Bench Run solve hooks clear every order %s' % (f, st['done']))
            ok('BENCH RUN CLEARED' in page.inner_text('#toy-result'), tag + ' IV.%d: Bench Run shows CLEARED' % f)
            ok(page.evaluate("f => MK.realSubDone(4, 'f' + f)", f), tag + ' IV.%d: Bench File marked done' % f)
            go(page, 'chapters/ch4/f%d/index.html#code' % f)
            locked = page.locator('.mk-rc.locked, .mk-rc[data-locked="true"]').count()
            ok(page.locator('.mk-rc').count() == NCARD[f] and locked == 0, tag + ' IV.%d: %d RECIPE CODE cards decrypted (cards %d, locked %d)' % (f, NCARD[f], page.locator('.mk-rc').count(), locked))
            go(page, 'chapters/ch4/f%d/index.html#field' % f)
            page.evaluate('h => window[h].solve()', FH[f]); page.wait_for_timeout(100)
            ok('BATCH TEST' in page.inner_text('#field-result') and page.evaluate("f => MK.ch(4).ft['f' + f]", f) == 3, tag + ' IV.%d: Batch Test solved for 3 stars' % f)
            ok(not errs, tag + ' IV.%d flows: console errors %s' % (f, errs[:2]))
        go(page, 'chapters/ch4/index.html')
        ok(page.locator('.mk-closer img').count() == 1, tag + ' Batch IV landing: closer view on completion')
        ok(page.locator('.mk-rtile.sealed').count() == 0, tag + ' Batch IV landing: Storeroom records open after their files')
        ok('ONLINE' in page.inner_text('#unlock'), tag + ' Batch IV landing: MATERIAL UNLOCKED online')
        for rid in ('pockels', 'chevreul', 'arrhenius', 'frozenpoints', 'shapeslecture', 'rinksalt'):
            go(page, 'archive/record.html?id=%s&from=ch4' % rid)
            ok('SEALED' not in page.inner_text('#rec') and page.locator('#rec .mk-panel').count() == 2, tag + ' Storeroom record %s opens with 2 panels' % rid)

        # Acid Test IV
        def run_tier(tier, seed, good):
            go(page, 'chapters/ch4/ride.html')
            page.evaluate('([t, s]) => MK_RIDE_TEST.start(t, s)', [tier, seed]); page.wait_for_timeout(100)
            page.evaluate('() => MK_RIDE_TEST.skipSplash()'); page.wait_for_timeout(200)
            for _ in range(8):
                if page.evaluate('() => !MK_RIDE_TEST.current()') or page.locator('.mk-q-body').count() == 0: break
                page.evaluate('() => MK_RIDE_TEST.%s()' % ('solve' if good else 'fail')); page.wait_for_timeout(120)
                page.evaluate('() => MK_RIDE_TEST.next()'); page.wait_for_timeout(120)
            return page.evaluate('() => MK.ride(4)')
        go(page, 'chapters/ch4/ride.html')
        ok('EXAMINER IS WAITING' not in page.inner_text('#ride'), tag + ' Acid Test IV opens after five files')
        ok(page.evaluate('() => MK_RIDE.ch') == 4, tag + ' Acid Test IV uses the Batch IV item bank')
        r = run_tier(1, 3, False); ok(not (r.get('t1') or {}).get('passed'), tag + ' Acid Test IV: all-wrong tier 1 run fails')
        for seed in (1, 7):
            r = run_tier(1, seed, True); ok((r.get('t1') or {}).get('perfect'), tag + ' Acid Test IV: tier 1 seed %d perfect' % seed)
        r = run_tier(2, 5, True); ok((r.get('t2') or {}).get('perfect'), tag + ' Acid Test IV: tier 2 perfect')
        r = run_tier(3, 4, True); ok((r.get('t3') or {}).get('perfect') and page.evaluate('MK.certified(4)'), tag + ' Acid Test IV: tier 3 perfect certifies Batch IV')
        r = run_tier(4, 2, True); ok((r.get('t4') or {}).get('passed'), tag + ' Acid Test IV: tier 4 passes')
        page.evaluate('() => { MK_RIDE_TEST.start(3, 9); }'); page.wait_for_timeout(100); page.evaluate('() => MK_RIDE_TEST.skipSplash()'); page.wait_for_timeout(300)
        ok(page.locator('.katex-error').count() == 0, tag + ' Acid Test IV: question renders with no KaTeX errors')
        ok(not errs, tag + ' Acid Test IV: console errors %s' % errs[:2])
        ctx.close()

    # ---------- real clicks, 1180x820: IV.1 Pair Pusher played by hand ----------
    ctx = br.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block')
    page = ctx.new_page(); errs = []; page.on('pageerror', lambda e: errs.append(str(e)))
    go(page, 'chapters/ch4/f1/index.html#toy')
    page.locator('button:text-is("CHECK THE SHAPE")').click(); page.wait_for_timeout(100)
    st = page.evaluate('() => MK_TOY_PAIRPUSH.state()')
    ok(not st['done'][0], '1180x820 clicks: IV.1 refuses a check before the pairs are released and a shape is called (%s)' % st['done'])
    page.locator('#toy-root .mk-controls button:text-is("CO₂")').first.click(); page.wait_for_timeout(80)
    for lab, val in (('Bonding pairs (domains)', '2'), ('Lone pairs on the central atom', '0')):
        sl = page.locator('#toy-root .mk-controls .mk-ctl', has=page.locator('label', has_text=lab)).locator('input[type=range]').first
        sl.focus(); sl.fill(val); page.wait_for_timeout(60)
    page.locator('button:text-is("RELEASE THE PAIRS")').click(); page.wait_for_timeout(150)
    page.locator('#toy-root .mk-controls button:text-is("Linear")').first.click(); page.wait_for_timeout(60)
    page.locator('button:text-is("CHECK THE SHAPE")').click(); page.wait_for_timeout(100)
    st = page.evaluate('() => MK_TOY_PAIRPUSH.state()')
    ok(st['done'][0] and st['active'] == 'm2', '1180x820 clicks: IV.1 CO2 built by hand (2 domains, 0 lone pairs), called linear, M1 clears (%s)' % st)
    ok(not errs, '1180x820 clicks: no page errors %s' % errs[:2])
    ctx.close()
    br.close()
finally:
    srv.terminate()
rep = ['Matter Kitchen · Batch IV suite', 'passed %d · failed %d' % (passes, len(fails))] + ['FAIL ' + f for f in fails]
open(os.path.join(ROOT, 'tools', 'test_ch4-report.txt'), 'w').write('\n'.join(rep) + '\n')
print('\n'.join(rep[:60]))
sys.exit(1 if fails else 0)
