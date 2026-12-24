#!/usr/bin/env python3
"""M1A engine smoke suite (Playwright, headless Chrome). Run from the site root:
   /workspace/pwenv/bin/python tools/test_m1a.py
Starts its own http.server on a fixed port, fresh browser context per viewport, screenshots to tools/shots/ (git-ignored)."""
import os, sys, json, subprocess, time, socket
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
def _free_port():
    _s = socket.socket(); _s.bind(('127.0.0.1', 0)); _n = _s.getsockname()[1]; _s.close(); return _n
PORT = _free_port()
BASE = 'http://127.0.0.1:%d/' % PORT
VIEWPORTS = [(1024, 768, False), (1180, 820, False), (768, 1024, True), (1440, 900, False)]
PAGES = ['index.html?intro=off', 'index.html?intro=on', 'toys.html', 'checkrides.html', 'deck/index.html?from=hub', 'admin/index.html',
         'archive/index.html', 'archive/record.html?id=none', 'tools/dev/engine-demo.html']
SHOTS = os.path.join(ROOT, 'tools', 'shots'); os.makedirs(SHOTS, exist_ok=True)
fails, passes = [], 0
def ok(cond, msg):
    global passes
    if cond: passes += 1
    else: fails.append(msg)

PROBE = r"""() => {
  const W = window.innerWidth, out = {overflow: document.documentElement.scrollWidth - W, broken: [], small: [], katexErr: document.querySelectorAll('.katex-error').length};
  document.querySelectorAll('img').forEach(i => { if (i.complete && i.naturalWidth === 0 && i.getAttribute('src')) out.broken.push(i.getAttribute('src')); });
  document.querySelectorAll('button, a.mk-btn, .mk-tile, .mk-index-item, .mk-chip, .mk-choice, select, input[type=text], input[type=password]').forEach(el => {
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) return; const st = getComputedStyle(el); if (st.visibility === 'hidden' || st.display === 'none') return;
    if (r.width < 43.5 || r.height < 43.5) out.small.push((el.className || el.tagName) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' "' + (el.textContent || '').trim().slice(0, 24) + '"');
  });
  return out; }"""

srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
for _ in range(50):
    try: socket.create_connection(('127.0.0.1', PORT), 0.2).close(); break
    except OSError: time.sleep(0.1)
try:
  with sync_playwright() as p:
    br = p.chromium.launch()
    for (w, h, touch) in VIEWPORTS:
        tag = '%dx%d' % (w, h)
        ctx = br.new_context(viewport={'width': w, 'height': h}, has_touch=touch, is_mobile=False, service_workers='block')
        page = ctx.new_page(); errs, ext, bad = [], [], []
        page.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
        page.on('request', lambda r: ext.append(r.url) if not r.url.startswith(BASE) and not r.url.startswith('data:') and not r.url.startswith('blob:') else None)
        page.on('response', lambda r: bad.append('%d %s' % (r.status, r.url)) if r.status >= 400 else None)
        for pg in PAGES:
            errs.clear(); bad.clear()
            page.goto(BASE + pg); page.wait_for_load_state('networkidle')
            if 'intro=on' in pg:
                ok(page.locator('#mk-intro').count() == 1, tag + ' intro gate shows with ?intro=on')
                page.keyboard.press('Escape'); ok(page.locator('#mk-intro').count() == 0, tag + ' intro closes on Esc')
            pr = page.evaluate(PROBE)
            ok(not errs, '%s %s console/page errors: %s' % (tag, pg, errs[:3]))
            ok(not bad, '%s %s bad HTTP: %s' % (tag, pg, bad[:3]))
            ok(pr['overflow'] <= 1, '%s %s horizontal overflow %dpx' % (tag, pg, pr['overflow']))
            ok(not pr['broken'], '%s %s broken images %s' % (tag, pg, pr['broken'][:3]))
            ok(not pr['small'], '%s %s touch targets < 44px: %s' % (tag, pg, pr['small'][:4]))
            ok(pr['katexErr'] == 0, '%s %s katex errors %d' % (tag, pg, pr['katexErr']))
            if w == 1024 and 'intro=on' not in pg:
                page.screenshot(path=os.path.join(SHOTS, 'm1a-%s.png' % pg.split('?')[0].replace('/', '_').replace('.html', '')), full_page=True)
        # ---- engine flows on the fixture ----
        page.goto(BASE + 'tools/dev/engine-demo.html#toy'); page.wait_for_load_state('networkidle')
        ok(page.locator('.mk-tabs [data-tab=code]').count() == 1, tag + ' decktab inserted RECIPE CODE tab')
        order = page.eval_on_selector_all('.mk-tabs [data-tab]', 'els => els.sort((a,b)=>(+getComputedStyle(a).order)-(+getComputedStyle(b).order)).map(e=>e.dataset.tab)')
        ok(order == ['story', 'toy', 'code', 'field', 'log'], tag + ' tab order ' + str(order))
        ok(page.evaluate("document.querySelectorAll('[data-panel=code] .mk-rc-locked').length") == 2, tag + ' f1 cards encrypted before done')
        page.evaluate("MK.markDone(1,'f1')")
        ok(page.evaluate("document.querySelectorAll('[data-panel=code] .mk-rc-locked').length") == 0, tag + ' cards decrypt live on lessonDone')
        ok(page.evaluate("MKDeck.audit().length") == 0, tag + ' badge audit clean')
        ok('VECTOR' not in page.evaluate("MKDeck.badges(MKDeck.byId('fx-moles')).join()"), tag + ' no VECTOR on scalar card')  # v1: STACK LINK badge may appear
        ok('VECTOR' in page.evaluate("MKDeck.badges(MKDeck.byId('fx-dipole')).join()"), tag + ' VECTOR on dipole card')
        ok(page.evaluate("MKDeck.audit([{id:'bad',ch:1,sub:1,title:'Enthalpy change',plain:'energy',dir:true}]).length") > 0, tag + ' audit catches VECTOR on scalar')
        page.evaluate("MK.setScMode('deep')"); page.wait_for_timeout(50)
        ok(page.locator('[data-panel=code] .mk-symkey').count() >= 1, tag + ' DEEP CODE shows SYMBOL KEY')
        ok(page.evaluate("localStorage.getItem('mk.scmode')") == 'deep', tag + ' scmode saved')
        page.evaluate("location.hash='code'"); page.wait_for_timeout(50)
        page.locator('[data-panel=code] .mk-sym').first.click()
        ok('amount of substance' in page.inner_text('[data-panel=code] .mk-sym-out'), tag + ' symbol tap explains')
        page.locator('[data-panel=code] .mk-tool-btn').first.click()
        ok(page.locator('.mk-tool').count() == 1, tag + ' math tool pop-up opens')
        page.locator('.mk-tool .mk-x').click()
        ok(page.evaluate("document.querySelectorAll('.katex').length") > 5 and page.locator('.katex-error').count() == 0, tag + ' KaTeX + mhchem rendered')
        ok(page.evaluate("document.fonts.check('1em KaTeX_Main')"), tag + ' KaTeX font loaded')
        # vault open card + return
        page.goto(BASE + 'deck/index.html?from=ch1f1'); page.wait_for_load_state('networkidle')
        ok('Back to I.1' in page.inner_text('[data-return]'), tag + ' ?from=ch1f1 return label')
        # ride
        page.goto(BASE + 'tools/dev/engine-demo.html'); page.wait_for_load_state('networkidle')
        fmts = set()
        for seed in range(1, 9):
            page.evaluate('() => { MK_RIDE_TEST.start(1, %d); }' % seed); page.wait_for_selector('.mk-splash'); page.keyboard.press('Space')
            page.wait_for_selector('.mk-q')
            for q in range(5):
                fmts.add(page.evaluate('MK_RIDE_TEST.current().fmt'))
                page.evaluate('MK_RIDE_TEST.solve()'); page.wait_for_timeout(30)
                ok(page.locator('.mk-ok').count() == 1, '%s ride seed %d q%d solve gives clean credit (%s)' % (tag, seed, q, page.evaluate('MK_RIDE_TEST.current().fmt')))
                page.evaluate('MK_RIDE_TEST.next()')
            ok(page.locator('.mk-verdict.mk-pass').count() == 1, tag + ' ride passes on all-correct')
            if len(fmts) == 6: break
        ok(len(fmts) == 6, tag + ' all six formats exercised: ' + str(sorted(fmts)))
        ok(page.evaluate("MK.ride(1).t1.passed") == 1, tag + ' ride result saved')
        page.evaluate('() => { MK_RIDE_TEST.start(1, 3); }'); page.wait_for_selector('.mk-splash'); page.click('.mk-splash-skip'); page.wait_for_selector('.mk-q')
        for q in range(5):
            page.evaluate('MK_RIDE_TEST.fail()'); page.wait_for_timeout(30)
            ok(page.locator('.mk-ok').count() == 0, tag + ' wrong answer not clean'); page.evaluate('MK_RIDE_TEST.next()')
        ok(page.locator('.mk-verdict.mk-pass').count() == 0, tag + ' ride fails on all-wrong')
        ok('heavy' not in page.inner_text('body').lower() or 'fixture flag' not in page.inner_text('body'), tag + ' heavy flag never shown')
        # splash skip by Escape and Enter
        for key in ['Escape', 'Enter']:
            page.evaluate('() => { MK_RIDE_TEST.start(1, 5); }'); page.wait_for_selector('.mk-splash'); page.keyboard.press(key)
            ok(page.locator('.mk-splash').count() == 0, tag + ' splash skips on ' + key)
        # plan drag reorder (real pointer drag)
        for seed in range(1, 40):
            page.evaluate('() => { MK_RIDE_TEST.start(1, %d); }' % seed); page.wait_for_selector('.mk-splash'); page.keyboard.press('Space'); page.wait_for_selector('.mk-q')
            if page.evaluate('MK_RIDE_TEST.current().fmt') == 'plan': break
        if page.evaluate('MK_RIDE_TEST.current().fmt') == 'plan':
            for i in range(3): page.locator('.mk-plan-pool .mk-chip').first.click()
            before = page.eval_on_selector_all('.mk-plan-t', 'els => els.map(e=>e.textContent)')
            g = page.locator('.mk-plan-item .mk-grip').nth(0).bounding_box(); t = page.locator('.mk-plan-item').nth(2).bounding_box()
            page.mouse.move(g['x'] + g['width'] / 2, g['y'] + g['height'] / 2); page.mouse.down(); page.mouse.move(g['x'] + 10, t['y'] + t['height'] - 4, steps=8); page.mouse.up(); page.wait_for_timeout(50)
            after = page.eval_on_selector_all('.mk-plan-t', 'els => els.map(e=>e.textContent)')
            ok(after == before[1:3] + before[0:1], '%s plan drag moves first step to the end (%s -> %s)' % (tag, before, after))
        ctx.close()
    # ---- modes (one viewport): Professor banner, --banner-h, SHOW ANSWERS + PLUG THEM IN, read-only ----
    ctx = br.new_context(viewport={'width': 1024, 'height': 768}, service_workers='block'); page = ctx.new_page(); errs = []
    page.on('pageerror', lambda e: errs.append(str(e)))
    page.add_init_script("sessionStorage.setItem('mk.mode','prof')")
    page.goto(BASE + 'tools/dev/engine-demo.html#toy'); page.wait_for_load_state('networkidle')
    ok(page.locator('.mk-banner:not([hidden])').count() == 1, 'prof banner visible')
    bh = page.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--banner-h')")
    ok(bh.strip() not in ('', '0px'), 'banner-h set: ' + bh)
    top = page.evaluate("document.querySelector('.mk-top').getBoundingClientRect().top"); page.mouse.wheel(0, 800); page.wait_for_timeout(100)
    top2 = page.evaluate("document.querySelector('.mk-top').getBoundingClientRect().top")
    ok(abs(top2 - float(bh.strip().replace('px', ''))) <= 1, 'sticky header docks under banner on scroll (%s vs %s)' % (top2, bh))
    ok(page.locator('.mk-show-answers:not([hidden])').count() == 1, 'SHOW ANSWERS on toy tab')
    page.click('.mk-show-answers'); page.click('[data-plug]'); page.wait_for_timeout(50)
    ok(page.inner_text('#toy-ok') == 'solved', 'PLUG THEM IN fills the toy')
    ok(page.evaluate("MK.markDone(1,'f2')") is False and page.evaluate("localStorage.getItem('mk.v1')") is None, 'read-only: no progress writes')
    ok(page.locator('[data-panel=code] .mk-rc-locked').count() == 0, 'prof opens all cards')
    page.goto(BASE + 'index.html?intro=on'); page.wait_for_load_state('networkidle')
    ok(page.locator('#mk-intro').count() == 0, 'prof skips intro')
    page.goto(BASE + 'admin/index.html'); page.wait_for_load_state('networkidle')
    ok(page.locator('#code').count() == 1, 'console opens in prof mode')
    # save code round trip
    rt = page.evaluate(r"(() => { const s={chapters:{1:{subs:{f1:{done:1,at:5}},toy:{f1:2},ft:{},ex:{},ride:{t1:{passed:1,best:4,perfect:0,runs:1}}}}}; const c=MKSave.encode(s); const d=MKSave.decode(c); const bad=(()=>{try{MKSave.decode(c.slice(0,-1)+(c.slice(-1)==='0'?'1':'0'));return 'no-throw'}catch(e){return 'threw'}})(); const m=MKSave.merge(s,{chapters:{1:{subs:{f2:{done:1,at:9}},toy:{f1:3}}}}); return JSON.stringify([/^MK1\.[A-Za-z0-9_-]+\.[0-9a-f]{6}$/.test(c), d.p.chapters[1].toy.f1, bad, m.chapters[1].toy.f1, !!m.chapters[1].subs.f2]); })()")
    ok(rt == '[true,2,"threw",3,true]', 'save code round trip + merge ' + rt)
    ok(not errs, 'mode pages no page errors ' + str(errs[:2]))
    ctx.close()
    # ---- demo magic link strips ?demo= ----
    ctx = br.new_context(viewport={'width': 1024, 'height': 768}, service_workers='block'); page = ctx.new_page()
    page.goto(BASE + 'index.html?demo=wrong-guess&intro=off'); page.wait_for_timeout(400)
    ok('demo=' not in page.url, 'magic link strips ?demo= (' + page.url + ')')
    page.click('#menuBtn'); ok(page.locator('[data-demo-toggle]').count() == 1, 'DEMO MODE button on hub')
    ctx.close()
    # ---- offline with the Service Worker ----
    ctx = br.new_context(viewport={'width': 1024, 'height': 768}); page = ctx.new_page()
    page.goto(BASE + 'index.html?intro=off'); page.wait_for_load_state('networkidle')
    page.evaluate("navigator.serviceWorker.ready.then(()=>true)"); page.wait_for_timeout(2500)
    page.reload(); page.wait_for_load_state('networkidle')
    ctx.set_offline(True)
    page.goto(BASE + 'tools/dev/engine-demo.html') if False else page.goto(BASE + 'deck/index.html'); page.wait_for_load_state('domcontentloaded'); page.wait_for_timeout(300)
    ok(page.locator('.mk-vault-tabs button').count() == 9, 'offline: vault page served from cache')
    ok(page.evaluate("typeof katex !== 'undefined' && typeof renderMathInElement === 'function'"), 'offline: KaTeX + auto-render from cache')
    html = page.evaluate("katex.renderToString('\\\\ce{2H2 + O2 -> 2H2O}', {throwOnError:false})")
    ok('katex-error' not in html and 'mhchem' not in html, 'offline: mhchem renders')
    page.goto(BASE + 'index.html'); ok(page.locator('#tiles .mk-tile').count() == 10, 'offline: hub from cache')
    ctx.close()
    br.close()
finally:
    srv.terminate()
report = 'M1A smoke: %d passed, %d failed' % (passes, len(fails))
open(os.path.join(ROOT, 'tools', 'test_m1a-report.txt'), 'w').write(report + '\n' + '\n'.join(fails) + '\n')
print(report); [print(' FAIL', f) for f in fails[:60]]
sys.exit(1 if fails else 0)
