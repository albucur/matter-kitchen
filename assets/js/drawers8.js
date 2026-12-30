/* Matter Kitchen · APPARATUS and SPECIMEN SHELF drawers, Batch VIII · Electron Traffic.
   Adds a BATCH VIII tab to both drawers (Batches I to VII keep their own views from drawers.js to drawers7.js).
   Batch VIII apparatus: Standard-Potential Scale (live: tap any pair of metals to compare E°, anode/cathode, ΔE° and ΔG°).
   Batch VIII Specimen Shelf: 32 cards, drawn by code as shaded SVG specimens and structures.
   Colours are drawing conventions and are said to be one. All SVG text is at least 18 units on a 200-420 wide viewBox. */
(function () {
  var prev = window.MKDrawers || {};
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var uid = 0, F = 'font-family="Barlow Semi Condensed, sans-serif"';
  function defs(id) {
    return '<defs><linearGradient id="b8br' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#7a5a1c"/><stop offset=".4" stop-color="#e5c06a"/><stop offset=".6" stop-color="#f3dc9a"/><stop offset="1" stop-color="#7a5a1c"/></linearGradient>' +
      '<linearGradient id="b8cu' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#7a3b18"/><stop offset=".45" stop-color="#e08952"/><stop offset="1" stop-color="#8b451c"/></linearGradient>' +
      '<linearGradient id="b8zn' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#5c707a"/><stop offset=".45" stop-color="#b4c8d4"/><stop offset="1" stop-color="#5c707a"/></linearGradient>' +
      '<linearGradient id="b8fe' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#484c52"/><stop offset=".5" stop-color="#9ca2aa"/><stop offset="1" stop-color="#484c52"/></linearGradient>' +
      '<linearGradient id="b8gl' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#9fc4cc" stop-opacity=".55"/><stop offset=".45" stop-color="#e8f6f8" stop-opacity=".18"/><stop offset="1" stop-color="#7fa9b3" stop-opacity=".5"/></linearGradient>' +
      '<radialGradient id="b8o' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffd0c6"/><stop offset=".35" stop-color="#e0604a"/><stop offset="1" stop-color="#7d2418"/></radialGradient>' +
      '<radialGradient id="b8h' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="#e6ecef"/><stop offset="1" stop-color="#9aa8ae"/></radialGradient></defs>';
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
      function sp(cx, cy, r, fill) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '" stroke="#ECF2F0" stroke-width="1.5"/>'; }
      if (kind === 'cuwater') {
        s += '<line x1="100" y1="68" x2="54" y2="68" stroke="#9FC4CC" stroke-width="3"/><line x1="100" y1="68" x2="146" y2="68" stroke="#9FC4CC" stroke-width="3"/>';
        s += '<line x1="100" y1="68" x2="100" y2="28" stroke="#9FC4CC" stroke-width="3"/><line x1="100" y1="68" x2="100" y2="106" stroke="#9FC4CC" stroke-width="3"/>';
        s += sp(54, 68, 12, 'url(#b8o' + id + ')') + sp(146, 68, 12, 'url(#b8o' + id + ')') + sp(100, 28, 12, 'url(#b8o' + id + ')') + sp(100, 106, 12, 'url(#b8o' + id + ')');
        s += sp(100, 68, 20, '#2A7EC2') + txt(100, 74, 'Cu²⁺', 18, '#ECF2F0');
      } else if (kind === 'feions') {
        s += sp(62, 66, 26, '#4B8F78') + txt(62, 72, 'Fe²⁺', 18, '#ECF2F0');
        s += '<line x1="92" y1="66" x2="112" y2="66" stroke="#F27430" stroke-width="3"/>';
        s += sp(140, 66, 26, '#9E4826') + txt(140, 72, 'Fe³⁺', 18, '#ECF2F0');
      } else {
        s += sp(54, 64, 18, '#4FD1B5') + txt(54, 70, '2 H₂', 18, '#060E11');
        s += txt(100, 70, '+', 20, '#E5C06A');
        s += sp(146, 64, 18, 'url(#b8o' + id + ')') + txt(146, 70, 'O₂', 18, '#ECF2F0');
      }
      return s + txt(100, 138, label, 18, '#E5C06A') + '</svg>';
    };
  }
  function sub(kind, label, col, badge) {
    return function () {
      var o = open(200, 150, label), id = o.id, s = o.s;
      var fill = col === 'cu' ? 'url(#b8cu' + id + ')' : (col === 'zn' ? 'url(#b8zn' + id + ')' : (col === 'fe' ? 'url(#b8fe' + id + ')' : (col === 'br' ? 'url(#b8br' + id + ')' : col)));
      if (kind === 'ingot') {
        s += '<polygon points="44,98 62,48 138,48 156,98" fill="' + fill + '" stroke="#ECF2F0" stroke-width="2"/>';
      } else if (kind === 'crystal') {
        s += '<polygon points="100,24 146,56 130,104 70,104 54,56" fill="' + fill + '" stroke="#C6E6F7" stroke-width="2"/>';
      } else if (kind === 'spoon') {
        s += '<rect x="52" y="64" width="66" height="12" rx="5" fill="url(#b8zn' + id + ')"/><ellipse cx="136" cy="70" rx="28" ry="18" fill="url(#b8cu' + id + ')" stroke="#FFE27A" stroke-width="2"/>';
      } else if (kind === 'coin') {
        s += '<circle cx="100" cy="66" r="36" fill="' + fill + '" stroke="#F3DC9A" stroke-width="3"/>';
      } else if (kind === 'block') {
        s += '<rect x="44" y="42" width="112" height="58" rx="8" fill="' + fill + '" stroke="#4FD1B5" stroke-width="2.5"/>';
      } else {
        s += '<rect x="48" y="38" width="104" height="64" rx="12" fill="' + fill + '" stroke="#9FC4CC" stroke-width="2"/>';
      }
      if (badge) s += txt(100, 76, badge, 20, '#060E11');
      return s + txt(100, 138, label, 18, '#E5C06A') + '</svg>';
    };
  }
  function ware(kind, label) {
    return function () {
      var o = open(200, 150, label), id = o.id, s = o.s;
      if (kind === 'pile') {
        for (var i = 0; i < 4; i++) {
          var y = 32 + i * 20;
          s += '<rect x="64" y="' + y + '" width="72" height="7" rx="2" fill="url(#b8cu' + id + ')"/><rect x="68" y="' + (y + 7) + '" width="64" height="5" fill="#4FD1B5"/><rect x="64" y="' + (y + 12) + '" width="72" height="7" rx="2" fill="url(#b8zn' + id + ')"/>';
        }
      } else if (kind === 'cell') {
        s += '<rect x="34" y="54" width="54" height="58" rx="6" fill="#2A586E" stroke="#9FC4CC" stroke-width="2"/>';
        s += '<rect x="112" y="54" width="54" height="58" rx="6" fill="#1E5E96" stroke="#9FC4CC" stroke-width="2"/>';
        s += '<path d="M 68 84 L 68 42 Q 68 32 78 32 L 122 32 Q 132 32 132 42 L 132 84" fill="none" stroke="#E5C06A" stroke-width="7"/>';
      } else if (kind === 'bridge') {
        s += '<path d="M 52 106 L 52 46 Q 52 28 70 28 L 130 28 Q 148 28 148 46 L 148 106" fill="none" stroke="#9FC4CC" stroke-width="14" stroke-linecap="round"/>';
        s += '<path d="M 52 106 L 52 46 Q 52 28 70 28 L 130 28 Q 148 28 148 46 L 148 106" fill="none" stroke="#E5C06A" stroke-width="6" stroke-linecap="round"/>';
      } else if (kind === 'meter') {
        s += '<rect x="44" y="28" width="112" height="82" rx="10" fill="#152B34" stroke="#4FD1B5" stroke-width="2.5"/>';
        s += '<rect x="58" y="42" width="84" height="34" rx="5" fill="#060E11"/>' + txt(100, 66, '1.10 V', 18, '#4FD1B5');
      } else if (kind === 'electro') {
        s += '<rect x="44" y="54" width="112" height="58" rx="8" fill="#1B4D64" stroke="#9FC4CC" stroke-width="2"/>';
        s += '<rect x="66" y="28" width="22" height="70" rx="5" fill="url(#b8gl' + id + ')" stroke="#4FD1B5" stroke-width="2"/>';
        s += '<rect x="112" y="28" width="22" height="70" rx="5" fill="url(#b8gl' + id + ')" stroke="#F27430" stroke-width="2"/>';
      } else if (kind === 'supply') {
        s += '<rect x="40" y="34" width="120" height="74" rx="10" fill="#1A2C34" stroke="#F27430" stroke-width="2.5"/>';
        s += txt(100, 66, 'DC SUPPLY', 18, '#F27430') + txt(100, 94, '+   V   −', 18, '#E5C06A');
      } else {
        s += '<rect x="44" y="34" width="112" height="74" rx="10" fill="#152B34" stroke="#9FC4CC" stroke-width="2.5"/>';
        s += txt(100, 78, kind.toUpperCase(), 18, '#ECF2F0');
      }
      return s + txt(100, 138, label, 18, '#E5C06A') + '</svg>';
    };
  }

  var CARDS = [
    /* 3 molecule and structure models */
    ['model', mol('cuwater', '[Cu(H₂O)₆]²⁺'), 'Copper ion in water', '[Cu(H₂O)₆]²⁺', 'Six water molecules surround Cu²⁺, giving copper sulfate solution its bright blue colour.'],
    ['model', mol('feions', 'Fe²⁺ / Fe³⁺'), 'Iron(II) and iron(III) ions', 'Fe²⁺ / Fe³⁺', 'Iron loses two electrons to pale-green Fe²⁺, then one more to rust-brown Fe³⁺.'],
    ['model', mol('water', '2 H₂O → 2 H₂ + O₂'), 'Water splitting', '2 H₂O → 2 H₂ + O₂', 'Electrolysis drives water uphill into two volumes of hydrogen for every one volume of oxygen.'],
    /* 15 substances */
    ['sub', sub('ingot', 'Zinc', 'zn', 'Zn'), 'Zinc', 'Zn (E° = −0.76 V)', 'Gives up electrons readily — powers voltaic piles and sacrifices itself to protect steel hulls.'],
    ['sub', sub('ingot', 'Silver', '#DCE6EC', 'Ag'), 'Silver', 'Ag (E° = +0.80 V)', 'Pulls electrons strongly; Zn | Ag button cells deliver 1.56 V each.'],
    ['sub', sub('ingot', 'Lead', '#6E7880', 'Pb'), 'Lead', 'Pb (E° = −0.13 V)', 'Dense metal between iron and hydrogen on the standard potential ladder.'],
    ['sub', sub('ingot', 'Magnesium', '#C2D0D8', 'Mg'), 'Magnesium', 'Mg (E° = −2.37 V)', 'Very active metal; Mg | Cu gives 2.71 V and magnesium anodes guard freshwater tanks.'],
    ['sub', sub('ingot', 'Aluminium', '#D0DCE2', 'Al'), 'Aluminium ingot', 'Al (E° = −1.66 V)', 'Freed electrolytically by Hall and Héroult (1886); recycling saves ~95% of smelting electricity.'],
    ['sub', sub('block', 'Bauxite', '#8C4A32', 'Al₂O₃'), 'Bauxite ore', 'Al₂O₃·xH₂O', 'Reddish aluminium ore refined to alumina before dissolving in molten cryolite.'],
    ['sub', sub('block', 'Cryolite', '#96B2BE', 'Na₃AlF₆'), 'Molten cryolite bath', 'Na₃AlF₆', 'Lowers the melting temperature of alumina so industrial electrolysis runs near 960 °C.'],
    ['sub', sub('crystal', 'CuSO₄·5H₂O', '#2A7EC2', ''), 'Copper sulfate crystals', 'CuSO₄·5H₂O', 'Deep blue electrolyte for Daniell cells and copper plating baths.'],
    ['sub', sub('spoon', 'Plated spoon', 'cu', ''), 'Copper-plated spoon', 'Cu on steel', 'Cathode in an electrolytic bath: 2.0 A for 30 min plates 1.19 g of red copper.'],
    ['sub', sub('block', 'Green patina', '#4B9B7E', ''), 'Green patina', 'Cu₂(OH)₂CO₃', 'Slowly formed carbonate layer that shields aged copper roofs from deeper corrosion.'],
    ['sub', sub('block', 'Zinc anode', 'zn', '1.5 kg'), 'Zinc anode block', 'Zn sacrificial block', 'Bolted tightly below the waterline; two 1.5 kg blocks protect a scratched painted hull for 342 days.'],
    ['sub', sub('block', 'Fouled copper', '#5A7848', ''), 'Fouled copper sheet', 'Davy 1824 trial', 'When Davy protected Royal Navy copper too well, barnacles and weed moved in without copper ions.'],
    ['sub', sub('coin', 'Gold coin', 'br', 'Au'), 'Gold', 'Au (E° = +1.50 V)', 'Sits above dissolved oxygen (+1.23 V), so sunken gold comes up bright after centuries.'],
    ['sub', sub('block', 'Iron rust', '#9E4826', 'Fe₂O₃'), 'Iron rust flake', 'Fe₂O₃·xH₂O', 'Flaky oxide formed when iron acts as the anode in wet salty air.'],
    ['sub', sub('block', 'Brine card', '#3D7E8A', 'NaCl'), 'Brine-soaked card', 'NaCl(aq)', 'Volta’s 1800 electrolyte separator between stacked zinc and copper/silver discs.'],
    /* 14 glassware and apparatus */
    ['glass', ware('pile', 'Voltaic pile'), 'Voltaic pile', '', 'Alternating zinc and copper discs with brine card; throws a crisp spark across its leads.'],
    ['glass', ware('cell', 'Two-beaker cell'), 'Two-beaker galvanic cell', '', 'Separates oxidation and reduction halves so electrons do work through an external wire.'],
    ['glass', ware('bridge', 'Salt bridge'), 'Salt bridge', '', 'Carries spectator ions (K⁺, NO₃⁻) to keep both half-cells electrically neutral.'],
    ['glass', ware('meter', 'Voltmeter'), 'Digital voltmeter', '', 'Measures open-circuit potential difference E°cell without draining the cell.'],
    ['glass', ware('electro', 'Electrolysis'), 'Electrolysis apparatus', '', 'Collects hydrogen and oxygen in glass tubes at an exact 2:1 volume ratio.'],
    ['glass', ware('supply', 'Power supply'), 'DC power supply', '', 'Pushes electrons uphill to drive plating, water splitting and recharging.'],
    ['glass', ware('clips', 'Sandpaper'), 'Sandpaper and clips', '', 'Strips insulating oxide films off metal strips before dipping or wiring.'],
    ['glass', ware('carbon', 'Carbon anodes'), 'Carbon anodes', '', 'Conductive graphite rods used in molten-salt electrolysis cells.'],
    ['glass', ware('amps', 'Ammeter'), 'Ammeter', '', 'Measures current I in amperes (C/s) so Faraday’s law can count moles of electrons.'],
    ['glass', ware('scale', 'Balance'), 'Analytical balance', '', 'Weighs a spoon before and after plating to verify m = ItM/(zF).'],
    ['glass', ware('hull', 'Hull coupon'), 'Hull test coupon', '', 'Painted steel panel with a deliberate dock scratch used to test cathodic protection.'],
    ['glass', ware('radio', 'Radio pack'), 'Harbour radio pack', '', 'Five Zn | Cu cells wired in series delivering 5.50 V to wake the 4.5 V Saltmarsh radio.'],
    ['glass', ware('she', 'SHE 0.00 V'), 'Standard hydrogen electrode', '0.00 V reference', '2 H⁺ + 2 e⁻ ⇌ H₂ at 1 mol/L, 1 atm, 25 °C — the zero rung of the E° ladder.'],
    ['glass', ware('rechg', 'Rechargeable'), 'Rechargeable cell', '', 'Discharges downhill like a galvanic cell and recharges uphill via electrolysis.']
  ];
  var KIND = { model: 'STRUCTURE', sub: 'SUBSTANCE', glass: 'GLASSWARE' };

  /* ---------- live Standard-Potential Scale apparatus ---------- */
  var LADDER = [
    { k: 'au', sym: 'Au³⁺/Au', e0:  1.50, col: '#E5B94B' },
    { k: 'ag', sym: 'Ag⁺/Ag',  e0:  0.80, col: '#DCE6EC' },
    { k: 'cu', sym: 'Cu²⁺/Cu', e0:  0.34, col: '#E08952' },
    { k: 'h2', sym: 'H⁺/H₂',   e0:  0.00, col: '#7FD1E8' },
    { k: 'fe', sym: 'Fe²⁺/Fe', e0: -0.44, col: '#9CA2AA' },
    { k: 'zn', sym: 'Zn²⁺/Zn', e0: -0.76, col: '#96AAB4' },
    { k: 'mg', sym: 'Mg²⁺/Mg', e0: -2.37, col: '#B8C4CC' }
  ];
  function byKey(k) { for (var i = 0; i < LADDER.length; i++) if (LADDER[i].k === k) return LADDER[i]; return LADDER[5]; }
  function scaleSVG(aKey, bKey) {
    var A = byKey(aKey), B = byKey(bKey);
    var hi = A.e0 >= B.e0 ? A : B, lo = A.e0 >= B.e0 ? B : A;
    var dE = hi.e0 - lo.e0;
    var dG = -(2 * 96485 * dE) / 1000;
    var o = open(420, 310, 'Standard-potential scale comparing ' + lo.sym + ' and ' + hi.sym), s = o.s;
    s += '<line x1="56" y1="24" x2="56" y2="286" stroke="#4FD1B5" stroke-width="4"/>';
    LADDER.forEach(function (m, i) {
      var y = 36 + i * 40;
      var isLo = m.k === lo.k, isHi = m.k === hi.k;
      s += '<line x1="46" y1="' + y + '" x2="68" y2="' + y + '" stroke="' + ((isLo || isHi) ? '#F27430' : '#99B3B8') + '" stroke-width="3"/>';
      s += '<rect x="74" y="' + (y - 16) + '" width="166" height="32" rx="7" fill="' + ((isLo || isHi) ? '#1E3C4A' : '#10222A') + '" stroke="' + (isHi ? '#4FD1B5' : (isLo ? '#F27430' : '#2B4B57')) + '" stroke-width="' + ((isLo || isHi) ? 2.5 : 1.5) + '"/>';
      s += txt(84, y + 7, m.sym, 18, m.col, 'start') + txt(232, y + 7, (m.e0 >= 0 ? '+' : '−') + Math.abs(m.e0).toFixed(2) + 'V', 18, '#ECF2F0', 'end');
    });
    s += '<rect x="252" y="32" width="154" height="244" rx="10" fill="#102420" stroke="#E5C06A" stroke-width="2.5"/>';
    s += txt(329, 64, 'CELL PAIR', 18, '#E5C06A');
    s += txt(329, 98, 'ΔE° = ' + dE.toFixed(2) + ' V', 20, '#4FD1B5');
    s += txt(329, 134, 'Anode: ' + lo.k.toUpperCase(), 18, '#F27430');
    s += txt(329, 166, 'Cathode: ' + hi.k.toUpperCase(), 18, '#4FD1B5');
    s += txt(329, 202, 'e⁻: ' + lo.k.toUpperCase() + ' → ' + hi.k.toUpperCase(), 18, '#ECF2F0');
    s += txt(329, 240, 'ΔG°(2e⁻):', 18, '#99B3B8');
    s += txt(329, 266, dG.toFixed(0) + ' kJ/mol', 18, '#E5C06A');
    return s + '</svg>';
  }
  function scaleHTML() {
    var opts = LADDER.map(function (m) { return '<option value="' + m.k + '">' + m.sym + ' (' + (m.e0 >= 0 ? '+' : '−') + Math.abs(m.e0).toFixed(2) + ' V)</option>'; }).join('');
    return '<div class="b8-scale"><p class="b8-hint">Pick any two half-cells on the standard-potential ladder. The higher E° pulls electrons from the lower E°, setting the cell voltage ΔE°.</p>' +
      '<div class="b8-scalestage">' + scaleSVG('zn', 'cu') + '</div>' +
      '<div class="mk-ctl-row"><label>Metal A <select class="b8-a">' + opts + '</select></label> <label>Metal B <select class="b8-b">' + opts + '</select></label></div></div>';
  }
  function mountScale(host) {
    var sa = host.querySelector('.b8-a'), sb = host.querySelector('.b8-b');
    sa.value = 'zn'; sb.value = 'cu';
    function draw() { host.querySelector('.b8-scalestage').innerHTML = scaleSVG(sa.value, sb.value); }
    sa.onchange = draw; sb.onchange = draw;
  }
  var APPARATUS = [
    { name: 'Standard-potential scale', live: true, draw: function () { return scaleSVG('zn', 'cu'); },
      parts: ['Vertical E° ladder anchored at H⁺/H₂ = 0.00 V', 'Higher E° = cathode (gains electrons)', 'Lower E° = anode (loses electrons)', 'ΔE° = E°(cathode) − E°(anode); ΔG° = −nFE°'],
      text: 'Tap any two half-cells to read their voltage gap, electron flow direction and free energy.' }
  ];

  /* ---------- drawer switching (8-way Batch I–VIII) ---------- */
  var ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
  function tabs(cur) {
    return '<div class="mk-picks b2-batchtabs" role="tablist" aria-label="Batch" style="margin-bottom:10px">' +
      [1, 2, 3, 4, 5, 6, 7, 8].map(function (b) { return '<button type="button" class="mk-pick" role="tab" data-b="' + b + '" aria-selected="' + (cur === b) + '" aria-pressed="' + (cur === b) + '">' + 'BATCH ' + ROMAN[b] + '</button>'; }).join('') + '</div>';
  }
  function styleTabs() {
    if (document.getElementById('b8-drawer-css')) return;
    var st = document.createElement('style'); st.id = 'b8-drawer-css';
    st.textContent = '.b8-scalestage svg{width:100%;max-width:520px;display:block;margin:.4rem auto}.b8-hint{font-size:1rem}.b8-scale select{font-size:1rem;padding:6px 10px;background:#12242C;color:#ECF2F0;border:1px solid #2B4956;border-radius:8px}' +
      /* Batch VIII Specimen Shelf on a narrow portrait screen (768 px): 3 columns so 18-unit text stays >= 16 px */
      '@media (min-width: 701px) and (max-width: 820px) and (orientation: portrait) { .mk-shelf:has([data-spec8]) { grid-template-columns: repeat(3, minmax(0, 1fr)); } }';
    document.head.appendChild(st);
  }
  function closeTop() {
    var veils = document.querySelectorAll('.mk-veil'), v = veils[veils.length - 1];
    var c = v && v.querySelector('[data-close]'); if (c) c.click();
  }
  function go(b, which) {
    closeTop();
    if (b === 8) return which === 'app' ? apparatus8() : shelf8();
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
    for (var i = 1; i <= 8; i++) {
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

  function apparatus8() {
    styleTabs();
    var html = tabs(8) + '<p>Live tools of the Batch VIII bench. Tap a tool to use it.</p><div class="mk-app-grid">' + APPARATUS.map(function (a, i) {
      return '<figure class="mk-app"><button type="button" class="mk-app-art" data-app8="' + i + '" aria-label="Open: ' + esc(a.name) + '">' + a.draw() + '</button><figcaption><b>' + esc(a.name) + '</b><ul>' + a.parts.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul><p>' + esc(a.text) + '</p></figcaption></figure>';
    }).join('') + '</div>';
    var m = MKUI.modal({ title: 'Apparatus · Batch VIII', html: html });
    wire(m.body, 'app');
    m.body.querySelectorAll('[data-app8]').forEach(function (b) {
      b.onclick = function () { var big = MKUI.modal({ title: 'Standard-potential scale', html: scaleHTML() }); mountScale(big.body); };
    });
  }
  function shelf8() {
    styleTabs();
    var html = tabs(8) + '<p>Batch VIII: ' + CARDS.length + ' cards. Structures and specimens are shaded drawings made by code; colours are a convention.</p><div class="mk-shelf">' + CARDS.map(function (c, i) {
      return '<button type="button" class="mk-spec" data-spec8="' + i + '"><span class="mk-spec-art">' + c[1]() + '</span><span class="mk-spec-kind">' + KIND[c[0]] + '</span><b>' + esc(c[2]) + '</b></button>';
    }).join('') + '</div>';
    var m = MKUI.modal({ title: 'Specimen Shelf · Batch VIII', html: html });
    wire(m.body, 'shelf');
    m.body.querySelectorAll('[data-spec8]').forEach(function (b) {
      b.onclick = function () {
        var c = CARDS[+b.getAttribute('data-spec8')];
        MKUI.modal({ title: c[2], html: '<div class="mk-spec-big">' + c[1]() + '</div>' + (c[3] ? '<p class="mk-spec-f">' + esc(c[3]) + '</p>' : '') + '<p>' + esc(c[4]) + '</p><p class="mk-note">Drawing made by code. Atom colours are a convention.</p>' });
      };
    });
  }

  window.MKDrawers = {
    apparatus: function () { if (prev.apparatus) { prev.apparatus(); addTab('app'); } else apparatus8(); },
    shelf: function () { if (prev.shelf) { prev.shelf(); addTab('shelf'); } else shelf8(); },
    batch2: prev.batch2, batch3: prev.batch3, batch4: prev.batch4, batch5: prev.batch5, batch6: prev.batch6, batch7: prev.batch7,
    batch8: { apparatus: apparatus8, shelf: shelf8 }
  };
})();
