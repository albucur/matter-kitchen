/* IX.3 BATCH TEST · Rope Spec (non-MC). */
MKBench.test({
  id: 'rope-spec', title: 'Rope Spec', hook: 'MK_FT_ROPE', button: 'CHECK ROPE SPEC',
  brief: 'Design a synthetic quay rope that holds <b>≥ 450 MPa</b> with <b>≤ 18% stretch</b> without becoming brittle, and compute the molar mass of a 1,000-unit polyethylene chain.',
  start: { mono: 'pe', align: 'low', xl: 'high' },
  controls: [
    { key: 'mono', type: 'seg', label: '1. Monomer family for high-load harbour rope', items: [['pe', 'Polyethylene'], ['nylon', 'Nylon 6,6'], ['aramid', 'Aramid']] },
    { key: 'align', type: 'seg', label: '2. Fibre drawing / alignment', items: [['low', 'Tangled (20%)'], ['high', 'Drawn & aligned (90%)']] },
    { key: 'xl', type: 'seg', label: '3. Cross-link level (avoid brittle snap)', items: [['none', '0–1 (tough)'], ['high', '4–5 (brittle)']] },
    { key: 'mpe', type: 'entry', label: '4. Molar mass of n = 1000 polyethylene (g/mol)', step: 10, digits: 0 },
    { key: 'glove', type: 'seg', label: '5. What ruined the perished rubber bench gloves?', items: [['water', 'Pure water'], ['oxygen', 'Oxygen (chain scission + cross-links)']] }
  ],
  readout: function (s) {
    return [['Spec', s.mono + ' · align: ' + s.align + ' · x-links: ' + s.xl]];
  },
  check: function (v) {
    if (v.mono === 'pe') return 'Polyethylene is too low-strength for the 450 MPa harbour rope spec; pick Nylon 6,6 or Aramid.';
    if (v.align !== 'high') return 'Tangled chains stretch and give; draw and align the fibres so sideways H-bonds share the load.';
    if (v.xl !== 'none') return 'Heavy cross-linking turns the fibre brittle under shock load.';
    if (!MKBench.near(v.mpe, 28050, 15)) return '1000 × 28.05 g/mol = 28,050 g/mol.';
    if (v.glove !== 'oxygen') return 'Oxygen slowly cuts rubber chains and ties rigid new cross-links.';
    return '';
  },
  yes: 'Rope spec passed and the perished-gloves Cold Case is officially closed.',
  answer: { mono: 'aramid', align: 'high', xl: 'none', mpe: '28050', glove: 'oxygen' },
  wrong: { mono: 'pe', align: 'low', xl: 'high', mpe: '2805', glove: 'water' },
  steps: ['Pick Aramid (or Nylon 6,6)', 'Drawn & aligned (90%)', 'Low cross-links (tough)', 'PE n=1000 = 28050 g/mol', 'Gloves ruined by Oxygen']
});
