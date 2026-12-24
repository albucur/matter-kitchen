#!/usr/bin/env python3
"""Matter Kitchen · Batch II · The Outer Shell suite (Playwright, headless Chromium). M2A.
   /workspace/pwenv/bin/python tools/test_ch2.py
Viewports: 1180x820, 1024x768, 768x1024 (portrait), 1440x900.
Checks: every Batch II page loads with zero console errors, zero failed requests, zero off-site requests, zero broken
images, zero KaTeX errors, no horizontal overflow; story panels fit one screen; every Bench Run and Batch Test solves
through its test hooks and by real clicks; wrong answers are refused; RECIPE CODE cards decrypt on completion;
STOREROOM seals; Acid Test II lock, tiers and certification; home, Bench Runs index, Acid Test index and Recipe Code
list Batch II; APPARATUS and SPECIMEN SHELF drawers carry Batch II. Report: tools/test_ch2-report.txt"""
import os, sys, subprocess, time, socket
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
def _free_port():
    s = socket.socket(); s.bind(('127.0.0.1', 0)); n = s.getsockname()[1]; s.close(); return n
PORT = _free_port(); BASE = 'http://127.0.0.1:%d/' % PORT
VIEWPORTS = [(1180, 820), (1024, 768), (768, 1024), (1440, 900)]
TABS = ['story/1', 'toy', 'code', 'field', 'log']
PAGES = ['chapters/ch2/index.html', 'chapters/ch2/ride.html'] + ['chapters/ch2/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in TABS] + \
        ['toys.html', 'checkrides.html', 'deck/index.html?ch=2&from=hub', 'archive/index.html'] + ['archive/record.html?id=%s&from=ch2' % r for r in ('twoneons', 'spa', 'sunfirst', 'holes', 'numbering')]
HOOK = {1: 'MK_TOY_ISOTOPE', 2: 'MK_TOY_SPECTRUM', 3: 'MK_TOY_CARDS', 4: 'MK_TOY_SHELLS', 5: 'MK_TOY_TRENDS'}
MIS = {1: ['m1', 'm2', 'm3', 'm4', 'm5'], 2: ['m1', 'm2', 'm3', 'm4'], 3: ['m1', 'm2', 'm3', 'm4'], 4: ['m1', 'm2', 'm3', 'm4', 'm5'], 5: ['m1', 'm2', 'm3', 'm4', 'm5']}
FH = {1: 'MK_FIELD_COPPER', 2: 'MK_FIELD_ROCKNAME', 3: 'MK_FIELD_MISSING', 4: 'MK_FIELD_FORECAST', 5: 'MK_FIELD_JUMPS'}
PANELS = {1: 10, 2: 10, 3: 10, 4: 10, 5: 10}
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

def unlock_all_ch2(page):
    go(page, 'index.html?intro=off')
    page.evaluate("() => { for (let i = 1; i <= 5; i++) { MK.markDone(2, 'f' + i); } }")

try:
  with sync_playwright() as p:
    br = p.chromium.launch()
    for (w, h) in VIEWPORTS:
        tag = '%dx%d' % (w, h)
        for state in ('fresh', 'done'):
            ctx = br.new_context(viewport={'width': w, 'height': h}, has_touch=(w < h), service_workers='block')
            page = ctx.new_page(); errs, ext, bad = [], [], []
            wire(page, errs, ext, bad)
            if state == 'done': unlock_all_ch2(page)
            for pg in PAGES:
                errs.clear(); ext.clear(); bad.clear()
                go(page, pg)
                r = page.evaluate(PROBE)
                lab = '%s %s %s' % (tag, state, pg)
                ok(not errs, lab + ': console errors %s' % errs[:2]); ok(not bad, lab + ': failed requests %s' % bad[:2]); ok(not ext, lab + ': off-site requests %s' % ext[:2])
                ok(not r['broken'], lab + ': broken images %s' % r['broken'][:3]); ok(r['katex'] == 0, lab + ': KaTeX errors')
                ok(r['overflow'] <= 1, lab + ': horizontal overflow %d px' % r['overflow'])
                ok(page.locator('.mk-frame').count() == 1, lab + ': one .mk-frame shell')
                ok(page.locator('.mk-build').first.inner_text().strip() == 'build v1.6', lab + ': build label v1.6')
            # story panels fit one screen (all panels of every file), landscape and portrait
            for f in range(1, 6):
                for i in range(1, PANELS[f] + 1):
                    go(page, 'chapters/ch2/f%d/index.html#story/%d' % (f, i))
                    fit = page.evaluate("""() => { const img = document.querySelector('.mk-story .mk-panel img'); const r = img.getBoundingClientRect();
                      return { sh: document.documentElement.scrollHeight - innerHeight, ok: img.complete && img.naturalWidth > 0, ratio: img.naturalWidth / img.naturalHeight,
                        shown: r.width / r.height, count: document.querySelector('.mk-count').textContent.trim() }; }""")
                    lab = '%s %s II.%d story %d' % (tag, state, f, i)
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
        page.click('[data-batch="2"]'); page.wait_for_timeout(150)
        ok(page.locator('#pane a[href^="chapters/ch2/index.html"]').count() == 1, tag + ' home: Batch II pane links to the Batch (built)')
        ok(page.locator('#pane a[href*="chapters/ch2/f"]').count() == 5, tag + ' home: five Batch II Bench File links')
        ok(page.locator('#pane a[href*="chapters/ch2/ride.html"]').count() == 1, tag + ' home: Batch II Acid Test link')
        ok(page.locator('#pane img[src*="batch2/banner"]').count() == 1, tag + ' home: Batch II banner shown')
        # drawers
        page.click('#appBtn'); page.wait_for_timeout(200)
        ok(page.locator('.mk-veil .b2-batchtabs').count() >= 1, tag + ' apparatus drawer: Batch switch present')
        page.locator('.mk-veil [data-b="2"]').first.click(); page.wait_for_timeout(200)
        ok(page.locator('.mk-veil').count() == 1 and page.locator('.mk-veil .mk-app').count() == 4, tag + ' apparatus drawer: one drawer open, 4 Batch II diagrams (got %d)' % page.locator('.mk-veil .mk-app').count())
        page.locator('.mk-veil [data-app2="3"]').click(); page.wait_for_timeout(200)
        page.locator('.mk-veil .b2-cell[data-sym="Na"]').last.click(); page.wait_for_timeout(100)
        ok('Group 1' in page.locator('.mk-veil .b2-why').last.inner_text(), tag + ' apparatus: Element Map tap reveals the column reason')
        while page.locator('.mk-veil').count():
            page.locator('.mk-veil').last.locator('[data-close]').first.click(); page.wait_for_timeout(120)
        page.click('#shelfBtn'); page.wait_for_timeout(200)
        page.locator('.mk-veil [data-b="2"]').first.click(); page.wait_for_timeout(200)
        ok(page.locator('.mk-veil .mk-spec').count() == 32, tag + ' specimen shelf: 32 Batch II cards (got %d)' % page.locator('.mk-veil .mk-spec').count())
        page.locator('.mk-veil [data-b="1"]').first.click(); page.wait_for_timeout(200)
        ok('BATCH I' in page.locator('.mk-veil .mk-pop-head h2').last.inner_text(), tag + ' specimen shelf: switch back to Batch I')
        while page.locator('.mk-veil').count():
            page.locator('.mk-veil').last.locator('[data-close]').first.click(); page.wait_for_timeout(120)
        go(page, 'toys.html')
        ok(page.locator('a[href*="chapters/ch2/f"]').count() == 10, tag + ' Bench Runs index lists 5 Batch II Bench Runs and 5 Batch Tests')
        go(page, 'deck/index.html?ch=2&from=hub')
        ok('10 card' in page.inner_text('.mk-vault-count') or page.locator('.mk-rc').count() == 10, tag + ' Recipe Code lists 10 Batch II cards (' + page.inner_text('.mk-vault-count') + ')')
        # Acid Test locked while files are open
        go(page, 'chapters/ch2/ride.html')
        ok('EXAMINER IS WAITING' in page.inner_text('#ride'), tag + ' Acid Test II locked until all five Bench Files are sealed')
        go(page, 'chapters/ch2/index.html')
        ok(page.locator('.mk-ltile').count() == 5 and page.locator('.mk-rtile').count() == 5, tag + ' Batch II landing: 5 Bench File tiles and 5 Storeroom tiles')
        ok(page.locator('.mk-rtile.sealed').count() == 5, tag + ' Batch II landing: Storeroom records sealed at the start')
        ok(page.locator('.mk-closer').count() == 0, tag + ' Batch II landing: no closer before completion')

        for f in range(1, 6):
            # wrong answers refused
            go(page, 'chapters/ch2/f%d/index.html#toy' % f)
            page.evaluate('h => window[h].fail()', HOOK[f]); page.wait_for_timeout(80)
            ok(not page.evaluate("f => MK.realSubDone(2, 'f' + f)", f), tag + ' II.%d: a wrong answer does not clear the Bench Run' % f)
            for m in MIS[f]:
                page.evaluate('([h, m]) => window[h].solve(m)', [HOOK[f], m]); page.wait_for_timeout(60)
            st = page.evaluate('h => window[h].state()', HOOK[f])
            ok(all(st['done']), tag + ' II.%d: Bench Run solve hooks clear every order %s' % (f, st['done']))
            ok('BENCH RUN CLEARED' in page.inner_text('#toy-result'), tag + ' II.%d: Bench Run shows CLEARED' % f)
            ok(page.evaluate("f => MK.realSubDone(2, 'f' + f)", f), tag + ' II.%d: Bench File marked done' % f)
            go(page, 'chapters/ch2/f%d/index.html#code' % f)
            locked = page.locator('.mk-rc.locked, .mk-rc[data-locked="true"]').count()
            ok(page.locator('.mk-rc').count() == 2 and locked == 0, tag + ' II.%d: 2 RECIPE CODE cards decrypted (cards %d, locked %d)' % (f, page.locator('.mk-rc').count(), locked))
            go(page, 'chapters/ch2/f%d/index.html#field' % f)
            page.evaluate('h => window[h].solve()', FH[f]); page.wait_for_timeout(100)
            ok('BATCH TEST' in page.inner_text('#field-result') and page.evaluate("f => MK.ch(2).ft['f' + f]", f) == 3, tag + ' II.%d: Batch Test solved for 3 stars' % f)
            ok(not errs, tag + ' II.%d flows: console errors %s' % (f, errs[:2]))
        go(page, 'chapters/ch2/index.html')
        ok(page.locator('.mk-closer img').count() == 1, tag + ' Batch II landing: closer view on completion')
        ok(page.locator('.mk-rtile.sealed').count() == 0, tag + ' Batch II landing: Storeroom records open after their files')
        ok('ONLINE' in page.inner_text('#unlock'), tag + ' Batch II landing: MATERIAL UNLOCKED online')
        for rid in ('twoneons', 'spa', 'sunfirst', 'holes', 'numbering'):
            go(page, 'archive/record.html?id=%s&from=ch2' % rid)
            ok('SEALED' not in page.inner_text('#rec') and page.locator('#rec .mk-panel').count() == 2, tag + ' Storeroom record %s opens with 2 panels' % rid)

        # Acid Test II
        def run_tier(tier, seed, good):
            go(page, 'chapters/ch2/ride.html')
            page.evaluate('([t, s]) => MK_RIDE_TEST.start(t, s)', [tier, seed]); page.wait_for_timeout(100)
            page.evaluate('() => MK_RIDE_TEST.skipSplash()'); page.wait_for_timeout(200)
            for _ in range(8):
                if page.evaluate('() => !MK_RIDE_TEST.current()') or page.locator('.mk-q-body').count() == 0: break
                page.evaluate('() => MK_RIDE_TEST.%s()' % ('solve' if good else 'fail')); page.wait_for_timeout(120)
                page.evaluate('() => MK_RIDE_TEST.next()'); page.wait_for_timeout(120)
            return page.evaluate('() => MK.ride(2)')
        go(page, 'chapters/ch2/ride.html')
        ok('EXAMINER IS WAITING' not in page.inner_text('#ride'), tag + ' Acid Test II opens after five files')
        ok(page.evaluate('() => MK_RIDE.ch') == 2, tag + ' Acid Test II uses the Batch II item bank')
        r = run_tier(1, 3, False); ok(not (r.get('t1') or {}).get('passed'), tag + ' Acid Test II: all-wrong tier 1 run fails')
        for seed in (1, 7):
            r = run_tier(1, seed, True); ok((r.get('t1') or {}).get('perfect'), tag + ' Acid Test II: tier 1 seed %d perfect' % seed)
        r = run_tier(2, 5, True); ok((r.get('t2') or {}).get('perfect'), tag + ' Acid Test II: tier 2 perfect')
        r = run_tier(3, 4, True); ok((r.get('t3') or {}).get('perfect') and page.evaluate('MK.certified(2)'), tag + ' Acid Test II: tier 3 perfect certifies Batch II')
        r = run_tier(4, 2, True); ok((r.get('t4') or {}).get('passed'), tag + ' Acid Test II: tier 4 passes')
        page.evaluate('() => { MK_RIDE_TEST.start(3, 9); }'); page.wait_for_timeout(100); page.evaluate('() => MK_RIDE_TEST.skipSplash()'); page.wait_for_timeout(300)
        ok(page.locator('.katex-error').count() == 0, tag + ' Acid Test II: question renders with no KaTeX errors')
        ok(not errs, tag + ' Acid Test II: console errors %s' % errs[:2])
        ctx.close()

    # ---------- real clicks, 1180x820: II.1 builder and II.4 stacker played by hand ----------
    ctx = br.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block')
    page = ctx.new_page(); errs = []; page.on('pageerror', lambda e: errs.append(str(e)))
    go(page, 'chapters/ch2/f1/index.html#toy')
    plus = lambda label: page.locator('.mk-ctl:has(.mk-ctl-lab:text-is("%s")) button[data-d="1"]' % label)
    for _ in range(16): plus('Protons').click()
    for _ in range(18): plus('Neutrons').click()
    for _ in range(16): plus('Electrons').click()
    st = page.evaluate('() => MK_TOY_ISOTOPE.state()')
    ok(st['p'] == 17 and st['n'] == 18 and st['e'] == 17 and st['done'][0], '1180x820 clicks: II.1 builds chlorine-35 with the + buttons and M1 clears')
    go(page, 'chapters/ch2/f4/index.html#toy')
    page.locator('.mk-pick[data-s="Na"]').click()
    for lab, n in (('Shell 1', 2), ('Shell 2', 8), ('Shell 3', 1)):
        for _ in range(n): page.locator('.mk-ctl:has(.mk-ctl-lab:text-is("%s (holds %s)")) button[data-d="1"]' % (lab, {'Shell 1': 2, 'Shell 2': 8, 'Shell 3': 8}[lab])).click()
    page.locator('button:text-is("CHECK THE STACK")').click(); page.wait_for_timeout(100)
    st = page.evaluate('() => MK_TOY_SHELLS.state()')
    ok(st['done'][0] and st['active'] == 'm2', '1180x820 clicks: II.4 stacks sodium 2, 8, 1 by hand and M1 clears, board moves to M2 (%s)' % st)
    ok(not errs, '1180x820 clicks: no page errors %s' % errs[:2])
    ctx.close()
    br.close()
finally:
    srv.terminate()
rep = ['Matter Kitchen · Batch II suite', 'passed %d · failed %d' % (passes, len(fails))] + ['FAIL ' + f for f in fails]
open(os.path.join(ROOT, 'tools', 'test_ch2-report.txt'), 'w').write('\n'.join(rep) + '\n')
print('\n'.join(rep[:60]))
sys.exit(1 if fails else 0)
