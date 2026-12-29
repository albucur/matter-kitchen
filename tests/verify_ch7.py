#!/usr/bin/env python3
"""Matter Kitchen · Batch VII answer-key checks (SymPy). Called from tests/verify_answers.py."""
import json, os, re, subprocess
import sympy as sp

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..')

def run(ok):
    D = json.loads(subprocess.check_output(['node', os.path.join(HERE, 'dump_ch7.js'), '200'], cwd=ROOT))
    Q = lambda x, y=None: sp.Rational(str(x)) if y is None else sp.Rational(x, y)
    log10 = lambda x: sp.log(x, 10)
    N = lambda x: float(sp.N(x, 30))
    KW = sp.Rational(1, 10**14)
    K = D['keys']
    M = D['models']

    ok(abs(float(D['KW']) - N(KW)) < 1e-20, 'Batch VII: Kw is 1.0e-14')
    def eq(got, want, label, tol):
        ok(abs(float(got) - N(want)) <= tol, 'Batch VII %s: %s matches %.6g' % (label, got, N(want)))

    # 1. Dilution Ladder + Mild Enough (exact water term)
    h_sym = sp.Symbol('h', positive=True)
    h_hcl8 = sp.solve(sp.Eq(h_sym**2 - Q('1e-8') * h_sym - KW, 0), h_sym)[0]
    eq(M['strongHCl01']['ph'], -log10(Q('0.1')), 'strong HCl 0.1 M pH', 1e-6)
    eq(M['strongHCl8']['ph'], -log10(h_hcl8), 'strong HCl 1e-8 M exact water-term pH', 1e-4)
    eq(M['strongNaOH2']['ph'], 14 + log10(Q('0.01')), 'strong NaOH 0.01 M pH', 1e-6)
    eq(K['ladder']['soapDrop'], Q(10)**(12 - 9), 'soap [OH-] drop pH 12 -> 9', 1e-9)

    # 2. Lamp Jars + Four Jars (quadratic Ka)
    def ka_solve(ka_val, c_val):
        x = sp.Symbol('x', positive=True)
        return sp.solve(sp.Eq(x**2 + ka_val * x - ka_val * c_val, 0), x)[0]

    h_ac01 = ka_solve(Q('1.8e-5'), Q('0.1'))
    h_ac10 = ka_solve(Q('1.8e-5'), Q('1.0'))
    h_f001 = ka_solve(Q('1.8e-4'), Q('0.01'))
    eq(M['ac01']['ph'], -log10(h_ac01), '0.10 M ethanoic pH', 1e-4)
    eq(K['lamps']['ac01'], -log10(h_ac01), 'key 0.10 M ethanoic pH', 0.005)
    eq(K['lamps']['acPct01'], 100 * h_ac01 / Q('0.1'), 'key 0.10 M ethanoic % ionised', 0.01)
    eq(M['ac10']['ph'], -log10(h_ac10), '1.0 M ethanoic pH', 1e-4)
    eq(M['formic001']['ph'], -log10(h_f001), '0.01 M formic exact quadratic pH', 1e-4)
    eq(K['lamps']['kaNH4'], KW / Q('1.8e-5'), 'Ka(NH4+) = Kw/Kb', 1e-12)

    # 3. Buffer Bath + Infirmary Buffer (Henderson-Hasselbalch)
    eq(M['bufBlood0']['ph'], Q('6.10') + log10(Q('0.40') / Q('0.02')), 'blood 20:1 buffer pH', 1e-4)
    eq(K['buffer']['bloodPH'], Q('6.10') + log10(Q(20)), 'key blood pH', 0.005)
    eq(M['bufBlood1']['ph'], Q('6.10') + log10(Q('0.39') / Q('0.03')), 'blood buffer after +0.01 M acid', 1e-4)
    eq(K['buffer']['bloodAfter'], Q('6.10') + log10(Q('0.39') / Q('0.03')), 'key blood after insult', 0.005)
    eq(M['bufAc1']['ph'], Q('4.74') + log10(Q('0.16') / Q('0.24')), 'ethanoic buffer after +0.04 M acid', 1e-4)

    # 4. Titration Stand + Unknown Sour (exact charge balance)
    c_vin = Q('0.100') * Q('20.8') / Q('25.0')
    eq(K['titrate']['cVinegar'], c_vin, 'colony vinegar concentration', 1e-9)
    eq(K['titrate']['vHalf'], Q('20.8') / 2, 'half-equivalence volume', 1e-9)
    # Exact charge balance at equivalence for 0.0832 M ethanoic acid (25 mL) + 0.100 M NaOH (20.8 mL)
    Vt = Q('25.0') + Q('20.8')
    ca_eq = c_vin * Q('25.0') / Vt
    Ka_ac = Q('1.8e-5')
    # At equivalence: cb = ca_eq, so h + ca_eq = Kw/h + ca_eq * Ka/(h + Ka) => h - Kw/h + ca_eq * h/(h + Ka) = 0
    h_eq_num = sp.nsolve(h_sym - KW / h_sym + ca_eq * h_sym / (h_sym + Ka_ac), h_sym, 2e-9)
    eq(M['titEq']['ph'], -log10(h_eq_num), 'exact weak-acid equivalence pH', 0.01)
    eq(K['titrate']['eqPH'], -log10(h_eq_num), 'key weak-acid equivalence pH', 0.02)
    eq(M['titHalf']['ph'], -log10(Ka_ac), 'half-equivalence pH = pKa', 0.02)
    eq(M['titHClEq']['ph'], Q(7), 'strong acid + strong base equivalence pH', 0.01)

    # 5. Acid Test VII items (30 items across 4 tiers, SymPy recompute over 200 seeds)
    F = {
        'k1': lambda v: Q(v['n']),
        'k2': lambda v: 14 - Q(v['p']),
        'k3': lambda v: Q(10) ** Q(v['s']),
        'k4': lambda v: Q(v['d']),
        'k5': lambda v: Q(-1),
        'k6': lambda v: Q(7),
        'f1': lambda v: Q(v['c']) * Q(v['v']) / Q('0.1'),
        'f2': lambda v: 14 - Q(v['n']),
        'f3': lambda v: Q(10) ** (Q(v['a']) - Q(v['b'])),
        'f4': lambda v: -log10(Q(v['c'])),
        'f5': lambda v: 14 - Q(v['kaExp']),
        'f6': lambda v: 100 * Q(v['h']) / Q(v['c']),
        'r1': lambda v: -log10(ka_solve(Q('1.8e-5'), Q(v['c']))),
        'r2': lambda v: Q(v['pka']) + log10(Q(v['rat'])),
        'r3': lambda v: Q(10) ** (Q(v['target']) - Q(v['pka'])),
        'r4': lambda v: Q(v['cb']) * Q(v['vb']) / Q(v['va']),
        'r5': lambda v: Q(v['pka']),
        'r6': lambda v: Q('4.74') + log10((Q(v['a']) - Q(v['add'])) / (Q(v['ha']) + Q(v['add']))),
        'r7': lambda v: 2 * Q(v['g']),
        'r8': lambda v: -log10(ka_solve(Q('1.8e-4'), Q(v['c']))),
        'x6': lambda v: Q(9, 11) * Q(v['c']),
    }

    ok(len(D['items']) == 30, 'Batch VII Acid Test: 30 items (got %d)' % len(D['items']))
    card_ids = set(D['allCardIds'])
    fmts = set()
    for it in D['items']:
        iid = it['id']
        fmts.add(it['fmt'])
        ok(it['badFills'] == 0, 'Batch VII %s: zero unfilled placeholders over 200 seeds' % iid)
        ok('$$' not in it['text'] and not re.search(r'(?<!\\)\$', it['text']), 'Batch VII %s: no $ delimiters' % iid)
        for c in (it['cards'] or []):
            ok(c in card_ids, 'Batch VII %s: card %s exists' % (iid, c))
        if it['fmt'] == 'tools':
            ok(iid in F, 'Batch VII %s: SymPy formula registered' % iid)
            if iid in F:
                worst = 0.0
                for r in it['runs']:
                    want = N(F[iid](r['v']))
                    got = float(r['a'])
                    err = abs(got - want) / max(1.0, abs(want))
                    worst = max(worst, err)
                ok(worst <= 1e-4, 'Batch VII %s: 200 seeds match SymPy (worst rel err %.2e)' % (iid, worst))
        if it['fmt'] == 'bug':
            ok(0 <= it['bugLine'] < it['nLines'] and sum(it['why']) == 1, 'Batch VII %s: bug valid' % iid)
        if it['fmt'] == 'plan':
            ok(it['steps'] >= 4 and it['decoys'] >= 2, 'Batch VII %s: plan valid' % iid)
        if it['fmt'] == 'mc':
            ok(sorted(it['traps']) == [0, 1, 2, 3, 4] and sum(it['follow']) == 1, 'Batch VII %s: mc valid' % iid)
        if it['fmt'] == 'commit':
            ok(0 <= it['predict']['ans'] < it['predict']['n'], 'Batch VII %s: commit valid' % iid)
        if it['fmt'] == 'argue':
            ok(max(s[1] for s in it['stances']) == 1 and any(s[0] == 'split' and s[1] == 1 for s in it['stances']) and any(s[0] == 'goofy' and s[1] == 0 for s in it['stances']), 'Batch VII %s: argue valid' % iid)
    ok(len(fmts) == 6, 'Batch VII Acid Test: all 6 formats present (%s)' % sorted(fmts))
    for d in D['draws']:
        ok(d['pool'] >= d['need'], 'Batch VII tier %d: pool %d >= draw %d' % (d['tier'], d['pool'], d['need']))

    # 6. Cards, Storeroom records, and Art assets
    ok(len(D['cards']) == 10, 'Batch VII Recipe Code: 10 cards (got %d)' % len(D['cards']))
    ok(len(D['records']) == 5, 'Batch VII Storeroom: 5 records (got %d)' % len(D['records']))
    for rec in D['records']:
        for p in [rec['rec']['thumb']] + [x['img'] for x in rec['rec']['panels']]:
            fp = os.path.join(ROOT, p.replace('../', ''))
            ok(os.path.exists(fp), 'Batch VII Storeroom SVG exists: %s' % p)
    for f in range(1, 6):
        for p in range(1, 11):
            fp = os.path.join(ROOT, 'assets/art/ch7/f%d-p%d.svg' % (f, p))
            ok(os.path.exists(fp), 'Batch VII story SVG exists: f%d-p%d.svg' % (f, p))
    for name in ['banner.webp', 'opener.webp', 'closer.webp', 'thumb-acid.webp', 'thumb-vii1.webp', 'thumb-vii2.webp', 'thumb-vii3.webp', 'thumb-vii4.webp', 'thumb-vii5.webp']:
        ok(os.path.exists(os.path.join(ROOT, 'assets/art/batch7', name)), 'Batch VII painterly WebP exists: %s' % name)

if __name__ == '__main__':
    fails, passes = [], 0
    def _ok(c, m):
        global passes
        if c: passes += 1
        else: fails.append('FAIL: ' + m)
    run(_ok)
    print('Batch VII standalone: %d passed, %d failed' % (passes, len(fails)))
    for f in fails: print(f)
    raise SystemExit(1 if fails else 0)
