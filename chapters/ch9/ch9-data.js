/* Matter Kitchen · Batch IX constants and models. One source for Bench Runs, Batch Tests and SymPy answer-key checks. */
(function () {
  // Structural isomer sets (alkane isomers + C2H6O pair)
  window.MK_CH9_ISOMERS = {
    c2h6o: [
      { id: 'ethanol', name: 'Ethanol', formula: 'CH₃CH₂OH', bp: 78.4, state: 'liquid', hbond: true },
      { id: 'ether',   name: 'Dimethyl ether', formula: 'CH₃OCH₃', bp: -24.0, state: 'gas', hbond: false }
    ],
    c5h12: [
      { id: 'npentane',   name: 'n-Pentane',       iupac: 'pentane',             branches: 0, bp: 36.1, chain: 5 },
      { id: 'isopentane', name: 'Isopentane',      iupac: '2-methylbutane',      branches: 1, bp: 27.8, chain: 4 },
      { id: 'neopentane', name: 'Neopentane',      iupac: '2,2-dimethylpropane', branches: 2, bp: 9.5,  chain: 3 }
    ],
    counts: { c4h10: 2, c5h12: 3, c6h14: 5 }
  };

  // Functional group handles on an ethyl/methyl backbone
  window.MK_CH9_HANDLES = {
    oh:    { key: 'oh',    group: '−OH',       family: 'Alcohol',          example: 'Ethanol (CH₃CH₂OH)',             pH: 7.0,  sol: 'High (H-bonds)',        smell: 'Clean spirit',     bp: 78 },
    cooh:  { key: 'cooh',  group: '−COOH',     family: 'Carboxylic acid',  example: 'Acetic acid (CH₃COOH)',          pH: 2.9,  sol: 'High (ionises)',        smell: 'Sharp vinegar',    bp: 118 },
    nh2:   { key: 'nh2',   group: '−NH₂',      family: 'Amine',            example: 'Ethylamine (CH₃CH₂NH₂)',         pH: 11.4, sol: 'High (weak base)',      smell: 'Fishy / ammoniac', bp: 17 },
    ester: { key: 'ester', group: '−COO−',     family: 'Ester',            example: 'Ethyl acetate (CH₃COOC₂H₅)',     pH: 7.0,  sol: 'Low–moderate',          smell: 'Fruity pear',      bp: 77 },
    amide: { key: 'amide', group: '−CONH−',    family: 'Amide',            example: 'Acetamide (CH₃CONH₂)',           pH: 7.0,  sol: 'High (strong H-bonds)', smell: 'Nearly odourless', bp: 221 }
  };

  // Monomers & polymer trend model (clearly stated as a trend model)
  window.MK_CH9_MONOMERS = {
    pe:     { key: 'pe',     name: 'Polyethylene', repeat: '−CH₂−CH₂−',        type: 'Addition',     M: 28.05,  baseMPa: 30,  hbond: 1.0,  baseStretch: 85 },
    nylon:  { key: 'nylon',  name: 'Nylon 6,6',    repeat: '−NH(CH₂)₆NHCO(CH₂)₄CO−', type: 'Condensation', M: 226.32, baseMPa: 95,  hbond: 2.4,  baseStretch: 40 },
    aramid: { key: 'aramid', name: 'Aramid (Kevlar-class)', repeat: '−NH−C₆H₄−NH−CO−C₆H₄−CO−', type: 'Condensation', M: 238.24, baseMPa: 210, hbond: 3.4,  baseStretch: 16 }
  };

  // Cu K-alpha X-ray wavelength (Angstroms) and NaCl reference plane spacing
  window.MK_CH9_LAMBDA = 1.542;
  window.MK_CH9_NACL_D = 2.82;

  window.MK_CH9_MODEL = {
    // Polymer molar mass and trend-model strength/stretch
    polymer: function (monoKey, n, alignPct, xlinks) {
      var m = window.MK_CH9_MONOMERS[monoKey] || window.MK_CH9_MONOMERS.pe;
      var M = n * m.M; // g/mol
      var lenFactor = Math.min(1.6, 0.55 + 0.00055 * n);
      var alignFactor = 0.65 + (alignPct / 100) * 1.45 * (m.hbond / 1.8);
      var xFactor = 1 + xlinks * 0.08;
      var strength = m.baseMPa * lenFactor * alignFactor * xFactor; // MPa (trend model)
      var stretch = Math.max(2, m.baseStretch * (1.2 - 0.0075 * alignPct) / (1 + xlinks * 0.25)); // %
      var brittle = xlinks >= 4 || (monoKey === 'aramid' && xlinks >= 2);
      return { M: M, strength: strength, stretch: stretch, brittle: brittle, mono: m };
    },
    // Multi-wash liquid-liquid extraction: f_left = (1 + K_D * V_o / (n * V_w))^(-n)
    extract: function (kd, n, vo, vw) {
      var fLeft = Math.pow(1 + (kd * vo) / (n * vw), -n);
      var pctRec = (1 - fLeft) * 100;
      return { fLeft: fLeft, pctRec: pctRec };
    },
    // Langmuir / receptor binding fraction: theta = [L] / ([L] + K_d)
    bindTheta: function (L, Kd) {
      return L / (L + Kd);
    },
    // Bragg's law: n * lambda = 2 * d * sin(theta)
    braggThetaDeg: function (n, lambda, d) {
      var s = (n * lambda) / (2 * d);
      if (s >= 1 || s <= 0) return null;
      return Math.asin(s) * 180 / Math.PI;
    },
    braggD: function (n, lambda, thetaDeg) {
      var rad = thetaDeg * Math.PI / 180;
      return (n * lambda) / (2 * Math.sin(rad));
    }
  };
})();
