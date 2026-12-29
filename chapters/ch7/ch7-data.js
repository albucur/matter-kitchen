/* Matter Kitchen · Batch VII constants and models. One source for Bench Runs, Batch Tests and SymPy answer-key checks. */
(function () {
  var KW = 1.0e-14;
  window.MK_CH7_KW = KW;

  // Acids & bases used in Lamp Jars (VII.3) and Titration Stand (VII.5)
  window.MK_CH7_ACIDS = {
    hcl:    { name: 'Hydrochloric acid (HCl)',     strong: true,  Ka: null,    pKa: null },
    formic: { name: 'Formic acid (HCOOH)',         strong: false, Ka: 1.8e-4,  pKa: 3.7447 },
    acetic: { name: 'Ethanoic acid (CH₃COOH)',     strong: false, Ka: 1.8e-5,  pKa: 4.7447 },
    h2co3:  { name: 'Carbonic acid (CO₂/H₂CO₃)',   strong: false, Ka: 7.9433e-7, pKa: 6.10 }
  };

  // Buffer pairs for Buffer Bath (VII.4)
  window.MK_CH7_BUFFERS = {
    acetic:    { name: 'Ethanoic / ethanoate',     pKa: 4.74, Ka: 1.8e-5 },
    carbonic:  { name: 'Carbonic / bicarbonate',   pKa: 6.10, Ka: 7.9433e-7 },
    phosphate: { name: 'Phosphate (H₂PO₄⁻/HPO₄²⁻)', pKa: 7.21, Ka: 6.166e-8 }
  };

  // Indicators for Titration Stand (VII.5)
  window.MK_CH7_IND = {
    mo:   { name: 'Methyl orange',     lo: 3.1, hi: 4.4, acidCol: '#E0405A', midCol: '#E59A38', baseCol: '#E8C94A' },
    btb:  { name: 'Bromothymol blue',  lo: 6.0, hi: 7.6, acidCol: '#E8C94A', midCol: '#4EB87A', baseCol: '#3895B8' },
    phen: { name: 'Phenolphthalein',   lo: 8.2, hi: 10.0, acidCol: '#C8DCE0', midCol: '#F2A8C0', baseCol: '#E04888' }
  };

  window.MK_CH7_MODEL = {
    // Exact strong acid / strong base pH including water autoionisation term
    strongPH: function (kind, c) {
      var h;
      if (kind === 'acid') {
        h = 0.5 * (c + Math.sqrt(c * c + 4 * KW));
      } else {
        var oh = 0.5 * (c + Math.sqrt(c * c + 4 * KW));
        h = KW / oh;
      }
      var ph = -Math.log(h) / Math.LN10;
      return { h: h, oh: KW / h, ph: ph, poh: 14 - ph };
    },
    // Exact quadratic Ka solve for weak or strong acid at molarity c
    acidSolve: function (key, c) {
      var a = window.MK_CH7_ACIDS[key] || window.MK_CH7_ACIDS.acetic;
      var h, frac;
      if (a.strong) {
        h = 0.5 * (c + Math.sqrt(c * c + 4 * KW));
        frac = 1;
      } else {
        // x^2 + Ka*x - Ka*c = 0
        h = 0.5 * (-a.Ka + Math.sqrt(a.Ka * a.Ka + 4 * a.Ka * c));
        if (h < 1e-7) h = Math.sqrt(a.Ka * c + KW);
        frac = Math.min(1, h / c);
      }
      var ph = -Math.log(h) / Math.LN10;
      var glow = Math.min(1, Math.pow(h / 0.10, 0.38));
      return { h: h, ph: ph, pct: 100 * frac, glow: glow };
    },
    // Buffer Bath: Henderson-Hasselbalch with stoichiometric acid/base insult (insult > 0 = strong acid added, < 0 = strong base added)
    bufferSolve: function (pairKey, cHA, cA, insult) {
      var b = window.MK_CH7_BUFFERS[pairKey] || window.MK_CH7_BUFFERS.carbonic;
      var ha = cHA + insult;
      var a = cA - insult;
      var exhausted = false, ph;
      if (a <= 1e-6) {
        exhausted = true;
        var excessH = Math.max(1e-7, -a);
        ph = -Math.log(excessH) / Math.LN10;
        a = 0;
      } else if (ha <= 1e-6) {
        exhausted = true;
        var excessOH = Math.max(1e-7, -ha);
        ph = 14 + Math.log(excessOH) / Math.LN10;
        ha = 0;
      } else {
        ph = b.pKa + Math.log(a / ha) / Math.LN10;
      }
      return { ha: ha, a: a, ph: ph, ratio: ha > 0 ? a / ha : 999, exhausted: exhausted };
    },
    // Exact charge-balance solve for titrating Va mL of Ca mol/L acid with Vb mL of Cb mol/L strong base (NaOH)
    // [H+] + [Na+] = [OH-] + [A-] => h + cb_eff = Kw/h + ca_eff * alpha(h)
    titratePH: function (acidKey, Ca, Va, Cb, Vb) {
      var a = window.MK_CH7_ACIDS[acidKey] || window.MK_CH7_ACIDS.acetic;
      var Vt = Va + Vb;
      var ca = (Ca * Va) / Vt;
      var cb = (Cb * Vb) / Vt;
      function f(h) {
        var alpha = a.strong ? 1 : (a.Ka / (h + a.Ka));
        return h + cb - (KW / h) - ca * alpha;
      }
      var lo = 1e-14, hi = 1.0, i, mid;
      // Bisection in log10(h) space from pH 0 to 14
      var plo = 0.0, phi = 14.0;
      for (i = 0; i < 64; i++) {
        mid = 0.5 * (plo + phi);
        var h = Math.pow(10, -mid);
        if (f(h) > 0) plo = mid; else phi = mid;
      }
      var ph = 0.5 * (plo + phi);
      var veq = (Ca * Va) / Cb;
      return { ph: ph, veq: veq, vhalf: 0.5 * veq };
    },
    indColour: function (indKey, ph) {
      var ind = window.MK_CH7_IND[indKey] || window.MK_CH7_IND.phen;
      if (ph < ind.lo) return ind.acidCol;
      if (ph > ind.hi) return ind.baseCol;
      return ind.midCol;
    }
  };
})();
