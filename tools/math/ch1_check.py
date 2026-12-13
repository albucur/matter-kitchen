#!/usr/bin/env python3
"""Matter Kitchen - Chapter I script math check (M1 Phase 1).
Recomputes every number stated in docs/plans/ch1-script.md and ch1-checkride-plan.md.
Exit 0 = all checks pass. Constants pinned here; they become tests/constants.json in the build."""
import math, sys
from sympy import Matrix, lcm, Rational
from fractions import Fraction

AW = {'H':1.008,'C':12.011,'N':14.007,'O':15.999,'Na':22.990,'Mg':24.305,'S':32.06,'Cl':35.45,'Ar':39.948,'Fe':55.845,'Cu':63.546,'He':4.0026}
NA = 6.02214076e23; R = 8.314462618; R_L = 0.082057366; ATM = 101325.0
M_AIR = 28.96
fails = []; n = 0
def chk(label, got, want, tol=0.005):
    global n; n += 1
    ok = abs(got - want) <= tol*abs(want) if want else abs(got) < 1e-9
    print(('PASS' if ok else 'FAIL'), label, '=', round(got, 6), '(stated', want, ')')
    if not ok: fails.append(label)
def M(f):  # formula dict
    return sum(AW[e]*k for e, k in f.items())

def balance(reac, prod):
    els = sorted({e for s in reac+prod for e in s})
    rows = [[s.get(e,0) for s in reac] + [-s.get(e,0) for s in prod] for e in els]
    ns = Matrix(rows).nullspace()[0]
    den = lcm([x.q for x in ns]); v = [int(x*den) for x in ns]
    g = math.gcd(*v); return [x//g for x in v]

# --- equations: coefficients solved independently and compared with the script ---
EQ = [
 ('2Mg + O2 -> 2MgO', [{'Mg':1},{'O':2}], [{'Mg':1,'O':1}], [2,1,2]),
 ('4Fe + 3O2 -> 2Fe2O3', [{'Fe':1},{'O':2}], [{'Fe':2,'O':3}], [4,3,2]),
 ('C6H10O5 + 6O2 -> 6CO2 + 5H2O', [{'C':6,'H':10,'O':5},{'O':2}], [{'C':1,'O':2},{'H':2,'O':1}], [1,6,6,5]),
 ('C + O2 -> CO2', [{'C':1},{'O':2}], [{'C':1,'O':2}], [1,1,1]),
 ('2H2 + O2 -> 2H2O', [{'H':2},{'O':2}], [{'H':2,'O':1}], [2,1,2]),
 ('NaHCO3 + CH3COOH -> CH3COONa + H2O + CO2', [{'Na':1,'H':1,'C':1,'O':3},{'C':2,'H':4,'O':2}], [{'C':2,'H':3,'O':2,'Na':1},{'H':2,'O':1},{'C':1,'O':2}], [1,1,1,1,1]),
 ('Fe + S -> FeS', [{'Fe':1},{'S':1}], [{'Fe':1,'S':1}], [1,1,1]),
 ('2Cu + O2 -> 2CuO', [{'Cu':1},{'O':2}], [{'Cu':1,'O':1}], [2,1,2]),
 ('4Cu + O2 -> 2Cu2O', [{'Cu':1},{'O':2}], [{'Cu':2,'O':1}], [4,1,2]),
 ('2HgO -> 2Hg + O2 (story only)', [{'Hg':1,'O':1}], [{'Hg':1},{'O':2}], [2,2,1]),
]
AW['Hg'] = 200.59
for lab, r_, p_, want in EQ:
    got = balance(r_, p_); n_ok = got == want; n += 1
    print('PASS' if n_ok else 'FAIL', 'balance', lab, got)
    if not n_ok: fails.append(lab)

# --- molar masses (g/mol) ---
MM = {'H2O':({'H':2,'O':1},18.015),'NaCl':({'Na':1,'Cl':1},58.44),'CO2':({'C':1,'O':2},44.009),'MgO':({'Mg':1,'O':1},40.304),
      'Fe2O3':({'Fe':2,'O':3},159.687),'C6H10O5':({'C':6,'H':10,'O':5},162.141),'NaHCO3':({'Na':1,'H':1,'C':1,'O':3},84.006),
      'O2':({'O':2},31.998),'N2':({'N':2},28.014),'CuO':({'Cu':1,'O':1},79.545),'Cu2O':({'Cu':2,'O':1},143.091),'FeS':({'Fe':1,'S':1},87.905)}
for k,(f,w) in MM.items(): chk('M('+k+')', M(f), w, 0.0002)

# --- I.1 Sealed Scale ---
nMg = 2.43/AW['Mg']; chk('I.1 MgO from 2.43 g Mg (g)', nMg*M({'Mg':1,'O':1}), 4.03)
chk('I.1 oxygen gained by 2.43 g Mg (g)', nMg*M({'Mg':1,'O':1})-2.43, 1.60, 0.01)
nFe = 5.585/AW['Fe']; chk('I.1 Fe2O3 from 5.585 g Fe (g)', nFe/2*M({'Fe':2,'O':3}), 7.98)
chk('I.1 cellulose 162.14 g + O2 (g)', 6*M({'O':2}), 192.0, 0.001)
chk('I.1 CO2 out (g)', 6*M({'C':1,'O':2}), 264.05, 0.001)
chk('I.1 H2O out (g)', 5*M({'H':2,'O':1}), 90.08, 0.001)
chk('I.1 mass in = mass out (g)', M({'C':6,'H':10,'O':5})+6*M({'O':2}) - 6*M({'C':1,'O':2}) - 5*M({'H':2,'O':1}), 0)
# Batch Test I.1 Leaky Ledger: 14.0 g lost as CO2 from baking soda + excess vinegar
chk('I.1 BT baking soda for 14.0 g CO2 (g)', 14.0/M({'C':1,'O':2})*M({'Na':1,'H':1,'C':1,'O':3}), 26.7)
chk('I.1 BT 26.7 g baking soda -> CO2 (g)', 26.7/M({'Na':1,'H':1,'C':1,'O':3})*M({'C':1,'O':2}), 14.0)

# --- I.2 Seawater ---
rho_sw = 1.025; sal = 35.0  # g salt per kg seawater
m1L = 1000*rho_sw; chk('I.2 mass of 1 L seawater (g)', m1L, 1025)
chk('I.2 salt in 1 L seawater (g)', m1L*sal/1000, 35.9, 0.002)
chk('I.2 water in 1 L seawater (g)', m1L - m1L*sal/1000, 989, 0.001)
c, Lv = 4.18, 2257.0
q_heat = c*80*1000/1000; chk('I.2 heat 1 kg water 20->100 C (kJ)', q_heat, 334, 0.002)
chk('I.2 boil 1 kg water from 20 C total (kJ)', q_heat+Lv, 2591, 0.001)
chk('I.2 salt needs, water evaporated per 36 g salt -> 1 L seawater (L)', 36/35.9, 1.0, 0.01)
# STILL & PAN mission: 4.0 L fresh water quota needs at least 4.0/0.989 L seawater... and energy
chk('I.2 energy for 4.0 L distilled (MJ)', 4.0*(q_heat+Lv)/1000, 10.4, 0.005)
chk('I.2 driftwood at 15 MJ/kg, 25% for 4.0 L (kg)', 4.0*(q_heat+Lv)/1000/(15*0.25), 2.76, 0.005)
# NaCl solubility: 36.0 g/100 g at 20 C, 39.2 at 100 C -> cooling 100 g saturated water from 100 to 20 C drops only 3.2 g
chk('I.2 salt dropped by cooling 100 g water 100->20 C (g)', 39.2-36.0, 3.2, 0.001)
chk('I.2 density of 18.0 g salt crystal in 8.31 mL (g/mL)', 18.0/8.31, 2.17, 0.005)
# Batch Test Sundown Ration: 12 colonists x 3.0 L
E_BT = 12*3.0*(q_heat+Lv)/1000; chk('I.2 BT energy for 36 L (MJ)', E_BT, 93.3, 0.002)
chk('I.2 BT wood at 15 MJ/kg and 25% (kg)', E_BT/(15*0.25), 24.9, 0.003)
chk('I.2 BT salt bonus from 36 L seawater at 35.9 g/L (kg)', 36*35.9/1000/0.989, 1.31, 0.01)

# --- I.3 Fixed ratios ---
chk('I.3 O:H mass ratio in water', AW['O']/(2*AW['H']), 7.94, 0.002)
chk('I.3 water from 1.008 g H (g)', 1.008*(1+AW['O']/(2*AW['H'])), 9.01, 0.002)
chk('I.3 Fe:S mass ratio (S per 7.00 g Fe)', 7.00*AW['S']/AW['Fe'], 4.02, 0.003)
chk('I.3 FeS from 7.00 g Fe (g)', 7.00*M({'Fe':1,'S':1})/AW['Fe'], 11.02, 0.002)
chk('I.3 leftover Fe when 10.0 g Fe meets 4.02 g S (g)', 10.0-4.02*AW['Fe']/AW['S'], 3.00, 0.01)
chk('I.3 CO: O per 12.011 g C (g)', AW['O'], 16.0, 0.001)
chk('I.3 CO2: O per 12.011 g C (g)', 2*AW['O'], 32.0, 0.001)
chk('I.3 Dalton HO: oxygen weight relative to H if water were HO', AW['O']/(2*AW['H']), 7.94, 0.002)
# Batch test Glaze Lab: 10.0 g Cu
nCu = 10.0/AW['Cu']
chk('I.3 BT O for CuO per 10.0 g Cu (g)', nCu*AW['O'], 2.52, 0.003)
chk('I.3 BT O for Cu2O per 10.0 g Cu (g)', nCu/2*AW['O'], 1.26, 0.003)
chk('I.3 BT unknown glaze 10.0 g Cu + 1.26 g O -> Cu:O mole ratio', nCu/(1.26/AW['O']), 2.0, 0.01)

# --- I.4 Moles ---
chk('I.4 moles in 1.000 L water (1000 g)', 1000/M({'H':2,'O':1}), 55.51, 0.001)
chk('I.4 molecules in 1 L water', 1000/M({'H':2,'O':1})*NA, 3.343e25, 0.001)
chk('I.4 mass of one water molecule (g)', M({'H':2,'O':1})/NA, 2.991e-23, 0.001)
chk('I.4 moles in 6.0 g salt', 6.0/M({'Na':1,'Cl':1}), 0.1027, 0.002)
chk('I.4 formula units in 6.0 g salt', 6.0/M({'Na':1,'Cl':1})*NA, 6.18e22, 0.002)
chk('I.4 pucks in 17.0 kg bucket at 170 g', 17000/170, 100, 0)
chk('I.4 salt in 1 L seawater as NaCl (mol)', 35.9/M({'Na':1,'Cl':1}), 0.614, 0.003)
chk('I.4 1 mol Fe (g)', AW['Fe'], 55.85, 0.001); chk('I.4 1 mol C (g)', AW['C'], 12.01, 0.001)
chk('I.4 mass of 2.50 mol CO2 (g)', 2.5*M({'C':1,'O':2}), 110.0, 0.001)
chk('I.4 atoms in 12.011 g C', NA, 6.022e23, 0.001)
# MOLE COUNTER mission: equal atom crates, 0.500 mol each
for el, w in (('Na',None),('Fe',27.92),('C',6.01),('Cu',31.77)):
    if w: chk('I.4 MOLE COUNTER 0.500 mol '+el+' (g)', 0.5*AW[el], w, 0.002)
# Batch Test Cargo Manifest: 50.0 kg, equal moles Fe and C
nn = 50000/(AW['Fe']+AW['C']); chk('I.4 BT moles each (mol)', nn, 736.8, 0.001)
chk('I.4 BT Fe (kg)', nn*AW['Fe']/1000, 41.15, 0.001); chk('I.4 BT C (kg)', nn*AW['C']/1000, 8.85, 0.002)
# Mo Larr bug: equal masses 25 kg each -> atom ratio C:Fe
chk('I.4 BT Mo equal-mass C:Fe atom ratio', AW['Fe']/AW['C'], 4.65, 0.002)

# --- I.5 Gases ---
Vm0 = R*273.15/ATM*1000; chk('I.5 molar volume 0 C, 1 atm (L)', Vm0, 22.41, 0.001)
Vm25 = R*298.15/ATM*1000; chk('I.5 molar volume 25 C, 1 atm (L)', Vm25, 24.47, 0.001)
chk('I.5 R in L atm', R/ATM*1000, R_L, 0.0001)
nAir = ATM*1/(R*293.15); chk('I.5 mol air in 1 m3 at 20 C', nAir, 41.57, 0.001)
chk('I.5 mass 1 m3 air at 20 C (kg)', nAir*M_AIR/1000, 1.204, 0.002)
nB = ATM*0.010/(R*298.15); chk('I.5 mol gas in 10.0 L balloon at 25 C', nB, 0.409, 0.002)
chk('I.5 He in 10 L (g)', nB*AW['He'], 1.64, 0.005); chk('I.5 air in 10 L (g)', nB*M_AIR, 11.84, 0.003)
chk('I.5 net lift 10 L He (g)', nB*(M_AIR-AW['He']), 10.2, 0.005)
Vr = 60.96*25.91*10.0; chk('I.5 rink air volume (m3)', Vr, 15795, 0.001)
rho10 = ATM*M_AIR/1000/(R*283.15); chk('I.5 air density at 10 C (kg/m3)', rho10, 1.2465, 0.001)
chk('I.5 rink air mass (t)', Vr*rho10/1000, 19.7, 0.005)
# Boyle: 2.0 L at 1.0 atm squeezed to 2.5 atm
chk('I.5 Boyle 2.0 L 1.0 -> 2.5 atm (L)', 2.0*1.0/2.5, 0.80, 0.001)
# Charles: volleyball-ish: 5.0 L at 25 C cooled to -5 C at const P
chk('I.5 Charles 5.0 L 25 C -> -5 C (L)', 5.0*268.15/298.15, 4.50, 0.002)
# Volleyball pressure in a cold car (const V): gauge -> absolute
P1 = 101.3+30.0; P2 = P1*268.15/295.15; chk('I.5 ball abs kPa at -5 C from 30 kPa gauge at 22 C', P2, 119.3, 0.002)
chk('I.5 gauge after cooling (kPa)', P2-101.3, 18.0, 0.01)
# equal volumes: masses of 24.47 L of gases at 25 C
for g_, w in (('O2',32.00),('N2',28.01),('CO2',44.01)):
    f = {'O2':{'O':2},'N2':{'N':2},'CO2':{'C':1,'O':2}}[g_]
    chk('I.5 mass of 1 mol '+g_+' (g)', M(f), w, 0.001)
# v_rms (DEEP CODE, BONUS): N2 at 300 K
chk('I.5 v_rms N2 300 K (m/s)', math.sqrt(3*R*300/0.028014), 517, 0.003)
# Batch test Signal Balloon (hot air, 15 C ambient, 100 C inside, 3.0 kg total)
r15 = ATM*M_AIR/1000/(R*288.15); r100 = ATM*M_AIR/1000/(R*373.15)
chk('I.5 BT rho 15 C', r15, 1.2249, 0.001); chk('I.5 BT rho 100 C', r100, 0.9459, 0.001)
chk('I.5 BT envelope volume for 3.0 kg (m3)', 3.0/(r15-r100), 10.75, 0.003)
chk('I.5 BT ratio of densities = T ratio', r15/r100, 373.15/288.15, 0.0001)
# Checkride plan anchor examples
chk('CR T1 moles in 90.0 g water', 90.0/M({'H':2,'O':1}), 5.00, 0.002)
chk('CR T2 CO2 from 36.0 g C burned (g)', 36.0/AW['C']*M({'C':1,'O':2}), 131.9, 0.002)
chk('CR T3 limiting: 10.0 g H2 + 64.0 g O2 -> water (g)', min(10.0/(2*AW['H'])/2, 64.0/(2*AW['O']))*2*M({'H':2,'O':1}), 72.06, 0.002)
# --- additions after script draft ---
chk('I.3 BT O for 25.0 g Cu as CuO (g)', 25.0/AW['Cu']*AW['O'], 6.29, 0.003)
chk('I.5 panel 11 O2 eaten by 1.8 kg driftwood as cellulose (kg)', 1.8*6*M({'O':2})/M({'C':6,'H':10,'O':5}), 2.13, 0.003)
chk('I.2 BT seawater needed for 36 L fresh (L)', 36/0.989, 36.4, 0.002)
chk('I.2 BT salt from 36.4 L (kg)', 36.4*35.9/1000, 1.31, 0.005)
chk('I.5 BT lift per m3 (kg)', r15-r100, 0.279, 0.003)
chk('I.4 years to count 1 mol at 1e9 per s (million y)', NA/1e9/(365.25*86400)/1e6, 19.1, 0.01)
chk('I.2 STILL&PAN M1 min wood for 1.0 L (kg)', (q_heat+Lv)/1000/(15*0.25), 0.691, 0.003)
chk('I.2 salt from 4.0 L fresh water (g)', 4.0/0.989*35.9, 145.2, 0.003)
chk('I.4 mol air-like rink check density 10C 1.25', rho10, 1.25, 0.01)
# --- checkride plan anchor values ---
chk('CR k2 MgO from 1.20 g Mg (g)', 1.20/AW['Mg']*M({'Mg':1,'O':1}), 1.99, 0.003)
chk('CR k3 seawater density (g/mL)', 512.5/500, 1.025, 0.0001)
chk('CR k4 0.250 mol NaCl (g)', 0.25*M({'Na':1,'Cl':1}), 14.6, 0.003)
chk('CR k6 Boyle 3.0 L 1.0->1.5 atm (L)', 3.0*1.0/1.5, 2.0, 0.001)
chk('CR k8 O per 3.0 g H in water (g)', 3.0*AW['O']/(2*AW['H']), 23.8, 0.003)
chk('CR f2 Charles 2.00 L 27->327 C (L)', 2.00*600.15/300.15, 4.00, 0.002)
chk('CR f4 Fe2O3 from 11.17 g Fe (g)', 11.17/AW['Fe']/2*M({'Fe':2,'O':3}), 15.97, 0.002)
chk('CR f5 mass ratio CO2:He equal volumes', M({'C':1,'O':2})/AW['He'], 11.0, 0.003)
chk('CR f6 molecules in 1.00 g water', NA/M({'H':2,'O':1}), 3.34e22, 0.002)
chk('CR f7 Charles 4.0 L 20->40 C (L)', 4.0*313.15/293.15, 4.27, 0.003)
chk('CR f7 Mo wrong (Celsius) answer (L)', 4.0*40/20, 8.0, 0.001)
r90 = ATM*M_AIR/1000/(R*363.15)
chk('CR r2 payload 20.0 m3 at 10/90 C (kg)', 20.0*(rho10-r90), 5.49, 0.003)
chk('CR r5 CO2 from 81.07 g cellulose (g)', 81.07/M({'C':6,'H':10,'O':5})*6*M({'C':1,'O':2}), 132.0, 0.002)
chk('CR r6 O for 15.0 g Cu as Cu2O (g)', 15.0/AW['Cu']/2*AW['O'], 1.89, 0.003)
chk('CR r7 molar mass of gas 1.31 g per 1.00 L at 25 C (g/mol)', 1.31*Vm25, 32.06, 0.003)
chk('CR r8 distil 10.0 L from 15 C (MJ)', 10000*(4.18*85+2257)/1e6, 26.12, 0.002)
chk('CR c4 mass change for 2.8 MJ (g)', 2.8e6/(2.99792458e8**2)*1000, 3.1e-8, 0.01)
chk('CR c6 vrms He/N2 ratio', math.sqrt(M({'N':2})/AW['He']), 2.65, 0.003)
print('\n%d checks, %d failures' % (n, len(fails)))
sys.exit(1 if fails else 0)
