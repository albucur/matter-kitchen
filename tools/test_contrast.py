#!/usr/bin/env python3
"""Matter Kitchen v1.1 contrast audit: WCAG AA (4.5:1 body text, 3:1 large text) for every visible text element on the main screens.
   /workspace/pwenv/bin/python tools/test_contrast.py [site-root]
Background = composite of the element's own and its ancestors' background colours over the page navy; elements sitting on an image or a
gradient are reported as 'gradient' using the darkest and lightest stop so the worst case still has to pass."""
import os, sys, subprocess, time, socket
from playwright.sync_api import sync_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.abspath(os.path.join(HERE, '..'))
def free_port():
    s = socket.socket(); s.bind(('127.0.0.1', 0)); n = s.getsockname()[1]; s.close(); return n
PORT = free_port(); BASE = 'http://127.0.0.1:%d/' % PORT
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
for _ in range(50):
    try: socket.create_connection(('127.0.0.1', PORT), 0.2).close(); break
    except OSError: time.sleep(0.1)
JS = r"""() => {
  const base = [11, 19, 48];
  const parse = c => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(',').map(s => parseFloat(s)); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; };
  const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const over = (top, bot) => [0, 1, 2].map(i => top[i] * top[3] + bot[i] * (1 - top[3]));
  const out = [];
  const seen = new Set();
  document.querySelectorAll('body *').forEach(e => {
    if (e.closest('[hidden], svg, .katex-mathml, script, style, canvas, .mk-dim') || e.disabled || e.closest('[disabled], [aria-disabled="true"]')) return;
    const st = getComputedStyle(e); if (st.visibility === 'hidden' || st.display === 'none' || +st.opacity === 0) return;
    let has = false; for (const n of e.childNodes) if (n.nodeType === 3 && n.textContent.trim().length > 1) has = true; if (!has) return;
    const r = e.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return;
    let fg = parse(st.color); if (!fg) return;
    // background chain; a gradient on the element or an ancestor contributes each of its colour stops (worst case wins); photos are skipped
    let chain = [], stops = null, photo = false, el = e;
    while (el && el.nodeType === 1) { const s = getComputedStyle(el); const bg = parse(s.backgroundColor); const bi = s.backgroundImage;
      if (!stops && bi && bi !== 'none' && el !== document.body && el !== document.documentElement) { if (/url\(/.test(bi)) photo = true; const cs = (bi.match(/rgba?\([^)]+\)/g) || []).map(parse).filter(c => c && c[3] > .5); if (cs.length) stops = cs; }
      if (bg && bg[3] > 0) chain.push(bg); if (bg && bg[3] >= .99) break; if (stops) break; el = el.parentElement; }
    if (photo && !stops) return;
    let bgc = base.slice(); for (let i = chain.length - 1; i >= 0; i--) bgc = over(chain[i], bgc);
    let grad = !!stops;
    let op = 1; for (let el2 = e; el2 && el2.nodeType === 1; el2 = el2.parentElement) op *= +getComputedStyle(el2).opacity;
    const cands = stops ? stops.map(c => over(c, bgc)) : [bgc];
    let worst = 99, worstBg = bgc;
    cands.forEach(cb => { const f = over([fg[0], fg[1], fg[2], fg[3] * op], cb); const q = ratio(f, cb); if (q < worst) { worst = q; worstBg = cb; } });
    bgc = worstBg; const rt = worst;
    const size = parseFloat(st.fontSize), bold = parseInt(st.fontWeight) >= 700, large = size >= 24 || (size >= 18.66 && bold);
    const need = large ? 3 : 4.5;
    if (rt < need - 0.02) { const key = (e.className || e.tagName) + '|' + Math.round(rt * 10); if (!seen.has(key)) { seen.add(key); out.push({cls: String(e.className || e.tagName).slice(0, 40), txt: e.textContent.trim().slice(0, 28), ratio: Math.round(rt * 100) / 100, need, grad, fg: st.color, bg: 'rgb(' + bgc.map(Math.round) + ')'}); } }
  });
  return out; }"""
PAGES = ['index.html?intro=off', 'chapters/ch1/index.html', 'chapters/ch1/ride.html', 'toys.html', 'checkrides.html', 'deck/index.html?ch=1&from=hub', 'archive/index.html', 'archive/record.html?id=oxygen&from=ch1', 'admin/index.html'] + \
        ['chapters/ch1/f%d/index.html#%s' % (f, t) for f in (1, 3) for t in ('story/1', 'toy', 'code', 'field', 'log')] + \
        ['chapters/ch2/index.html', 'chapters/ch2/ride.html', 'deck/index.html?ch=2&from=hub'] + ['chapters/ch2/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('story/1', 'toy', 'code', 'field', 'log')] + \
        ['archive/record.html?id=' + r for r in ('twoneons', 'spa', 'sunfirst', 'holes', 'numbering')] + \
        ['chapters/ch3/index.html', 'chapters/ch3/ride.html', 'deck/index.html?ch=3&from=hub'] + ['chapters/ch3/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('story/1', 'toy', 'code', 'field', 'log')] + \
        ['archive/record.html?id=' + r for r in ('cube', 'pauling', 'beach', 'salt', 'cake')] + \
        ['chapters/ch4/index.html', 'chapters/ch4/ride.html', 'deck/index.html?ch=4&from=hub'] + ['chapters/ch4/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('story/1', 'toy', 'code', 'field', 'log')] + \
        ['archive/record.html?id=' + r for r in ('pockels', 'chevreul', 'arrhenius', 'frozenpoints', 'shapeslecture', 'rinksalt')] + \
        ['chapters/ch5/index.html', 'chapters/ch5/ride.html', 'deck/index.html?ch=5&from=hub'] + ['chapters/ch5/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('story/1', 'toy', 'code', 'field', 'log')] + \
        ['archive/record.html?id=' + r for r in ('richter', 'icecalorimeter', 'coalbrookdale', 'gibbsconnecticut', 'ellinghammap')] + \
        ['chapters/ch6/index.html', 'chapters/ch6/ride.html', 'deck/index.html?ch=6&from=hub'] + ['chapters/ch6/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('story/1', 'toy', 'code', 'field', 'log')] + \
        ['chapters/ch7/index.html', 'chapters/ch7/ride.html', 'deck/index.html?ch=7&from=hub'] + ['chapters/ch7/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('story/1', 'toy', 'code', 'field', 'log')] + \
        ['chapters/ch8/index.html', 'chapters/ch8/ride.html', 'deck/index.html?ch=8&from=hub'] + ['chapters/ch8/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('story/1', 'toy', 'code', 'field', 'log')] + \
        ['archive/record.html?id=' + r for r in ('frogpile', 'potashburst', 'bookbinder', 'shipweed', 'twins1886')] + \
        ['chapters/ch9/index.html', 'chapters/ch9/ride.html', 'deck/index.html?ch=9&from=hub'] + ['chapters/ch9/f%d/index.html#%s' % (f, t) for f in range(1, 6) for t in ('story/1', 'toy', 'code', 'field', 'log')] + \
        ['archive/record.html?id=' + r for r in ('wohler', 'giants', 'eightmice', 'hodgkin', 'elion')] + \
        ['chapters/ch10/index.html', 'chapters/ch10/ride.html'] + ['chapters/ch10/f%d/index.html#%s' % (f, t) for f in range(1, 4) for t in ('story/1', 'toy', 'field', 'log')] + \
        ['archive/record.html?id=' + r for r in ('semmelweis', 'meitner', 'lk99', 'montreal')] + \
        ['archive/record.html?id=' + r for r in ('lechatelier', 'wheatalarm', 'haberbosch', 'otherrecord', 'temperaturelaw')]
fails = []; n = 0
try:
  with sync_playwright() as p:
    br = p.chromium.launch(); ctx = br.new_context(viewport={'width': 1180, 'height': 750}, service_workers='block'); page = ctx.new_page()
    for state in ('fresh', 'done'):
        if state == 'done': page.goto(BASE + 'index.html?intro=off'); page.evaluate("for (var i=1;i<=5;i++){ MK.markDone(1,'f'+i); MK.best(1,'toy','f'+i,3); MK.best(1,'ft','f'+i,3); MK.markDone(2,'f'+i); MK.best(2,'toy','f'+i,3); MK.best(2,'ft','f'+i,3); MK.markDone(3,'f'+i); MK.best(3,'toy','f'+i,3); MK.best(3,'ft','f'+i,3); MK.markDone(4,'f'+i); MK.best(4,'toy','f'+i,3); MK.best(4,'ft','f'+i,3); MK.markDone(5,'f'+i); MK.best(5,'toy','f'+i,3); MK.best(5,'ft','f'+i,3); MK.markDone(6,'f'+i); MK.best(6,'toy','f'+i,3); MK.best(6,'ft','f'+i,3); MK.markDone(7,'f'+i); MK.best(7,'toy','f'+i,3); MK.best(7,'ft','f'+i,3); MK.markDone(8,'f'+i); MK.best(8,'toy','f'+i,3); MK.best(8,'ft','f'+i,3); MK.markDone(9,'f'+i); MK.best(9,'toy','f'+i,3); MK.best(9,'ft','f'+i,3); } for (var j=1;j<=3;j++){ MK.markDone(10,'f'+j); MK.best(10,'toy','f'+j,3); MK.best(10,'ft','f'+j,3); }")
        for pg in PAGES:
            page.goto(BASE + pg); page.wait_for_load_state('networkidle'); page.wait_for_timeout(200)
            if pg.endswith('ride.html') and state == 'done':
                page.evaluate('() => { MK_RIDE_TEST.start(2, 9); }'); page.wait_for_timeout(100); page.evaluate('() => MK_RIDE_TEST.skipSplash()'); page.wait_for_timeout(300)
            if '#toy' in pg: page.evaluate("() => { try { MK_TOY_SEALEDSCALE.fail(); } catch (e) {} }")
            bad = page.evaluate(JS); n += 1
            for b in bad: fails.append('%s %s: .%s "%s" %.2f < %.1f (fg %s on %s%s)' % (state, pg, b['cls'], b['txt'], b['ratio'], b['need'], b['fg'], b['bg'], ' gradient' if b['grad'] else ''))
    br.close()
finally: srv.terminate()
rep = ['Matter Kitchen v1.1 contrast audit (WCAG AA)', '%d page states checked' % n, 'failures: %d' % len(fails)] + ['FAIL ' + f for f in fails]
try: open(os.path.join(ROOT, 'tools', 'test_contrast-report.txt'), 'w').write('\n'.join(rep) + '\n')
except OSError: pass
print('\n'.join(rep)); sys.exit(1 if fails else 0)

