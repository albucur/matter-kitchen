#!/usr/bin/env python3
"""Matter Kitchen · Batch V answer-key checks (SymPy). Called from tests/verify_answers.py, which owns the
PASS/FAIL lists; can also run alone:  python3 tests/verify_ch5.py
- Recomputes all numeric Acid Test V answers independently in SymPy over 200 seeds (values from the shipped JS via node).
- Checks item structure (formats, units, bug lines, plan steps, stances, tier pools, card references).
- Recomputes every Bench Run and Batch Test key in chapters/ch5/ch5-keys.js: limiting reagent, percent yield, calorimetry,
  Hess's law and formation enthalpies, entropy and Gibbs free energy, smelting crossover and the iron-carbon bands.
- Checks the Batch V RECIPE CODE cards, the STOREROOM records (5 Batch V records, 15 SVGs) and art files."""
import json, os, re, subprocess
import sympy as sp
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..')

def run(ok):
    D = json.loads(subprocess.check_output(['node', os.path.join(HERE, 'dump_ch5.js'), '200'], cwd=ROOT))
    R_ = lambda x: sp.Rational(str(x))
    MM = D['MM']; FE = R_(MM['Fe']); ORE = R_(MM['Fe2O3']); C = R_(MM['C'])
    ok(ORE == 2 * FE + 3 * R_(MM['O']), 'molar mass of Fe2O3 = 2 Fe + 3 O (%s)' % ORE)
    ok(D['ch'] == 5, 'Batch V: Acid Test data is filed under chapter 5')
    b5 = D['batch5']
    ok(b5.get('built') is True and b5.get('status') == 'open' and len(b5['lessons']) == 5 and all(isinstance(l, dict) for l in b5['lessons']), 'Batch V is open and built with 5 Bench Files')
    ok([l['title'] for l in b5['lessons']] == ['Who Runs Out First', 'Keeping Score of Heat', 'Every Road, Same Height', 'The Messy Side', 'Stealing Oxygen'], 'Batch V Bench File titles match the master plan')

    # ---------- limiting reagent model ----------
    def limit(ore_kg, char_kg):
        no = R_(ore_kg) * 1000 / ORE; nc = R_(char_kg) * 1000 / C
        ext = min(no / 2, nc / 3)
        lim = 'none' if no / 2 == nc / 3 else ('ore' if no / 2 < nc / 3 else 'char')
        return dict(no=no, nc=nc, ext=ext, lim=lim, iron=4 * ext * FE / 1000, charLeft=(nc - 3 * ext) * C / 1000, oreLeft=(no - 2 * ext) * ORE / 1000)
    mo = limit('16.0', '2.00')
    K = D['keys']
    def eq(key, val, label, tol=1e-3): ok(abs(float(key) - float(val)) <= tol, 'Batch V key %s: %s matches %s' % (label, key, round(float(val), 4)))
    km = K['mo']
    eq(km['oreMol'], mo['no'], 'Mo ore mol', 0.001); eq(km['charMol'], mo['nc'], 'Mo char mol', 0.001)
    eq(km['oreRatio'], mo['no'] / 2, 'Mo ore ratio', 0.001); eq(km['charRatio'], mo['nc'] / 3, 'Mo char ratio', 0.001)
    ok(mo['lim'] == 'ore' == km['limiting'], 'Mo load: the ore is the limiting reagent')
    eq(km['ironKg'], mo['iron'], 'Mo iron at best (kg)', 0.001); ok(abs(float(mo['iron']) - 11.19) < 0.005, 'master plan: 11.19 kg iron at best (%.3f)' % float(mo['iron']))
    eq(km['charLeftKg'], mo['charLeft'], 'Mo char left (kg)', 0.001); ok(abs(float(mo['charLeft']) - 0.195) < 0.001, 'master plan: about 0.195 kg char left (%.4f)' % float(mo['charLeft']))
    ok(mo['oreLeft'] == 0, 'Mo load: no ore left')
    m4 = limit('10.0', '0.50'); ok(m4['lim'] == 'char', 'Bench Run M4: 10.0 kg ore and 0.50 kg char, char runs out first')
    ex = limit(10.0, float(10 * 3 * C / (2 * ORE)))
    ok(abs(float(ex['charLeft'])) < 0.01 and abs(float(ex['oreLeft'])) < 0.01, 'Bench Run bonus: stoichiometric load leaves nothing')
    y = R_('9.51') / mo['iron'] * 100
    eq(K['yield']['actual951'], y, 'percent yield 9.51 of 11.19 kg', 0.05)
    # Nail Order
    theo = R_(700) / R_('0.9'); nFe = theo * 1000 / FE
    kn = K['nail']
    eq(kn['theoreticalKg'], theo, 'Nail Order theoretical iron', 0.001); eq(kn['ironMol'], nFe, 'Nail Order iron mol', 0.05)
    eq(kn['oreKg'], nFe / 2 * ORE / 1000, 'Nail Order ore kg', 0.1); eq(kn['charKg'], nFe * 3 / 4 * C / 1000, 'Nail Order char kg', 0.1)
    nl = limit(float(kn['oreKg']), float(kn['charKg']))
    ok(abs(float(nl['iron']) - float(theo)) < 1.0, 'Nail Order: the keyed load makes the theoretical 777.8 kg at best (%.1f)' % float(nl['iron']))

    # ---------- calorimetry ----------
    cw = R_(D['CAL']['cWater']); cup = R_(D['CAL']['cupJ'])
    eq(K['heat']['q200'], 200 * cw * 15 / 1000, 'q = mcΔT for 200 g water up 15 K (kJ)', 0.001)
    ok(abs(float(200 * cw * 15 / 1000) - 12.5) < 0.06, 'master plan: about 12.5 kJ')
    T = D['TRIAL']
    qA = (T['A']['waterG'] * cw * R_(T['A']['dT']) + cup * R_(T['A']['dT'])) / 1000
    qAno = T['A']['waterG'] * cw * R_(T['A']['dT']) / 1000
    qB = T['B']['waterG'] * cw * R_(T['B']['dT']) / 1000
    eq(K['heat']['hvA'], qA / R_(T['A']['fuelG']), 'Fuel Trial A kJ/g with cup', 0.01)
    eq(K['heat']['hvANoCup'], qAno / R_(T['A']['fuelG']), 'Fuel Trial A kJ/g without cup', 0.01)
    eq(K['heat']['hvB'], qB / R_(T['B']['fuelG']), 'Fuel Trial B kJ/g', 0.02)
    ok(K['heat']['hvA'] > 2 * K['heat']['hvB'], 'Fuel Trial: char gives more than twice the heat per gram of dry wood')

    # ---------- Hess and formation ----------
    H = D['HESS']; HF = D['HF']
    eq(K['hess']['coStep'], R_(H['cCO2']) - R_(H['coCO2']), 'Hess: C + ½ O₂ → CO', 1e-9)
    ok(abs(float(K['hess']['coStep']) + 110.5) < 1e-9, 'master plan: −110.5 kJ')
    oreDH = 3 * R_(HF['CO2']) - (R_(HF['Fe2O3']) + 3 * R_(HF['CO']))
    eq(K['hess']['ore'], oreDH, 'formation enthalpies: Fe2O3 + 3 CO → 2 Fe + 3 CO2', 1e-9)
    ok(abs(float(oreDH) + 25) < 0.5, 'master plan: about −25 kJ (%.1f)' % float(oreDH))
    # tile route of Missing Rung: flip tile 1, tile 2 x3, flip tile 3 x3
    route = -R_(HF['Fe2O3']) + 3 * R_(HF['CO2']) - 3 * R_(HF['CO'])
    ok(route == oreDH, 'Missing Rung tile route gives the same ΔH as formation enthalpies')
    # Bench Run tile D is the reverse of the ore reaction
    ok(abs(24.8 + float(oreDH)) < 0.05, 'Hess Ladder tile D (+24.8 kJ) is the reverse of the ore reaction')

    # ---------- entropy and Gibbs ----------
    def choose(n, k): return sp.binomial(n, k)
    ok(choose(4, 2) == 6 and choose(9, 3) == 84 and choose(16, 2) == 120, 'Shuffle Box: W = C(cells, particles): C(4,2)=6, C(9,3)=84')
    ok(abs(float(sp.log(84)) - 4.43) < 0.005, 'Shuffle Box: ln 84 ≈ 4.43')
    G = D['GIBBS']
    melt = R_(G['melt']['dH']) * 1000 / R_(G['melt']['dS'])
    eq(K['gibbs']['meltCrossK'], melt, 'melting crossover (K)', 0.05); eq(K['gibbs']['meltCrossC'], melt - R_('273.15'), 'melting crossover (°C)', 0.05)
    ok(abs(float(melt) - R_('273.15')) < 0.1, 'ice melts above about 273 K')
    dg = R_(G['melt']['dH']) - R_('298.15') * R_(G['melt']['dS']) / 1000
    eq(K['gibbs']['melt25'], dg, 'ΔG melting at 25 °C', 0.005); ok(dg < 0, 'melting ice is favoured at 25 °C')
    sp_ = R_(G['split']['dH']) - R_('298.15') * R_(G['split']['dS']) / 1000
    eq(K['gibbs']['splitDG'], sp_, 'ΔG splitting water at 25 °C', 0.02); ok(sp_ > 0, 'splitting water is not favoured at 25 °C')
    burn_same = (G['burn']['dH'] > 0) == (G['burn']['dS'] > 0)
    ok(not burn_same and G['burn']['dH'] < 0, 'Will It Go: burning char is favoured at every temperature (never flips)')
    for k in ('melt', 'freeze', 'smelt'):
        ok((G[k]['dH'] > 0) == (G[k]['dS'] > 0), 'Will It Go: %s has a crossover (ΔH and ΔS same sign)' % k)
    SM = D['SMELT']
    ck = R_(SM['dH']) * 1000 / R_(SM['dS'])
    eq(K['gibbs']['smeltCrossK'], ck, 'smelting crossover (K)', 0.05); eq(K['gibbs']['smeltCrossC'], ck - R_('273.15'), 'smelting crossover (°C)', 0.05)
    ok(abs(float(ck) - 910) < 3 and abs(float(ck - R_('273.15')) - 635) < 1, 'master plan: crossover near 910 K (about 635 °C): %.1f K' % float(ck))
    ok(R_(SM['dH']) - R_('298.15') * R_(SM['dS']) / 1000 > 0, 'smelting is not favoured at 25 °C (shelf)')
    ok(R_(SM['dH']) - 1200 * R_(SM['dS']) / 1000 < 0, 'smelting is favoured at 1200 K')
    bands = [(b['max'], b['name']) for b in D['STEEL']]
    def band(c):
        for m, n in bands:
            if c <= m: return n
    ok(band(0.15) == 'mild steel' and band(0.45) == 'medium steel' and band(3.5) == 'cast iron' and band(0.01) == 'pure iron', 'iron-carbon bands: mild steel, medium steel, cast iron, pure iron')

    # ---------- Acid Test V ----------
    items = {it['id']: it for it in D['items']}
    ok(len(items) == 30, 'Batch V: Acid Test has 30 items (got %d)' % len(items))
    pools = {t: [i for i in items.values() if i['tier'] == t] for t in (1, 2, 3, 4)}
    ok([len(pools[t]) for t in (1, 2, 3, 4)] == [8, 8, 8, 6], 'Batch V: tier pools 8/8/8/6')
    card_ids = {c['id'] for c in D['cards']}
    SIGN = {'a fuel burns and warms the water': -1, 'ice melts on a warm bench': 1, 'water boils': 1, 'charcoal burns': -1}
    def choose_f(n, k): return sp.binomial(n, k)
    F = {
      'k1': lambda v: 2 * R_(v['n']),
      'k2': lambda v: R_(v['n']),
      'k3': lambda v: R_(v['m']) / C,
      'k4': lambda v: R_(v['m']) * cw * R_(v['d']) / 1000,
      'k5': lambda v: 200 * cw * 15 / 1000,
      'k7': lambda v: SIGN[v['e']],
      'f1': lambda v: mo['iron'],
      'f2': lambda v: mo['charLeft'],
      'f3': lambda v: R_(v['a']) / R_(v['t']) * 100,
      'f4': lambda v: theo,
      'f5': lambda v: R_('-393.5') - R_('-283.0'),
      'f7': lambda v: 125,
      'f8': lambda v: 110.5,
      'r1': lambda v: oreDH,
      'r2': lambda v: dg,
      'r3': lambda v: melt,
      'r4': lambda v: ck,
      'r5': lambda v: sp_,
      'r7': lambda v: choose_f(v['n'], v['k']),
      'c1': lambda v: 1200,
      'c2': lambda v: 1,
      'c4': lambda v: 1,
      'c6': lambda v: qA / R_('0.5'),
    }
    for iid, it in sorted(items.items()):
        if it['hasAns']:
            ok(iid in F, 'Batch V %s: has an independent formula' % iid)
            ok(it['unit'] in (it['units'] or []) and len(set(it['units'])) >= 3, 'Batch V %s: answer unit offered among at least 3 unit choices' % iid)
            ok((bool(it['cards']) or it['fmt'] != 'tools') and all(x in card_ids for x in (it['cards'] or [])), 'Batch V %s: names Recipe Cards that exist' % iid)
            bad, worst = 0, 0.0
            for r in it['runs']:
                truth = float(sp.N(F[iid](r['v']), 20)); a = r['a']
                rel = abs(truth - a) / max(abs(truth), 1e-300); worst = max(worst, rel)
                if not rel < 1e-9: bad += 1
            ok(bad == 0, 'Batch V %s: %d seeds match SymPy (worst rel err %.1e)' % (iid, len(it['runs']), worst))
        if it['fmt'] == 'bug': ok(0 <= it['bugLine'] < it['nLines'] and sum(it['why']) == 1, 'Batch V %s: bug line valid, exactly one right reason' % iid)
        if it['fmt'] == 'plan': ok(it['steps'] >= 4 and it['decoys'] >= 2, 'Batch V %s: plan has >= 4 steps and >= 2 decoys' % iid)
        if it['fmt'] == 'commit': ok(0 <= it['predict']['ans'] < it['predict']['n'], 'Batch V %s: commit prediction key valid' % iid)
        if it['fmt'] == 'argue':
            st = dict((s[0], s[1]) for s in it['stances'])
            ok(max(st.values()) == 1 and st.get('split') == 1 and st.get('goofy') == 0, 'Batch V %s: argue stances scored' % iid)
        ok('$' not in it['text'], 'Batch V %s: no $ delimiters' % iid)
    fmts = {}
    for it in items.values(): fmts[it['fmt']] = fmts.get(it['fmt'], 0) + 1
    ok('mc' not in fmts, 'Batch V: Acid Test has no multiple-choice items (%s)' % fmts)
    ok(items['k6']['fmt'] == 'bug' and items['f6']['fmt'] == 'bug' and items['r6']['fmt'] == 'bug', 'Batch V: bug-hunt items present in tiers 1 to 3')
    ok(items['c3']['fmt'] == 'argue' and items['c5']['fmt'] == 'argue', 'Batch V: tier 4 asks whether a downhill claim means it will happen')

    # ---------- cards, records, art ----------
    ch5 = [x for x in D['cards'] if x['ch'] == 5]
    ok(len(ch5) >= 10 and all(any(x['sub'] == k for x in ch5) for k in range(1, 6)), 'Batch V: RECIPE CODE cards cover all five Bench Files (got %d)' % len(ch5))
    ok(all(x.get('plain') and x.get('lite') for x in ch5), 'Batch V: every card has LITE text and LITE code')
    rec = D['records']; rows = [r for r in rec['list'] if r[0] == 5]
    titles = ['A word for the arithmetic', 'The ice and the guinea pig', 'Coke at Coalbrookdale', 'The equation hidden in Connecticut', 'A map for furnaces']
    ok(len(rows) == 5, 'STOREROOM has the 5 Batch V records (got %d)' % len(rows))
    ok(sorted(r[2] for r in rows) == sorted(titles), 'STOREROOM Batch V titles match the master plan')
    ok(all(r[4] in rec['recs'] and len(rec['recs'][r[4]]['panels']) == 2 for r in rows), 'Batch V: every record has its 2 panels')
    files = [rec['recs'][r[4]]['thumb'] for r in rows] + [p['img'] for r in rows for p in rec['recs'][r[4]]['panels'] if p.get('img')]
    ok(len(files) == 15 and all(os.path.exists(os.path.join(ROOT, 'archive', f)) for f in files), 'Batch V: all 15 record thumbnails and panel images exist')
    art = ['opener', 'closer', 'banner'] + ['thumb-v%d' % i for i in range(1, 6)] + ['thumb-acid']
    ok(all(os.path.exists(os.path.join(ROOT, 'assets/art/batch5', a + '.webp')) for a in art), 'Batch V: all 9 page art and thumbnail slots exist as painterly WebP')
    ok(not any(f.endswith('.svg') for f in os.listdir(os.path.join(ROOT, 'assets/art/batch5'))), 'Batch V: no placeholder SVG files remain in assets/art/batch5')
    def webp_size(path):
        d = open(path, 'rb').read(64)
        if d[:4] != b'RIFF' or d[8:12] != b'WEBP':
            return None
        tag = d[12:16]
        if tag == b'VP8 ':
            return (int.from_bytes(d[26:28], 'little') & 0x3FFF, int.from_bytes(d[28:30], 'little') & 0x3FFF)
        if tag == b'VP8L':
            b = int.from_bytes(d[21:25], 'little')
            return ((b & 0x3FFF) + 1, ((b >> 14) & 0x3FFF) + 1)
        if tag == b'VP8X':
            return (int.from_bytes(d[24:27], 'little') + 1, int.from_bytes(d[27:30], 'little') + 1)
        return None
    dims = {'banner': (1280, 720), 'opener': (1280, 720), 'closer': (1280, 720)}
    for a in art:
        p = os.path.join(ROOT, 'assets/art/batch5', a + '.webp')
        if os.path.exists(p):
            w, h = dims.get(a, (960, 720)); got = webp_size(p)
            ok(got == (w, h), 'Batch V slot %s WebP is %d × %d (got %s)' % (a, w, h, got))
    ok(all(os.path.exists(os.path.join(ROOT, 'assets/art/ch5/f%d-p%d.svg' % (f, i))) for f in range(1, 6) for i in range(1, 11)), 'Batch V: all 50 story panels exist')
    small = []
    for dp, _, fs in os.walk(os.path.join(ROOT, 'assets/art/ch5')):
        for f in fs:
            s = open(os.path.join(dp, f)).read()
            if 'viewBox="0 0 1280 960"' not in s: small.append(f + ' (not 1280x960)')
            for m in re.finditer(r'font-size="([\d.]+)"', s):
                if float(m.group(1)) < 32: small.append(f)
    for f in os.listdir(os.path.join(ROOT, 'assets/art/batch5')):
        if f.endswith('.svg'):
            for m in re.finditer(r'font-size="([\d.]+)"', open(os.path.join(ROOT, 'assets/art/batch5', f)).read()):
                if float(m.group(1)) < 32: small.append(f)
    ok(not small, 'Batch V: story, record and slot SVG text is at least 32 units on the 1280-wide canvas (16 px at 640 px wide) %s' % small[:4])
    # shipped Batch V sources: no banned player-facing words, no hardcoded player name
    bad = []
    for dp, _, fs in os.walk(os.path.join(ROOT, 'chapters/ch5')):
        for f in fs:
            s = open(os.path.join(dp, f), encoding='utf-8').read()
            for w in ('avram', 'checkride', 'cockpit'):
                if w in s.lower(): bad.append(f + ':' + w)
    ok(not bad, 'Batch V: no hardcoded player name or banned carry-over words in chapter sources %s' % bad[:4])

if __name__ == '__main__':
    L, Fl = [], []
    def ok(cond, msg): (L if cond else Fl).append(msg); print(('PASS ' if cond else 'FAIL ') + msg)
    run(ok); print('Batch V checks passed: %d · failed: %d' % (len(L), len(Fl)))
