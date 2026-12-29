/* VII.5 BENCH RUN · TITRATION STAND. Exact charge-balance titration curve + indicator colour. */
(function () {
  var U = MKCH, M = MK_CH7_MODEL;
  var VA = 25.0, CB = 0.100, CA = 0.0832;
  MKBench.run({
    id: 'titration-stand', title: 'TITRATION STAND', hook: 'MK_TOY_TITRATE', aria: 'Titration stand with burette, flask indicator colour, and live pH curve',
    start: { acid: 'acetic', ind: 'phen', vb: 0.0 },
    legend: [['#FFE27A', 'pH curve'], ['#7ED99A', 'half-equivalence (pKa)'], ['#F27430', 'current burette point']],
    controls: [
      { key: 'acid', type: 'seg', label: '25.0 mL analyte (0.0832 M)', items: [['hcl', 'HCl (strong)'], ['acetic', 'Colony vinegar (pKa 4.74)'], ['formic', 'Formic (pKa 3.75)']] },
      { key: 'ind', type: 'seg', label: 'Indicator', items: [['mo', 'Methyl orange'], ['btb', 'Bromothymol blue'], ['phen', 'Phenolphthalein']] },
      { key: 'vb', type: 'slider', label: '0.100 M NaOH added', min: 0, max: 35, step: 0.4, digits: 1, unit: 'mL' },
      { key: 'ans', type: 'entry', label: 'Your answer', step: 0.01, digits: 2 }
    ],
    draw: function (s) {
      var cur = M.titratePH(s.acid, CA, VA, CB, s.vb);
      var col = M.indColour(s.ind, cur.ph);
      var out = '<rect x="20" y="54" width="560" height="306" rx="14" fill="#10262d" stroke="#2B4B57" stroke-width="3"/>';
      out += '<text x="300" y="38" font-size="24" font-weight="700" fill="#E5C06A" text-anchor="middle">V = ' + U.fmt(s.vb, 1) + ' mL · pH ' + U.fmt(cur.ph, 2) + '</text>';
      // Flask on left
      out += '<polygon points="48,325 162,325 128,200 82,200" fill="' + col + '" fill-opacity="0.85" stroke="#9FC4CC" stroke-width="4"/>';
      out += '<rect x="95" y="88" width="20" height="90" rx="5" fill="#5AA2E8" fill-opacity="0.65" stroke="#9FC4CC" stroke-width="3"/>';
      // Curve plot on right (x: 205..555 for 0..35 mL, y: 330..80 for pH 0..14)
      out += '<line x1="205" y1="330" x2="555" y2="330" stroke="#7AC6E8" stroke-width="2"/><line x1="205" y1="80" x2="205" y2="330" stroke="#7AC6E8" stroke-width="2"/>';
      var pts = [], v;
      for (v = 0; v <= 35; v += 0.5) {
        var r = M.titratePH(s.acid, CA, VA, CB, v);
        pts.push((205 + v * 10).toFixed(1) + ',' + (330 - (r.ph / 14) * 240).toFixed(1));
      }
      out += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#FFE27A" stroke-width="4"/>';
      // Half-eq dot
      var rh = M.titratePH(s.acid, CA, VA, CB, cur.vhalf);
      out += '<circle cx="' + (205 + cur.vhalf * 10).toFixed(1) + '" cy="' + (330 - (rh.ph / 14) * 240).toFixed(1) + '" r="8" fill="#7ED99A"/>';
      // Current dot
      out += '<circle cx="' + (205 + s.vb * 10).toFixed(1) + '" cy="' + (330 - (cur.ph / 14) * 240).toFixed(1) + '" r="10" fill="#F27430" stroke="#FFF" stroke-width="3"/>';
      return out;
    },
    readout: function (s) {
      var cur = M.titratePH(s.acid, CA, VA, CB, s.vb);
      return [['Current pH', U.fmt(cur.ph, 2)], ['Equivalence volume', U.fmt(cur.veq, 1) + ' mL'], ['Half-equivalence', U.fmt(cur.vhalf, 1) + ' mL']];
    },
    missions: [
      { id: 'm1', label: 'M1', text: 'Titrate <b>Colony vinegar</b> to half-equivalence (<b>10.4 mL</b>). Enter the pH (= pKa).', steps: ['Colony vinegar', 'Set 10.4 mL', 'Enter pH', 'CHECK'], need: { acid: 'acetic', vb: 10.4 }, setup: 'Select Colony vinegar and set burette to 10.4 mL.', want: 4.74, tol: 0.03, no: 'At half-equivalence (10.4 mL), pH equals pKa = 4.74.', yes: 'Half-equivalence reads pKa = 4.74 — ethanoic acid!' },
      { id: 'm2', label: 'M2', text: 'Drip <b>Colony vinegar</b> to equivalence (<b>20.8 mL</b>) with <b>Phenolphthalein</b>. Enter the equivalence pH.', steps: ['Colony vinegar + Phenolphthalein', 'Set 20.8 mL', 'Enter pH', 'CHECK'], need: { acid: 'acetic', ind: 'phen', vb: 20.8 }, setup: 'Use Colony vinegar, Phenolphthalein, and 20.8 mL.', want: 8.70, tol: 0.05, no: 'Conjugate base hydrolysis lifts equivalence to pH 8.70.', yes: 'Above pH 7 — right inside phenolphthalein’s pink turn!' },
      { id: 'm3', label: 'M3', text: 'Switch to <b>HCl (strong)</b> at equivalence (<b>20.8 mL</b>) with <b>Bromothymol blue</b>. Enter the equivalence pH.', steps: ['Pick HCl + Bromothymol blue', 'Set 20.8 mL', 'Enter pH', 'CHECK'], need: { acid: 'hcl', ind: 'btb', vb: 20.8 }, setup: 'Select HCl, Bromothymol blue, and 20.8 mL.', want: 7.00, tol: 0.04, no: 'Strong acid + strong base meets right at pH 7.00.', yes: 'Strong + strong finishes at neutral pH 7.00.' },
      { id: 'm4', label: 'M4', text: 'Switch to <b>Formic acid</b> at half-equivalence (<b>10.4 mL</b>). Enter its pKa.', steps: ['Pick Formic', 'Set 10.4 mL', 'Enter pH', 'CHECK'], need: { acid: 'formic', vb: 10.4 }, setup: 'Select Formic acid and 10.4 mL.', want: 3.75, tol: 0.05, no: 'Read the half-equivalence pH: about 3.75.', yes: 'Half-equivalence distinguishes formic (3.75) from ethanoic (4.74) immediately!' },
      { id: 'm5', label: 'M5', text: '25.0 mL of vinegar took 20.8 mL of 0.100 M NaOH. Enter the vinegar concentration in mol/L.', steps: ['Ca = (0.100 × 20.8) / 25.0', 'Enter 0.0832', 'CHECK'], want: 0.0832, tol: 0.001, no: 'Ca = (0.100 × 20.8) ÷ 25.0 = 0.0832 mol/L.', yes: '0.0832 mol/L — exact concentration without tasting a drop!' }
    ]
  });
})();
