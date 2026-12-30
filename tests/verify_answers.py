#!/usr/bin/env python3
"""Matter Kitchen · Chapter I answer-key gate (plus Batch II checks from tests/verify_ch2.py). Exit 0 only if every check passes.
- Recomputes all 30 CASS ASKS answers independently in SymPy over 200 seeds (values from the shipped JS via node).
- Checks item structure (formats, units, tolerance, traps, bug lines, plan steps, stances, tier pools, heavy flags).
- Checks every Celsius / wrong-unit trap lands outside tolerance.
- Recomputes every toy and Batch Test key in chapters/ch1/ch1-keys.js.
- Balances every chemical equation used in Chapter I (SymPy nullspace).
- Checks the RECIPE CODE worked examples, the badge audit (no VECTOR in Ch I) and the 8 STOREROOM records.
Writes tests/verify_answers-report.txt and tests/answer-keys/ch1.json."""
import json, os, subprocess, sys, re
import sympy as sp
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..')
C = json.load(open(os.path.join(HERE, 'constants.json')))
AW = {k: sp.Rational(v) for k, v in C['AW'].items()}
NA, R, RL, MAIR, CL = (sp.Rational(C[k]) if 'e' not in C[k] else sp.Float(C[k], 30) for k in ('NA', 'R', 'R_L', 'M_air_kg', 'c'))
NA = sp.Rational(602214076) * sp.Integer(10) ** 15
CW, LV, ATM = sp.Rational(C['c_water']), sp.Rational(C['Lv_water']), sp.Rational(C['atm_Pa'])
def MM(formula):
    tot = 0
    for el, n in re.findall(r'([A-Z][a-z]?)(\d*)', formula): tot += AW[el] * (int(n) if n else 1)
    return tot
K0 = sp.Rational('273.15')
lines, fails = [], []
def ok(cond, msg):
    (lines if cond else fails).append(('PASS ' if cond else 'FAIL ') + msg)
    if not cond: lines.append('FAIL ' + msg)
def Rn(x): return sp.nsimplify(x, rational=True) if isinstance(x, float) else sp.Rational(x)

D = json.loads(subprocess.check_output(['node', os.path.join(HERE, 'dump_ch1.js'), '200'], cwd=ROOT))
TOL = D['tolDefault']

# ---------- independent answer formulas ----------
F = {
 'k1': lambda v: Rn(v['m']) / MM('H2O'),
 'k2': lambda v: Rn(v['m']) * MM('MgO') / AW['Mg'],
 'k3': lambda v: Rn(v['m']) / Rn(v['V']),
 'k4': lambda v: Rn(v['n']) * MM('NaCl'),
 'k6': lambda v: sp.Rational(3) / Rn(v['P']),
 'k8': lambda v: Rn(v['h']) * AW['O'] / MM('H2'),
 'f1': lambda v: Rn(v['m']) * MM('CO2') / AW['C'],
 'f2': lambda v: Rn(v['V']) * (Rn(v['T2']) + K0) / (27 + K0),
 'f4': lambda v: Rn(v['m']) / AW['Fe'] * sp.Rational(2, 4) * MM('Fe2O3'),
 'f5': lambda v: MM('CO2') / AW['He'],
 'f6': lambda v: Rn(v['m']) / MM('H2O') * NA,
 'f7': lambda v: Rn(v['V']) * (Rn(v['T2']) + K0) / (20 + K0),
 'r1': lambda v: sp.Min(Rn(v['h']) / MM('H2'), 2 * Rn(v['o']) / MM('O2')) * MM('H2O'),
 'r2': lambda v: Rn(v['V']) * ATM * MAIR / R * (1 / (Rn(v['To']) + K0) - 1 / (Rn(v['Ti']) + K0)),
 'r5': lambda v: Rn(v['m']) / MM('C6H10O5') * 6 * MM('CO2'),
 'r6': lambda v: Rn(v['m']) / AW['Cu'] / 2 * AW['O'],
 'r7': lambda v: Rn(v['m']) / (Rn(v['V']) / (RL * (25 + K0))),
 'r8': lambda v: Rn(v['V']) * 1000 * (CW * 85 + LV) / 10 ** 6,
 'c4': lambda v: Rn(v['E']) * 10 ** 6 / sp.Integer(299792458) ** 2 * 1000,
 'c6': lambda v: sp.sqrt(MM('N2') / AW['He']),
}
# traps that must fall OUTSIDE tolerance (wrong-model answers)
TRAPS = {
 'f2': lambda v: Rn(v['V']) * Rn(v['T2']) / 27,                       # Celsius used
 'f7': lambda v: Rn(v['V']) * Rn(v['T2']) / 20,                       # Celsius used
 'k2': lambda v: Rn(v['m']),                                          # forgot the oxygen
 'f1': lambda v: Rn(v['m']),                                          # mass of carbon only
 'f4': lambda v: Rn(v['m']) / AW['Fe'] * MM('Fe2O3'),                 # ignored the 2 : 1
 'r6': lambda v: Rn(v['m']) / AW['Cu'] * AW['O'],                     # black oxide instead of red
 'c6': lambda v: MM('N2') / AW['He'],                                 # forgot the square root
 'k8': lambda v: Rn(v['h']) * AW['O'] / AW['H'],                      # HO (Dalton's formula)
}
ANCHORS = {'k1': ({'m': 90}, '5.00'), 'k2': ({'m': 1.2}, '1.99'), 'k3': ({'m': 512.5, 'V': 500}, '1.025'), 'k4': ({'n': 0.25}, '14.6'), 'k6': ({'P': 1.5}, '2.0'), 'k8': ({'h': 3.0}, '23.8'),
  'f1': ({'m': 36}, '131.9'), 'f2': ({'V': 2.0, 'T2': 327}, '4.00'), 'f4': ({'m': 11.17}, '15.97'), 'f5': ({}, '11.0'), 'f6': ({'m': 1.0}, '3.34e22'), 'f7': ({'V': 4.0, 'T2': 40}, '4.27'),
  'r1': ({'h': 10, 'o': 64}, '72.06'), 'r2': ({'V': 20, 'To': 10, 'Ti': 90}, '5.49'), 'r5': ({'m': 81.07}, '132.0'), 'r6': ({'m': 15}, '1.89'), 'r7': ({'m': 1.31, 'V': 1.0}, '32.1'), 'r8': ({'V': 10}, '26.1'),
  'c4': ({'E': 2.8}, '3.1e-8'), 'c6': ({}, '2.65')}
items = {it['id']: it for it in D['items']}
ok(len(items) == 30, 'ride has 30 items (got %d)' % len(items))
pools = {t: [i for i in items.values() if i['tier'] == t] for t in (1, 2, 3, 4)}
ok([len(pools[t]) for t in (1, 2, 3, 4)] == [8, 8, 8, 6], 'tier pools 8/8/8/6')
for tc in D['tiers']: ok(len(pools[tc['tier']]) >= tc['draw'] * 1.6 - 1e-9 or tc['tier'] == 4, 'tier %d pool >= 1.6 x draw' % tc['tier'])
ok(D['tiers'][3].get('cloaked') is True, 'tier 4 is cloaked')
fmts = {}
for it in items.values(): fmts[it['fmt']] = fmts.get(it['fmt'], 0) + 1
ok(fmts == {'tools': 14, 'commit': 5, 'bug': 3, 'plan': 3, 'mc': 1, 'argue': 4}, 'format mix 14/5/3/3/1/4: %s' % fmts)
ok(sorted(i['id'] for i in items.values() if i['heavy']) == sorted(['f4', 'f6', 'r1', 'r2', 'r7', 'c4', 'c6']), 'heavy flags exactly f4 f6 r1 r2 r7 c4 c6')
ok(all(i['fmt'] == 'argue' or i['tier'] != 4 or i['id'] in ('c4', 'c6') for i in items.values()), 'argue only in tier 4')
numeric_by_tier = {t: sum(1 for i in pools[t] if i['hasAns']) for t in pools}
ok(numeric_by_tier == {1: 6, 2: 6, 3: 6, 4: 2}, 'numeric calibration 6/6/6/2: %s' % numeric_by_tier)
key_out = {}
for iid, it in sorted(items.items()):
    if it['hasAns']:
        ok(iid in F, iid + ': has an independent formula')
        ok(it['unit'] in (it['units'] or []), iid + ': answer unit offered in the unit list')
        ok(len(set(it['units'])) == len(it['units']) and len(it['units']) >= 3, iid + ': at least 3 distinct unit choices')
        tol = it['tol'] if it['tol'] is not None else TOL
        worst, bad = 0, 0
        for run in it['runs']:
            truth = sp.N(F[iid](run['v']), 20); a = run['a']
            rel = abs(float(truth) - a) / abs(float(truth))
            worst = max(worst, rel)
            if not (rel < 1e-9 and a == a and abs(a) < 1e30 and abs(a) > 1e-30): bad += 1
            if iid in TRAPS:
                tr = float(sp.N(TRAPS[iid](run['v'])))
                if abs(tr - float(truth)) / abs(float(truth)) <= tol: bad += 1
        ok(bad == 0, '%s: 200 seeds match SymPy (worst rel err %.1e) and every trap is outside ±%g%%' % (iid, worst, tol * 100))
        if iid in ANCHORS:
            v, want = ANCHORS[iid]; got = float(sp.N(F[iid](v)))
            ok(abs(got - float(want)) / float(want) <= 0.006, '%s: plan anchor %s reproduced (%.4g)' % (iid, want, got))
        key_out[iid] = {'unit': it['unit'], 'tol': tol, 'anchor': ANCHORS.get(iid, ({}, None))[1], 'sample': [{'vars': r['v'], 'answer': r['a']} for r in it['runs'][:5]]}
    if it['fmt'] == 'bug': ok(0 <= it['bugLine'] < it['nLines'] and sum(it['why']) == 1, iid + ': bug line valid, exactly one right reason')
    if it['fmt'] == 'plan': ok(it['steps'] >= 4 and it['decoys'] >= 2, iid + ': plan has >=4 steps and >=2 decoys')
    if it['fmt'] == 'mc': ok(sorted(it['traps']) == [0, 1, 2, 3, 4] and sum(it['follow']) == 1, iid + ': mc has one right answer plus the four trap types and a follow-up')
    if it['fmt'] == 'commit': ok(0 <= it['predict']['ans'] < it['predict']['n'], iid + ': commit prediction key valid')
    if it['fmt'] == 'argue': ok(max(s[1] for s in it['stances']) == 1 and any(s[0] == 'split' and s[1] == 1 for s in it['stances']) and any(s[0] == 'goofy' and s[1] == 0 for s in it['stances']), iid + ': argue best stance is split, goofy scores 0')
    if it['fmt'] == 'tools': ok(bool(it['cards']), iid + ': tools item names its cards')
    ok('$$' not in it['text'] and not re.search(r'(?<!\\)\$', it['text']), iid + ': no $ delimiters')
card_ids = {c['id'] for c in D['cards']}
for it in items.values():
    for cs in [it['cards'] or []] + (it['cardsAlt'] or []):
        ok(all(c in card_ids for c in cs), it['id'] + ': every named card exists')

for d in D['draws']: ok(d['ok'] == 200, 'tier %d: 200 seeded draws all full-size with no repeats (pool coverage %d)' % (d['tier'], d['covered']))
for f in D['fills']: ok(f['bad'] == 0, f['id'] + ': 200 seeds leave no unfilled {placeholder} and every generated value is finite')

# ---------- toy and Batch Test keys ----------
K = D['keys']
def near(key, val, dp, label):
    ok(abs(key - float(val)) <= 0.5 * 10 ** (-dp) + 1e-12, '%s: key %s matches %.6g (to %d dp)' % (label, key, float(val), dp))
s = K['sealed']
near(s['mgo'], sp.N(Rn(s['mg']) * MM('MgO') / AW['Mg']), 2, 'SEALED SCALE M1 MgO')
near(s['flaskOpen'], sp.N(Rn(s['flask']) + Rn(s['wool']) * 3 * AW['O'] / (2 * AW['Fe'])), 2, 'SEALED SCALE M2 open flask')
ok(abs(s['rust'] - float(sp.N(Rn(s['fe']) * MM('Fe2O3') / (2 * AW['Fe'])))) <= s['tol'], 'SEALED SCALE M3 rust %.2f within ±0.05 g of %.4f' % (s['rust'], float(sp.N(Rn(s['fe']) * MM('Fe2O3') / (2 * AW['Fe'])))))
st = K['still']
minwood = sp.N(Rn(st['m2']['water']) * Rn(st['mjPerL']) / (st['mjPerKgWood'] * Rn(st['toPot'])))
near(st['m2']['minWood'], minwood, 2, 'STILL & PAN minimum wood for M2')
ok(st['m2']['salt'] <= float(sp.N(Rn(st['m2']['water']) * Rn(st['saltPerL']))), 'STILL & PAN M2 salt target reachable at the minimum run')
ok(minwood <= st['m3']['wood'] <= st['m2']['wood'], 'STILL & PAN M3 wood cap between the minimum and the M2 cap')
ok(float(sp.N(Rn('0.12') * Rn('0.5') * Rn('7.5') * Rn('3.6') / Rn(st['mjPerL']))) >= st['m4']['water'], 'STILL & PAN M4 solar mission solvable (0.5 m², 7.5 h)')
fg = K['forge']
near(fg['m1']['s'], sp.N(Rn(fg['m1']['fe']) * AW['S'] / AW['Fe']), 2, 'RATIO FORGE M1 sulfur')
near(fg['m1']['product'], sp.N(Rn(fg['m1']['fe']) * (AW['Fe'] + AW['S']) / AW['Fe']), 2, 'RATIO FORGE M1 product')
near(fg['m2']['left'], sp.N(Rn(fg['m2']['fe']) - Rn(fg['m2']['s']) * AW['Fe'] / AW['S']), 2, 'RATIO FORGE M2 iron left')
near(fg['m3']['o'], sp.N(Rn(fg['m3']['h']) * AW['O'] / MM('H2')), 2, 'RATIO FORGE M3 oxygen')
near(fg['m3']['water'], sp.N(Rn(fg['m3']['h']) * MM('H2O') / MM('H2')), 2, 'RATIO FORGE M3 water')
near(fg['m3']['ratio'], sp.N(AW['O'] / MM('H2')), 2, 'RATIO FORGE water ratio')
near(fg['m4']['oBlack'], sp.N(Rn(fg['m4']['cu']) * AW['O'] / AW['Cu']), 2, 'RATIO FORGE M4 CuO oxygen')
near(fg['m4']['oRed'], sp.N(Rn(fg['m4']['cu']) * AW['O'] / (2 * AW['Cu'])), 2, 'RATIO FORGE M4 Cu2O oxygen')
mo = K['moles']
near(mo['m1']['fe'], sp.N(sp.Rational(1, 2) * AW['Fe']), 2, 'MOLE COUNTER M1 Fe')
near(mo['m2']['c'], sp.N(sp.Rational(1, 2) * AW['C']), 2, 'MOLE COUNTER M2 C')
near(mo['m2']['cu'], sp.N(sp.Rational(1, 2) * AW['Cu']), 2, 'MOLE COUNTER M2 Cu')
ok(abs(mo['m3']['nacl'] - float(sp.N(Rn(mo['m3']['units']) / NA * MM('NaCl')))) / mo['m3']['nacl'] <= mo['tol'], 'MOLE COUNTER M3 NaCl within 1%')
bb = K['balloon']
n1 = Rn(bb['vm25']) / (RL * (25 + K0))
ok(abs(float(n1) - 1) < 0.001, 'BALLOON BENCH 24.47 L at 25 °C is 1.000 mol (%.5f)' % float(n1))
for g in ('N2', 'O2', 'CO2'): near(bb['m1'][g], sp.N(n1 * MM(g)), 2, 'BALLOON BENCH M1 ' + g) if False else ok(abs(bb['m1'][g] - float(sp.N(n1 * MM(g)))) / bb['m1'][g] <= 0.002, 'BALLOON BENCH M1 %s %.2f g' % (g, bb['m1'][g]))
near(bb['m2']['v'], sp.N(sp.Rational(2) * 1 / Rn('2.5')), 2, 'BALLOON BENCH M2 Boyle')
near(bb['m3']['v'], sp.N(5 * (-5 + K0) / (25 + K0)), 2, 'BALLOON BENCH M3 Charles')
near(bb['m4']['lift'], sp.N(10 / (RL * (25 + K0)) * (MAIR * 1000 - AW['He'])), 1, 'BALLOON BENCH M4 lift')
ok(abs(5 * -5 / 25 - bb['m3']['v']) / bb['m3']['v'] > bb['tol'], 'BALLOON BENCH M3 Celsius trap outside tolerance')
lg = K['ledger']
near(lg['soda'], sp.N(Rn(lg['co2']) * MM('NaHCO3') / MM('CO2')), 1, 'LEAKY LEDGER baking soda')
ra = K['ration']
ok(ra['litres'] == ra['people'] * ra['perPerson'], 'SUNDOWN RATION 12 x 3.0 L = 36 L')
near(ra['mj'], sp.N(ra['litres'] * Rn('2.59')), 1, 'SUNDOWN RATION energy')
near(ra['wood'], sp.N(ra['litres'] * Rn('2.59') / Rn('3.75')), 1, 'SUNDOWN RATION minimum wood')
near(ra['saltKg'], sp.N(ra['litres'] / Rn('0.989') * 36 / 1000), 2, 'SUNDOWN RATION salt (36.4 L seawater x 36 g)')
pot_h = sp.Rational(2) * sp.Rational(7, 2)
ok(pot_h * ra['potKw'] * Rn('3.6') / Rn('2.59') >= ra['litres'] and pot_h * ra['potKw'] * Rn('3.6') / Rn('3.75') <= 30, 'SUNDOWN RATION 3-star solution (2 pots x 3.5 h, 30 kg) works')
gz = K['glaze']
near(gz['o'], sp.N(Rn(gz['cu']) * AW['O'] / AW['Cu']), 2, 'GLAZE LAB oxygen for 25.0 g Cu')
ok(abs(float(sp.N(100 * AW['Cu'] / MM('CuO'))) - 79.9) < 0.05 and abs(float(sp.N(200 * AW['Cu'] / MM('Cu2O'))) - 88.8) < 0.05, 'GLAZE LAB brief percentages 79.9% / 88.8%')
cg = K['cargo']
nfe = Rn(cg['cap']) / (AW['Fe'] + AW['C'])
near(cg['fe'], sp.N(nfe * AW['Fe']), 2, 'CARGO MANIFEST iron'); near(cg['c'], sp.N(nfe * AW['C']), 2, 'CARGO MANIFEST carbon')
near(cg['moRatio'], sp.N(AW['Fe'] / AW['C']), 2, 'CARGO MANIFEST Mo ratio')
sg = K['signal']
rin = Rn(sg['rhoOut']) * Rn('288.15') / (sg['tIn'] + K0)
near(sg['rhoIn'], sp.N(rin), 3, 'SIGNAL BALLOON inside density'); near(sg['liftPerM3'], sp.N(Rn(sg['rhoOut']) - rin), 3, 'SIGNAL BALLOON lift per m³')
near(sg['vMin'], sp.N(Rn(sg['load']) / (Rn(sg['rhoOut']) - rin)), 2, 'SIGNAL BALLOON minimum volume')

# ---------- equations ----------
EQ = ['2Mg + O2 -> 2MgO', '4Fe + 3O2 -> 2Fe2O3', 'C + O2 -> CO2', '2H2 + O2 -> 2H2O', 'Fe + S -> FeS', 'NaHCO3 + CH3COOH -> CH3COONa + H2O + CO2', 'C6H10O5 + 6O2 -> 6CO2 + 5H2O', '2Cu + O2 -> 2CuO', '4Cu + O2 -> 2Cu2O', '2CO + O2 -> 2CO2']
def parse_side(s):
    out = []
    for term in s.split(' + '):
        m = re.match(r'^(\d*)(.*)$', term.strip()); out.append((int(m.group(1) or 1), m.group(2)))
    return out
for e in EQ:
    l, r = e.split(' -> '); L, Rr = parse_side(l), parse_side(r)
    species = [f for _, f in L] + [f for _, f in Rr]
    els = sorted({el for f in species for el, _ in re.findall(r'([A-Z][a-z]?)(\d*)', f)})
    def cnt(f, el): return sum(int(n or 1) for e2, n in re.findall(r'([A-Z][a-z]?)(\d*)', f) if e2 == el)
    A = sp.Matrix([[cnt(f, el) for f in [x for _, x in L]] + [-cnt(f, el) for f in [x for _, x in Rr]] for el in els])
    coef = sp.Matrix([c for c, _ in L] + [c for c, _ in Rr])
    ns = A.nullspace()
    ok(A * coef == sp.zeros(len(els), 1) and len(ns) == 1, 'equation balanced (nullspace dim 1): ' + e)

# ---------- cards ----------
cards = D['cards']; ch1 = [c for c in cards if c['ch'] == 1]
ok(len(ch1) == 18, 'Chapter I has 18 RECIPE CODE cards (got %d)' % len(ch1))
ok([sum(1 for c in ch1 if c['sub'] == k) for k in range(1, 6)] == [3, 3, 4, 3, 5], 'cards per lesson 3/3/4/3/5')
ok(not any(c.get('dir') is True for c in ch1), 'badge audit: zero VECTOR badges in Chapter I')
ok(all(c.get('dir') in (True, False) for c in ch1), 'badge audit: every card declares dir')
calc = [c['id'] for c in ch1 if re.search(r'\\frac\{d|\\int|\\partial', (c.get('eq') or '') + (c.get('lite') or ''))]
ok(not calc, 'no calculus outside DEEP CODE (found %s)' % calc)
ok([c['id'] for c in ch1 if re.search(r'\\frac\{d', c.get('deep') or '')] == ['consmass'], 'the only calculus is consmass DEEP CODE')
ok(sorted(c['id'] for c in ch1 if c['kind'] == 'deprecated') == ['fourel', 'hoh', 'phlog'], 'deprecated cards: fourel, phlog, hoh')
ok(sorted(c['id'] for c in ch1 if c.get('bonus')) == ['avconst', 'multprop', 'vrms'], 'BONUS cards: multprop, vrms, avconst (2019 SI)')
ok(all(c.get('sym') for c in ch1 if c['kind'] != 'deprecated' and c['id'] not in ('dalton',)), 'every non-deprecated equation card has a symbol key')
for c in ch1:
    blob = json.dumps(c)
    ok('$$' not in blob and 'not in book' not in blob.lower() and 'not in the book' not in blob.lower(), c['id'] + ': delimiter and phrasing rules')
EX = [('consmass 2Mg + O2', 2 * AW['Mg'] + MM('O2'), '80.61', 2), ('separate 1 kg water from 20 °C (kJ)', 1000 * CW * 80 / 1000 + LV, '2591', 0), ('mole 1000 g water', 1000 / MM('H2O'), '55.51', 2),
      ('mole 6.0 g salt', 6 / MM('NaCl'), '0.1027', 4), ('avconst formula units in 6.0 g salt', 6 / MM('NaCl') * NA / 10 ** 22, '6.18', 2), ('molarmass 2.50 mol CO2', Rn('2.5') * MM('CO2'), '110.0', 1),
      ('molarmass CO2', MM('CO2'), '44.009', 3), ('avconst one water molecule (x1e-23 g)', MM('H2O') / NA * 10 ** 23, '2.99', 2), ('defprop water ratio', AW['O'] / MM('H2'), '7.94', 2),
      ('defprop 7.00 g Fe needs S', 7 * AW['S'] / AW['Fe'], '4.02', 2), ('multprop CO2/CO oxygen', 2 * AW['O'] / AW['O'], '2', 0), ('idealgas molar volume 25 °C', RL * (25 + K0), '24.47', 2),
      ('avhyp molar volume 0 °C', RL * K0, '22.41', 2), ('boyle example', sp.Rational(2) / Rn('2.5'), '0.80', 2), ('charles example', 5 * (-5 + K0) / (25 + K0), '4.50', 2),
      ('vrms N2 298.15 K', sp.sqrt(3 * R * (25 + K0) / (MM('N2') / 1000)), '515', 0), ('vrms N2 300 K', sp.sqrt(3 * R * 300 / (MM('N2') / 1000)), '517', 0), ('density seawater', Rn(1025) / 1000, '1.025', 3),
      ('mixcomp salt fraction', Rn(36) / 1025, '0.035', 3)]
for label, val, want, dp in EX: near(float(want), sp.N(val), dp, 'card example ' + label)

# ---------- STOREROOM ----------
rec = D['records']; rows = [r for r in rec['list'] if r[0] == 1]
ok(len(rows) == 7, 'STOREROOM has 7 Batch I records (the rink-salt Cold Case now sits under Batch IV)')
ok(sorted(r[5] for r in rows) == [1, 1, 1, 2, 3, 4, 5], 'records unlock after I.1 x3, I.2, I.3, I.4, I.5')
ok(all(r[4] in rec['recs'] and rec['recs'][r[4]]['panels'] for r in rows), 'every record has panels')
ok(all(os.path.exists(os.path.join(ROOT, 'archive', rec['recs'][r[4]]['thumb'])) for r in rows), 'every record thumbnail exists')
blob = json.dumps(rec)
ok('Jacques-Louis David' not in blob and '(check' not in blob, 'unverified (check) facts left out of the records')
ok(sum(1 for r in rec['list'] if rec['recs'][r[4]].get('closedIn')) == 2, 'two cold cases carry CLOSED IN links')
rink = [r for r in rec['list'] if r[4] == 'rinksalt']
if not (len(rink) == 1 and rink[0][0] == 4 and rink[0][5] == 4 and 'IV.4' in rec['recs']['rinksalt']['closedIn']['label']): fails.append('the rink-salt Cold Case is not filed under Batch IV / IV.4')

# ---------- Batch II (M2A): SymPy checks live in tests/verify_ch2.py and share this report ----------
import verify_ch2
_n1 = sum(1 for l in lines if l.startswith('PASS'))
lines.append('')
lines.append('--- Batch II · The Outer Shell ---')
verify_ch2.run(ok)
CH2_PASS = sum(1 for l in lines if l.startswith('PASS')) - _n1

# ---------- Batch III (M3A): SymPy checks live in tests/verify_ch3.py and share this report ----------
import verify_ch3
_n2 = sum(1 for l in lines if l.startswith('PASS'))
lines.append('')
lines.append('--- Batch III · Sticking Together ---')
verify_ch3.run(ok)
CH3_PASS = sum(1 for l in lines if l.startswith('PASS')) - _n2

# ---------- Batch IV (M4A): SymPy checks live in tests/verify_ch4.py and share this report ----------
import verify_ch4
_n3 = sum(1 for l in lines if l.startswith('PASS'))
lines.append('')
lines.append('--- Batch IV · Shape Is Everything ---')
verify_ch4.run(ok)
CH4_PASS = sum(1 for l in lines if l.startswith('PASS')) - _n3

# ---------- Batch V (M5A): SymPy checks live in tests/verify_ch5.py and share this report ----------
import verify_ch5
_n4 = sum(1 for l in lines if l.startswith('PASS'))
lines.append('')
lines.append('--- Batch V · Downhill ---')
verify_ch5.run(ok)
CH5_PASS = sum(1 for l in lines if l.startswith('PASS')) - _n4

# ---------- Batch VI (M6): SymPy checks live in tests/verify_ch6.py and share this report ----------
import verify_ch6
_n5 = sum(1 for l in lines if l.startswith('PASS'))
lines.append('')
lines.append('--- Batch VI · Speed Limits ---')
verify_ch6.run(ok)
CH6_PASS = sum(1 for l in lines if l.startswith('PASS')) - _n5


# ---------- Batch VII (M7): SymPy checks live in tests/verify_ch7.py and share this report ----------
import verify_ch7
_n6 = sum(1 for l in lines if l.startswith('PASS'))
lines.append('')
lines.append('--- Batch VII · Acids and Bases ---')
verify_ch7.run(ok)
CH7_PASS = sum(1 for l in lines if l.startswith('PASS')) - _n6


# ---------- Batch VIII (M8): SymPy checks live in tests/verify_ch8.py and share this report ----------
import verify_ch8
_n7 = sum(1 for l in lines if l.startswith('PASS'))
lines.append('')
lines.append('--- Batch VIII · Electron Traffic ---')
verify_ch8.run(ok)
CH8_PASS = sum(1 for l in lines if l.startswith('PASS')) - _n7

# ---------- Batch IX · Long Chains & Molecules That Heal ----------
import verify_ch9
_n8 = sum(1 for l in lines if l.startswith('PASS'))
lines.append('')
lines.append('--- Batch IX · Long Chains & Molecules That Heal ---')
verify_ch9.run_ch9(ok, near)
CH9_PASS = sum(1 for l in lines if l.startswith('PASS')) - _n8

# ---------- Finale · The Grand Batch ----------
import verify_ch10
_n9 = sum(1 for l in lines if l.startswith('PASS'))
lines.append('')
lines.append('--- Finale · The Grand Batch ---')
verify_ch10.run_ch10(ok, near)
CH10_PASS = sum(1 for l in lines if l.startswith('PASS')) - _n9

os.makedirs(os.path.join(HERE, 'answer-keys'), exist_ok=True)
json.dump({'chapter': 1, 'tolDefault': TOL, 'items': key_out, 'toyKeys': K}, open(os.path.join(HERE, 'answer-keys', 'ch1.json'), 'w'), indent=1)
passed = sum(1 for l in lines if l.startswith('PASS'))
report = ['Matter Kitchen · Chapter I answer-key gate', 'checks passed: %d · failed: %d' % (passed, len(fails)), 'Batch I checks passed: %d · Batch II checks passed: %d · Batch III checks passed: %d · Batch IV checks passed: %d · Batch V checks passed: %d · Batch VI checks passed: %d · Batch VII checks passed: %d · Batch VIII checks passed: %d' % (passed - CH2_PASS - CH3_PASS - CH4_PASS - CH5_PASS - CH6_PASS - CH7_PASS - CH8_PASS, CH2_PASS, CH3_PASS, CH4_PASS, CH5_PASS, CH6_PASS, CH7_PASS, CH8_PASS), ''] + lines
open(os.path.join(HERE, 'verify_answers-report.txt'), 'w').write('\n'.join(report) + '\n')
print('\n'.join(report[:2])); [print(f) for f in fails]
sys.exit(1 if fails else 0)
