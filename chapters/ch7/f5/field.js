/* VII.5 BATCH TEST · Unknown Sour. Titrate colony vinegar, compute concentration, and name the acid via half-equivalence. */
MKBench.test({
  id: 'unknown-sour', title: 'UNKNOWN SOUR', hook: 'MK_FIELD_TITRATE', button: 'FILE VINEGAR REPORT',
  brief: 'A <b>25.0 mL</b> sample of diluted colony vinegar reaches equivalence at <b>20.8 mL</b> of <b>0.100 mol/L NaOH</b>, and reads <b>pH 4.74</b> at <b>10.4 mL</b> (half-equivalence). Pick the right indicator, compute the vinegar concentration, give pKa, and name the acid.',
  start: { ind: 'mo', acid: 'formic' },
  controls: [
    { key: 'ind', type: 'seg', label: 'Best indicator for weak acid + NaOH', items: [['mo', 'Methyl orange (3.1–4.4)'], ['phen', 'Phenolphthalein (8.2–10.0)']] },
    { key: 'c', type: 'entry', label: 'Vinegar concentration (mol/L)', step: 0.001, digits: 4 },
    { key: 'pka', type: 'entry', label: 'Acid pKa from half-equivalence', step: 0.01, digits: 2 },
    { key: 'acid', type: 'seg', label: 'Acid identity', items: [['formic', 'Formic acid (pKa 3.75)'], ['acetic', 'Ethanoic acid (pKa 4.74)'], ['hcl', 'HCl (strong)']] }
  ],
  readout: function (s) {
    return [['Equivalence moles', '0.100 × 0.0208 = 0.00208 mol'], ['Half-equivalence volume', '10.4 mL → pH = pKa']];
  },
  check: function (v) {
    if (v.ind !== 'phen') return 'Weak acid + strong base finishes above pH 7 (~8.7), so choose phenolphthalein.';
    if (!MKBench.near(v.c, 0.0832, 0.0005)) return 'Compute Ca = (0.100 × 20.8) ÷ 25.0 = 0.0832 mol/L.';
    if (!MKBench.near(v.pka, 4.74, 0.03)) return 'At half-equivalence (10.4 mL), pH = pKa = 4.74.';
    if (v.acid !== 'acetic') return 'pKa 4.74 matches ethanoic acid (vinegar).';
    return '';
  },
  yes: 'Vinegar report filed: 0.0832 mol/L ethanoic acid (pKa 4.74) with phenolphthalein. Batch VII material unlocked!',
  answer: { ind: 'phen', c: '0.0832', pka: '4.74', acid: 'acetic' },
  wrong: { ind: 'mo', c: '0.1000', pka: '7.00', acid: 'hcl' },
  steps: ['Pick Phenolphthalein', 'Ca = 0.0832 mol/L', 'pKa = 4.74', 'Ethanoic acid']
});
