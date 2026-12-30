"""SymPy answer-key verification for Finale · The Grand Batch (ch10)."""
import json, subprocess
from pathlib import Path
import sympy as sp

ROOT = Path(__file__).resolve().parent.parent

def run_ch10(ok, near):
    raw = subprocess.check_output(['node', str(ROOT / 'tests' / 'dump_ch10.js')], text=True)
    D = json.loads(raw)
    K = D['keys']
    R = sp.Rational

    # 1. Blank Run & Open Bench counts
    ok(D['ruleCount'] == K['blankRun']['ruleCount'] == 7, 'ch10: 7 nature rules on Domino Board')
    ok(K['blankRun']['undoTokens'] == 3, 'ch10: 3 undo tokens')
    ok(K['blankRun']['collapseSteps'] == 6, 'ch10: 6 collapse steps in Order of Collapse')
    ok(D['openCount'] == K['openBench']['problemCount'] == 5, 'ch10: 5 open problems on Still on the Bench')

    # 2. Hospital Planner fuel, time, prerequisites and chained models
    fuel_sum = sum([12, 22, 10, 24, 8, 6, 14])
    time_sum = sum([20, 35, 25, 40, 15, 20, 30])
    ok(D['modelTotals']['fuel'] == K['hospital']['totalFuel'] == fuel_sum == 96, 'ch10: 7 stations fuel sum = 96 <= 100')
    ok(K['hospital']['totalFuel'] <= K['hospital']['fuelBudget'], 'ch10: fuel fits 100-unit storm budget')
    ok(D['modelTotals']['timeMin'] == K['hospital']['totalTimeMin'] == time_sum == 185, 'ch10: 7 stations time sum = 185 min')
    ok(D['orderGood'] is True and D['orderBad'] is False, 'ch10: prerequisite order check (Saline->Buffer, Glass->Medicine)')
    near(D['saline3L'], float(3 * R(9)), 1, 'ch10: 3 L of 0.9% saline = 27.0 g NaCl')
    near(D['bank4'], float(4 * R('1.10')), 2, 'ch10: 4x Zn-Cu bank = 4.40 V')
    near(D['wash2'], float((1 - (1 + R(4, 2)) ** (-2)) * 100), 1, 'ch10: 2-wash K_D=4 recovery = 88.9%')

    # 3. Final Acid Test structure & answer checks (8 / 8 / 8 / 6)
    items = D['ride']['items']
    ok(D['ride']['ch'] == 10, 'ch10: Final Acid Test ch == 10')
    counts = [sum(1 for it in items if it['tier'] == t) for t in (1, 2, 3, 4)]
    ok(counts == [8, 8, 8, 6], f'ch10: Final Acid Test item counts 8/8/8/6 (got {counts})')
    for it in items:
        if it['fmt'] == 'commit':
            ok(0 <= it['ans'] < it['nopts'], f"ch10 ride {it['id']} valid commit index")
        else:
            ok(isinstance(it['sampleAns'], (int, float)), f"ch10 ride {it['id']} numeric sampleAns")
