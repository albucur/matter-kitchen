/* VI.4 BATCH TEST · Balance the Tank. Choose the starting H2 for a target, explain the squeeze with a number, then limescale. */
MKBench.test({
  id: 'balance-tank', title: 'BALANCE THE TANK', hook: 'MK_FIELD_BALANCE', button: 'CHECK THE TANK',
  brief: 'H₂ + I₂ ⇌ 2 HI, <b>K = 49</b>. With 1.00 mol/L of each you get 1.56 mol/L HI. The order is <b>1.80 mol/L HI</b> from 1.00 mol/L I₂.<br>1. Set the starting H₂. 2. If you halve the volume instead, by what factor do the <b>moles</b> of HI change? 3. Limescale: with Ksp = 3.4 × 10⁻⁹, how many mol/L of calcite dissolve? Give it in <b>10⁻⁵ mol/L</b>.',
  start: { h: 1 },
  controls: [
    { key: 'h', type: 'slider', label: 'Starting H₂', min: 0.9, max: 3, step: 0.01, digits: 2, unit: 'mol/L' },
    { key: 'f', type: 'entry', label: 'Squeeze: moles of HI change by (×)', step: 0.1, digits: 1 },
    { key: 's', type: 'entry', label: 'Calcite solubility (10⁻⁵ mol/L)', step: 0.1, digits: 1 }
  ],
  readout: function (st) { var K = 49, a = K - 4, b = -K * (st.h + 1), c = K * st.h, x = (-b - Math.sqrt(b * b - 4 * a * c)) / (2 * a); return [['[HI] at equilibrium', (2 * x).toFixed(3) + ' mol/L'], ['H₂ left', (st.h - x).toFixed(3) + ' mol/L'], ['I₂ left', (1 - x).toFixed(3) + ' mol/L']]; },
  check: function (v) {
    if (Math.abs(v.h - 1.56) > 0.015) return 'Not at 1.80 yet. Add H₂ and watch the equilibrium HI: adding a reactant pulls more I₂ across.';
    if (!MKBench.near(v.f, 1, 0.001)) return 'Count the gas moles on each side of H₂ + I₂ ⇌ 2 HI.';
    if (!MKBench.near(v.s, 5.83, 0.08)) return 'Ksp = s × s, so s is the square root of 3.4 × 10⁻⁹.';
    return '';
  },
  yes: 'About 1.56 mol/L H₂ gives 1.80 mol/L HI; squeezing changes nothing here (2 moles each side); calcite dissolves about 5.8 × 10⁻⁵ mol/L.',
  answer: { h: 1.56, f: '1', s: '5.83' }, wrong: { h: 1, f: '2', s: '1' },
  steps: ['H₂ about 1.56 mol/L', 'Squeeze factor 1', 'Solubility 5.8 × 10⁻⁵ mol/L']
});
