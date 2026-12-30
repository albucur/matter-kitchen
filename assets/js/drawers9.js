/* Matter Kitchen · APPARATUS and SPECIMEN SHELF drawers, Batch IX · Long Chains & Molecules That Heal.
   Adds a BATCH IX tab to both drawers (Batches I to VIII keep their own views from drawers.js to drawers8.js).
   Batch IX apparatus: Bragg Planes (live: tilt beam angle theta and change spacing d; watch constructive interference).
   Batch IX Specimen Shelf: 32 cards, drawn by code as shaded SVG specimens and structures.
   Colours are drawing conventions and are said to be one. All SVG text is at least 18 units on a 200-420 wide viewBox. */
(function () {
  var prev = window.MKDrawers || {};
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var uid = 0, F = 'font-family="Barlow Semi Condensed, sans-serif"';
  function open(w, h, title) {
    var id = ++uid;
    return { id: id, s: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(title) + '"><rect width="' + w + '" height="' + h + '" rx="12" fill="#0D1D24"/>' };
  }
  function txt(x, y, t, sz, col, anc) {
    return '<text x="' + x + '" y="' + y + '" ' + F + ' font-size="' + Math.max(18, sz || 18) + '" font-weight="700" fill="' + (col || '#ECF2F0') + '" text-anchor="' + (anc || 'middle') + '">' + esc(t) + '</text>';
  }
  function badge(col, tag, sym, sub) {
    return function () {
      var o = open(200, 150, tag), s = o.s;
      s += '<rect x="14" y="14" width="172" height="122" rx="12" fill="#10242C" stroke="' + col + '" stroke-width="3"/>';
      s += '<circle cx="100" cy="60" r="30" fill="' + col + '" fill-opacity=".22" stroke="' + col + '" stroke-width="3"/>';
      s += txt(100, 67, sym, 18, col);
      s += txt(100, 120, sub, 18, '#ECF2F0');
      return s + '</svg>';
    };
  }
  var CARDS = [
    ['model', badge('#4FD1B5', 'Ethanol', 'CH₃CH₂OH', 'bp 78.4 °C'), 'Ethanol', 'CH₃CH₂OH', 'Polar −OH forms hydrogen bonds, making ethanol a liquid at room temperature.'],
    ['model', badge('#F27430', 'Dimethyl ether', 'CH₃OCH₃', 'bp −24 °C'), 'Dimethyl ether', 'CH₃OCH₃', 'Structural isomer of ethanol with no O–H bond; gas at room temperature.'],
    ['model', badge('#4FD1B5', 'n-Pentane', 'C₅H₁₂', 'bp 36.1 °C'), 'n-Pentane', 'CH₃(CH₂)₃CH₃', 'Straight five-carbon chain with wide surface contact and highest C₅H₁₂ boiling point.'],
    ['model', badge('#E5C06A', 'Isopentane', 'C₅H₁₂', 'bp 27.8 °C'), 'Isopentane (2-methylbutane)', '(CH₃)₂CHCH₂CH₃', 'Single-branched C₅H₁₂ isomer; rotating it on paper does not make a new isomer.'],
    ['model', badge('#F27430', 'Neopentane', 'C₅H₁₂', 'bp 9.5 °C'), 'Neopentane (2,2-dimethylpropane)', 'C(CH₃)₄', 'Compact ball-like C₅H₁₂ isomer with minimal London contact and lowest boiling point.'],
    ['model', badge('#4FD1B5', 'Urea', '(NH₂)₂CO', 'Wöhler 1828'), 'Urea', '(NH₂)₂CO', 'Synthesised from inorganic ammonium cyanate in 1828, cracking vitalism.'],
    ['model', badge('#E5C06A', 'Benzene', 'C₆H₆', '6-C ring'), 'Benzene ring', 'C₆H₆', 'Flat six-carbon ring with six delocalised electrons shared evenly around the loop.'],
    ['model', badge('#4FD1B5', 'Hydroxyl handle', '−OH', 'Alcohol'), 'Hydroxyl group (−OH)', 'R−OH', 'Polar handle that hydrogen-bonds with water; neutral pH 7.'],
    ['model', badge('#F27430', 'Carboxyl handle', '−COOH', 'Acid pH 2.9'), 'Carboxyl group (−COOH)', 'R−COOH', 'Weak organic acid handle; donates H⁺ because two oxygens share the anion charge.'],
    ['model', badge('#5AA2E8', 'Amine handle', '−NH₂', 'Base pH 11'), 'Amine group (−NH₂)', 'R−NH₂', 'Nitrogen lone pair accepts H⁺ from water to act as a weak base.'],
    ['model', badge('#E5C06A', 'Ester link', '−COO−', 'Fruity'), 'Ester group (−COO−)', 'R−COO−R′', 'Formed by acid + alcohol condensation with loss of one H₂O molecule.'],
    ['model', badge('#4FD1B5', 'Amide link', '−CONH−', 'H-bonded'), 'Amide group (−CONH−)', 'R−CONH−R′', 'Formed from carboxyl + amine losing H₂O; backbone of nylon and proteins.'],
    ['model', badge('#E5C06A', 'Ethyl acetate', 'CH₃COOC₂H₅', '88.11 g/mol'), 'Ethyl acetate', 'CH₃COOC₂H₅', 'Fruity pear-scented ester formed reversibly from acetic acid and ethanol.'],
    ['model', badge('#E5C06A', 'Vanillin', 'C₈H₈O₃', '3 handles'), 'Vanillin', 'C₈H₈O₃', 'Benzene ring wearing aldehyde, methoxy, and hydroxyl handles.'],
    ['model', badge('#4FD1B5', 'Salicylic acid', 'C₇H₆O₃', 'Willow bark'), 'Salicylic acid', 'C₇H₆O₃', 'Willow-bark molecule combining a benzene ring with −COOH and −OH handles.'],
    ['model', badge('#4FD1B5', 'Ethene monomer', 'CH₂=CH₂', '28.05 g/mol'), 'Ethene (ethylene)', 'CH₂=CH₂', 'Double-bond monomer that opens to form addition polyethylene chains.'],
    ['sub',   badge('#9FC4CC', 'Polyethylene', '[−CH₂−]ₙ', 'Addition'), 'Polyethylene (PE)', '[−CH₂−CH₂−]ₙ', 'Addition polymer; 1,000 units give M ≈ 28,050 g/mol. Thermoplastic.'],
    ['sub',   badge('#4FD1B5', 'Nylon 6,6', '226.32', 'Condensation'), 'Nylon 6,6 fibre', '[−NH(CH₂)₆NHCO(CH₂)₄CO−]ₙ', 'Carothers (1935) condensation polyamide; strong sideways H-bonds.'],
    ['sub',   badge('#E5C06A', 'Para-aramid', '238.24', 'Aligned rings'), 'Para-aramid fibre', '[−NH−C₆H₄−NH−CO−C₆H₄−CO−]ₙ', 'Kwolek (1965) spun aligned rigid ring chains stronger than steel by weight.'],
    ['sub',   badge('#F27430', 'Perished rubber', 'O₂ attack', 'Cold case'), 'Oxidised rubber', 'Cross-linked', 'Oxygen cuts elastic chains and ties brittle cross-links — Cold Case closed.'],
    ['sub',   badge('#4FD1B5', 'Penicillin core', '4-ring', 'Hodgkin 1945'), 'Penicillin core', 'C₁₆H₁₈N₂O₄S', 'Strained four-atom beta-lactam ring solved by Dorothy Hodgkin in 1945.'],
    ['sub',   badge('#E5C06A', 'Agar clear ring', 'Mould', 'Fleming 1928'), 'Penicillium agar plate', 'Clear zone', 'Mould colony secreting antibiotic that clears a ring of bacteria.'],
    ['sub',   badge('#5AA2E8', 'Partition layers', 'K_D = 4', '2 washes 88.9%'), 'Two-layer partition', 'K_D = c_org/c_aq', 'Splitting solvent into multiple smaller washes beats one large wash.'],
    ['sub',   badge('#4FD1B5', 'Enzyme pocket', 'θ=[L]/([L]+K_d)', 'Lock & key'), 'Active-site pocket', 'Selectivity', '3D geometry and charge patches let a medicine hit germ enzymes and spare ours.'],
    ['sub',   badge('#F27430', 'Resistance', 'Open case', 'Still active'), 'Antibiotic resistance', 'Open case', 'Bacteria evolving enzymes that cut drug rings before they dock.'],
    ['glass', badge('#E5C06A', 'Sep funnel', '2 layers', 'Principle'), 'Separating funnel', '', 'Separates immiscible organic and aqueous layers by density (principle only).'],
    ['glass', badge('#4FD1B5', 'Draw clamp', 'Aligned', 'Fibre rig'), 'Fibre tension clamp', '', 'Draws polymer filaments taut so chains align and share load via H-bonds.'],
    ['glass', badge('#5AA2E8', 'Cu X-ray tube', 'λ=1.542 Å', 'Cu Kα'), 'Copper X-ray source', 'λ = 1.542 Å', 'Produces X-rays short enough to diffract from ~1–3 Å crystal planes.'],
    ['glass', badge('#E5C06A', 'Spot plate', 'Bragg', 'Reciprocal'), 'Diffraction plate', 'nλ = 2d sin θ', 'Records symmetrical spot constellations inverted into electron-density maps.'],
    ['glass', badge('#4FD1B5', 'NaCl crystal', 'd=2.82 Å', 'θ=15.9°'), 'Salt reference crystal', 'NaCl', 'Reference crystal giving 1st-order Cu Kα spot at 15.9° and 2nd at 33.1°.'],
    ['glass', badge('#E5C06A', 'Magnifier', 'Loupe', 'Inspect'), 'Crystallographer loupe', '', 'Brass loupe used to measure spot spacing on photographic diffraction plates.'],
    ['glass', badge('#4FD1B5', 'SAR ledger', '1 group', 'Elion 1944'), 'SAR trial ledger', '', 'Tracks one-group-at-a-time analogue tests and their falsification criteria.']
  ];
  var KIND = { model: 'STRUCTURE', sub: 'SUBSTANCE', glass: 'GLASSWARE' };

  /* ---------- live Bragg Planes apparatus ---------- */
  var LAM = 1.542;
  function braggSVG(d, thetaDeg) {
    var rad = thetaDeg * Math.PI / 180;
    var pathDiff = 2 * d * Math.sin(rad);
    var order = pathDiff / LAM;
    var nearest = Math.max(1, Math.round(order));
    var err = Math.abs(order - nearest);
    var hit = err < 0.06;
    var col = hit ? '#4FD1B5' : '#E5C06A';
    var o = open(420, 300, 'Bragg planes at spacing ' + d.toFixed(2) + ' A and angle ' + thetaDeg.toFixed(1) + ' deg'), s = o.s;
    var gap = Math.round(40 + (d - 1.8) * 28);
    var y1 = 112, y2 = Math.min(220, y1 + gap);
    s += '<line x1="28" y1="' + y1 + '" x2="392" y2="' + y1 + '" stroke="#4FD1B5" stroke-width="2" stroke-dasharray="6 5"/>';
    s += '<line x1="28" y1="' + y2 + '" x2="392" y2="' + y2 + '" stroke="#4FD1B5" stroke-width="2" stroke-dasharray="6 5"/>';
    [90, 210, 330].forEach(function (x) {
      s += '<circle cx="' + x + '" cy="' + y1 + '" r="8" fill="#4FD1B5"/><circle cx="' + x + '" cy="' + y2 + '" r="8" fill="#4FD1B5"/>';
    });
    var dy = Math.round(Math.tan(rad) * 120);
    s += '<line x1="90" y1="' + Math.max(20, y1 - dy) + '" x2="210" y2="' + y1 + '" stroke="#F27430" stroke-width="4"/>';
    s += '<line x1="210" y1="' + y1 + '" x2="330" y2="' + Math.max(20, y1 - dy) + '" stroke="' + col + '" stroke-width="4"/>';
    s += '<line x1="90" y1="' + Math.max(30, y2 - dy) + '" x2="210" y2="' + y2 + '" stroke="#E5C06A" stroke-width="4"/>';
    s += '<line x1="210" y1="' + y2 + '" x2="330" y2="' + Math.max(30, y2 - dy) + '" stroke="' + col + '" stroke-width="4"/>';
    s += txt(210, 254, 'd = ' + d.toFixed(2) + ' Å · θ = ' + thetaDeg.toFixed(1) + '° · 2d sin θ = ' + pathDiff.toFixed(2) + ' Å', 18, '#ECF2F0');
    s += txt(210, 284, hit ? ('BRIGHT SPOT! (n = ' + nearest + ' · in phase)') : ('Out of phase (' + order.toFixed(2) + ' λ)'), 18, hit ? '#4FD1B5' : '#F27430');
    return s + '</svg>';
  }
  function braggHTML() {
    return '<div class="b9-bragg"><p class="b9-hint">Tilt the X-ray beam angle θ or adjust crystal plane spacing d (λ = 1.542 Å). When 2d sin θ equals a whole number of wavelengths (nλ), the reflected waves lock in phase and flash a bright Bragg spot.</p>' +
      '<div class="b9-stage">' + braggSVG(2.82, 15.9) + '</div>' +
      '<div class="mk-ctl-row"><label>Spacing d (Å) <input type="range" class="b9-d" min="1.80" max="3.80" step="0.02" value="2.82"></label> <label>Angle θ (°) <input type="range" class="b9-th" min="8" max="45" step="0.1" value="15.9"></label></div></div>';
  }
  function mountBragg(host) {
    var sd = host.querySelector('.b9-d'), st = host.querySelector('.b9-th');
    function draw() { host.querySelector('.b9-stage').innerHTML = braggSVG(+sd.value, +st.value); }
    sd.oninput = draw; st.oninput = draw;
  }
  var APPARATUS = [
    { name: 'Bragg planes', live: true, draw: function () { return braggSVG(2.82, 15.9); },
      parts: ['Two crystal atom rows separated by spacing d', 'Cu Kα X-ray beam (λ = 1.542 Å) tilted at angle θ', 'Extra path = 2d sin θ; bright spot when 2d sin θ = nλ', 'NaCl reference: d = 2.82 Å gives n = 1 at θ = 15.9°'],
      text: 'Tilt the X-ray beam and change plane spacing to see constructive Bragg interference.' }
  ];

  /* ---------- drawer switching (9-way Batch I–IX) ---------- */
  var ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'];
  function tabs(cur) {
    return '<div class="mk-picks b2-batchtabs" role="tablist" aria-label="Batch" style="margin-bottom:10px">' +
      [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (b) { return '<button type="button" class="mk-pick" role="tab" data-b="' + b + '" aria-selected="' + (cur === b) + '" aria-pressed="' + (cur === b) + '">' + 'BATCH ' + ROMAN[b] + '</button>'; }).join('') + '</div>';
  }
  function styleTabs() {
    if (document.getElementById('b9-drawer-css')) return;
    var st = document.createElement('style'); st.id = 'b9-drawer-css';
    st.textContent = '.b9-stage svg{width:100%;max-width:520px;display:block;margin:.4rem auto}.b9-hint{font-size:1rem}' +
      '@media (min-width: 701px) and (max-width: 820px) and (orientation: portrait) { .mk-shelf:has([data-spec9]) { grid-template-columns: repeat(3, minmax(0, 1fr)); } }';
    document.head.appendChild(st);
  }
  function closeTop() {
    var veils = document.querySelectorAll('.mk-veil'), v = veils[veils.length - 1];
    var c = v && v.querySelector('[data-close]'); if (c) c.click();
  }
  function go(b, which) {
    closeTop();
    if (b === 9) return which === 'app' ? apparatus9() : shelf9();
    if (b === 8 && prev.batch8) { which === 'app' ? prev.batch8.apparatus() : prev.batch8.shelf(); return addTab(which); }
    if (b === 7 && prev.batch7) { which === 'app' ? prev.batch7.apparatus() : prev.batch7.shelf(); return addTab(which); }
    if (b === 6 && prev.batch6) { which === 'app' ? prev.batch6.apparatus() : prev.batch6.shelf(); return addTab(which); }
    if (b === 5 && prev.batch5) { which === 'app' ? prev.batch5.apparatus() : prev.batch5.shelf(); return addTab(which); }
    if (b === 4 && prev.batch4) { which === 'app' ? prev.batch4.apparatus() : prev.batch4.shelf(); return addTab(which); }
    if (b === 3 && prev.batch3) { which === 'app' ? prev.batch3.apparatus() : prev.batch3.shelf(); return addTab(which); }
    if (b === 2 && prev.batch2) { which === 'app' ? prev.batch2.apparatus() : prev.batch2.shelf(); return addTab(which); }
    if (which === 'app' && prev.apparatus) { prev.apparatus(); addTab(which); }
    else if (which === 'shelf' && prev.shelf) { prev.shelf(); addTab(which); }
  }
  function wire(body, which) {
    body.querySelectorAll('.b2-batchtabs [data-b]').forEach(function (btn) {
      btn.onclick = function () { go(+btn.getAttribute('data-b'), which); };
    });
  }
  function addTab(which) {
    styleTabs();
    var veils = document.querySelectorAll('.mk-veil'), v = veils[veils.length - 1]; if (!v) return;
    var body = v.querySelector('.mk-pop-body'), bar = body && body.querySelector('.b2-batchtabs');
    if (!bar && body) { var t = document.createElement('div'); t.innerHTML = tabs(1); bar = t.firstChild; body.insertBefore(bar, body.firstChild); }
    if (!bar) return;
    for (var i = 1; i <= 9; i++) {
      if (!bar.querySelector('[data-b="' + i + '"]')) {
        var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'mk-pick';
        btn.setAttribute('role', 'tab'); btn.setAttribute('data-b', String(i));
        btn.setAttribute('aria-selected', 'false'); btn.setAttribute('aria-pressed', 'false');
        btn.textContent = 'BATCH ' + ROMAN[i];
        bar.appendChild(btn);
      }
    }
    wire(v, which);
  }

  function apparatus9() {
    styleTabs();
    var html = tabs(9) + '<p>Live tools of the Batch IX bench. Tap a tool to use it.</p><div class="mk-app-grid">' + APPARATUS.map(function (a, i) {
      return '<figure class="mk-app"><button type="button" class="mk-app-art" data-app9="' + i + '" aria-label="Open: ' + esc(a.name) + '">' + a.draw() + '</button><figcaption><b>' + esc(a.name) + '</b><ul>' + a.parts.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul><p>' + esc(a.text) + '</p></figcaption></figure>';
    }).join('') + '</div>';
    var m = MKUI.modal({ title: 'Apparatus · Batch IX', html: html });
    wire(m.body, 'app');
    m.body.querySelectorAll('[data-app9]').forEach(function (b) {
      b.onclick = function () { var big = MKUI.modal({ title: 'Bragg planes', html: braggHTML() }); mountBragg(big.body); };
    });
  }
  function shelf9() {
    styleTabs();
    var html = tabs(9) + '<p>Batch IX: ' + CARDS.length + ' cards. Structures and specimens are shaded drawings made by code; colours are a convention.</p><div class="mk-shelf">' + CARDS.map(function (c, i) {
      return '<button type="button" class="mk-spec" data-spec9="' + i + '"><span class="mk-spec-art">' + c[1]() + '</span><span class="mk-spec-kind">' + KIND[c[0]] + '</span><b>' + esc(c[2]) + '</b></button>';
    }).join('') + '</div>';
    var m = MKUI.modal({ title: 'Specimen Shelf · Batch IX', html: html });
    wire(m.body, 'shelf');
    m.body.querySelectorAll('[data-spec9]').forEach(function (b) {
      b.onclick = function () {
        var c = CARDS[+b.getAttribute('data-spec9')];
        MKUI.modal({ title: c[2], html: '<div class="mk-spec-big">' + c[1]() + '</div>' + (c[3] ? '<p class="mk-spec-f">' + esc(c[3]) + '</p>' : '') + '<p>' + esc(c[4]) + '</p><p class="mk-note">Drawing made by code. Atom colours are a convention.</p>' });
      };
    });
  }

  window.MKDrawers = {
    apparatus: function () { if (prev.apparatus) { prev.apparatus(); addTab('app'); } else apparatus9(); },
    shelf: function () { if (prev.shelf) { prev.shelf(); addTab('shelf'); } else shelf9(); },
    batch2: prev.batch2, batch3: prev.batch3, batch4: prev.batch4, batch5: prev.batch5, batch6: prev.batch6, batch7: prev.batch7, batch8: prev.batch8,
    batch9: { apparatus: apparatus9, shelf: shelf9 }
  };
})();
