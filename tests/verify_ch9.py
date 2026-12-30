"""SymPy answer-key verification for Batch IX · Long Chains & Molecules That Heal."""
import json, math, subprocess, sys
from pathlib import Path
import sympy as sp

ROOT = Path(__file__).resolve().parent.parent

def run_ch9(ok, near):
    raw = subprocess.check_output(['node', str(ROOT / 'tests' / 'dump_ch9.js')], text=True)
    D = json.loads(raw)
    K = D['keys']

    # 1. Isomer counts and C2H6O / C5H12 boiling points
    ok(K['isomers']['c4h10'] == 2, 'ch9: C4H10 has 2 isomers')
    ok(K['isomers']['c5h12'] == 3, 'ch9: C5H12 has 3 isomers')
    ok(K['isomers']['c6h14'] == 5, 'ch9: C6H14 has 5 isomers')
    ok(K['isomers']['bpNPentane'] > K['isomers']['bpIsopentane'] > K['isomers']['bpNeopentane'], 'ch9: C5H12 bp rank straight > branched > compact')
    ok(K['isomers']['ethanolBp'] > 20 and K['isomers']['etherBp'] < 20, 'ch9: C2H6O ethanol liquid, dimethyl ether gas at 20 C')

    # 2. Ester condensation mass conservation (exact SymPy Rational)
    R = sp.Rational
    m_ac, m_et, m_ea, m_w = R('60.05'), R('46.07'), R('88.11'), R('18.02')
    ok(K['handles']['esterWaterMols'] == 1, 'ch9: ester condensation loses 1 H2O')
    near(K['handles']['ethylAcetateM'], float(m_ac + m_et - m_w), 1, 'ch9: ethyl acetate molar mass')
    ok(abs(float((m_ac + m_et) - (m_ea + m_w))) <= 0.02, 'ch9: condensation mass balance')

    # 3. Polymer molar masses
    near(K['polymers']['pe1000M'], float(1000 * R('28.05')), 0, 'ch9: PE n=1000 molar mass = 28050')
    near(K['polymers']['nylon500M'], float(500 * R('226.32')), 0, 'ch9: Nylon 6,6 n=500 molar mass = 113160')

    # 4. Multi-wash partition extraction: f_left = (1 + K_D * V_o / (n * V_w))^(-n)
    kd = R(4)
    for n, key in [(1, 'kd4_1wash_pct'), (2, 'kd4_2wash_pct'), (3, 'kd4_3wash_pct')]:
        f_left = (1 + kd / n) ** (-n)
        pct = float((1 - f_left) * 100)
        near(K['extract'][key], pct, 1, f'ch9: extraction K_D=4 n={n} pct')
    ok(K['extract']['kd4_1wash_pct'] < K['extract']['targetPct'] < K['extract']['kd4_2wash_pct'], 'ch9: 2 half washes beat 85% target')

    # 5. Receptor binding fraction theta = [L] / ([L] + K_d)
    near(K['extract']['theta_L10_Kd2'], float(R(10, 12) * 100), 1, 'ch9: theta [L]=10 Kd=2 = 83.3%')
    near(K['extract']['theta_L10_Kd40'], float(R(10, 50) * 100), 1, 'ch9: theta [L]=10 Kd=40 = 20.0%')

    # 6. Bragg's law: n * lambda = 2 * d * sin(theta)
    lam = sp.Float('1.542')
    d_nacl = sp.Float('2.82')
    th1 = float(sp.deg(sp.asin(1 * lam / (2 * d_nacl))))
    th2 = float(sp.deg(sp.asin(2 * lam / (2 * d_nacl))))
    d20 = float(lam / (2 * sp.sin(sp.rad(20))))
    near(K['bragg']['naclTheta1'], th1, 1, 'ch9: NaCl n=1 Bragg angle 15.9 deg')
    near(K['bragg']['naclTheta2'], th2, 1, 'ch9: NaCl n=2 Bragg angle 33.1 deg')
    near(K['bragg']['dFrom20deg'], d20, 2, 'ch9: d from 20 deg = 2.25 A')

    # 7. Acid Test IX structure & numeric answer checks
    ride = D['ride']
    counts = [len(ride['items'][t]) for t in ('t1', 't2', 't3', 't4')]
    ok(counts == [8, 8, 8, 6], f'ch9: Acid Test IX item counts 8/8/8/6 (got {counts})')
    for t in ('t1', 't2', 't3', 't4'):
        for it in ride['items'][t]:
            if it['kind'] == 'mc':
                ok(0 <= it['ans'] < len(it['opts']), f"ch9 ride {it['id']} valid MC index")
            else:
                ok(isinstance(it['ans'], (int, float)), f"ch9 ride {it['id']} numeric answer")

    # 8. Recipe Code cards
    cards = D['cards']
    ok(len(cards) == 10, f'ch9: 10 Recipe Code cards (got {len(cards)})')
    ok([sum(1 for c in cards if c['sub'] == s) for s in range(1, 6)] == [2, 2, 2, 2, 2], 'ch9: 2 Recipe Code cards per Bench File')
    ok(all(c.get('dir') is False for c in cards), 'ch9: all cards declare dir=False')

if __name__ == '__main__':
    passed = failed = 0
    def ok(cond, msg):
        global passed, failed
        if cond: passed += 1
        else: failed += 1; print('FAIL:', msg)
    def near(a, b, dec, msg):
        ok(round(float(a), dec) == round(float(b), dec) or abs(float(a) - float(b)) <= 1.5 * (10 ** -dec), f'{msg} (got {a}, want {b})')
    run_ch9(ok, near)
    print(f'ch9 standalone: {passed} passed, {failed} failed')
    sys.exit(1 if failed else 0)
