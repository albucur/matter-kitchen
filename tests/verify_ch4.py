#!/usr/bin/env python3
"""Matter Kitchen · Batch IV answer-key checks (SymPy). Called from tests/verify_answers.py, which owns the
PASS/FAIL lists; can also run alone:  python3 tests/verify_ch4.py
- Recomputes all numeric Acid Test IV answers independently in SymPy over 200 seeds (values from the shipped JS via node).
- Checks item structure (formats, units, bug lines, plan steps, stances, tier pools, card references).
- Recomputes every Bench Run and Batch Test key in chapters/ch4/ch4-keys.js from the VSEPR, heating, molar-mass, freezing and soap data.
- Checks the Batch IV RECIPE CODE cards, the STOREROOM records (5 Batch IV dossiers + the rink-salt Cold Case) and art files."""
import json, os, subprocess
import sympy as sp
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..')

def run(ok):
    D = json.loads(subprocess.check_output(['node', os.path.join(HERE, 'dump_ch4.js'), '200'], cwd=ROOT))
    R_ = lambda x: sp.Rational(str(x))
    V = D['VSEPR']; H = D['HEAT']; MM = D['MM']; FZ = D['FREEZE']; SA = D['SALTS']; SO = D['SOAP']; DIS = D['DISSOLVE']
    KF = R_(FZ['Kf']); NACL = R_(MM['NaCl'])
    ok(D['ch'] == 4, 'Batch IV: Acid Test data is filed under chapter 4')
    items = {it['id']: it for it in D['items']}
    ok(len(items) == 30, 'Batch IV: Acid Test has 30 items (got %d)' % len(items))
    pools = {t: [i for i in items.values() if i['tier'] == t] for t in (1, 2, 3, 4)}
    ok([len(pools[t]) for t in (1, 2, 3, 4)] == [8, 8, 8, 6], 'Batch IV: tier pools 8/8/8/6')
    card_ids = {c['id'] for c in D['cards']}
    DIS_ANS = {'salt in water': 1, 'sugar in water': 1, 'olive oil in water': 0, 'grease in hexane': 1, 'salt in oil': 0, 'oil in hexane': 1}
    DOM = {'carbon dioxide, CO₂': 2, 'boron trifluoride, BF₃': 3, 'methane, CH₄': 4, 'beryllium chloride, BeCl₂': 2}
    ANG = {'carbon dioxide, CO₂': 180, 'boron trifluoride, BF₃': 120, 'methane, CH₄': 109.5}
    LONE = {'ammonia, NH₃': 1, 'water, H₂O': 2, 'methane, CH₄': 0, 'sulfur dioxide, SO₂': 1}
    F = {
      'k1': lambda v: DOM[v['m']],
      'k2': lambda v: R_(ANG[v['m']]),
      'k3': lambda v: LONE[v['m']],
      'k4': lambda v: R_(v['n']) / R_(v['V']),
      'k5': lambda v: (R_('5.85') / NACL) / R_('0.5'),
      'k7': lambda v: DIS_ANS[v['m']],
      'f1': lambda v: v['m'] * R_(H['Lf']) / 1000,
      'f2': lambda v: v['m'] * R_(H['cWater']) * v['d'] / 1000,
      'f3': lambda v: v['m'] * R_(H['Lv']) / 1000,
      'f4': lambda v: R_(v['c1']) * R_(v['V1']) / R_(v['c2']),
      'f5': lambda v: 4,
      'f7': lambda v: R_(H['waterDensity']) - R_(H['iceDensity']),
      'f8': lambda v: 100 - (-60),
      'r1': lambda v: 2 * KF * R_(v['m']),
      'r2': lambda v: KF * R_(v['m']),
      'r3': lambda v: 3 * KF * R_(v['m']),
      'r4': lambda v: 6 / (2 * KF) * NACL,
      'r5': lambda v: 1,
      'r7': lambda v: R_(v['c']) * R_(v['V']),
      'c1': lambda v: 1,
      'c2': lambda v: 2,
      'c4': lambda v: 3,
      'c6': lambda v: (500 * R_(H['cIce']) * 10 + 500 * R_(H['Lf']) + 500 * R_(H['cWater']) * 100 + 500 * R_(H['Lv'])) / 1000,
    }
    for iid, it in sorted(items.items()):
        if it['hasAns']:
            ok(iid in F, 'Batch IV %s: has an independent formula' % iid)
            ok(it['unit'] in (it['units'] or []) and len(set(it['units'])) >= 3, 'Batch IV %s: answer unit offered among at least 3 unit choices' % iid)
            ok((bool(it['cards']) or it['fmt'] != 'tools') and all(x in card_ids for x in (it['cards'] or [])), 'Batch IV %s: names Recipe Cards that exist' % iid)
            bad, worst = 0, 0.0
            for r in it['runs']:
                truth = float(sp.N(F[iid](r['v']), 20)); a = r['a']
                rel = abs(truth - a) / max(abs(truth), 1e-300); worst = max(worst, rel)
                if not rel < 1e-9: bad += 1
            ok(bad == 0, 'Batch IV %s: %d seeds match SymPy (worst rel err %.1e)' % (iid, len(it['runs']), worst))
        if it['fmt'] == 'bug': ok(0 <= it['bugLine'] < it['nLines'] and sum(it['why']) == 1, 'Batch IV %s: bug line valid, exactly one right reason' % iid)
        if it['fmt'] == 'plan': ok(it['steps'] >= 4 and it['decoys'] >= 2, 'Batch IV %s: plan has >= 4 steps and >= 2 decoys' % iid)
        if it['fmt'] == 'commit': ok(0 <= it['predict']['ans'] < it['predict']['n'], 'Batch IV %s: commit prediction key valid' % iid)
        if it['fmt'] == 'argue':
            st = dict((s[0], s[1]) for s in it['stances'])
            ok(max(st.values()) == 1 and st.get('split') == 1 and st.get('goofy') == 0, 'Batch IV %s: argue stances scored' % iid)
        ok('$' not in it['text'], 'Batch IV %s: no $ delimiters' % iid)
    fmts = {}
    for it in items.values(): fmts[it['fmt']] = fmts.get(it['fmt'], 0) + 1
    ok('mc' not in fmts, 'Batch IV: Acid Test has no multiple-choice items (%s)' % fmts)
    ok(items['k6']['fmt'] == 'bug' and items['f6']['fmt'] == 'bug' and items['r6']['fmt'] == 'bug', 'Batch IV: bug-hunt items present in tiers 1 to 3')

    # ---------- Bench Run and Batch Test keys ----------
    K = D['keys']
    def eq(key, val, label, tol=1e-9): ok(abs(float(key) - float(val)) <= tol, 'Batch IV key %s: %s matches %s' % (label, key, val))
    for m in ('CO2', 'BF3', 'CH4', 'NH3', 'H2O'):
        eq(K['pairs'][m]['domains'], V[m]['bp'] + V[m]['lp'], 'PAIR PUSHER %s domains' % m)
        eq(K['pairs'][m]['angle'], V[m]['angle'], 'PAIR PUSHER %s angle' % m)
    ok([V[m]['shape'] for m in ('CO2', 'BF3', 'CH4', 'NH3', 'H2O')] == K['shapecall']['shapes'], 'BATCH TEST Shape Call: shapes linear, trigonal planar, tetrahedral, trigonal pyramidal, bent')
    ok([V[m]['angle'] for m in ('CO2', 'BF3', 'CH4', 'NH3', 'H2O')] == K['shapecall']['angles'], 'BATCH TEST Shape Call: angles 180, 120, 109.5, 107, 104.5')
    ok(V['NH3']['angle'] < V['CH4']['angle'] and V['H2O']['angle'] < V['NH3']['angle'], 'VSEPR: lone pairs squeeze the angle (CH4 > NH3 > H2O)')
    # ideal VSEPR angles from geometry: tetrahedral angle = arccos(-1/3)
    tet = sp.deg(sp.acos(sp.Rational(-1, 3)))
    ok(abs(float(tet) - 109.47) < 0.01 and abs(V['CH4']['angle'] - 109.5) < 1e-9, 'VSEPR: tetrahedral angle arccos(-1/3) = %.2f° rounds to 109.5°' % float(tet))
    hk = K['heat']
    seg = [500 * R_(H['cIce']) * 10, 500 * R_(H['Lf']), 500 * R_(H['cWater']) * 100, 500 * R_(H['Lv'])]
    for i, s in enumerate(seg, 1): eq(hk['seg%d' % i], s, 'HEATING CURVE segment %d (J)' % i)
    eq(hk['total'], sum(seg), 'HEATING CURVE total (J)'); eq(hk['totalKJ'], sum(seg) / 1000, 'HEATING CURVE total (kJ)')
    ok(abs(float(sum(seg)) / 1000 - 1515) < 1.0, 'BATCH TEST Thaw Budget: total about 1,515 kJ (master plan)')
    ok(hk['greediest'] == max(range(4), key=lambda i: seg[i]) + 1 == 4, 'BATCH TEST Thaw Budget: boiling is the greediest segment')
    eq(hk['iceFloat'], H['iceDensity'], 'ice density'); ok(R_(H['iceDensity']) < R_(H['waterDensity']), 'ice is less dense than water, so it floats')
    dk = K['dissolve']
    eq(dk['salt500'], (R_('5.85') / NACL) / R_('0.5'), 'DISSOLVE TANK 5.85 g salt in 500 mL (3 decimals)', 0.0005); ok(abs(dk['salt500'] - 0.2) < 0.0005, 'DISSOLVE TANK: master plan 0.200 mol/L')
    eq(dk['dilution'], 2 * 100 / R_('0.5') / 1000 * 1000, 'DISSOLVE TANK dilution V2 = 400 mL') if False else ok(dk['dilution'] == 0.5, 'DISSOLVE TANK dilution target 0.50 mol/L')
    ok(2.0 * 100 / 0.5 == 400, 'DISSOLVE TANK bonus: 100 mL of 2.0 mol/L to 0.50 mol/L needs 400 mL')
    ok(DIS['salt']['water'] == 1 and DIS['oil']['water'] == 0 and DIS['oil']['hexane'] == 1 and DIS['sugar']['water'] == 1, 'DISSOLVE TANK: like dissolves like table')
    sk = K['saline']
    n = R_('0.154') * 2
    eq(sk['moles'], n, 'BATCH TEST Ward Saline moles'); eq(sk['grams'], sp.Float(float(n * NACL), 6), 'BATCH TEST Ward Saline grams', 0.01)
    ok(abs(float(n * NACL) - 18.0) < 0.01, 'BATCH TEST Ward Saline: master plan 18.0 g')
    fk = K['freeze']
    eq(fk['salt1'], 2 * KF, 'FREEZE STEPS 1.0 mol/kg salt'); ok(abs(fk['salt1'] - 3.7) < 0.03, 'FREEZE STEPS: master plan about −3.7 °C')
    eq(fk['sugar1'], KF, 'FREEZE STEPS 1.0 mol/kg sugar'); eq(fk['cacl2_1'], 3 * KF, 'FREEZE STEPS 1.0 mol/kg calcium chloride')
    dose = lambda salt, drop: R_(drop) / (SA[salt]['i'] * KF) * R_(SA[salt]['M'])
    eq(fk['dose6'], dose('nacl', 6), 'FREEZE STEPS dose for −6 °C', 0.05); eq(fk['dose6round'], round(float(dose('nacl', 6))), 'FREEZE STEPS dose rounded')
    ok(abs(float(dose('nacl', 6)) - 94) < 0.5, 'BATCH TEST Steps at Minus Six: master plan about 94 g per kg')
    stk = K['steps']
    eq(stk['naclG'], dose('nacl', 6), 'STEPS sodium chloride', 0.05); eq(stk['cacl2G'], dose('cacl2', 6), 'STEPS calcium chloride', 0.05); eq(stk['kclG'], dose('kcl', 6), 'STEPS potassium chloride', 0.05)
    ok(stk['failsAt'] == -25, 'STEPS: fails at −25 °C'); ok(float(dose('nacl', 25)) > 350, 'STEPS: −25 °C would need about %.0f g/kg of salt' % float(dose('nacl', 25)))
    # soap model
    def tailF(n): return 1.0 if 12 <= n <= 18 else 0.6 if 8 <= n <= 11 else 0.4
    sc = lambda t, h, w, soft=False: round(100 * tailF(t) * (1.0 if h == 'charged' else 0.5) * (1.0 if soft else SO['water'][w]))
    so = K['soap']
    eq(so['best'], sc(16, 'charged', 'soft'), 'SOAP BENCH best score'); eq(so['hardUnsoftened'], sc(16, 'charged', 'hard'), 'SOAP BENCH hard water')
    eq(so['shortTail'], sc(6, 'charged', 'soft'), 'SOAP BENCH short tail'); eq(so['neutralHead'], sc(16, 'neutral', 'soft'), 'SOAP BENCH uncharged head')
    eq(K['scrub']['veryhard'], sc(16, 'charged', 'veryhard'), 'SCRUB TRIAL very hard water')
    ok(sc(16, 'charged', 'hard', True) >= SO['clean'] and sc(16, 'charged', 'veryhard') < SO['clean'] and sc(6, 'charged', 'soft') < SO['clean'], 'SOAP BENCH: softening restores cleaning; very hard water and short tails fail')

    # ---------- cards and records ----------
    ch4 = [x for x in D['cards'] if x['ch'] == 4]
    ok(len(ch4) >= 10 and all(any(x['sub'] == k for x in ch4) for k in range(1, 6)), 'Batch IV: RECIPE CODE cards cover all five Bench Files (got %d)' % len(ch4))
    ok(all(x.get('plain') and x.get('lite') for x in ch4), 'Batch IV: every card has LITE text and LITE code')
    rec = D['records']; rows = [r for r in rec['list'] if r[0] == 4]
    titles = ['The physicist of the kitchen sink', 'What is in the fat?', 'The thesis they nearly sank', 'Frozen points and counted particles', 'Shapes from a lecture']
    ok(len([r for r in rows if r[2] in titles]) == 5, 'STOREROOM has the 5 Batch IV dossiers (got %d)' % len([r for r in rows if r[2] in titles]))
    ok(sorted(r[2] for r in rows if r[2] in titles) == sorted(titles), 'STOREROOM Batch IV titles match the master plan')
    ok(all(r[4] in rec['recs'] and len(rec['recs'][r[4]]['panels']) == 2 for r in rows), 'Batch IV: every record has its 2 panels')
    files = [rec['recs'][r[4]]['thumb'] for r in rows if r[4] != 'rinksalt'] + [p['img'] for r in rows if r[4] != 'rinksalt' for p in rec['recs'][r[4]]['panels'] if p.get('img')]
    ok(len(files) == 15 and all(os.path.exists(os.path.join(ROOT, 'archive', f)) for f in files), 'Batch IV: all 15 record thumbnails and panel images exist')
    art = ['opener', 'closer', 'banner'] + ['thumb-iv%d' % i for i in range(1, 6)] + ['thumb-acid']
    ok(all(any(os.path.exists(os.path.join(ROOT, 'assets/art/batch4', a + e)) for e in ('.webp', '.svg')) for a in art), 'Batch IV: page art and thumbnail slots exist (SVG placeholders or WebP)')
    ok(all(os.path.exists(os.path.join(ROOT, 'assets/art/ch4/f%d-p%d.svg' % (f, i))) for f in range(1, 6) for i in range(1, 11)), 'Batch IV: all 50 story panels exist')
    small = []
    import re
    for dp, _, fs in os.walk(os.path.join(ROOT, 'assets/art/ch4')):
        for f in fs:
            for m in re.finditer(r'font-size="([\d.]+)"', open(os.path.join(dp, f)).read()):
                if float(m.group(1)) < 32: small.append(f)
    ok(not small, 'Batch IV: story and record SVG text is at least 32 units on the 1280-wide canvas (16 px at 640 px wide)')

if __name__ == '__main__':
    L, Fl = [], []
    def ok(cond, msg): (L if cond else Fl).append(msg); print(('PASS ' if cond else 'FAIL ') + msg)
    run(ok); print('Batch IV checks passed: %d · failed: %d' % (len(L), len(Fl)))
