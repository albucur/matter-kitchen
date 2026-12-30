#!/usr/bin/env python3
"""Batch VIII · Electron Traffic SymPy answer-key verification.
Called by tests/verify_answers.py (and runnable standalone)."""
import json, math, os, subprocess, sys
import sympy as sp

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..'))
Q = lambda x: sp.Rational(str(x))
F_CONST = sp.Integer(96485)

def run(ok):
    D = json.loads(subprocess.check_output(['node', os.path.join(HERE, 'dump_ch8.js'), '200'], cwd=ROOT))
    K = D['keys']
    M = D['model']

    def eq(got, want, label, tol=1e-6):
        diff = abs(float(got) - float(want))
        ok(diff <= tol, f'ch8 {label}: got={got}, want={float(want):.6g} (diff={diff:.2e})')

    # 1. Redox & ladder keys
    eq(K['redox']['feCuE'], 2, 'Fe+Cu2+ electrons', 1e-9)
    eq(K['redox']['fe3Cl'], 3, 'Fe(III) ox state', 1e-9)
    eq(K['ladder']['dE_ZnCu'], Q('0.34') - Q('-0.76'), 'dE Zn|Cu', 1e-9)
    eq(K['ladder']['dE_FeCu'], Q('0.34') - Q('-0.44'), 'dE Fe|Cu', 1e-9)
    eq(K['ladder']['dE_ZnAg'], Q('0.80') - Q('-0.76'), 'dE Zn|Ag', 1e-9)
    ok(M['FeCu']['reacts'] is True and M['CuFe']['reacts'] is False, 'ch8 displacement direction Fe/Cu')

    # 2. Galvanic cell & free energy
    e_zncu = Q('0.34') - Q('-0.76')
    dG_zncu = -(2 * F_CONST * e_zncu) / 1000
    eq(M['ZnCu']['eSingle'], e_zncu, 'model Zn|Cu E0', 1e-9)
    eq(M['ZnCu']['dG'], dG_zncu, 'model Zn|Cu dG', 1e-4)
    eq(K['pile']['dG_ZnCu'], dG_zncu, 'key Zn|Cu dG', 0.01)
    eq(M['ZnCu5']['vStack'], 5 * e_zncu, '5x Zn|Cu stack', 1e-9)
    eq(M['ZnCuOpen']['vStack'], 0, 'open salt bridge = 0 V', 1e-9)
    eq(M['ZnAg3']['vStack'], 3 * (Q('0.80') - Q('-0.76')), '3x Zn|Ag stack', 1e-9)

    # 3. Faraday electrolysis
    Q30 = Q('2.0') * 30 * 60
    ne30 = Q30 / F_CONST
    mCu30 = (Q30 * Q('63.546')) / (2 * F_CONST)
    t2g = (Q('2.00') * 2 * F_CONST) / (Q('63.546') * Q('2.0') * 60)
    eq(M['farCu30']['Q'], Q30, 'Faraday Q 2A 30min', 1e-9)
    eq(M['farCu30']['ne'], ne30, 'Faraday ne 3600C', 1e-6)
    eq(M['farCu30']['mass'], mCu30, 'Faraday Cu mass 30min', 1e-6)
    eq(K['plate']['cu30_g'], mCu30, 'key Cu mass 1.19 g', 0.01)
    eq(K['plate']['target2g_min'], t2g, 'key time for 2.00 g Cu', 0.05)

    # 4. Sacrificial zinc hull lifetime
    Q_1blk = (Q('1.5') * 1000 / Q('65.38')) * 2 * F_CONST
    d1S = Q_1blk / (Q('0.30') * 86400)
    d2S = (2 * Q_1blk) / (Q('0.30') * 86400)
    d1C = Q_1blk / (Q('0.09') * 86400)
    eq(M['hull1S']['days'], d1S, 'hull 1 block scratched days', 1e-4)
    eq(M['hull2S']['days'], d2S, 'hull 2 blocks scratched days', 1e-4)
    eq(M['hull1C']['days'], d1C, 'hull 1 block intact paint days', 1e-4)
    eq(K['hull']['days1BlockScratch'], d1S, 'key 1 block scratched', 0.1)
    eq(K['hull']['days2BlockScratch'], d2S, 'key 2 blocks scratched', 0.1)
    eq(K['hull']['days1BlockClean'], d1C, 'key 1 block intact', 0.1)
    ok(M['hull2S']['steelSafe'] is True and M['hull1S']['steelSafe'] is False, 'ch8 180-day season threshold')

    # 5. Acid Test VIII items (30 items across 4 tiers, SymPy recompute over 200 seeds)
    F = {
        'k1': lambda v: Q(v['z']),
        'k2': lambda v: 2 * Q(v['n']),
        'k3': lambda v: 2 * Q(v['o']),
        'k4': lambda v: sp.Integer(0),
        'k5': lambda v: sp.Integer(3),
        'k6': lambda v: 2 * Q(v['k']),
        'f1': lambda v: Q(v['z']),
        'f2': lambda v: Q(v['ec']) - Q(v['ea']),
        'f3': lambda v: Q(v['e2']) - Q(v['e1']),
        'f4': lambda v: 6 * Q(v['m']),
        'f5': lambda v: Q('2.71') * Q(v['n']),
        'f6': lambda v: Q('1.23') - Q(v['e']),
        'r1': lambda v: Q('1.10') * Q(v['n']),
        'r2': lambda v: -(Q(v['n']) * F_CONST * Q(v['e'])) / 1000,
        'r3': lambda v: Q(v['I']) * Q(v['mins']) * 60,
        'r4': lambda v: (Q(v['I']) * Q(v['mins']) * 60 * Q('63.546')) / (2 * F_CONST),
        'r5': lambda v: (Q(v['I']) * Q(v['mins']) * 60 * Q('107.868')) / F_CONST,
        'r6': lambda v: (Q(v['m']) * 2 * F_CONST) / (Q('63.546') * Q(v['I']) * 60),
        'r7': lambda v: 2 * Q(v['o2']),
        'r8': lambda v: sp.ceiling(Q(v['target']) / Q(v['e'])),
        'x6': lambda v: ((Q(v['kg']) * 1000 / Q('65.38')) * 2 * F_CONST) / (Q(v['I']) * 86400),
    }

    items = D['items']
    ok(len(items) == 30, f'ch8 Acid Test VIII has 30 items (got {len(items)})')
    tiers = {t: sum(1 for it in items if it['tier'] == t) for t in (1, 2, 3, 4)}
    ok(tiers == {1: 8, 2: 8, 3: 8, 4: 6}, f'ch8 tier counts 8/8/8/6 (got {tiers})')

    for it in items:
        iid = it['id']
        if iid in F:
            bad = 0
            for s in it.get('samples', []):
                want = float(F[iid](s['v']))
                got = float(s['ans'])
                if abs(got - want) > 1e-6 * max(1.0, abs(want)):
                    bad += 1
            ok(bad == 0, f'ch8 ride {iid}: 200 seeds match SymPy (bad={bad})')

if __name__ == '__main__':
    fails = []
    def ok(cond, msg):
        print(('PASS ' if cond else 'FAIL ') + msg)
        if not cond: fails.append(msg)
    run(ok)
    sys.exit(1 if fails else 0)
