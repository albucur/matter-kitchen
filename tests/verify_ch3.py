#!/usr/bin/env python3
"""Matter Kitchen · Batch III answer-key checks (SymPy). Called from tests/verify_answers.py, which owns the
PASS/FAIL lists; can also run alone:  python3 tests/verify_ch3.py
- Recomputes all numeric Acid Test III answers independently in SymPy over 200 seeds (values from the shipped JS via node).
- Checks item structure (formats, units, bug lines, plan steps, stances, tier pools, card references).
- Recomputes every Bench Run and Batch Test key in chapters/ch3/ch3-keys.js from the Pauling, bond-energy and model data.
- Checks balancing by atom counts (SymPy linear algebra), the Batch III RECIPE CODE cards and the 5 STOREROOM records and art files."""
import json, os, subprocess, math
import sympy as sp
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..')

def run(ok):
    D = json.loads(subprocess.check_output(['node', os.path.join(HERE, 'dump_ch3.js'), '200'], cwd=ROOT))
    EN = {k: sp.Rational(str(v)) for k, v in D['EN'].items() if v is not None}
    BE = D['BE']; M = D['METALS']; G = D['GLASS']
    R_ = lambda x: sp.Rational(str(x))
    def gcd(a, b): return math.gcd(int(a), int(b))
    def dx(a, b): return abs(EN[a] - EN[b])
    F = {
      'k1': lambda v: dx(v['a'], v['b']),
      'k2': lambda v: sp.Rational(v['qc'], gcd(v['qc'], v['qa'])),
      'k3': lambda v: sp.Rational(2, gcd(v['n'], 2)),
      'k4': lambda v: v['n'],
      'k5': lambda v: 2,
      'k7': lambda v: sp.Rational(v['c'], gcd(3, v['c'])),
      'f1': lambda v: v['m'][1],
      'f2': lambda v: {'CO₂': 0, 'H₂O': 2, 'CH₄': 0, 'NH₃': 1}[v['m'][0]],
      'f3': lambda v: 4,
      'f4': lambda v: M['bronze']['base'] + M['bronze']['k'] * v['p'],
      'f5': lambda v: dx(v['a'], v['b']),
      'f7': lambda v: 1,
      'f8': lambda v: dx('Na', 'Cl'),
      'r1': lambda v: BE['H-H'] + BE['Cl-Cl'] - 2 * BE['H-Cl'],
      'r2': lambda v: 2 * BE['H-H'] + BE['O=O'] - 4 * BE['O-H'],
      'r3': lambda v: 4 * BE['C-H'] + 2 * BE['O=O'] - (2 * BE['C=O'] + 4 * BE['O-H']),
      'r4': lambda v: G['silicaMelt'] - G['sodaDrop'] * v['s'] - G['limeDrop'] * v['l'],
      'r5': lambda v: G['silicaMelt'] - G['sodaDrop'] * 15 - G['limeDrop'] * 10,
      'r7': lambda v: R_(v['s']) - R_(str(G['limeGuard'])) * v['l'],
      'c1': lambda v: 2 * BE['C-C'] + 8 * BE['C-H'] + 5 * BE['O=O'],
      'c2': lambda v: 2 * BE['C-C'] + 8 * BE['C-H'] + 5 * BE['O=O'] - (6 * BE['C=O'] + 8 * BE['O-H']),
      'c4': lambda v: (sp.Rational(4) / sp.Rational('2.1')) / (sp.Rational(1) / sp.Rational('2.8')),
      'c6': lambda v: sp.Rational('1.78') - sp.Rational('1.7'),
    }
    ok(D['ch'] == 3, 'Batch III: Acid Test data is filed under chapter 3')
    items = {it['id']: it for it in D['items']}
    ok(len(items) == 30, 'Batch III: Acid Test has 30 items (got %d)' % len(items))
    pools = {t: [i for i in items.values() if i['tier'] == t] for t in (1, 2, 3, 4)}
    ok([len(pools[t]) for t in (1, 2, 3, 4)] == [8, 8, 8, 6], 'Batch III: tier pools 8/8/8/6')
    card_ids = {c['id'] for c in D['cards']}
    for iid, it in sorted(items.items()):
        if it['hasAns']:
            ok(iid in F, 'Batch III %s: has an independent formula' % iid)
            ok(it['unit'] in (it['units'] or []) and len(set(it['units'])) >= 3, 'Batch III %s: answer unit offered among at least 3 unit choices' % iid)
            ok((bool(it['cards']) or it['fmt'] != 'tools') and all(x in card_ids for x in (it['cards'] or [])), 'Batch III %s: names Recipe Cards that exist' % iid)
            bad, worst = 0, 0.0
            for r in it['runs']:
                truth = float(sp.N(F[iid](r['v']), 20)); a = r['a']
                rel = abs(truth - a) / max(abs(truth), 1e-300); worst = max(worst, rel)
                if not rel < 1e-9: bad += 1
            ok(bad == 0, 'Batch III %s: %d seeds match SymPy (worst rel err %.1e)' % (iid, len(it['runs']), worst))
        if it['fmt'] == 'bug': ok(0 <= it['bugLine'] < it['nLines'] and sum(it['why']) == 1, 'Batch III %s: bug line valid, exactly one right reason' % iid)
        if it['fmt'] == 'plan': ok(it['steps'] >= 4 and it['decoys'] >= 2, 'Batch III %s: plan has >= 4 steps and >= 2 decoys' % iid)
        if it['fmt'] == 'commit': ok(0 <= it['predict']['ans'] < it['predict']['n'], 'Batch III %s: commit prediction key valid' % iid)
        if it['fmt'] == 'argue':
            st = dict((s[0], s[1]) for s in it['stances'])
            ok(max(st.values()) == 1 and st.get('split') == 1 and st.get('goofy') == 0, 'Batch III %s: argue stances scored' % iid)
        ok('$' not in it['text'], 'Batch III %s: no $ delimiters' % iid)
    fmts = {}
    for it in items.values(): fmts[it['fmt']] = fmts.get(it['fmt'], 0) + 1
    ok('mc' not in fmts, 'Batch III: Acid Test has no multiple-choice items (%s)' % fmts)

    # ---------- Bench Run and Batch Test keys ----------
    K = D['keys']
    def eq(key, val, label): ok(abs(float(key) - float(val)) < 1e-9, 'Batch III key %s: %s matches %s' % (label, key, val))
    bt = K['bondtug']
    eq(bt['hh'], dx('H', 'H'), 'BOND TUG H–H Δχ'); eq(bt['hcl'], dx('H', 'Cl'), 'BOND TUG H–Cl Δχ')
    eq(bt['nacl'], dx('Na', 'Cl'), 'BOND TUG Na–Cl Δχ'); eq(bt['hf'], dx('H', 'F'), 'BOND TUG H–F Δχ')
    ok(bt['hh'] < D['CUT']['nonpolar'] < bt['hcl'] < D['CUT']['ionic'] < bt['nacl'], 'BOND TUG: H–H nonpolar, H–Cl polar, Na–Cl ionic by the cut-off guides')
    ok(D['EN']['Ar'] is None, 'BOND TUG: argon has no Pauling value (no bond)')
    rk = K['rank']
    pairs = [('H', 'H'), ('C', 'H'), ('H', 'Br'), ('H', 'Cl'), ('H', 'O'), ('Na', 'Cl')]
    ds = [dx(*p) for p in pairs]
    order = sorted(range(6), key=lambda i: ds[i])
    ok(['-'.join(pairs[i]) for i in order] == rk['order'], 'BATCH TEST Rank the Pulls: order %s' % rk['order'])
    ok([float(ds[i]) for i in order] == [float(x) for x in rk['d']], 'BATCH TEST Rank the Pulls: Δχ values %s' % rk['d'])
    gaps = [(ds[order[i + 1]] - ds[order[i]], i) for i in range(5)]
    g0, i0 = min(gaps, key=lambda t: t[0])
    ok(sorted([float(ds[order[i0]]), float(ds[order[i0 + 1]])]) == sorted(float(x) for x in rk['closest']), 'BATCH TEST Rank the Pulls: closest neighbours are H–Br and H–Cl (gap %.2f)' % float(g0))
    # charge balance by SymPy: smallest positive integers n_c, n_a with n_c q_c = n_a q_a
    def balance(qc, qa):
        L = sp.ilcm(qc, qa); return int(L // qc), int(L // qa)
    lat = K['lattice']
    ok(list(balance(2, 1)) == lat['mgcl2'] and list(balance(3, 2)) == lat['fe2o3'] and list(balance(2, 2)) == lat['caco3'] and list(balance(3, 2)) == lat['al2o3'], 'LATTICE BENCH / LABEL THE JARS: formula units by charge balance MgCl2, Fe2O3, CaCO3, Al2O3')
    ok(K['jars']['formulas'] == ['MgCl2', 'Fe2O3', 'CaCO3', 'Al2O3'], 'BATCH TEST Label the Jars: formulas')
    mt = K['metal']; br = M['bronze']; stl = M['steel']
    eq(mt['copperSlip'], M['copper']['base'], 'METAL PRESS copper slip resistance')
    eq(mt['bronze5'], br['base'] + br['k'] * 5, 'METAL PRESS bronze 5% tin'); ok(mt['bronze5'] >= 150, 'METAL PRESS bronze 5% holds a force of 150')
    eq(mt['bronze4'], br['base'] + br['k'] * 4, 'METAL PRESS bronze 4% tin')
    eq(mt['bronze4cond'], br['cond'] - R_(str(br['ck'])) * 4, 'METAL PRESS bronze 4% conductivity')
    ok(mt['bronze4'] >= 120 and mt['bronze4cond'] > 80, 'METAL PRESS: bronze 4% resists 120 and conducts above 80')
    eq(mt['steel1'], stl['base'] + stl['k'] * 1, 'METAL PRESS steel 1% carbon'); ok(mt['steel1'] >= 250, 'METAL PRESS steel 1% holds 250')
    gl = K['glass']
    melt = lambda s, l: G['silicaMelt'] - G['sodaDrop'] * s - G['limeDrop'] * l
    eq(gl['pure'], melt(0, 0), 'FLUX FURNACE pure silica'); ok(gl['pure'] > 1400, 'FLUX FURNACE pure sand is above the 1400 °C furnace limit')
    eq(gl['soda15lime10'], melt(15, 10), 'FLUX FURNACE soda 15 lime 10'); ok(melt(15, 10) < gl['limit4'] and 15 - 0.5 * 10 <= G['solubleAbove'], 'FLUX FURNACE 15/10 melts below 1100 and resists water')
    eq(gl['soda17lime12'], melt(17, 12), 'FLUX FURNACE soda 17 lime 12'); ok(melt(17, 12) < gl['limit5'], 'FLUX FURNACE 17/12 melts below 1000')
    eq(gl['soda16lime10'], melt(16, 10), 'BATCH TEST Furnace Order 16/10'); ok(melt(16, 10) < gl['testLimit'], 'BATCH TEST Furnace Order 16/10 below 1050')
    lw = K['lewis']; V = D['VAL']
    for mol, comp in {'HCl': {'H': 1, 'Cl': 1}, 'H2O': {'H': 2, 'O': 1}, 'CO2': {'C': 1, 'O': 2}, 'CH4': {'C': 1, 'H': 4}, 'H2': {'H': 2}}.items():
        eq(lw[mol], sum(V[e] * n for e, n in comp.items()), 'FLUX FURNACE Lewis valence electrons ' + mol)
    # balancing: null space of the atom matrix gives the smallest whole-number coefficients
    def balanced(react, prod, coef):
        els = sorted({e for m in react + prod for e in m})
        A = sp.Matrix([[m.get(e, 0) for m in react] + [-m.get(e, 0) for m in prod] for e in els])
        ns = A.nullspace()
        if len(ns) != 1: return False
        v = ns[0]; v = v / min(abs(x) for x in v if x != 0)
        return [int(x) for x in v] == list(coef) and all(x > 0 for x in v)
    H, O, C, Cl = 'H', 'O', 'C', 'Cl'
    ok(balanced([{H: 2}, {Cl: 2}], [{H: 1, Cl: 1}], [1, 1, 2]), 'BOND LEDGER: H2 + Cl2 -> 2 HCl balanced (null space)')
    ok(balanced([{H: 2}, {O: 2}], [{H: 2, O: 1}], K['ledger']['waterCoef']), 'BOND LEDGER / FUEL AUDIT: 2 H2 + O2 -> 2 H2O')
    ok(balanced([{C: 1, H: 4}, {O: 2}], [{C: 1, O: 2}, {H: 2, O: 1}], [1, 2, 1, 2]), 'BOND LEDGER: CH4 + 2 O2 -> CO2 + 2 H2O')
    ok(balanced([{C: 3, H: 8}, {O: 2}], [{C: 1, O: 2}, {H: 2, O: 1}], K['ledger']['propaneCoef']), 'BOND LEDGER / FUEL AUDIT: C3H8 + 5 O2 -> 3 CO2 + 4 H2O')
    ok(balanced([{'Na': 2, 'C': 1, O: 3}, {'Si': 1, O: 2}], [{'Na': 2, 'Si': 1, O: 3}, {C: 1, O: 2}], [1, 1, 1, 1]), 'BATCH TEST Furnace Order: flux equation balanced with 1, 1, 1, 1')
    L = K['ledger']
    calc = {
      'hcl': (BE['H-H'] + BE['Cl-Cl'], 2 * BE['H-Cl']),
      'water': (2 * BE['H-H'] + BE['O=O'], 4 * BE['O-H']),
      'methane': (4 * BE['C-H'] + 2 * BE['O=O'], 2 * BE['C=O'] + 4 * BE['O-H']),
      'propane': (2 * BE['C-C'] + 8 * BE['C-H'] + 5 * BE['O=O'], 6 * BE['C=O'] + 8 * BE['O-H']),
    }
    for k, (b, m) in calc.items():
        eq(L[k]['broken'], b, 'BOND LEDGER %s bonds broken' % k); eq(L[k]['made'], m, 'BOND LEDGER %s bonds made' % k)
        eq(L[k]['dH'], b - m, 'BOND LEDGER %s ΔH = broken − made' % k)
    ok(L['hcl']['dH'] == -183, 'BOND LEDGER: master plan value −183 kJ/mol for H2 + Cl2 -> 2 HCl')
    fu = K['fuel']
    h2g = -R_(str(L['water']['dH'])) / (2 * sp.Rational('2.016'))
    pg = -R_(str(L['propane']['dH'])) / sp.Rational('44.097')
    ok(abs(float(h2g) - fu['h2PerG']) <= 0.05 and abs(float(pg) - fu['propanePerG']) <= 0.05, 'BATCH TEST Fuel Audit: %.2f kJ/g hydrogen, %.2f kJ/g propane' % (float(h2g), float(pg)))
    ok(fu['winner'] == 1 and h2g > pg, 'BATCH TEST Fuel Audit: hydrogen gives more heat per gram')
    sk = K['stock']
    stock = {1: (70, 100, 1085), 2: (150, 80, 950), 3: (300, 18, 1450), 4: (40, 0, 1000), 5: (60, 0, 300)}
    ok(sorted(n for n, s in stock.items() if s[1] < 5) == sorted(sk['ladle']), 'BATCH TEST Pick the Stock: ladle handle')
    ok([n for n, s in stock.items() if s[1] > 70 and s[2] < 1000] == sk['fuse'], 'BATCH TEST Pick the Stock: fuse wire')
    ok([n for n, s in stock.items() if s[0] > 250] == sk['blade'], 'BATCH TEST Pick the Stock: blade')

    # ---------- cards and records ----------
    ch3 = [x for x in D['cards'] if x['ch'] == 3]
    ok(len(ch3) >= 10 and all(any(x['sub'] == k for x in ch3) for k in range(1, 6)), 'Batch III: RECIPE CODE cards cover all five Bench Files (got %d)' % len(ch3))
    ok(all(x.get('plain') and x.get('lite') for x in ch3), 'Batch III: every card has LITE text and LITE code')
    rec = D['records']; rows = [r for r in rec['list'] if r[0] == 3]
    ok(len(rows) == 5, 'STOREROOM has 5 Batch III records (got %d)' % len(rows))
    ok(sorted(r[2] for r in rows) == sorted(['The cube in the margin', 'Two Nobels and a wrong helix', 'Glass discovered on a beach?', 'No salt molecules?', 'The cake in the battery jar']), 'STOREROOM Batch III titles match the master plan')
    ok(all(r[4] in rec['recs'] and len(rec['recs'][r[4]]['panels']) == 2 for r in rows), 'Batch III: every record has its 2 panels')
    files = [rec['recs'][r[4]]['thumb'] for r in rows] + [p['img'] for r in rows for p in rec['recs'][r[4]]['panels'] if p.get('img')]
    ok(all(os.path.exists(os.path.join(ROOT, 'archive', f)) for f in files), 'Batch III: every record thumbnail and panel image exists')
    ok('Pyrex' not in json.dumps([rec['recs'][r[4]] for r in rows]), 'Batch III records: no brand names')
    art = ['opener', 'closer', 'banner'] + ['thumb-iii%d' % i for i in range(1, 6)] + ['thumb-acid']
    ok(all(any(os.path.exists(os.path.join(ROOT, 'assets/art/batch3', a + e)) for e in ('.webp', '.svg')) for a in art), 'Batch III: page art and thumbnail slots exist')
    ok(all(os.path.exists(os.path.join(ROOT, 'assets/art/ch3/f%d-p%d.svg' % (f, i))) for f in range(1, 6) for i in range(1, 11)), 'Batch III: all 50 story panels exist')

if __name__ == '__main__':
    L, Fl = [], []
    def ok(cond, msg): (L if cond else Fl).append(msg); print(('PASS ' if cond else 'FAIL ') + msg)
    run(ok); print('Batch III checks passed: %d · failed: %d' % (len(L), len(Fl)))
