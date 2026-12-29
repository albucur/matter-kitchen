/* VI.1 BATCH TEST · Find the Order. Three trial runs, set m and n, then predict a fourth and state k. */
MKBench.test({
  id: 'find-order', title: 'FIND THE ORDER', hook: 'MK_FIELD_ORDER', button: 'CHECK THE RATE LAW',
  brief: 'Three trials of A + B (mol/L, mol/(L·s)):<br><b>Run 1:</b> [A] 0.10, [B] 0.10, rate 0.0030<br><b>Run 2:</b> [A] 0.20, [B] 0.10, rate 0.0120<br><b>Run 3:</b> [A] 0.10, [B] 0.30, rate 0.0090<br>Set the orders in <b>rate = k [A]ᵐ [B]ⁿ</b>, give k, and predict <b>Run 4:</b> [A] 0.20, [B] 0.20.',
  start: { m: 1, n: 0 },
  controls: [
    { key: 'm', type: 'slider', label: 'Order m for A', min: 0, max: 3, step: 1, digits: 0 },
    { key: 'n', type: 'slider', label: 'Order n for B', min: 0, max: 3, step: 1, digits: 0 },
    { key: 'k', type: 'entry', label: 'Rate constant k (L²/(mol²·s))', step: 0.1, digits: 1 },
    { key: 'r4', type: 'entry', label: 'Predicted rate, Run 4 (mol/(L·s))', step: 0.001, digits: 3 }
  ],
  readout: function (s) { var b = 0.003 / (Math.pow(0.1, s.m) * Math.pow(0.1, s.n)); return [['Model for Run 2', (b * Math.pow(0.2, s.m) * Math.pow(0.1, s.n)).toFixed(4) + ' (data 0.0120)'], ['Model for Run 3', (b * Math.pow(0.1, s.m) * Math.pow(0.3, s.n)).toFixed(4) + ' (data 0.0090)']]; },
  check: function (v) {
    if (v.m !== 2 || v.n !== 1) return 'The model does not yet match Runs 2 and 3. Change one order at a time.';
    if (!MKBench.near(v.k, 3, 0.05)) return 'Orders right. Now k = rate ÷ ([A]² [B]) from any run.';
    if (!MKBench.near(v.r4, 0.024, 0.0003)) return 'Check Run 4: k × (0.20)² × 0.20.';
    return '';
  },
  yes: 'rate = 3.0 [A]² [B]. Run 4: 0.024 mol/(L·s). The orders came from the data.',
  answer: { m: 2, n: 1, k: '3.0', r4: '0.024' }, wrong: { m: 1, n: 1, k: '1', r4: '1' },
  steps: ['Run 1 to 2: A doubles, rate × 4, so m = 2', 'Run 1 to 3: B triples, rate × 3, so n = 1', 'k = 3.0; Run 4 = 0.024']
});
