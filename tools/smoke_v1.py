import subprocess, sys, time, socket, os, json
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
PORT = 8741; BASE = 'http://127.0.0.1:%d/' % PORT
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
for _ in range(50):
    try: socket.create_connection(('127.0.0.1', PORT), 0.2).close(); break
    except OSError: time.sleep(0.1)
HOOK = {1: 'MK_TOY_SEALEDSCALE', 2: 'MK_TOY_STILLPAN', 3: 'MK_TOY_RATIOFORGE', 4: 'MK_TOY_MOLECOUNTER', 5: 'MK_TOY_BALLOONBENCH'}
FH = {1: 'MK_FIELD_LEDGER', 2: 'MK_FIELD_RATION', 3: 'MK_FIELD_GLAZE', 4: 'MK_FIELD_CARGO', 5: 'MK_FIELD_SIGNAL'}
os.makedirs(os.path.join(ROOT, 'tools/shots/v1'), exist_ok=True)
try:
  with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 1180, 'height': 820})
    page = ctx.new_page(); errs = []
    page.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    page.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
    for f in range(1, 6):
        page.goto(BASE + 'chapters/ch1/f%d/index.html#toy' % f); page.wait_for_timeout(400)
        ms = ['m1', 'm2', 'm3', 'm4']
        if not page.evaluate('() => !!window.%s' % HOOK[f]):
            print('f%d NO HOOK' % f, errs[-5:]); continue
        for m in ms:
            page.evaluate('id => window.%s.solve(id)' % HOOK[f], m); page.wait_for_timeout(50)
        st = page.evaluate('() => window.%s.state()' % HOOK[f])
        res = page.evaluate("() => { var r = document.getElementById('toy-result'); return r && !r.hidden ? r.innerText.slice(0, 60) : 'NO RESULT'; }")
        say = page.evaluate("() => document.querySelector('#toy .mk-say-box').innerText.slice(0, 120)")
        page.screenshot(path=os.path.join(ROOT, 'tools/shots/v1/smoke-f%d-toy.png' % f), full_page=True)
        page.goto(BASE + 'chapters/ch1/f%d/index.html#field' % f); page.wait_for_timeout(300)
        page.evaluate('() => window.%s.solve()' % FH[f]); page.wait_for_timeout(100)
        fr = page.evaluate("() => document.getElementById('field-result').innerText.slice(0, 60) + ' | ' + document.querySelector('#field .mk-say-box').innerText.slice(0, 100)")
        page.screenshot(path=os.path.join(ROOT, 'tools/shots/v1/smoke-f%d-field.png' % f), full_page=True)
        katex = page.evaluate("() => document.querySelectorAll('.katex-error').length")
        print('f%d' % f, json.dumps(st.get('done')), res, '||', say, '|| FIELD', fr, '|| katexerr', katex)
    for path in ['chapters/ch1/index.html', 'chapters/ch1/ride.html', 'chapters/ch1/f1/index.html#story', 'chapters/ch1/f1/index.html#log', 'chapters/ch1/f1/index.html#code', 'deck/index.html', 'archive/index.html', 'archive/record.html?id=oxygen', 'index.html']:
        page.goto(BASE + path); page.wait_for_timeout(500)
        page.screenshot(path=os.path.join(ROOT, 'tools/shots/v1/smoke-' + path.replace('/', '_').replace('#', '-').replace('?', '_') + '.png'), full_page=False)
        print(path, 'katexerr', page.evaluate("() => document.querySelectorAll('.katex-error').length"))
    print('ERRORS', len(errs)); [print(' ', e[:300]) for e in errs[:20]]
    b.close()
finally:
    srv.terminate()
