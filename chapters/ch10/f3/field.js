/* F.3 BATCH TEST · First Experiment Card (non-MC). */
MKBench.test({
  id: 'first-experiment', title: 'First Experiment Card', hook: 'MK_FT_OPEN', button: 'STAMP EXPERIMENT CARD',
  brief: 'Design a falsifiable <b>First Experiment Card</b> for the open bench: confirm how claims are replicated (LK-99), where chemistry hands off to physics (Meitner & Frisch), and key thermodynamic benchmarks.',
  start: { lk99: 'single', handoff: 'chem' },
  controls: [
    { key: 'lk99', type: 'seg', label: '1. What proof must a room-temp superconductor pass?', items: [['single', 'One preprint photo'], ['both', 'Zero resistance + Meissner replication']] },
    { key: 'handoff', type: 'seg', label: '2. Meitner & Frisch (1938) nuclear fission crosses into which bench?', items: [['chem', 'Still valence chemistry'], ['phys', 'Nuclear physics']] },
    { key: 'n2', type: 'entry', label: '3. N≡N triple-bond energy (kJ/mol) cracked by nitrogenase', step: 1, digits: 0 },
    { key: 'co2', type: 'entry', label: '4. Magnitude of CO₂ formation enthalpy |ΔH°f| (kJ/mol)', step: 0.5, digits: 1 },
    { key: 'nopen', type: 'entry', label: '5. Number of open-frontier cards pinned STILL OPEN', step: 1, digits: 0 }
  ],
  readout: function (s) {
    return [['Replication standard', s.lk99 === 'both' ? '4-probe + Meissner' : 'Insufficient'], ['Boundary', s.handoff === 'phys' ? 'Physics handoff' : 'Check boundary']];
  },
  check: function (v) {
    if (v.lk99 !== 'both') return 'Independent labs must reproduce BOTH zero resistance and Meissner flux expulsion.';
    if (v.handoff !== 'phys') return 'Splitting the uranium nucleus leaves valence chemistry and enters nuclear physics.';
    if (!MKBench.near(v.n2, 945, 2)) return 'The N≡N triple bond energy is 945 kJ/mol.';
    if (!MKBench.near(v.co2, 393.5, 0.5)) return 'CO₂ sits at |ΔH°f| = 393.5 kJ/mol.';
    if (!MKBench.near(v.nopen, 5, 0.01)) return 'There are 5 open-frontier cards on the bench.';
    return '';
  },
  yes: 'Experiment card stamped and pinned to the bench. STILL OPEN.',
  answer: { lk99: 'both', handoff: 'phys', n2: '945', co2: '393.5', nopen: '5' },
  wrong: { lk99: 'single', handoff: 'chem', n2: '100', co2: '50', nopen: '3' },
  steps: ['Zero resistance + Meissner', 'Nuclear physics handoff', '945 kJ/mol', '393.5 kJ/mol', '5 open cards']
});
