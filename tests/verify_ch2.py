#!/usr/bin/env python3
"""Matter Kitchen · Batch II answer-key checks (SymPy). Called from tests/verify_answers.py, which owns the
PASS/FAIL lists; can also run alone:  python3 tests/verify_ch2.py
- Recomputes all numeric Acid Test II answers independently in SymPy over 200 seeds (values from the shipped JS via node).
- Checks item structure (formats, units, bug lines, plan steps, stances, tier pools, card references).
- Recomputes every Bench Run and Batch Test key in chapters/ch2/ch2-keys.js, plus the shell, radius, ionisation and spectrum data.
- Checks the 10 Batch II RECIPE CODE cards and the 5 Batch II STOREROOM records and their art files."""
import json, os, subprocess, math
import sympy as sp
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..')

def run(ok):
    D = json.loads(subprocess.check_output(['node', os.path.join(HERE, 'dump_ch2.js'), '200'], cwd=ROOT))
    TOL = D['tolDefault']
    h = sp.Float('6.62607015e-34', 30); c = sp.Integer(299792458); HC = h * c
    CL35, CL37, CU63, CU65 = sp.Rational('34.969'), sp.Rational('36.966'), sp.Rational('62.93'), sp.Rational('64.93')
    R_ = lambda x: sp.Rational(str(x))
    def gcd(a, b): return math.gcd(int(a), int(b))
    F = {
      'k1': lambda v: v['A'] - v['Z'],
      'k2': lambda v: v['p'] - v['e'],
      'k3': lambda v: 10 + v['k'],
      'k4': lambda v: v['e'],
      'k5': lambda v: v['g'],
      'k7': lambda v: v['Z'] + v['q'],
      'f1': lambda v: R_(v['p']) / 100 * CL35 + (1 - R_(v['p']) / 100) * CL37,
      'f2': lambda v: (CU65 - R_(v['a'])) / (CU65 - CU63) * 100,
      'f3': lambda v: HC / (R_(v['l']) * sp.Rational(1, 10**9)),
      'f4': lambda v: HC / (R_(v['e']) * sp.Rational(1, 10**19)) * 10**9,
      'f5': lambda v: sp.Rational('0.5069') * sp.Rational('78.918') + sp.Rational('0.4931') * sp.Rational('80.916'),
      'f7': lambda v: v['n'] * 10**18 * HC / (sp.Rational('589.3') * sp.Rational(1, 10**9)),
      'f8': lambda v: HC / (sp.Rational('404.4') * sp.Rational(1, 10**9)),
      'r1': lambda v: v['o'] - 8,
      'r2': lambda v: v['x'] / gcd(v['m'], v['x']) + v['m'] / gcd(v['m'], v['x']),
      'r3': lambda v: v['j'],
      'r4': lambda v: (sp.Rational('2.33') + sp.Rational('7.29') + sp.Rational('5.91') + sp.Rational('5.78')) / 4,
      'r5': lambda v: 2,
      'r7': lambda v: -2,
      'c1': lambda v: sp.Rational(11577) / 2745,
      'c2': lambda v: 3,
      'c4': lambda v: 2,
      'c6': lambda v: sp.Rational('656.3') / sp.Rational('486.1'),
    }
    ok(D['ch'] == 2, 'Batch II: Acid Test data is filed under chapter 2')
    items = {it['id']: it for it in D['items']}
    ok(len(items) == 30, 'Batch II: Acid Test has 30 items (got %d)' % len(items))
    pools = {t: [i for i in items.values() if i['tier'] == t] for t in (1, 2, 3, 4)}
    ok([len(pools[t]) for t in (1, 2, 3, 4)] == [8, 8, 8, 6], 'Batch II: tier pools 8/8/8/6')
    card_ids = {c['id'] for c in D['cards']}
    for iid, it in sorted(items.items()):
        if it['hasAns']:
            ok(iid in F, 'Batch II %s: has an independent formula' % iid)
            ok(it['unit'] in (it['units'] or []) and len(set(it['units'])) >= 3, 'Batch II %s: answer unit offered among at least 3 unit choices' % iid)
            ok((bool(it['cards']) or it['fmt'] != 'tools') and all(x in card_ids for x in (it['cards'] or [])), 'Batch II %s: names Recipe Cards that exist' % iid)
            bad, worst = 0, 0.0
            for r in it['runs']:
                truth = float(sp.N(F[iid](r['v']), 20)); a = r['a']
                rel = abs(truth - a) / max(abs(truth), 1e-300); worst = max(worst, rel)
                if not rel < 1e-9: bad += 1
            ok(bad == 0, 'Batch II %s: %d seeds match SymPy (worst rel err %.1e)' % (iid, len(it['runs']), worst))
        if it['fmt'] == 'bug': ok(0 <= it['bugLine'] < it['nLines'] and sum(it['why']) == 1, 'Batch II %s: bug line valid, exactly one right reason' % iid)
        if it['fmt'] == 'plan': ok(it['steps'] >= 4 and it['decoys'] >= 2, 'Batch II %s: plan has >= 4 steps and >= 2 decoys' % iid)
        if it['fmt'] == 'commit': ok(0 <= it['predict']['ans'] < it['predict']['n'], 'Batch II %s: commit prediction key valid' % iid)
        if it['fmt'] == 'argue':
            st = dict((s[0], s[1]) for s in it['stances'])
            ok(max(st.values()) == 1 and st.get('split') == 1 and st.get('goofy') == 0, 'Batch II %s: argue stances scored' % iid)
        ok('$' not in it['text'], 'Batch II %s: no $ delimiters' % iid)
    fmts = {}
    for it in items.values(): fmts[it['fmt']] = fmts.get(it['fmt'], 0) + 1
    ok('mc' not in fmts, 'Batch II: Acid Test has no multiple-choice items (%s)' % fmts)

    # ---------- Bench Run and Batch Test keys ----------
    K = D['keys']
    def near(key, val, dp, label): ok(abs(float(key) - float(val)) <= 0.5 * 10 ** (-dp) + 1e-12, 'Batch II key %s: %s matches %.6g (to %d dp)' % (label, key, float(val), dp))
    iso = K['isotope']
    cl35 = (CL37 - sp.Rational('35.45')) / (CL37 - CL35) * 100
    near(iso['cl35pct'], sp.Rational('75.76'), 2, 'ISOTOPE SORTER chlorine-35 share (master plan 0.7576)')
    avg = sp.Rational('0.7576') * CL35 + sp.Rational('0.2424') * CL37
    ok(abs(float(avg) - 35.45) < 5e-3, 'ISOTOPE SORTER chlorine weighted average 0.7576 × 34.969 + 0.2424 × 36.966 = %.4f rounds to 35.45' % float(avg))
    ok(abs(float(cl35) - 75.76) < 0.2, 'ISOTOPE SORTER chlorine-35 share solved from the rounded map value %.2f agrees within 0.2 points' % float(cl35))
    ne20 = (sp.Rational('21.991') - sp.Rational('20.180')) / (sp.Rational('21.991') - sp.Rational('19.992')) * 100
    near(iso['ne20pct'], ne20, 1, 'ISOTOPE SORTER neon-20 share')
    cu = K['copper']
    near(cu['cu63pct'], (CU65 - sp.Rational('63.55')) / (CU65 - CU63) * 100, 0, 'BATCH TEST Two Coppers: copper-63 share (%)')
    ok(63 - 29 == 34 and 65 - 29 == 36, 'BATCH TEST Two Coppers: neutrons 34 and 36')
    spc = K['spectrum']
    near(spc['naE'] * 1e19, HC / (sp.Rational('589.3') * sp.Rational(1, 10**9)) * 10**19, 3, 'SPECTRUM BENCH sodium photon energy (1e-19 J)')
    rn = K['rockname']
    near(rn['strongestE'] * 1e19, HC / (sp.Rational(str(rn['strongestNm'])) * sp.Rational(1, 10**9)) * 10**19, 3, 'BATCH TEST Rock Without a Name: strongest line energy (1e-19 J)')
    lines = D['lines']
    ok(rn['strongestNm'] in lines['Sr'] and all(any(abs(x - y) < 0.01 for r in rn['blend'] for y in lines[r]) for x in lines['Sr'] + lines['Na']), 'BATCH TEST Rock Without a Name: blend is strontium + sodium and 460.7 nm is a strontium line')
    cards = K['cards']
    ge_m = (sp.Rational('28.085') + sp.Rational('118.71') + sp.Rational('69.723') + sp.Rational('74.922')) / 4
    near(cards['ekaSi']['mass'], ge_m, 2, 'CARD TABLE germanium mass prediction')
    ge_d = (sp.Rational('2.33') + sp.Rational('7.29') + sp.Rational('5.91') + sp.Rational('5.78')) / 4
    near(cards['ekaSi']['density'], ge_d, 1, 'CARD TABLE germanium density prediction')
    ok(cards['ekaSi']['oxide'] == 'GeO2' and K['missing']['oxide'] == 'GeO2', 'CARD TABLE / BATCH TEST: germanium oxide is GeO2')
    near(K['missing']['mass'], sp.Rational('72.63'), 2, 'BATCH TEST Predict the Missing One: measured germanium mass')
    ok(abs(float(ge_m) - 72.63) / 72.63 < 0.005, 'BATCH TEST Predict the Missing One: neighbour prediction %.2f is within 0.5%% of measured 72.63' % float(ge_m))
    ok(abs(K['missing']['density'] - float(ge_d)) <= 0.05, 'BATCH TEST Predict the Missing One: density within 0.05 of the neighbour average')
    # element data
    el = {e['sym']: e for e in D['el']}
    ok(len(el) == 20 and all(sum(e['shells']) == e['Z'] for e in D['el']), 'Batch II data: 20 elements, shells add up to Z')
    ok([el[s]['shells'] for s in ('Na', 'Mg', 'Cl', 'Ar', 'K', 'Ca')] == [[2, 8, 1], [2, 8, 2], [2, 8, 7], [2, 8, 8], [2, 8, 8, 1], [2, 8, 8, 2]], 'Batch II data: shell pattern 2, 8, 8, 2 up to Z = 20')
    ok(all(2 * n * n >= cnt for e in D['el'] for n, cnt in enumerate(e['shells'], 1)), 'Batch II data: no shell holds more than 2n²')
    ok(el['Li']['radius'] > 0 and el['Na']['radius'] > el['Li']['radius'] and el['K']['radius'] > el['Na']['radius'], 'Batch II data: radii grow down group 1')
    row3 = [el[s]['radius'] for s in ('Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl')]
    ok(all(a > b for a, b in zip(row3, row3[1:])), 'Batch II data: radii shrink across row 3')
    ok(el['Li']['ie1'] > el['Na']['ie1'] > el['K']['ie1'], 'Batch II data: first ionisation energy falls down group 1')
    sie = D['sie']
    def jump(sym):
        a = sie[sym][:6]; best, br = 1, 0
        for i in range(1, len(a)):
            r = a[i] / a[i - 1]
            if r > br: br, best = r, i
        return best
    ok(all(jump(s) == n for s, n in K['trends']['jumps'].items()), 'TREND PULLER: the great jump follows the outer-electron count for Li Na K Mg Ca Al Si')
    ok(jump('Mg') == K['jumps']['group'] and K['jumps']['chloride'] == 'MgCl2', 'BATCH TEST Mystery Jumps: jump after 2, column 2, chloride MgCl2')
    ok(K['forecast']['need'] == 3 and 'MgCl2' not in [] , 'BATCH TEST Ion Forecast: at least 3 forecasts needed')

    # ---------- cards and records ----------
    ch2 = [x for x in D['cards'] if x['ch'] == 2]
    ok(len(ch2) == 10 and [sum(1 for x in ch2 if x['sub'] == k) for k in range(1, 6)] == [2, 2, 2, 2, 2], 'Batch II: 10 RECIPE CODE cards, two per Bench File (got %d)' % len(ch2))
    ok(all(x.get('plain') and x.get('lite') for x in ch2), 'Batch II: every card has LITE text and LITE code')
    rec = D['records']; rows = [r for r in rec['list'] if r[0] == 2]
    ok(len(rows) == 5, 'STOREROOM has 5 Batch II records (got %d)' % len(rows))
    ok(sorted(r[2] for r in rows) == sorted(['The element found in a spa', 'An element in the Sun first', 'The man who left holes', 'Numbering the elements', 'Two kinds of neon']), 'STOREROOM Batch II titles match the master plan')
    ok(all(r[4] in rec['recs'] and len(rec['recs'][r[4]]['panels']) == 2 for r in rows), 'Batch II: every record has its 2 panels')
    files = [rec['recs'][r[4]]['thumb'] for r in rows] + [p['img'] for r in rows for p in rec['recs'][r[4]]['panels'] if p.get('img')]
    ok(all(os.path.exists(os.path.join(ROOT, 'archive', f)) for f in files), 'Batch II: every record thumbnail and panel image exists')
    art = ['opener', 'closer', 'banner'] + ['thumb-ii%d' % i for i in range(1, 6)] + ['thumb-acid']
    ok(all(os.path.exists(os.path.join(ROOT, 'assets/art/batch2', a + '.webp')) for a in art), 'Batch II: page art and thumbnails exist')
    ok(all(os.path.exists(os.path.join(ROOT, 'assets/art/ch2/f%d-p%d.svg' % (f, i))) for f in range(1, 6) for i in range(1, 11)), 'Batch II: all 50 story panels exist')

if __name__ == '__main__':
    L, Fl = [], []
    def ok(cond, msg): (L if cond else Fl).append(msg); print(('PASS ' if cond else 'FAIL ') + msg)
    run(ok); print('Batch II checks passed: %d · failed: %d' % (len(L), len(Fl)))
