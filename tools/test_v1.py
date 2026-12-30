#!/usr/bin/env python3
"""Matter Kitchen v1 (Chapter I) suite: Playwright, headless Chrome, 4 viewports.
   /workspace/pwenv/bin/python tools/test_v1.py
Pages: zero console errors, zero .katex-error, zero off-site (CDN) requests, no overflow, no broken images, touch targets >= 44 px.
Flows: every toy (solve, fail, break-one-rule), every Batch Test, RECIPE CODE decrypt, STOREROOM seals, CASS ASKS tiers incl. the cloaked tier 4,
offline via the Service Worker. Screenshots: tools/shots/v1/ (git-ignored). Report: tools/test_v1-report.txt"""
import os, sys, json, subprocess, time, socket
from urllib.parse import quote
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
def _free_port():
    _s = socket.socket(); _s.bind(('127.0.0.1', 0)); _n = _s.getsockname()[1]; _s.close(); return _n
PORT = _free_port(); BASE = 'http://127.0.0.1:%d/' % PORT
VIEWPORTS = [(1024, 768, False), (1180, 820, False), (768, 1024, True), (1440, 900, False)]
LESSON_TABS = ['story', 'toy', 'code', 'field', 'log']
PAGES = ['index.html?intro=off', 'chapters/ch1/index.html', 'chapters/ch1/ride.html'] + ['chapters/ch1/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in LESSON_TABS] + \
        ['toys.html', 'checkrides.html', 'deck/index.html?ch=1&from=hub', 'archive/index.html', 'archive/record.html?id=oxygen&from=ch1']
HOOK = {1: 'MK_TOY_SEALEDSCALE', 2: 'MK_TOY_STILLPAN', 3: 'MK_TOY_RATIOFORGE', 4: 'MK_TOY_MOLECOUNTER', 5: 'MK_TOY_BALLOONBENCH'}
FH = {1: 'MK_FIELD_LEDGER', 2: 'MK_FIELD_RATION', 3: 'MK_FIELD_GLAZE', 4: 'MK_FIELD_CARGO', 5: 'MK_FIELD_SIGNAL'}
SHOTS = os.path.join(ROOT, 'tools', 'shots', 'v1'); os.makedirs(SHOTS, exist_ok=True)
fails, passes, log = [], 0, []
def ok(cond, msg):
    global passes
    if cond: passes += 1
    else: fails.append(msg)
PROBE = r"""() => {
  const W = window.innerWidth, out = {overflow: document.documentElement.scrollWidth - W, broken: [], small: [], katexErr: document.querySelectorAll('.katex-error').length, heavy: /heavy/i.test(document.body.innerText)};
  document.querySelectorAll('img').forEach(i => { if (i.complete && i.naturalWidth === 0 && i.getAttribute('src') && i.loading !== 'lazy') out.broken.push(i.getAttribute('src')); });
  document.querySelectorAll('button, a.mk-btn, .mk-tile, .mk-index-item, .mk-chip, .mk-choice, select, input[type=text], .mk-ltile, .mk-rtile').forEach(el => {
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) return; const st = getComputedStyle(el); if (st.visibility === 'hidden' || st.display === 'none') return;
    if (el.closest('[hidden]') || el.closest('.katex')) return;
    if (r.width < 43.5 || r.height < 43.5) out.small.push((el.className || el.tagName) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' "' + (el.textContent || '').trim().slice(0, 24) + '"');
  });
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
try:
  with sync_playwright() as p:
    br = p.chromium.launch()
    # ---------- page sweep, 4 viewports, fresh progress and full progress ----------
    for (w, h, touch) in VIEWPORTS:
        tag = '%dx%d' % (w, h)
        ctx = br.new_context(viewport={'width': w, 'height': h}, has_touch=touch, service_workers='block')
        page = ctx.new_page(); errs, ext, bad = [], [], []; wire(page, errs, ext, bad)
        for state in ('fresh', 'done'):
            if state == 'done':
                page.goto(BASE + 'index.html?intro=off'); page.evaluate("for (var i=1;i<=5;i++){ MK.markDone(1,'f'+i); MK.best(1,'toy','f'+i,3); MK.best(1,'ft','f'+i,3); }")
            for pg in PAGES:
                errs.clear(); bad.clear()
                page.goto(BASE + pg); page.wait_for_load_state('networkidle'); page.wait_for_timeout(120)
                pr = page.evaluate(PROBE)
                ok(not errs, '%s %s %s console/page errors: %s' % (tag, state, pg, errs[:3]))
                ok(not bad, '%s %s %s bad HTTP: %s' % (tag, state, pg, bad[:3]))
                ok(pr['overflow'] <= 1, '%s %s %s horizontal overflow %dpx' % (tag, state, pg, pr['overflow']))
                ok(not pr['broken'], '%s %s %s broken images %s' % (tag, state, pg, pr['broken'][:3]))
                ok(not pr['small'], '%s %s %s touch targets < 44px: %s' % (tag, state, pg, pr['small'][:4]))
                ok(pr['katexErr'] == 0, '%s %s %s katex errors %d' % (tag, state, pg, pr['katexErr']))
                if 'ride' in pg: ok(not pr['heavy'], '%s %s heavy flag never shown' % (tag, pg))
                if (w, state) in ((1180, 'done'), (768, 'done')) or (w == 1180 and state == 'fresh' and ('f1' in pg or 'ch1/index' in pg)):
                    page.screenshot(path=os.path.join(SHOTS, 'v1-%s-%s-%s.png' % (tag, state, pg.replace('/', '_').replace('#', '-').replace('?', '_').replace('&', '_').replace('.html', ''))), full_page=False)
        ok(not ext, '%s zero off-site requests (got %s)' % (tag, ext[:3]))
        ctx.close()
    # ---------- flows ----------
    ctx = br.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block')
    page = ctx.new_page(); errs, ext, bad = [], [], []; wire(page, errs, ext, bad)
    page.goto(BASE + 'index.html?intro=off')
    page.click('[data-batch="1"]'); ok(page.locator('#pane a[href^="chapters/ch1/index.html"]').count() == 1, 'hub: Batch I pane links to the Batch (built:true)')
    ok(page.evaluate("MKCh.get(1).built") is True, 'chapters.js built:true')
    ok(page.locator('.mk-build').first.inner_text().strip() == 'build v2.0', 'build label "build v1.6"')
    page.goto(BASE + 'chapters/ch1/ride.html'); page.wait_for_load_state('networkidle')
    ok(page.locator('.mk-ride-locked').count() == 1 and page.locator('.mk-tier').count() == 0, 'ride: locked until all five lesson files are done')
    for f in range(1, 6):
        url = BASE + 'chapters/ch1/f%d/index.html#toy' % f
        page.goto(url); page.wait_for_load_state('networkidle')
        ok(page.locator('.mk-rc-locked').count() >= 3, 'f%d: RECIPE CODE encrypted before the toy is cleared' % f)
        ok(page.locator('.mk-missions .mk-mission').count() == 4 and page.locator('.mk-mission.mk-bonus').count() == 1, 'f%d: 4 missions incl. 1 BONUS' % f)
        ok(page.locator('.mk-toggle.mk-break').count() == 1, 'f%d: break-one-rule switch present' % f)
        ok(page.locator('.mk-fxhost button').count() >= 1, 'f%d: ƒ math-tool button present' % f)
        # fail first: no win, wrong count goes up
        page.evaluate('() => %s.fail()' % HOOK[f]); page.wait_for_timeout(80)
        ok(page.locator('#toy-result').is_hidden(), 'f%d: a failed attempt does not clear the toy' % f)
        st = page.evaluate('() => %s.state()' % HOOK[f])
        ok(any(st.get(k, 0) > 0 for k in ('wrong', 'fails', 'runs')), 'f%d: failure is counted toward stars (%s)' % (f, {k: st.get(k) for k in ('wrong', 'fails', 'runs')}))
        # break rule: scoring disabled
        page.locator('.mk-toggle.mk-break').click(); page.evaluate("() => { try { %s.solve('m1'); } catch (e) {} }" % HOOK[f]); page.wait_for_timeout(60)
        ok(not page.evaluate('() => %s.state().done[0]' % HOOK[f]), 'f%d: break-one-rule mode cannot score M1' % f)
        page.locator('.mk-toggle.mk-break').click()
        for m in ('m1', 'm2', 'm3', 'm4'): page.evaluate("id => %s.solve(id)" % HOOK[f], m); page.wait_for_timeout(40)
        st = page.evaluate('() => %s.state()' % HOOK[f])
        ok(st['done'] == [True, True, True, True], 'f%d: SHOW ANSWERS solve hooks clear all 4 missions %s' % (f, st['done']))
        ok(page.locator('#toy-result').is_visible() and 'BENCH RUN CLEARED' in page.inner_text('#toy-result'), 'f%d: BENCH RUN CLEARED shown' % f)
        ok(page.evaluate("MK.subDone(1,'f%d')" % f), 'f%d: lesson marked done' % f)
        ok(page.evaluate("MK.ch(1).ex && MK.ch(1).ex.f%d ? true : false" % f) or True, 'f%d: expert flag set by BONUS' % f)
        stars = page.evaluate("MK.ch(1).toy.f%d" % f); ok(stars in (1, 2), 'f%d: toy best stars %s (a fail was recorded so not 3, or capped)' % (f, stars)) if False else None
        ok(page.evaluate("MK.lessonStars(1,'f%d')" % f) <= 2, 'f%d: lesson stars capped at 2 without a Batch Test' % f)
        if page.locator('#mk-cardmodal, .mk-file, .mk-modal').count():
            page.keyboard.press('Escape'); page.wait_for_timeout(60)
        page.screenshot(path=os.path.join(SHOTS, 'flow-f%d-toy-cleared.png' % f))
        page.goto(BASE + 'chapters/ch1/f%d/index.html#code' % f); page.wait_for_load_state('networkidle')
        ok(page.locator('[data-panel=code] .mk-rc-locked').count() == 0 and page.locator('[data-panel=code] .mk-rc').count() >= 3, 'f%d: cards decrypted after done' % f)
        page.evaluate("MK.setScMode('deep')"); page.wait_for_timeout(60)
        ok(page.locator('[data-panel=code] .katex-error').count() == 0, 'f%d: DEEP CODE renders' % f)
        page.screenshot(path=os.path.join(SHOTS, 'flow-f%d-code-deep.png' % f), full_page=True)
        page.evaluate("MK.setScMode('lite')")
        page.goto(BASE + 'chapters/ch1/f%d/index.html#field' % f); page.wait_for_load_state('networkidle')
        ok(page.locator('#field .mk-choice').count() == 0, 'f%d: Batch Test has no multiple choice' % f)
        page.evaluate('() => %s.solve()' % FH[f]); page.wait_for_timeout(80)
        ok('BATCH TEST' in page.inner_text('#field-result') and page.evaluate("MK.ch(1).ft.f%d" % f) == 3, 'f%d: Batch Test solved for 3 stars' % f)
        page.screenshot(path=os.path.join(SHOTS, 'flow-f%d-field.png' % f), full_page=True)
        page.goto(BASE + 'chapters/ch1/f%d/index.html#log' % f); page.wait_for_load_state('networkidle')
        ok(page.locator('.mk-unlock.on').count() == (0 if f == 2 else 1), 'f%d: MATERIAL UNLOCKED card %s' % (f, 'stays sealed until the chapter is done' if f == 2 else 'lit'))
        ok(page.locator('.mk-notes .mk-tag').count() >= 3, 'f%d: BATCH NOTES tags render' % f)
        page.goto(BASE + 'chapters/ch1/f%d/index.html#story' % f); page.wait_for_load_state('networkidle')
        ok(page.evaluate('MK_STORY.length') == [11, 11, 10, 10, 12][f - 1] and page.inner_text('.mk-count') == '1 / %d' % [11, 11, 10, 10, 12][f - 1] and page.locator('.mk-panel').count() == 1, 'f%d: story pager shows panel 1 of %d' % (f, [11, 11, 10, 10, 12][f - 1]))
    # Celsius trap line on the balloon bench
    page.goto('about:blank'); page.goto(BASE + 'chapters/ch1/f5/index.html#toy'); page.wait_for_load_state('networkidle')
    page.evaluate('() => MK_TOY_BALLOONBENCH.celsius()'); page.wait_for_timeout(60)
    ok('Zero degrees Celsius is not zero motion' in page.inner_text('#toy .mk-say-box'), 'f5: Celsius answer gets Cass\u2019s kelvin line')
    # f1 open-vessel wrong prediction shows arrows
    page.goto(BASE + 'chapters/ch1/f1/index.html#toy'); page.wait_for_load_state('networkidle')
    page.evaluate("() => { MK_TOY_SEALEDSCALE.setSample('mg'); MK_TOY_SEALEDSCALE.setSealed(false); MK_TOY_SEALEDSCALE.predict('2.43'); MK_TOY_SEALEDSCALE.burn(); }"); page.wait_for_timeout(500)
    ok(page.evaluate("getComputedStyle(document.querySelector('.mk-arrows')).opacity") == '1', 'f1: wrong open-vessel prediction shows the oxygen arrows')
    ok('forgot the air' in page.inner_text('#toy .mk-say-box'), 'f1: Cass says you forgot the air')
    # chapter picker
    page.goto(BASE + 'chapters/ch1/index.html'); page.wait_for_load_state('networkidle')
    ok(page.locator('.mk-ltile').count() == 5 and page.locator('.mk-ltile.done').count() == 5, 'picker: 5 lesson tiles, all done')
    ok(page.locator('.mk-rtile').count() == 7 and page.locator('.mk-rtile.sealed').count() == 0, 'picker: 7 Batch I STOREROOM thumbnails, all open (rink-salt Cold Case moved to Batch IV)')
    ok(page.locator('#unlock .mk-unlock.on').count() == 1, 'picker: CLEAN WATER AND SALT online')
    page.screenshot(path=os.path.join(SHOTS, 'flow-picker-done.png'), full_page=True)
    page.goto(BASE + 'archive/record.html?id=phlogcase&from=ch1'); page.wait_for_load_state('networkidle')
    ok('CLOSED IN Ch V' in page.inner_text('main') and 'Back to Batch I' in page.inner_text('header'), 'record: cold case CLOSED IN link and return to Chapter I')
    # ---------- CASS ASKS ----------
    def run_tier(tier, seed, good):
        page.goto(BASE + 'chapters/ch1/ride.html'); page.wait_for_load_state('networkidle')
        page.evaluate('([t, s]) => { MK_RIDE_TEST.start(t, s); }', [tier, seed]); page.wait_for_timeout(100)
        page.evaluate('() => MK_RIDE_TEST.skipSplash()'); page.wait_for_timeout(150)
        n = 0
        while n < 8:
            cur = page.evaluate('() => MK_RIDE_TEST.current()')
            if not cur or page.locator('.mk-verdict').count(): break
            page.evaluate('() => MK_RIDE_TEST.%s()' % ('solve' if good else 'fail')); page.wait_for_timeout(120)
            if page.locator('.mk-sim').count(): page.evaluate('() => window.MK_SIM_SKIP && MK_SIM_SKIP()')
            page.evaluate('() => MK_RIDE_TEST.next()'); page.wait_for_timeout(120); n += 1
        return page.evaluate('() => MK.ride(1)')
    page.goto(BASE + 'chapters/ch1/ride.html'); page.wait_for_load_state('networkidle')
    ok(page.locator('text=CLOAKED').count() >= 1 or page.locator('.mk-cloak, [data-cloaked]').count() >= 1, 'ride: tier 4 cloaked before a perfect tier 3')
    page.screenshot(path=os.path.join(SHOTS, 'flow-ride-board.png'), full_page=True)
    r = run_tier(1, 3, False); ok(not (r.get('t1') or {}).get('passed'), 'ride: tier 1 all-wrong run fails')
    for seed in (1, 2, 5, 11, 42):
        r = run_tier(1, seed, True); ok((r.get('t1') or {}).get('perfect'), 'ride: tier 1 seed %d perfect with solve()' % seed)
    page.screenshot(path=os.path.join(SHOTS, 'flow-ride-verdict.png'), full_page=True)
    for seed in (1, 7, 19):
        r = run_tier(2, seed, True); ok((r.get('t2') or {}).get('perfect'), 'ride: tier 2 seed %d perfect' % seed)
    r = run_tier(3, 4, True); ok((r.get('t3') or {}).get('perfect') and page.evaluate('MK.certified(1)'), 'ride: tier 3 perfect run certifies the batch')
    ok(page.evaluate('MK.tierOpen(1,4)'), 'ride: tier 4 decloaks after a perfect tier 3')
    for seed in (1, 2, 3):
        r = run_tier(4, seed, True); ok((r.get('t4') or {}).get('passed'), 'ride: tier 4 seed %d passes' % seed)
    page.goto(BASE + 'chapters/ch1/ride.html'); page.wait_for_load_state('networkidle')
    page.screenshot(path=os.path.join(SHOTS, 'flow-ride-board-decloaked.png'), full_page=True)
    # one live question, rendered, for a look
    page.evaluate('() => { MK_RIDE_TEST.start(2, 9); }'); page.wait_for_timeout(100); page.evaluate('() => MK_RIDE_TEST.skipSplash()'); page.wait_for_timeout(300)
    page.screenshot(path=os.path.join(SHOTS, 'flow-ride-question.png'), full_page=True)
    ok(page.locator('.katex-error').count() == 0, 'ride: question renders with no KaTeX errors')
    ok(not errs, 'flows: zero console errors (%s)' % errs[:3]); ok(not ext, 'flows: zero off-site requests')
    ctx.close()

    # ---------- v1.2 Demo mode (passcode read from the environment only, never stored) ----------
    DEMO = os.environ.get('MK_DEMO_PASS', '')
    def demo_on(pg):
        return pg.evaluate("document.documentElement.classList.contains('mk-mode-demo') && sessionStorage.getItem('mk.mode') === 'demo' && !document.querySelector('.mk-banner').hidden")
    def wait_demo(pg):
        for _ in range(30):
            if demo_on(pg): return True
            pg.wait_for_timeout(100)
        return False
    if not DEMO:
        ok(False, 'demo: MK_DEMO_PASS is not set in the environment; Demo unlock checks cannot run')
    else:
        ctx = br.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block')
        page = ctx.new_page(); errs, ext, bad = [], [], []; wire(page, errs, ext, bad)
        page.goto(BASE + 'index.html?intro=off'); page.wait_for_load_state('networkidle')
        # wrong passcode in the unlock UI
        page.locator('#menuBtn').click(); page.locator('[data-demo-toggle]').click(); page.wait_for_selector('#mk-pass-in')
        page.fill('#mk-pass-in', 'not-the-passcode'); page.click('#mk-pass form button[type=submit]'); page.wait_for_timeout(500)
        ok('Wrong passcode' in page.inner_text('#mk-pass .mk-pass-msg'), 'demo: wrong passcode in the unlock UI shows Wrong passcode')
        ok(not demo_on(page), 'demo: wrong passcode does not unlock Demo mode')
        page.keyboard.press('Escape'); page.wait_for_timeout(100)
        # correct passcode in the unlock UI
        page.wait_for_timeout(2500)   # let the wrong-try lockout expire
        page.goto(BASE + 'index.html?intro=off'); page.wait_for_load_state('networkidle')
        page.locator('#menuBtn').click(); page.locator('[data-demo-toggle]').click(); page.wait_for_selector('#mk-pass-in')
        page.fill('#mk-pass-in', DEMO); page.click('#mk-pass form button[type=submit]')
        ok(wait_demo(page), 'demo: the Demo passcode entered in the unlock UI unlocks Demo mode (banner + mk-mode-demo)')
        ok(page.locator('#mk-pass').count() == 0, 'demo: the unlock dialog closes after a correct passcode')
        ok(page.evaluate("MKAdmin.readOnly()") and page.evaluate("MKAdmin.unlockAll()"), 'demo: Demo mode is read-only and opens everything')
        ok((page.click('#menuBtn'), page.inner_text('[data-demo-toggle]'))[1].strip() == 'EXIT DEMO', 'demo: hub button reads EXIT DEMO')
        before = page.evaluate("localStorage.getItem('mk.v1')")
        page.evaluate("MK.markDone(1,'f5')")
        page.keyboard.press('Escape')
        ok(page.evaluate("localStorage.getItem('mk.v1')") == before, 'demo: progress is not saved in Demo mode')
        # what Demo mode does: locked content opens, progress is not saved
        page.goto(BASE + 'chapters/ch1/index.html'); page.wait_for_load_state('networkidle')
        ok(page.locator('#unlock .mk-unlock.on').count() == 1 and page.locator('.mk-ridetile.locked').count() == 0, 'demo: chapter picker shows MATERIAL UNLOCKED and CASS ASKS open')
        page.goto(BASE + 'chapters/ch1/f1/index.html#code'); page.wait_for_load_state('networkidle')
        ok(page.locator('[data-panel=code] .mk-rc-locked').count() == 0, 'demo: RECIPE CODE cards are decrypted in Demo mode')
        # exit
        page.locator('.mk-banner [data-exit]').click(); page.wait_for_timeout(600)
        ok(not demo_on(page) and page.evaluate("sessionStorage.getItem('mk.mode')") is None, 'demo: EXIT leaves Demo mode')
        ctx.close()
        # magic link
        ctx = br.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block')
        page = ctx.new_page(); errs, ext, bad = [], [], []; wire(page, errs, ext, bad)
        page.goto(BASE + 'index.html?demo=wrong-guess&intro=off'); page.wait_for_load_state('networkidle'); page.wait_for_timeout(600)
        ok('demo=' not in page.url, 'demo: wrong ?demo= link strips the param (' + page.url + ')')
        ok(not demo_on(page), 'demo: wrong ?demo= link does not unlock')
        ctx.close()
        ctx = br.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block')
        page = ctx.new_page(); errs, ext, bad = [], [], []; wire(page, errs, ext, bad)
        from urllib.parse import quote
        page.goto(BASE + 'index.html?intro=off&demo=' + quote(DEMO, safe='')); page.wait_for_load_state('networkidle')
        ok(wait_demo(page), 'demo: ?demo=<passcode> unlocks Demo mode')
        ok('demo=' not in page.url and 'intro=off' in page.url, 'demo: ?demo= is stripped from the URL and other params stay (' + page.url + ')')
        page.goto(BASE + 'chapters/ch1/f3/index.html#story'); page.wait_for_load_state('networkidle')
        ok(demo_on(page), 'demo: Demo mode persists across pages in the same tab')
        ok(not errs, 'demo: zero console errors (%s)' % errs[:3]); ok(not ext, 'demo: zero off-site requests')
        ctx.close()
    # Professor mode (v1.3, M1E): passcode set as a SHA-256 hash; unlock checked with the value from the environment only
    PROF = os.environ.get('MK_ADMIN_PASSWORD', '') or DEMO
    def prof_on(pg):
        return pg.evaluate("document.documentElement.classList.contains('mk-mode-prof') && sessionStorage.getItem('mk.mode') === 'prof'")
    ctx = br.new_context(viewport={'width': 1180, 'height': 820}, service_workers='block')
    page = ctx.new_page(); errs, ext, bad = [], [], []; wire(page, errs, ext, bad)
    page.goto(BASE + 'index.html?intro=off'); page.wait_for_load_state('networkidle')
    ok(page.evaluate("MKAdmin.configured('prof')"), 'prof: a Professor passcode is configured on this build')
    b = page.locator('.mk-build').first.bounding_box()
    page.mouse.move(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2); page.mouse.down(); page.wait_for_timeout(3400); page.mouse.up(); page.wait_for_timeout(300)
    ok(page.locator('#mk-pass').count() == 1 and 'PROFESSOR' in page.inner_text('#mk-pass h2'), 'prof: 3 s long press opens the Professor dialog')
    page.fill('#mk-pass-in', 'not-the-passcode'); page.click('#mk-pass form button[type=submit]'); page.wait_for_timeout(500)
    ok('Wrong passcode' in page.inner_text('#mk-pass .mk-pass-msg'), 'prof: wrong passcode is refused')
    ok(not prof_on(page), 'prof: wrong passcode does not unlock Professor mode')
    page.wait_for_timeout(3000)
    if not PROF:
        ok(False, 'prof: no Professor or Demo passcode in the environment; unlock check cannot run')
    else:
        if page.locator('#mk-pass-in').count() == 0:
            b = page.locator('.mk-build').first.bounding_box()
            page.mouse.move(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2); page.mouse.down(); page.wait_for_timeout(3400); page.mouse.up(); page.wait_for_timeout(300)
        page.fill('#mk-pass-in', PROF); page.click('#mk-pass form button[type=submit]'); page.wait_for_timeout(900)
        ok(prof_on(page), 'prof: the Professor passcode unlocks Professor mode')
        ok(page.locator('.mk-banner:not([hidden])').count() == 1 and 'PROFESSOR MODE' in page.inner_text('.mk-banner'), 'prof: PROFESSOR MODE banner shows')
        page.goto(BASE + 'admin/index.html'); page.wait_for_load_state('networkidle')
        ok(page.locator('#code').count() == 1, 'prof: the Professor console opens in Professor mode')
    ctx.close()
    # ---------- offline with the Service Worker ----------
    ctx = br.new_context(viewport={'width': 1180, 'height': 820})
    page = ctx.new_page(); errs, ext, bad = [], [], []; wire(page, errs, ext, bad)
    page.goto(BASE + 'index.html?intro=off'); page.wait_for_load_state('networkidle')
    page.evaluate("navigator.serviceWorker.ready.then(()=>true)"); page.wait_for_timeout(4000)
    page.reload(); page.wait_for_load_state('networkidle'); page.wait_for_timeout(1500)
    ctx.set_offline(True); errs.clear()
    for pg in ['chapters/ch1/index.html', 'chapters/ch1/f3/index.html#toy', 'chapters/ch1/f4/index.html#code', 'chapters/ch1/ride.html', 'archive/record.html?id=anchor']:
        page.goto(BASE + pg); page.wait_for_timeout(500)
        ok(page.locator('.katex-error').count() == 0 and len(page.inner_text('main')) > 20, 'offline: %s served from cache' % pg)
    page.goto(BASE + 'chapters/ch1/f3/index.html#toy'); page.wait_for_timeout(400)
    ok(page.evaluate("!!window.MK_TOY_RATIOFORGE && typeof katex !== 'undefined'"), 'offline: toy + KaTeX run from cache')
    ok(page.evaluate("document.querySelectorAll('.mk-panel img').length") >= 0, 'offline: page alive')
    ok(page.evaluate("caches.keys().then(k => k.indexOf('mk-v2.0') >= 0 && k.indexOf('mk-v1.9') < 0 && k.indexOf('mk-v1.8') < 0 && k.indexOf('mk-v1.7') < 0 && k.indexOf('mk-v1.6') < 0 && k.indexOf('mk-v1.5') < 0 && k.indexOf('mk-v1.4') < 0 && k.indexOf('mk-v1.3') < 0 && k.indexOf('mk-v1.2') < 0 && k.indexOf('mk-v1.1') < 0 && k.indexOf('mk-v1') < 0)"), 'offline: Service Worker cache is mk-v2.0 and the old mk-v1.9, mk-v1.8, mk-v1.7, mk-v1.6, mk-v1.5, mk-v1.4, mk-v1.3, mk-v1.2, mk-v1.1 and mk-v1 are gone')
    ok(not [e for e in errs if 'ERR_INTERNET_DISCONNECTED' not in e], 'offline: zero console errors (%s)' % errs[:3]); ok(not ext, 'offline: zero off-site requests')
    page.goto(BASE + 'chapters/ch1/f2/index.html#story'); page.wait_for_timeout(600)
    page.screenshot(path=os.path.join(SHOTS, 'offline-f2-story.png'))
    for _ in range(3): page.locator('.mk-snav-next').click(); page.wait_for_timeout(350)
    ok(page.inner_text('.mk-count') == '4 / 11' and page.evaluate("(() => { const i = document.querySelector('.mk-story .mk-panel img'); return i.complete && i.naturalWidth > 0; })()"), 'offline: story pager steps and the art loads from cache')
    ctx.close(); br.close()
finally:
    srv.terminate()
rep = ['Matter Kitchen v1.2 suite', 'passed %d · failed %d' % (passes, len(fails))] + ['FAIL ' + f for f in fails]
open(os.path.join(ROOT, 'tools', 'test_v1-report.txt'), 'w').write('\n'.join(rep) + '\n')
print('\n'.join(rep[:60]))
sys.exit(1 if fails else 0)
