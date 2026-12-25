#!/usr/bin/env python3
"""Matter Kitchen · Batch VI answer-key checks (SymPy). Called from tests/verify_answers.py, which owns the
PASS/FAIL lists; can also run alone:  python3 tests/verify_ch6.py
- Recomputes every numeric Acid Test VI answer in SymPy over 200 seeds (values from the shipped JS via node).
- Checks item structure (formats, units, bug lines, plan steps, stances, tier pools, card references).
- Recomputes every Bench Run and Batch Test key in chapters/ch6/ch6-keys.js and the answers the pages check against.
- Checks the Batch VI RECIPE CODE cards, the STOREROOM records (5 records, 15 SVGs) and art files."""
import json, os, subprocess
import sympy as sp
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..')

def run(ok):
    D = json.loads(subprocess.check_output(['node', os.path.join(HERE, 'dump_ch6.js'), '200'], cwd=ROOT))
    Q = lambda x, y=None: sp.Rational(str(x)) if y is None else sp.Rational(x, y)
    ln = sp.log; ex = sp.exp
    N = lambda x: float(sp.N(x, 30))
    R = Q(D['R']); K = D['keys']
    ok(R == Q('8.314462618'), 'Batch VI: gas constant is the SI value')
    def eq(key, val, label, tol): ok(abs(float(key) - N(val)) <= tol, 'Batch VI key %s: %s matches %.6g' % (label, key, N(val)))

    # Collision Chamber
    c = D['COLL']; Ea = Q(c['Ea']); p = Q(c['p']); Z = Q(int(c['hits']))
    rel = lambda conc, T, area: Q(conc) * area * ex(-Ea / R * (Q(1) / T - Q(1, 300)))
    k = K['coll']
    eq(k['double'], rel(2, 300, 1), 'double concentration', 1e-9); eq(k['tenK'], rel(1, 310, 1), '300 to 310 K', 0.001)
    eq(k['hits300'], p * Z * ex(-Ea / (R * 300)), 'working hits per 10 billion', 0.01); eq(k['powder'], Q(1000 * 6, 600), 'powder surface factor', 1e-9)
    ok(N(rel(4, 320, 1)) >= 8, 'Bench Run M5: the hook setting reaches 8 times')

    # Find the Order
    m, n = sp.symbols('m n'); o = K['order']
    ms = sp.solve(sp.Eq(Q(2) ** m, Q('0.0120') / Q('0.0030')), m)[0]; ns = sp.solve(sp.Eq(Q(3) ** n, Q('0.0090') / Q('0.0030')), n)[0]
    ok(sp.simplify(ms - 2) == 0 and sp.simplify(ns - 1) == 0 and o['m'] == 2 and o['n'] == 1, 'Find the Order: m = 2, n = 1 from the runs')
    kk = Q('0.0030') / (Q('0.1') ** 2 * Q('0.1')); eq(o['k'], kk, 'k', 1e-9); eq(o['predict'], kk * Q('0.2') ** 2 * Q('0.2'), 'Run 4', 1e-9)

    # Hill, match, cold store
    ea2 = lambda ratio, a, b: R * ln(ratio) / (Q(1) / a - Q(1) / b)
    fac = lambda E, a, b: ex(Q(E) * 1000 / R * (Q(1) / a - Q(1) / b))
    h = K['hill']
    eq(h['ea10K'], ea2(2, 298, 308) / 1000, 'doubling hill', 0.05); eq(h['factor80'], fac(80, 298, 308), '80 kJ gain', 0.006)
    eq(h['slope60'], -60000 / R, 'slope', 1); eq(h['tMatch'], 1 / (Q(1, 298) - R * ln(1000) / 120000), 'match temperature', 0.1)
    eq(h['eaTriple'], ea2(3, 300, 320) / 1000, 'tripling hill', 0.01)
    ok(N(fac(120, 298, 348)) > 1000 > N(fac(120, 298, 347)), 'Bench Run M4: 348 K is the first whole kelvin past 1,000 times')
    cE = ea2(3, 285, 298); eq(K['cold']['Ea'], cE / 1000, 'Cold Store Ea', 0.01)
    eq(K['cold']['days'], 4 * ex(cE / R * (Q(1, 278) - Q(1, 298))), 'Cold Store cellar days', 0.01)

    # Catalysts
    speed = lambda E, lost=0: ex((100 - Q(E)) * 1000 / (R * 700)) * (1 - Q(lost))
    cat = K['cat']
    eq(cat['iron'], speed(50), 'iron speed-up', 2); eq(cat['poisoned'], speed(50, '0.9'), 'poisoned speed-up', 1)
    eq(cat['ea100x'], 100 - R * 700 * ln(100) / 1000, '100 times hill', 0.05); ok(cat['K'] == 1, 'catalyst leaves K unchanged')
    ok(N(speed(D['SURF']['iron']['Ea'], '0.3')) >= 1000 > N(speed(D['SURF']['nickel']['Ea'], '0.3')), 'Bench Run M5: only iron passes 1,000 times with 30% blocked')
    good = [s for s, t in D['TRIAL'].items() if N(speed(t['Ea'], t['lost'])) >= 500 and t['cost'] <= 10]
    ok(good == ['X'] and K['pick']['surface'] == 'X', 'Pick the Catalyst: only surface X passes (%s)' % good)
    eq(K['pick']['speed'], speed(52, '0.4'), 'surface X speed-up', 1)

    # Equilibrium
    x = sp.symbols('x', real=True)
    roots = [r for r in sp.solve(sp.Eq((2 * x) ** 2, 49 * (1 - x) ** 2), x) if 0 <= r <= 1]
    eq(K['tank']['ice'], 2 * roots[0], 'ICE [HI]', 0.001)
    h0 = sp.symbols('h0'); hs = sp.solve(sp.Eq(Q('1.8') ** 2, 49 * (h0 - Q('0.9')) * (1 - Q('0.9'))), h0)[0]
    eq(K['tank']['h0'], hs, 'starting H2 for 1.80 M HI', 0.001); ok(K['tank']['squeeze'] == 1, 'squeeze leaves HI moles unchanged')
    eq(K['tank']['calcite'], sp.sqrt(Q('3.4e-9')), 'calcite solubility', 1e-7)
    t = D['TANK']
    def tank(total, V, T):
        Kc = Q(t['K298']) * ex(-Q(t['dH']) / R * (Q(1) / T - Q(1, 298))); C = Q(total) / Q(V)
        y = (-Kc + sp.sqrt(Kc ** 2 + 8 * Kc * C)) / 4
        return N(y), N((C - y) / 2), N(Kc)
    base = tank('0.1', 1, 298); add = tank('0.15', 1, 298); sq = tank('0.1', '0.5', 298); hot = tank('0.1', 1, 350); less = tank('0.07', 1, 298)
    ok(add[0] > base[0] and add[0] / 0.15 < base[0] / 0.1, 'Tank: adding N2O4 makes more NO2 in total')
    ok(sq[0] / 2 < base[0] and sq[2] == base[2], 'Tank: squeezing lowers NO2 moles and leaves K')
    ok(hot[0] > base[0] and hot[2] > base[2], 'Tank: heating raises NO2 and K')
    ok(less[0] / 0.07 > base[0] / 0.1, 'Tank: removing gas shifts toward NO2')

    # Plant
    pl = D['PLANT']
    def plant(T, P, r):
        Kp = ex(-Q(pl['dH']) / (R * T) + Q(pl['dS']) / R); y = sp.symbols('y')
        a = N(sp.sqrt(Kp * 27 / 256) * P); ye = sp.nsolve(y - a * (1 - y) ** 2, y, (0, 1), solver='bisect')
        sp_ = ex(-Q(pl['Ea']) / R * (Q(1) / T - Q(1, 700))); ps = N(ye) * (1 - N(ex(-Q(pl['k700']) * sp_)))
        ov = ps / (1 - float(r) * (1 - ps)); fuel = 0.15 * P + 0.05 * (T - 600) + 2 * float(r) / (1 - float(r))
        return N(ye), ps, ov, fuel
    k = K['plant']
    eq(k['pass700'], 100 * plant(700, 200, 0)[1], 'per pass 700 K', 0.15); eq(k['eq800'], 100 * plant(800, 200, 0)[0], 'equilibrium 800 K', 0.15)
    eq(k['pass600'], 100 * plant(600, 200, 0)[1], 'per pass 600 K', 0.15); eq(k['overall95'], 100 * plant(700, 200, '0.95')[2], 'overall with recycle', 0.2)
    eq(k['dH4'], -92 * 2, 'heat for 4 mol NH3', 1e-9)
    ans = plant(700, 220, '0.90'); wr = plant(850, 300, 0)
    ok(100 * ans[2] >= 80 and ans[3] <= 60, 'Run the Plant: the keyed settings meet 80 t within fuel (%.1f t, %.1f)' % (100 * ans[2], ans[3]))
    ok(100 * wr[2] < 80, 'Run the Plant: the hook wrong setting fails')

    # ---------- Acid Test VI ----------
    items = {it['id']: it for it in D['items']}
    ok(len(items) == 30, 'Batch VI: Acid Test has 30 items (got %d)' % len(items))
    ok([len([i for i in items.values() if i['tier'] == t]) for t in (1, 2, 3, 4)] == [8, 8, 8, 6], 'Batch VI: tier pools 8/8/8/6')
    Rg = Q('8.314462618')
    F = {
      'k1': lambda v: v['f'], 'k2': lambda v: v['n'], 'k3': lambda v: 2 ** v['n'], 'k4': lambda v: -92, 'k5': lambda v: v['s'], 'k6': lambda v: (1 + 3) - 2,
      'f1': lambda v: sp.log(v['g'], 2), 'f2': lambda v: Q(v['r']) / (Q('0.1') ** 2 * Q('0.1')), 'f3': lambda v: ln(2) / Q(v['k']),
      'f4': lambda v: Q('1.4') ** 2 / Q('0.2') ** 2, 'f5': lambda v: Q(v['h']) ** 2 / (Q('0.5') ** 2), 'f8': lambda v: Q('0.010') / 2,
      'r1': lambda v: Rg * ln(2) / (Q(1, 298) - Q(1, 308)) / 1000, 'r2': lambda v: ex(75000 / Rg * (Q(1, 300) - Q(1, 320))), 'r3': lambda v: 9000 * Rg / 1000,
      'r4': lambda v: 2 * Q(7, 9) * Q(v['c']), 'r5': lambda v: sp.sqrt(Q('3.4e-9')) * 10 ** 5, 'r6': lambda v: Q('3.4e-9') / Q('1e-3') * 10 ** 6,
      'c2': lambda v: Q('0.25') / (1 - Q('0.95') * Q('0.75')) * 100, 'c3': lambda v: Q(34) / Q('17.03') * Q(3, 2) * Q('2.016'),
      'c4': lambda v: (Q('0.26') / (1 - Q('0.95') * Q('0.74')) - Q('0.08') / (1 - Q('0.95') * Q('0.92'))) * 100,
    }
    card_ids = {c['id'] for c in D['cards']}
    for iid, it in sorted(items.items()):
        if it['hasAns']:
            ok(iid in F, 'Batch VI %s: has an independent formula' % iid)
            ok(it['unit'] in (it['units'] or []) and len(set(it['units'])) >= 3, 'Batch VI %s: answer unit offered among at least 3 unit choices' % iid)
            ok((bool(it['cards']) or it['fmt'] != 'tools') and all(x in card_ids for x in (it['cards'] or [])), 'Batch VI %s: names Recipe Cards that exist' % iid)
            cache, bad = {}, 0
            for r in it['runs']:
                key = json.dumps(r['v'], sort_keys=True)
                if key not in cache: cache[key] = N(F[iid](r['v']))
                if not abs(cache[key] - r['a']) <= 1e-9 * max(abs(cache[key]), 1): bad += 1
            ok(bad == 0, 'Batch VI %s: %d seeds match SymPy' % (iid, len(it['runs'])))
        if it['fmt'] == 'bug': ok(0 <= it['bugLine'] < it['nLines'] and sum(it['why']) == 1, 'Batch VI %s: bug line valid, exactly one right reason' % iid)
        if it['fmt'] == 'plan': ok(it['steps'] >= 4 and it['decoys'] >= 2, 'Batch VI %s: plan has >= 4 steps and >= 2 decoys' % iid)
        if it['fmt'] == 'commit': ok(0 <= it['predict']['ans'] < it['predict']['n'], 'Batch VI %s: commit prediction key valid' % iid)
        if it['fmt'] == 'argue':
            st = dict((s[0], s[1]) for s in it['stances'])
            ok(max(st.values()) == 1 and st.get('split') == 1 and st.get('goofy') == 0, 'Batch VI %s: argue stances scored' % iid)
        ok('$' not in it['text'], 'Batch VI %s: no $ delimiters' % iid)
    ok(all(it['fmt'] != 'mc' for it in items.values()), 'Batch VI: Acid Test has no multiple-choice items')
    ok('catalyst increases the yield' in open(os.path.join(ROOT, 'chapters/ch6/ride-data.js')).read(), 'Batch VI: tier 4 takes apart the yield claim')

    # ---------- chapter data, cards, records, art ----------
    b = D['batch6']
    ok(b.get('built') is True and b.get('status') == 'open' and [l['title'] for l in b['lessons']] == ['Collisions', 'The Hill', 'A Shortcut Over the Hill', 'The Count Pushes Back', 'Bread From Air'], 'Batch VI is built with the master plan Bench File titles')
    ch6 = [c for c in D['cards'] if c['ch'] == 6]
    ok(len(ch6) == 11 and all(any(c['sub'] == s for c in ch6) for s in range(1, 6)), 'Batch VI: 11 RECIPE CODE cards cover all five Bench Files (got %d)' % len(ch6))
    ok(len({c['id'] for c in D['cards']}) == len(D['cards']), 'RECIPE CODE card ids are unique')
    rec = D['records']; rows = [r for r in rec['list'] if r[0] == 6]
    ok(sorted(r[2] for r in rows) == sorted(['The one who almost had it', 'The wheat alarm', 'Haber, then Bosch', 'The other record', 'The temperature law']), 'STOREROOM Batch VI titles match the master plan')
    files = [rec['recs'][r[4]]['thumb'] for r in rows] + [p['img'] for r in rows for p in rec['recs'][r[4]]['panels']]
    ok(len(files) == 15 and all(os.path.exists(os.path.join(ROOT, 'archive', f)) for f in files), 'Batch VI: all 15 record images exist')
    def webp_size(path):
        d = open(path, 'rb').read(64); tag = d[12:16]
        if tag == b'VP8 ': return (int.from_bytes(d[26:28], 'little') & 0x3FFF, int.from_bytes(d[28:30], 'little') & 0x3FFF)
        if tag == b'VP8L':
            v = int.from_bytes(d[21:25], 'little'); return ((v & 0x3FFF) + 1, ((v >> 14) & 0x3FFF) + 1)
        if tag == b'VP8X': return (int.from_bytes(d[24:27], 'little') + 1, int.from_bytes(d[27:30], 'little') + 1)
    for a in ['opener', 'closer', 'banner'] + ['thumb-vi%d' % i for i in range(1, 6)] + ['thumb-acid']:
        path = os.path.join(ROOT, 'assets/art/batch6', a + '.webp'); want = (960, 720) if a.startswith('thumb') else (1280, 720)
        ok(os.path.exists(path) and webp_size(path) == want, 'Batch VI slot %s WebP is %d x %d' % (a, want[0], want[1]))
    ok(all(os.path.exists(os.path.join(ROOT, 'assets/art/ch6/f%d-p%d.svg' % (f, i))) for f in range(1, 6) for i in range(1, 11)), 'Batch VI: all 50 story panels exist')
    bad = []
    for dp, _, fs in os.walk(os.path.join(ROOT, 'chapters/ch6')):
        for f in fs:
            s = open(os.path.join(dp, f), encoding='utf-8').read().lower()
            bad += [f + ':' + w for w in ('avram', 'checkride', 'cockpit') if w in s]
    ok(not bad, 'Batch VI: no hardcoded player name or banned carry-over words %s' % bad[:4])

if __name__ == '__main__':
    L, Fl = [], []
    def ok(cond, msg): (L if cond else Fl).append(msg); print(('PASS ' if cond else 'FAIL ') + msg)
    run(ok); print('Batch VI checks passed: %d · failed: %d' % (len(L), len(Fl)))
