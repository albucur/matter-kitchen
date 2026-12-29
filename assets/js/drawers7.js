/* Matter Kitchen · APPARATUS and SPECIMEN SHELF drawers, Batch VII · Acids and Bases.
   Adds a BATCH VII tab to both drawers (Batches I to VI keep their own views from drawers.js to drawers6.js).
   Batch VII apparatus: the blood-breath loop (live: adjust breathing rate and skating acid load; watch bicarbonate ratio and blood pH respond).
   Batch VII Specimen Shelf: 32 cards, drawn by code as shaded SVG specimens and structures.
   Colours are drawing conventions and are said to be one. All SVG text is at least 18 units on a 200-420 wide viewBox. */
(function () {
  var prev = window.MKDrawers || {};
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var uid = 0, F = 'font-family="Barlow Semi Condensed, sans-serif"';
  function defs(id) {
    return '<defs><linearGradient id="b7br' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#7a5a1c"/><stop offset=".4" stop-color="#e5c06a"/><stop offset=".6" stop-color="#f3dc9a"/><stop offset="1" stop-color="#7a5a1c"/></linearGradient>' +
      '<linearGradient id="b7gl' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#9fc4cc" stop-opacity=".55"/><stop offset=".45" stop-color="#e8f6f8" stop-opacity=".18"/><stop offset="1" stop-color="#7fa9b3" stop-opacity=".5"/></linearGradient>' +
      '<radialGradient id="b7o' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffd0c6"/><stop offset=".35" stop-color="#e0604a"/><stop offset="1" stop-color="#7d2418"/></radialGradient>' +
      '<radialGradient id="b7h' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="#e6ecef"/><stop offset="1" stop-color="#9aa8ae"/></radialGradient>' +
      '<radialGradient id="b7n' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#b9c8f0"/><stop offset=".4" stop-color="#4f6fc0"/><stop offset="1" stop-color="#23356b"/></radialGradient>' +
      '<radialGradient id="b7c' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#9ba4a8"/><stop offset=".4" stop-color="#495358"/><stop offset="1" stop-color="#1d2326"/></radialGradient>' +
      '<radialGradient id="b7cl' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#c6f5c8"/><stop offset=".4" stop-color="#53b868"/><stop offset="1" stop-color="#1e6330"/></radialGradient></defs>';
  }
  function open(w, h, title) {
    var id = ++uid;
    return { id: id, s: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(title) + '">' + defs(id) + '<rect width="' + w + '" height="' + h + '" rx="12" fill="#0D1D24"/>' };
  }
  function txt(x, y, t, sz, col, anc) {
    return '<text x="' + x + '" y="' + y + '" ' + F + ' font-size="' + Math.max(18, sz || 18) + '" font-weight="700" fill="' + (col || '#ECF2F0') + '" text-anchor="' + (anc || 'middle') + '">' + esc(t) + '</text>';
  }
  function mol(kind, label) {
    return function () {
      var o = open(200, 150, label), id = o.id, s = o.s;
      function sp(cx, cy, r, g) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="url(#' + g + id + ')" stroke="#ECF2F0" stroke-width="1.5"/>'; }
      function bd(x1, y1, x2, y2, dbl) {
        if (dbl) return '<line x1="' + x1 + '" y1="' + (y1 - 3) + '" x2="' + x2 + '" y2="' + (y2 - 3) + '" stroke="#9FC4CC" stroke-width="3"/><line x1="' + x1 + '" y1="' + (y1 + 3) + '" x2="' + x2 + '" y2="' + (y2 + 3) + '" stroke="#9FC4CC" stroke-width="3"/>';
        return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#9FC4CC" stroke-width="4"/>';
      }
      if (kind === 'h3o') s += bd(100, 62, 66, 86) + bd(100, 62, 134, 86) + bd(100, 62, 100, 28) + sp(100, 62, 22, 'b7o') + sp(66, 86, 13, 'b7h') + sp(134, 86, 13, 'b7h') + sp(100, 28, 13, 'b7h');
      else if (kind === 'oh') s += bd(82, 64, 126, 64) + sp(82, 64, 24, 'b7o') + sp(126, 64, 14, 'b7h');
      else if (kind === 'hcl') s += bd(74, 64, 124, 64) + sp(74, 64, 15, 'b7h') + sp(124, 64, 26, 'b7cl');
      else if (kind === 'nh3') s += bd(100, 56, 68, 86) + bd(100, 56, 100, 94) + bd(100, 56, 132, 86) + sp(100, 56, 22, 'b7n') + sp(68, 86, 12, 'b7h') + sp(100, 94, 12, 'b7h') + sp(132, 86, 12, 'b7h');
      else if (kind === 'nh4') s += bd(100, 62, 68, 86) + bd(100, 62, 132, 86) + bd(100, 62, 100, 28) + bd(100, 62, 100, 96) + sp(100, 62, 20, 'b7n') + sp(68, 86, 12, 'b7h') + sp(132, 86, 12, 'b7h') + sp(100, 28, 12, 'b7h') + sp(100, 96, 12, 'b7h');
      else if (kind === 'ch3cooh') s += bd(64, 64, 106, 64) + bd(106, 64, 136, 38, true) + bd(106, 64, 138, 86) + bd(138, 86, 162, 76) + sp(64, 64, 18, 'b7c') + sp(106, 64, 18, 'b7c') + sp(136, 38, 16, 'b7o') + sp(138, 86, 16, 'b7o') + sp(162, 76, 11, 'b7h');
      else if (kind === 'ch3coo') s += bd(64, 64, 108, 64) + bd(108, 64, 140, 40, true) + bd(108, 64, 140, 88) + sp(64, 64, 18, 'b7c') + sp(108, 64, 18, 'b7c') + sp(140, 40, 16, 'b7o') + sp(140, 88, 16, 'b7o');
      else if (kind === 'h2co3') s += bd(100, 62, 100, 30, true) + bd(100, 62, 64, 82) + bd(100, 62, 136, 82) + bd(64, 82, 42, 72) + bd(136, 82, 158, 72) + sp(100, 62, 17, 'b7c') + sp(100, 30, 15, 'b7o') + sp(64, 82, 15, 'b7o') + sp(136, 82, 15, 'b7o') + sp(42, 72, 10, 'b7h') + sp(158, 72, 10, 'b7h');
      else if (kind === 'hco3') s += bd(100, 62, 100, 30, true) + bd(100, 62, 64, 82) + bd(100, 62, 136, 82) + bd(64, 82, 42, 72) + sp(100, 62, 17, 'b7c') + sp(100, 30, 15, 'b7o') + sp(64, 82, 15, 'b7o') + sp(136, 82, 15, 'b7o') + sp(42, 72, 10, 'b7h');
      else if (kind === 'glucose') s += '<polygon points="74,40 116,40 136,68 116,96 74,96 54,68" fill="none" stroke="#9FC4CC" stroke-width="4"/>' + sp(116, 40, 14, 'b7o') + sp(74, 40, 13, 'b7c') + sp(136, 68, 13, 'b7c') + sp(116, 96, 13, 'b7c') + sp(74, 96, 13, 'b7c') + sp(54, 68, 13, 'b7c');
      else if (kind === 'ethanol') s += bd(56, 66, 96, 66) + bd(96, 66, 132, 66) + bd(132, 66, 158, 52) + sp(56, 66, 17, 'b7c') + sp(96, 66, 17, 'b7c') + sp(132, 66, 16, 'b7o') + sp(158, 52, 11, 'b7h');
      else s += bd(74, 64, 114, 64) + bd(114, 64, 142, 40, true) + bd(114, 64, 144, 86) + sp(74, 64, 12, 'b7h') + sp(114, 64, 17, 'b7c') + sp(142, 40, 15, 'b7o') + sp(144, 86, 15, 'b7o');
      return s + txt(100, 136, label, 18, '#E5C06A') + '</svg>';
    };
  }
  function sub(kind, label) {
    return function () {
      var o = open(200, 150, label), id = o.id, s = o.s;
      if (kind === 'lemon') s += '<ellipse cx="100" cy="66" rx="48" ry="34" fill="#E8C94A" stroke="#FFF2A6" stroke-width="3"/><circle cx="100" cy="66" r="20" fill="#F5DF7B"/>';
      else if (kind === 'vinegar') s += '<rect x="74" y="34" width="52" height="72" rx="10" fill="#C97C3A" stroke="#9FC4CC" stroke-width="3"/><rect x="88" y="18" width="24" height="18" fill="url(#b7gl' + id + ')" stroke="#9FC4CC" stroke-width="2"/>';
      else if (kind === 'cabbage') s += '<circle cx="100" cy="66" r="38" fill="#7A3B8C" stroke="#C88AE0" stroke-width="3"/><path d="M74 58 Q100 38 126 58 Q100 84 74 58" fill="none" stroke="#E2B8F2" stroke-width="3"/>';
      else if (kind === 'series') {
        var cols = ['#E0405A', '#D95B8A', '#8E5AC2', '#3895B8', '#3BB273', '#D4B830'];
        cols.forEach(function (c, i) { s += '<rect x="' + (28 + i * 24) + '" y="30" width="18" height="72" rx="8" fill="' + c + '" stroke="#9FC4CC" stroke-width="2"/>'; });
      }
      else if (kind === 'yeast') s += '<ellipse cx="100" cy="78" rx="52" ry="22" fill="#D9C498" stroke="#9A7E4B" stroke-width="2"/><circle cx="82" cy="68" r="7" fill="#F0DFB8"/><circle cx="104" cy="64" r="8" fill="#F0DFB8"/><circle cx="122" cy="72" r="6" fill="#F0DFB8"/>';
      else if (kind === 'dough') s += '<path d="M46 92 Q46 38 100 38 Q154 38 154 92 Z" fill="#EBD7B0" stroke="#B69866" stroke-width="3"/><line x1="78" y1="54" x2="122" y2="54" stroke="#B69866" stroke-width="3"/>';
      else if (kind === 'milk') s += '<rect x="70" y="28" width="60" height="76" rx="10" fill="#EAE6D9" stroke="#9FC4CC" stroke-width="3"/><line x1="70" y1="56" x2="130" y2="56" stroke="#C7B99B" stroke-width="3"/>';
      else if (kind === 'lye') s += '<polygon points="52,96 100,40 148,96" fill="#A6AEB3" stroke="#ECF2F0" stroke-width="2"/><circle cx="100" cy="78" r="8" fill="#ECF2F0"/>';
      else if (kind === 'soap') s += '<rect x="52" y="42" width="96" height="54" rx="14" fill="#E8DCC6" stroke="#7ED99A" stroke-width="3"/>' + txt(100, 76, 'pH 9', 18, '#144A2C');
      else s += '<rect x="68" y="34" width="64" height="72" rx="10" fill="#4A8A68" stroke="#9FC4CC" stroke-width="3"/><rect x="64" y="24" width="72" height="12" rx="4" fill="url(#b7br' + id + ')"/>';
      return s + txt(100, 136, label, 18, '#9FC4CC') + '</svg>';
    };
  }
  function ware(kind, label) {
    return function () {
      var o = open(200, 150, label), id = o.id, s = o.s;
      if (kind === 'burette') s += '<rect x="92" y="16" width="16" height="84" rx="4" fill="url(#b7gl' + id + ')" stroke="#9FC4CC" stroke-width="2"/><rect x="95" y="40" width="10" height="56" fill="#5AA2E8"/><circle cx="100" cy="110" r="4" fill="#5AA2E8"/>';
      else if (kind === 'pipette') s += '<line x1="50" y1="88" x2="148" y2="34" stroke="#9FC4CC" stroke-width="6" stroke-linecap="round"/><ellipse cx="102" cy="60" rx="18" ry="10" transform="rotate(-29 102 60)" fill="#5AA2E8" stroke="#9FC4CC" stroke-width="2"/>';
      else if (kind === 'meter') s += '<rect x="52" y="26" width="96" height="76" rx="10" fill="#1C3440" stroke="#7AC6E8" stroke-width="3"/>' + txt(100, 72, '7.40', 24, '#7ED99A');
      else if (kind === 'strips') s += '<rect x="50" y="32" width="18" height="70" rx="3" fill="#E0405A"/><rect x="78" y="32" width="18" height="70" rx="3" fill="#E5C06A"/><rect x="106" y="32" width="18" height="70" rx="3" fill="#7ED99A"/><rect x="134" y="32" width="18" height="70" rx="3" fill="#3895B8"/>';
      else if (kind === 'rack') s += '<rect x="44" y="74" width="112" height="10" fill="url(#b7br' + id + ')"/><rect x="58" y="28" width="18" height="66" rx="9" fill="#E0405A" stroke="#9FC4CC" stroke-width="2"/><rect x="91" y="28" width="18" height="66" rx="9" fill="#7ED99A" stroke="#9FC4CC" stroke-width="2"/><rect x="124" y="28" width="18" height="66" rx="9" fill="#3895B8" stroke="#9FC4CC" stroke-width="2"/>';
      else if (kind === 'stirrer') s += '<rect x="52" y="76" width="96" height="28" rx="6" fill="#2A4450" stroke="#9FC4CC" stroke-width="2"/><rect x="70" y="28" width="60" height="48" rx="6" fill="url(#b7gl' + id + ')" stroke="#9FC4CC" stroke-width="2"/><rect x="86" y="64" width="28" height="6" rx="3" fill="#ECF2F0"/>';
      else if (kind === 'airlock') s += '<rect x="68" y="48" width="64" height="58" rx="8" fill="#5A8C64" stroke="#9FC4CC" stroke-width="2"/><path d="M100 48 L100 24 Q118 24 118 36 Q118 46 108 46" fill="none" stroke="#E5C06A" stroke-width="4"/>';
      else if (kind === 'flask') s += '<polygon points="62,102 138,102 112,44 88,44" fill="#F29CB8" fill-opacity="0.7" stroke="#9FC4CC" stroke-width="3"/><rect x="88" y="24" width="24" height="20" fill="url(#b7gl' + id + ')" stroke="#9FC4CC" stroke-width="2"/>';
      else if (kind === 'lamp') s += '<circle cx="100" cy="44" r="22" fill="#FFE27A" stroke="#FFF" stroke-width="3"/><line x1="86" y1="66" x2="86" y2="100" stroke="#E5C06A" stroke-width="4"/><line x1="114" y1="66" x2="114" y2="100" stroke="#E5C06A" stroke-width="4"/>';
      else s += '<rect x="74" y="40" width="44" height="62" rx="8" fill="#5AA2E8" fill-opacity="0.6" stroke="#9FC4CC" stroke-width="2"/><path d="M96 40 L96 24 L132 34" fill="none" stroke="#ECF2F0" stroke-width="4"/>';
      return s + txt(100, 136, label, 18, '#7ED99A') + '</svg>';
    };
  }

  var CARDS = [
    /* 12 molecule / structure models */
    ['model', mol('h3o', 'H₃O⁺'), 'Hydronium ion', 'H₃O⁺', 'What a free proton becomes in water: H₂O carrying an extra H⁺.'],
    ['model', mol('oh', 'OH⁻'), 'Hydroxide ion', 'OH⁻', 'Water missing a proton; the signature ion of strong bases in water.'],
    ['model', mol('ch3cooh', 'CH₃COOH'), 'Ethanoic acid', 'CH₃COOH', 'The weak acid of vinegar (Ka = 1.8 × 10⁻⁵, pKa = 4.74).'],
    ['model', mol('ch3coo', 'CH₃COO⁻'), 'Ethanoate ion', 'CH₃COO⁻', 'Conjugate base of ethanoic acid; makes weak-acid endpoints land above pH 7.'],
    ['model', mol('h2co3', 'H₂CO₃'), 'Carbonic acid', 'H₂CO₃', 'Formed when CO₂ dissolves in water; the acid half of the blood buffer.'],
    ['model', mol('hco3', 'HCO₃⁻'), 'Bicarbonate ion', 'HCO₃⁻', 'Base partner in blood, kept at about 20:1 over dissolved CO₂/H₂CO₃.'],
    ['model', mol('glucose', 'C₆H₁₂O₆'), 'Glucose', 'C₆H₁₂O₆', 'Simple sugar yeast enzymes ferment into ethanol and carbon dioxide.'],
    ['model', mol('ethanol', 'C₂H₅OH'), 'Ethanol', 'C₂H₅OH', 'Made by yeast fermentation; oxidised by bacteria into vinegar.'],
    ['model', mol('hcl', 'HCl'), 'Hydrochloric acid', 'HCl', 'Strong acid with zero oxygen — Davy used it to break Lavoisier’s rule.'],
    ['model', mol('nh3', 'NH₃'), 'Ammonia', 'NH₃', 'A weak base with no OH⁻: it catches a proton from water (Kb = 1.8 × 10⁻⁵).'],
    ['model', mol('nh4', 'NH₄⁺'), 'Ammonium ion', 'NH₄⁺', 'Conjugate acid of ammonia (Ka = 5.6 × 10⁻¹⁰).'],
    ['model', mol('hcooh', 'HCOOH'), 'Formic acid', 'HCOOH', 'Stronger weak acid than vinegar (pKa = 3.75), found in ant stings.'],
    /* 10 substances */
    ['sub', sub('lemon', 'Lemon'), 'Lemon', '', 'Citric acid in lemon juice reads near pH 2 and turns cabbage juice bright red.'],
    ['sub', sub('vinegar', 'Vinegar'), 'Vinegar', '', 'Dilute ethanoic acid made by fermentation; colony sample measures 0.0832 mol/L.'],
    ['sub', sub('cabbage', 'Red cabbage'), 'Red cabbage', '', 'Contains anthocyanin dyes that shift colour smoothly across the pH scale.'],
    ['sub', sub('series', 'Indicator row'), 'Cabbage indicator series', '', 'Seven-tube colour ladder from red (pH 2) through violet (pH 7) to yellow (pH 13).'],
    ['sub', sub('yeast', 'Yeast'), 'Yeast', '', 'Single-celled fungus whose enzymes run fermentation even outside the cell.'],
    ['sub', sub('dough', 'Bread dough'), 'Bread dough', '', 'Rises as yeast turns sugar into pockets of CO₂ gas.'],
    ['sub', sub('milk', 'Sour milk'), 'Sour milk', '', 'Lactic acid from bacteria drops milk pH until its proteins curdle.'],
    ['sub', sub('lye', 'Wood-ash lye'), 'Wood-ash lye', '', 'Slippery strong-base solution used for soap; excess lye makes soap sting.'],
    ['sub', sub('soap', 'Mild soap'), 'Mild soap bar', '', 'Repaired colony soap with excess fat: pH 9 instead of pH 12 (1000× less OH⁻).'],
    ['sub', sub('brine', 'Ferment jar'), 'Brine ferment jar', '', 'Controlled acid fermentation keeps food safe from spoilage microbes.'],
    /* 10 glassware and apparatus */
    ['glass', ware('burette', 'Burette'), 'Burette', '', 'Tall graduated tube with a tap for delivering base one drop at a time.'],
    ['glass', ware('pipette', 'Pipette'), 'Pipette', '', 'Measures an exact fixed volume (such as 25.0 mL) of unknown acid.'],
    ['glass', ware('meter', 'pH meter'), 'pH meter', '', 'Glass electrode plus amplifier (Beckman 1934) for direct pH readings.'],
    ['glass', ware('strips', 'pH strips'), 'Indicator strips', '', 'Paper dipped in mixed dyes for quick bench pH checks.'],
    ['glass', ware('rack', 'Test-tube rack'), 'Test-tube rack', '', 'Holds a 10× serial dilution ladder side by side for colour comparison.'],
    ['glass', ware('stirrer', 'Stirrer'), 'Magnetic stirrer', '', 'Keeps a titration flask well mixed as each drop lands.'],
    ['glass', ware('airlock', 'Airlock jar'), 'Airlock jar', '', 'Lets fermentation CO₂ bubble out while keeping outside air away.'],
    ['glass', ware('flask', 'Conical flask'), 'Conical flask', '', 'Sloped sides let you swirl a titration without splashing.'],
    ['glass', ware('lamp', 'Conductivity lamp'), 'Conductivity lamp', '', 'Glows bright in strong electrolytes and dim in weak ones at equal molarity.'],
    ['glass', ware('wash', 'Wash bottle'), 'Wash bottle', '', 'Rinses electrode tips and flask walls with distilled water.']
  ];
  var KIND = { model: 'STRUCTURE', sub: 'SUBSTANCE', glass: 'GLASSWARE' };

  /* ---------- blood-breath loop apparatus ---------- */
  function loopState(breath, skating) {
    // breath: 0 (slow), 1 (steady), 2 (fast bench breathing)
    // skating: boolean (adds acid load)
    var co2 = breath === 0 ? 1.45 : (breath === 1 ? 1.0 : 0.72);
    var hco3 = skating ? 16.5 : 20.0;
    if (breath === 2 && skating) co2 = 0.82;
    var ratio = hco3 / co2;
    var ph = 6.10 + Math.log(ratio) / Math.LN10;
    return { co2: co2, hco3: hco3, ratio: ratio, ph: ph };
  }
  function loopSVG(breath, skating) {
    var st = loopState(breath, skating);
    var o = open(420, 280, 'Blood-breath loop at pH ' + st.ph.toFixed(2)), s = o.s;
    var col = (st.ph >= 7.35 && st.ph <= 7.45) ? '#7ED99A' : '#F27430';
    s += '<rect x="20" y="24" width="165" height="82" rx="10" fill="#152B34" stroke="#F27430" stroke-width="2.5"/>';
    s += txt(102, 56, 'MUSCLES', 18, '#F27430') + txt(102, 86, skating ? 'Hard shift (+H⁺)' : 'Resting', 18, '#ECF2F0');
    s += '<rect x="235" y="24" width="165" height="82" rx="10" fill="#152B34" stroke="#7AC6E8" stroke-width="2.5"/>';
    s += txt(317, 56, 'LUNGS', 18, '#7AC6E8') + txt(317, 86, breath === 0 ? 'Slow breath' : (breath === 1 ? 'Steady' : 'Fast exhale'), 18, '#ECF2F0');
    s += '<rect x="30" y="136" width="360" height="118" rx="12" fill="#102420" stroke="' + col + '" stroke-width="3"/>';
    s += txt(210, 172, 'Blood pH ' + st.ph.toFixed(2) + '  (ratio ' + st.ratio.toFixed(1) + ' : 1)', 20, col);
    s += txt(210, 206, 'CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻', 18, '#ECF2F0');
    s += txt(210, 238, (st.ph >= 7.35 && st.ph <= 7.45) ? 'Steady infirmary band (7.35–7.45)' : (st.ph < 7.35 ? 'Low pH: breathe faster to vent CO₂' : 'High pH: slow breathing to keep CO₂'), 18, '#E5C06A');
    return s + '</svg>';
  }
  function loopHTML() {
    return '<div class="b7-loop"><p class="b7-hint">Change breathing rate or turn on a hard skating shift. Blowing off CO₂ shifts the equilibrium left and pulls blood pH back into 7.35–7.45.</p>' +
      '<div class="b7-loopstage">' + loopSVG(1, false) + '</div>' +
      '<div class="mk-ctl-row"><button type="button" class="mk-btn b7-b0">Slow breath</button><button type="button" class="mk-btn b7-b1">Steady</button><button type="button" class="mk-btn b7-b2">Fast breath</button><button type="button" class="mk-btn b7-skate">Toggle hard shift</button></div></div>';
  }
  function mountLoop(host) {
    var breath = 1, skating = false;
    function draw() { host.querySelector('.b7-loopstage').innerHTML = loopSVG(breath, skating); }
    host.querySelector('.b7-b0').onclick = function () { breath = 0; draw(); };
    host.querySelector('.b7-b1').onclick = function () { breath = 1; draw(); };
    host.querySelector('.b7-b2').onclick = function () { breath = 2; draw(); };
    host.querySelector('.b7-skate').onclick = function () { skating = !skating; draw(); };
  }
  var APPARATUS = [
    { name: 'Blood–breath loop', live: true, draw: function () { return loopSVG(1, false); },
      parts: ['Bicarbonate buffer (pKa 6.10, ratio ~20:1)', 'Muscles add H⁺ during hard skating', 'Lungs blow off CO₂ (Le Chatelier)', 'Keeps blood inside pH 7.35–7.45'],
      text: 'Blood is an open buffer: bicarbonate catches incoming protons, and fast breathing vents CO₂ so the equilibrium resets.' }
  ];

  /* ---------- drawer switching (7-way Batch I–VII) ---------- */
  var ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
  function tabs(cur) {
    return '<div class="mk-picks b2-batchtabs" role="tablist" aria-label="Batch" style="margin-bottom:10px">' +
      [1, 2, 3, 4, 5, 6, 7].map(function (b) { return '<button type="button" class="mk-pick" role="tab" data-b="' + b + '" aria-selected="' + (cur === b) + '" aria-pressed="' + (cur === b) + '">' + 'BATCH ' + ROMAN[b] + '</button>'; }).join('') + '</div>';
  }
  function styleTabs() {
    if (document.getElementById('b7-drawer-css')) return;
    var st = document.createElement('style'); st.id = 'b7-drawer-css';
    st.textContent = '.b7-loopstage svg{width:100%;max-width:520px;display:block;margin:.4rem auto}.b7-hint{font-size:1rem}' +
      /* Batch VII Specimen Shelf on a narrow portrait screen (768 px): 3 columns so 18-unit text stays >= 16 px */
      '@media (min-width: 701px) and (max-width: 820px) and (orientation: portrait) { .mk-shelf:has([data-spec7]) { grid-template-columns: repeat(3, minmax(0, 1fr)); } }';
    document.head.appendChild(st);
  }
  function closeTop() {
    var veils = document.querySelectorAll('.mk-veil'), v = veils[veils.length - 1];
    var c = v && v.querySelector('[data-close]'); if (c) c.click();
  }
  function go(b, which) {
    closeTop();
    if (b === 7) return which === 'app' ? apparatus7() : shelf7();
    if (b === 6 && prev.batch6) { which === 'app' ? prev.batch6.apparatus() : prev.batch6.shelf(); return addTab(which); }
    if (b === 5 && prev.batch5) { which === 'app' ? prev.batch5.apparatus() : prev.batch5.shelf(); return addTab(which); }
    if (b === 4 && prev.batch4) { which === 'app' ? prev.batch4.apparatus() : prev.batch4.shelf(); return addTab(which); }
    if (b === 3 && prev.batch3) { which === 'app' ? prev.batch3.apparatus() : prev.batch3.shelf(); return addTab(which); }
    if (b === 2 && prev.batch2) { which === 'app' ? prev.batch2.apparatus() : prev.batch2.shelf(); return addTab(which); }
    // Batch I: delegate to earlier drawers' Batch I view, then append the Batch VII tab.
    (which === 'app' ? prev.apparatus : prev.shelf)();
    addTab(which);
  }
  function wire(body, which) {
    body.querySelectorAll('.b2-batchtabs [data-b]').forEach(function (b) {
      var n = +b.getAttribute('data-b');
      b.onclick = function () { go(n, which); };
    });
  }
  function addTab(which) {
    var veils = document.querySelectorAll('.mk-veil'), v = veils[veils.length - 1]; if (!v) return;
    var body = v.querySelector('.mk-pop-body'), tb = body.querySelector('.b2-batchtabs');
    if (!tb) { var t = document.createElement('div'); t.innerHTML = tabs(1); tb = t.firstChild; body.insertBefore(tb, body.firstChild); }
    if (!tb.querySelector('[data-b="7"]')) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'mk-pick'; b.setAttribute('role', 'tab'); b.setAttribute('data-b', '7'); b.setAttribute('aria-selected', 'false'); b.setAttribute('aria-pressed', 'false'); b.textContent = 'BATCH VII';
      tb.appendChild(b);
    }
    wire(body, which);
  }
  function apparatus7() {
    styleTabs();
    var html = tabs(7) + '<p>Live tools of the Batch VII bench. Tap a tool to use it.</p><div class="mk-app-grid">' + APPARATUS.map(function (a, i) {
      return '<figure class="mk-app"><button type="button" class="mk-app-art" data-app7="' + i + '" aria-label="Open: ' + esc(a.name) + '">' + a.draw() + '</button><figcaption><b>' + esc(a.name) + '</b><ul>' + a.parts.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul><p>' + esc(a.text) + '</p></figcaption></figure>';
    }).join('') + '</div>';
    var m = MKUI.modal({ title: 'Apparatus · Batch VII', html: html });
    wire(m.body, 'app');
    m.body.querySelectorAll('[data-app7]').forEach(function (b) {
      b.onclick = function () { var big = MKUI.modal({ title: 'Blood–breath loop', html: loopHTML() }); mountLoop(big.body); };
    });
  }
  function shelf7() {
    styleTabs();
    var html = tabs(7) + '<p>Batch VII: ' + CARDS.length + ' cards. Structures and specimens are shaded drawings made by code; colours are a convention.</p><div class="mk-shelf">' + CARDS.map(function (c, i) {
      return '<button type="button" class="mk-spec" data-spec7="' + i + '"><span class="mk-spec-art">' + c[1]() + '</span><span class="mk-spec-kind">' + KIND[c[0]] + '</span><b>' + esc(c[2]) + '</b></button>';
    }).join('') + '</div>';
    var m = MKUI.modal({ title: 'Specimen Shelf · Batch VII', html: html });
    wire(m.body, 'shelf');
    m.body.querySelectorAll('[data-spec7]').forEach(function (b) {
      b.onclick = function () {
        var c = CARDS[+b.getAttribute('data-spec7')];
        MKUI.modal({ title: c[2], html: '<div class="mk-spec-big">' + c[1]() + '</div>' + (c[3] ? '<p class="mk-spec-f">' + esc(c[3]) + '</p>' : '') + '<p>' + esc(c[4]) + '</p><p class="mk-note">Drawing made by code. Atom colours are a convention.</p>' });
      };
    });
  }

  window.MKDrawers = {
    apparatus: function () { if (prev.apparatus) { prev.apparatus(); addTab('app'); } else apparatus7(); },
    shelf: function () { if (prev.shelf) { prev.shelf(); addTab('shelf'); } else shelf7(); },
    batch2: prev.batch2, batch3: prev.batch3, batch4: prev.batch4, batch5: prev.batch5, batch6: prev.batch6,
    batch7: { apparatus: apparatus7, shelf: shelf7 }
  };
})();
