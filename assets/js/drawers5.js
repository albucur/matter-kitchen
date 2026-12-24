/* Matter Kitchen · APPARATUS and SPECIMEN SHELF drawers, Batch V · Downhill.
   Adds a BATCH V tab to both drawers (Batches I to IV keep their own views from drawers.js to drawers4.js).
   Batch V apparatus: the iron-carbon scale (live: slide carbon percent; simplified property bands from pure iron to cast iron).
   Batch V Specimen Shelf: 32 cards, drawn by code as shaded SVG specimens and structures.
   Colours are drawing conventions and are said to be one. All SVG text is at least 18 units on a 200–420 wide viewBox. */
(function () {
  var prev = window.MKDrawers || {};
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var uid = 0, F = 'font-family="Barlow Semi Condensed, sans-serif"';
  function defs(id) {
    return '<defs><linearGradient id="b5br' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#7a5a1c"/><stop offset=".4" stop-color="#e5c06a"/><stop offset=".6" stop-color="#f3dc9a"/><stop offset="1" stop-color="#7a5a1c"/></linearGradient>' +
      '<linearGradient id="b5gl' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#9fc4cc" stop-opacity=".55"/><stop offset=".45" stop-color="#e8f6f8" stop-opacity=".18"/><stop offset="1" stop-color="#7fa9b3" stop-opacity=".5"/></linearGradient>' +
      '<linearGradient id="b5wa' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa0c4" stop-opacity=".75"/><stop offset="1" stop-color="#1f4d68" stop-opacity=".85"/></linearGradient>' +
      '<linearGradient id="b5ore' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c0573c"/><stop offset="1" stop-color="#6e2418"/></linearGradient>' +
      '<linearGradient id="b5fe' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d5dade"/><stop offset=".5" stop-color="#8c959c"/><stop offset="1" stop-color="#454c52"/></linearGradient>' +
      '<radialGradient id="b5o' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffd0c6"/><stop offset=".3" stop-color="#e0604a"/><stop offset="1" stop-color="#7d2418"/></radialGradient>' +
      '<radialGradient id="b5h' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="#e6ecef"/><stop offset="1" stop-color="#9aa8ae"/></radialGradient>' +
      '<radialGradient id="b5c' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#9aa0a6"/><stop offset=".4" stop-color="#4a4f55"/><stop offset="1" stop-color="#1d2023"/></radialGradient>' +
      '<radialGradient id="b5n' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#b9c8f0"/><stop offset=".4" stop-color="#4f6fc0"/><stop offset="1" stop-color="#23356b"/></radialGradient>' +
      '<radialGradient id="b5iron' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f0f3f5"/><stop offset=".4" stop-color="#a3acb3"/><stop offset="1" stop-color="#4b5359"/></radialGradient>' +
      '<radialGradient id="b5glow' + id + '" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#F27430" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="b5ice' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".5" stop-color="#d6eef7" stop-opacity=".8"/><stop offset="1" stop-color="#8fc3d8" stop-opacity=".85"/></radialGradient></defs>';
  }
  function open(w, h, label) { var id = ++uid; return { id: id, s: '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label) + '" xmlns="http://www.w3.org/2000/svg">' + defs(id) + '<rect width="' + w + '" height="' + h + '" fill="#0B181E"/>' }; }
  function txt(x, y, t, size, fill, anchor, weight) {
    return '<text x="' + (+x).toFixed(1) + '" y="' + (+y).toFixed(1) + '" ' + F + ' font-size="' + Math.max(18, size || 18) + '" fill="' + (fill || '#ECF2F0') + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + (weight ? ' font-weight="' + weight + '"' : '') + '>' + t + '</text>';
  }
  var RAD = { O: 'b5o', H: 'b5h', C: 'b5c', N: 'b5n', Fe: 'b5iron' };
  function atom(id, x, y, el, r) {
    var s = '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="url(#' + RAD[el] + id + ')"/>';
    if (r >= 11) s += txt(x, y + r * 0.38, el, Math.max(18, Math.round(r * (el.length > 1 ? 0.7 : 0.95))), (el === 'H' || el === 'Fe') ? '#0B181E' : '#ECF2F0', 'middle', 600);
    return s;
  }
  function bond(x1, y1, x2, y2, w) { return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#c9d3d6" stroke-width="' + (w || 4) + '" stroke-linecap="round"/>'; }

  /* ---------- structure models (drawn by code) ---------- */
  function coMol() { var o = open(200, 200, 'Carbon monoxide molecule'), s = o.s, id = o.id; s += bond(62, 92, 138, 92, 6) + bond(62, 84, 138, 84, 2.5) + bond(62, 100, 138, 100, 2.5); s += atom(id, 62, 92, 'C', 24) + atom(id, 138, 92, 'O', 24); s += txt(100, 188, 'CO · triple bond', 18, '#99B3B8', 'middle'); return s + '</svg>'; }
  function co2Mol() { var o = open(200, 200, 'Carbon dioxide molecule'), s = o.s, id = o.id; [86, 98].forEach(function (y) { s += bond(40, y, 160, y, 3); }); s += atom(id, 36, 92, 'O', 22) + atom(id, 164, 92, 'O', 22) + atom(id, 100, 92, 'C', 24); s += txt(100, 188, 'CO₂ · linear', 18, '#99B3B8', 'middle'); return s + '</svg>'; }
  function oxideUnit() {
    var o = open(200, 200, 'Iron oxide unit'), s = o.s, id = o.id;
    var os = [[100, 40], [48, 130], [152, 130]], fe = [[100, 88], [100, 140]];
    os.forEach(function (p) { fe.forEach(function (q) { s += bond(p[0], p[1], q[0], q[1], 3); }); });
    os.forEach(function (p) { s += atom(id, p[0], p[1], 'O', 18); }); fe.forEach(function (q) { s += atom(id, q[0], q[1], 'Fe', 20); });
    s += txt(100, 188, 'Fe₂O₃ · iron oxide unit', 18, '#99B3B8', 'middle'); return s + '</svg>';
  }
  function packing(carbon, label) {
    return function () {
      var o = open(200, 200, label), s = o.s, id = o.id, sp = 44;
      for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) { var x = 34 + c * sp + (r % 2) * sp / 2, y = 34 + r * sp * 0.87; if (x > 180) continue; s += atom(id, x, y, 'Fe', 20); }
      carbon.forEach(function (p) { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8" fill="url(#b5c' + id + ')" stroke="#E2C275" stroke-width="1.5"/>'; });
      s += txt(100, 190, label, 18, '#99B3B8', 'middle'); return s + '</svg>';
    };
  }
  function waterMol() { var o = open(200, 200, 'Water molecule'), s = o.s, id = o.id; s += bond(100, 80, 56, 120) + bond(100, 80, 144, 120) + atom(id, 56, 120, 'H', 14) + atom(id, 144, 120, 'H', 14) + atom(id, 100, 80, 'O', 22); s += txt(100, 188, 'H₂O · melts ice calorimetry', 18, '#99B3B8', 'middle'); return s + '</svg>'; }
  function ammonia() { var o = open(200, 200, 'Ammonia molecule'), s = o.s, id = o.id; [[50, 130], [150, 130], [100, 150]].forEach(function (p) { s += bond(100, 80, p[0], p[1]) + atom(id, p[0], p[1], 'H', 13); }); s += atom(id, 100, 80, 'N', 22); s += txt(100, 188, 'NH₃ · downhill yet slow', 18, '#99B3B8', 'middle'); return s + '</svg>'; }
  function oxygen() { var o = open(200, 200, 'Oxygen molecule'), s = o.s, id = o.id; s += bond(70, 86, 130, 86, 4) + bond(70, 98, 130, 98, 4) + atom(id, 66, 92, 'O', 24) + atom(id, 134, 92, 'O', 24); s += txt(100, 188, 'O₂ · the oxygen contested', 18, '#99B3B8', 'middle'); return s + '</svg>'; }
  function levels() {
    var o = open(200, 200, 'Enthalpy levels for carbon burning'), s = o.s;
    [['C + O₂', 40, '#E2C275'], ['CO', 90, '#F27430'], ['CO₂', 150, '#4FD1B5']].forEach(function (l) { s += '<line x1="24" y1="' + l[1] + '" x2="110" y2="' + l[1] + '" stroke="' + l[2] + '" stroke-width="5"/>' + txt(118, l[1] + 6, l[0], 18, l[2]); });
    s += txt(100, 190, 'Hess ladder levels', 18, '#99B3B8', 'middle'); return s + '</svg>';
  }
  function ellingham() {
    var o = open(200, 200, 'Ellingham chart sketch'), s = o.s;
    s += '<line x1="30" y1="160" x2="185" y2="160" stroke="#99B3B8" stroke-width="2"/><line x1="30" y1="160" x2="30" y2="25" stroke="#99B3B8" stroke-width="2"/>';
    s += '<line x1="34" y1="70" x2="180" y2="105" stroke="#F27430" stroke-width="4"/><line x1="34" y1="45" x2="180" y2="150" stroke="#4FD1B5" stroke-width="4"/><circle cx="101" cy="86" r="6" fill="#E2C275"/>';
    s += txt(100, 190, 'lines cross near 910 K', 18, '#99B3B8', 'middle'); return s + '</svg>';
  }
  function jar(fill, kind) {
    return function () {
      var o = open(200, 200, 'Specimen jar'), s = o.s;
      s += '<rect x="46" y="40" width="108" height="140" rx="10" fill="url(#b5gl' + o.id + ')" stroke="#9fc4cc" stroke-width="2"/><rect x="56" y="26" width="88" height="16" rx="4" fill="url(#b5br' + o.id + ')"/>';
      if (kind === 'powder') { for (var i = 0; i < 30; i++) s += '<circle cx="' + (58 + (i * 37) % 84) + '" cy="' + (116 + (i * 23) % 56) + '" r="5" fill="' + fill + '"/>'; }
      else if (kind === 'lumps') { for (var j = 0; j < 8; j++) { var x = 60 + (j * 29) % 76, y = 118 + (j * 19) % 48; s += '<path d="M' + x + ' ' + (y + 18) + ' L' + (x + 6) + ' ' + y + ' L' + (x + 22) + ' ' + (y + 4) + ' L' + (x + 26) + ' ' + (y + 20) + ' Z" fill="' + fill + '" stroke="#060E11" stroke-width="1"/>'; } }
      else s += '<path d="M62 170 L74 112 L112 100 L140 130 L132 170 Z" fill="' + fill + '" stroke="#060E11" stroke-width="1.5"/>';
      return s + '</svg>';
    };
  }
  function bar(kind) {
    return function () {
      var o = open(200, 200, kind), s = o.s;
      if (kind === 'nail') { s += '<rect x="92" y="50" width="16" height="120" fill="url(#b5fe' + o.id + ')"/><path d="M78 50 H122 L100 26 Z" fill="url(#b5fe' + o.id + ')"/>'; s += txt(100, 190, 'forged nail', 18, '#99B3B8', 'middle'); }
      else if (kind === 'beam') { s += '<path d="M30 70 H170 V90 H110 V130 H170 V150 H30 V130 H90 V90 H30 Z" fill="url(#b5fe' + o.id + ')" stroke="#060E11" stroke-width="1.5"/>'; s += txt(100, 190, 'steel beam · I-section', 18, '#99B3B8', 'middle'); }
      else if (kind === 'blade') { s += '<path d="M40 130 L140 50 L160 60 L70 140 Z" fill="url(#b5fe' + o.id + ')" stroke="#060E11" stroke-width="1.5"/><rect x="30" y="128" width="44" height="18" rx="4" fill="#5a3a22" transform="rotate(-20 50 137)"/>'; s += txt(100, 190, 'blade · holds an edge', 18, '#99B3B8', 'middle'); }
      else if (kind === 'fracture') { s += '<path d="M40 60 H160 V150 H40 Z" fill="#5d646b"/><path d="M40 100 L70 90 L90 112 L120 86 L140 104 L160 96" stroke="#1d2023" stroke-width="4" fill="none"/>'; for (var i = 0; i < 12; i++) s += '<path d="M' + (50 + i * 9) + ' ' + (120 + (i % 3) * 8) + ' l8 -4" stroke="#1d2023" stroke-width="3"/>'; s += txt(100, 190, 'cast iron fracture', 18, '#99B3B8', 'middle'); }
      return s + '</svg>';
    };
  }
  function ware(kind) {
    return function () {
      var o = open(200, 200, 'Apparatus: ' + kind), s = o.s, id = o.id, g = 'url(#b5gl' + id + ')';
      if (kind === 'bomb') { s += '<rect x="50" y="50" width="100" height="120" rx="18" fill="url(#b5fe' + id + ')" stroke="#060E11" stroke-width="2"/><rect x="70" y="80" width="60" height="70" rx="8" fill="#1b2226"/><rect x="94" y="24" width="12" height="30" fill="url(#b5br' + id + ')"/>'; }
      else if (kind === 'coffee') { s += '<path d="M56 50 H144 V160 Q144 172 132 172 H68 Q56 172 56 160 Z" fill="' + g + '" stroke="#9fc4cc" stroke-width="2"/><rect x="59" y="96" width="82" height="72" fill="url(#b5wa' + id + ')"/><rect x="124" y="20" width="8" height="120" fill="#c94a36" opacity=".8"/>'; }
      else if (kind === 'ice') { s += '<rect x="40" y="40" width="120" height="130" rx="14" fill="' + g + '" stroke="#9fc4cc" stroke-width="2"/><rect x="56" y="56" width="88" height="98" rx="8" fill="none" stroke="#9fc4cc" stroke-width="2"/>'; for (var i = 0; i < 10; i++) s += '<rect x="' + (62 + (i * 23) % 70) + '" y="' + (62 + (i * 17) % 70) + '" width="16" height="14" rx="3" fill="url(#b5ice' + id + ')"/>'; s += '<path d="M84 170 H116 L110 190 H90 Z" fill="' + g + '"/>'; }
      else if (kind === 'blast') { s += '<path d="M70 20 H130 L150 90 L134 180 H66 L50 90 Z" fill="#3b3a36" stroke="url(#b5br' + id + ')" stroke-width="3"/>'; for (var k = 0; k < 5; k++) s += '<rect x="72" y="' + (30 + k * 28) + '" width="56" height="20" fill="' + ['#6e3426', '#1d2023', '#d9d3c0'][k % 3] + '" opacity=".85"/>'; s += '<path d="M86 180 L86 160 Q100 148 114 160 L114 180 Z" fill="#F27430"/>'; }
      else if (kind === 'bellows') { s += '<path d="M40 60 H130 L170 100 L130 140 H40 Z" fill="#7a5a3a" stroke="#3a2a1a" stroke-width="2"/><path d="M40 70 H124 M40 130 H124" stroke="#e5c06a" stroke-width="2"/><rect x="168" y="94" width="24" height="12" fill="url(#b5br' + id + ')"/>'; }
      else if (kind === 'anvil') { s += '<path d="M30 70 H170 L150 100 H120 V140 H150 V170 H50 V140 H80 V100 H50 Z" fill="url(#b5fe' + id + ')" stroke="#060E11" stroke-width="2"/>'; }
      else if (kind === 'tongs') { s += '<path d="M50 30 Q90 90 70 170 M150 30 Q110 90 130 170" stroke="#8c959c" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="100" cy="100" r="7" fill="url(#b5br' + id + ')"/><rect x="150" y="120" width="12" height="60" fill="#7a5a3a" transform="rotate(30 156 150)"/><rect x="136" y="100" width="40" height="22" rx="3" fill="url(#b5fe' + id + ')" transform="rotate(30 156 111)"/>'; }
      else if (kind === 'stopwatch') { s += '<circle cx="100" cy="110" r="62" fill="' + g + '" stroke="url(#b5br' + id + ')" stroke-width="6"/><rect x="90" y="20" width="20" height="24" rx="4" fill="url(#b5br' + id + ')"/><line x1="100" y1="110" x2="100" y2="66" stroke="#ECF2F0" stroke-width="4"/><line x1="100" y1="110" x2="132" y2="124" stroke="#F27430" stroke-width="4"/>'; }
      else if (kind === 'thermometer') { s += '<rect x="90" y="20" width="20" height="130" rx="10" fill="' + g + '" stroke="#9fc4cc" stroke-width="2"/><rect x="96" y="60" width="8" height="90" fill="#c94a36"/><circle cx="100" cy="160" r="18" fill="#c94a36"/>'; }
      else if (kind === 'balance') { s += '<rect x="92" y="50" width="16" height="120" fill="url(#b5br' + id + ')"/><rect x="30" y="46" width="140" height="8" fill="url(#b5br' + id + ')"/><path d="M30 54 L14 110 H66 Z M170 54 L154 110 H206 Z" fill="none" stroke="#c9d3d6" stroke-width="2"/><rect x="60" y="170" width="80" height="10" fill="#3a3a38"/>'; }
      else if (kind === 'crucible') { s += '<path d="M60 60 H140 L126 160 Q124 172 112 172 H88 Q76 172 74 160 Z" fill="#d9d3c0" stroke="#8a8270" stroke-width="2"/><ellipse cx="100" cy="60" rx="40" ry="10" fill="#b9b3a6" stroke="#8a8270" stroke-width="2"/>'; }
      return s + '</svg>';
    };
  }
  function furnaceSmall() { return ware('blast')(); }

  var CARDS = [
    ['model', coMol, 'Carbon monoxide', 'CO', 'Carbon monoxide does much of the work in the furnace, taking oxygen from the ore. It is deadly and unseen; furnaces are shown on screen only.'],
    ['model', oxideUnit, 'Iron oxide unit', 'Fe₂O₃', 'Two iron atoms with three oxygen atoms: the red ore, hematite.'],
    ['model', packing([[56, 56]], 'iron packing with carbon'), 'Iron packing with carbon', 'steel', 'Small carbon atoms sit in gaps between iron atoms and make the metal harder.'],
    ['model', co2Mol, 'Carbon dioxide', 'CO₂', 'The fully burned oxide of carbon; the bottom of the Hess ladder for carbon.'],
    ['model', oxygen, 'Oxygen', 'O₂', 'Iron and carbon compete for oxygen; temperature decides which wins.'],
    ['model', waterMol, 'Water', 'H₂O', 'Catches heat in a calorimeter; ice measured heat by melting.'],
    ['model', ammonia, 'Ammonia', 'NH₃', 'Downhill at room temperature, yet the mixture sits unchanged: favoured is not fast.'],
    ['model', packing([], 'pure iron packing'), 'Pure iron packing', 'Fe', 'Iron atoms packed closely, free to slide: soft and bends easily.'],
    ['model', levels, 'Hess ladder', 'energy levels', 'Enthalpy as height: C + O₂ at the top, CO between, CO₂ at the bottom.'],
    ['model', ellingham, 'Ellingham chart', 'oxide lines', 'Iron oxide and carbon monoxide lines cross near 910 K.'],
    ['sub', jar('#8a3326', 'lumps'), 'Hematite ore', 'Fe₂O₃', 'Red iron ore from the cliff.'],
    ['sub', jar('#3a3f44', 'lumps'), 'Coke', 'carbon from coal', 'Darby smelted iron with coke in 1709.'],
    ['sub', jar('#1d2023', 'lumps'), 'Charcoal', 'char', 'Char from charred timber; the carbon that takes oxygen in the idealised equation.'],
    ['sub', jar('#6b7a5a', 'solid'), 'Slag', 'fluxed impurities', 'Molten waste formed when limestone flux takes the rocky impurities.'],
    ['sub', jar('#8c959c', 'solid'), 'Pig iron', 'high carbon iron', 'Iron tapped from the blast furnace, rich in carbon.'],
    ['sub', jar('#b9c0c6', 'solid'), 'Wrought iron', 'very low carbon', 'Tough, bendable iron with very little carbon.'],
    ['sub', bar('beam'), 'Steel beam', 'mild steel', 'Tough steel for beams: bends before it breaks.'],
    ['sub', bar('fracture'), 'Cast iron fracture', 'above 2% carbon', 'Too much carbon: hard but cracks.'],
    ['sub', jar('#e8e4da', 'lumps'), 'Limestone flux', 'CaCO₃', 'Added to the furnace to take impurities into slag.'],
    ['sub', bar('nail'), 'Forged nail', 'mild steel', 'First forged nails, the material unlocked by Batch V.'],
    ['sub', bar('blade'), 'Steel blade', 'medium steel', 'Harder steel that holds an edge.'],
    ['sub', jar('#d9d3c0', 'powder'), 'Iron ore powder', 'crushed hematite', 'Crushed ore charged into the furnace.'],
    ['sub', jar('#4b5359', 'lumps'), 'Iron lumps', 'Fe', 'Grey iron reduced from red ore.'],
    ['glass', ware('bomb'), 'Bomb calorimeter', '', 'A sealed steel vessel for measuring the heat of burning.'],
    ['glass', ware('coffee'), 'Coffee-cup calorimeter', '', 'An insulated cup of water that catches the heat of a reaction.'],
    ['glass', ware('ice'), 'Ice calorimeter', '', 'Lavoisier and Laplace measured heat by the ice it melted.'],
    ['glass', furnaceSmall, 'Blast furnace section', '', 'Ore, coke and limestone charged at the top; hot air blown in below.'],
    ['glass', ware('bellows'), 'Bellows', '', 'Blows air into the furnace.'],
    ['glass', ware('anvil'), 'Anvil', '', 'Forged nails glow down to grey on the anvil.'],
    ['glass', ware('tongs'), 'Tongs and hammer', '', 'Hold and strike hot iron.'],
    ['glass', ware('stopwatch'), 'Stopwatch', '', 'Times a temperature trace.'],
    ['glass', ware('thermometer'), 'Thermometer', '', 'Reads the temperature rise in a calorimeter.']
  ];
  var KIND = { model: 'STRUCTURE', sub: 'SUBSTANCE', glass: 'GLASSWARE' };

  /* ---------- iron-carbon scale apparatus ---------- */
  function bandOf(c) {
    if (c <= 0.02) return ['pure iron', 'soft, bends easily'];
    if (c <= 0.3) return ['mild steel', 'nails and beams: tough'];
    if (c <= 0.6) return ['medium steel', 'blades: holds an edge'];
    if (c <= 2.0) return ['high-carbon steel', 'very hard, more brittle'];
    return ['cast iron', 'hard but cracks'];
  }
  function scaleSVG(c) {
    var o = open(420, 280, 'Iron-carbon scale at ' + c + ' percent carbon'), s = o.s, id = o.id, b = bandOf(c);
    var x0 = 40, x1 = 380, X = function (p) { return x0 + Math.min(p, 4.5) / 4.5 * (x1 - x0); };
    var cols = [['#b9c0c6', 0, 0.02], ['#9aa4ab', 0.02, 0.3], ['#8c959c', 0.3, 0.6], ['#6d757c', 0.6, 2.0], ['#4b5359', 2.0, 4.5]];
    cols.forEach(function (k) { s += '<rect x="' + X(k[1]).toFixed(1) + '" y="120" width="' + (X(k[2]) - X(k[1])).toFixed(1) + '" height="36" fill="' + k[0] + '"/>'; });
    [0, 0.3, 0.6, 2.0, 4.5].forEach(function (p) { s += txt(X(p), 180, p + '%', 18, '#99B3B8', 'middle'); });
    s += '<path d="M' + X(c).toFixed(1) + ' 116 l-10 -18 h20 Z" fill="#E2C275"/>';
    // micrograph-style sample
    var n = Math.round(c * 6);
    for (var r = 0; r < 3; r++) for (var q = 0; q < 9; q++) s += '<circle cx="' + (60 + q * 36) + '" cy="' + (210 + r * 20) + '" r="9" fill="url(#b5iron' + id + ')" opacity=".8"/>';
    for (var i = 0; i < n; i++) s += '<circle cx="' + (70 + (i * 47) % 300) + '" cy="' + (214 + (i * 13) % 40) + '" r="4" fill="#1d2023" stroke="#E2C275" stroke-width="1"/>';
    s += txt(210, 40, c.toFixed(2) + '% carbon · ' + b[0], 24, '#E2C275', 'middle', 600);
    s += txt(210, 76, b[1], 20, '#ECF2F0', 'middle');
    return s + '</svg>';
  }
  function scaleHTML() {
    return '<div class="b5-scale"><p class="b5-hint">Slide the carbon percent. Too much carbon cracks, too little bends.</p><div class="b5-scalestage">' + scaleSVG(0.1) + '</div>' +
      '<label for="b5carbon">Carbon in the iron</label><div class="mk-ctl-row"><input id="b5carbon" type="range" min="0" max="4.5" step="0.01" value="0.1" aria-label="Carbon percent"><output class="b5-scaleout">0.10%</output></div></div>';
  }
  function mountScale(host) {
    var inp = host.querySelector('#b5carbon');
    function paint() { var c = +inp.value; host.querySelector('.b5-scalestage').innerHTML = scaleSVG(c); host.querySelector('.b5-scaleout').textContent = c.toFixed(2) + '%'; }
    inp.addEventListener('input', paint); paint();
  }
  var APPARATUS = [
    { name: 'Iron-carbon scale', live: true, draw: function () { return scaleSVG(0.1); }, parts: ['Carbon percent from 0% to 4.5%', 'Pure iron, mild steel, medium steel, high-carbon steel, cast iron', 'Micrograph-style sample with carbon marked', 'Use for nails, beams and blades'],
      text: 'Slide the carbon percent. Carbon content tunes iron into steel: too much carbon cracks, too little bends.' }
  ];

  /* ---------- drawer switching ---------- */
  var ROMAN = ['', 'I', 'II', 'III', 'IV', 'V'];
  function tabs(cur) {
    return '<div class="mk-picks b2-batchtabs" role="tablist" aria-label="Batch" style="margin-bottom:10px">' +
      [1, 2, 3, 4, 5].map(function (b) { return '<button type="button" class="mk-pick" role="tab" data-b="' + b + '" aria-selected="' + (cur === b) + '" aria-pressed="' + (cur === b) + '">BATCH ' + ROMAN[b] + '</button>'; }).join('') + '</div>';
  }
  function styleTabs() {
    if (document.getElementById('b5-drawer-css')) return;
    var st = document.createElement('style'); st.id = 'b5-drawer-css';
    st.textContent = '.b5-scalestage svg{width:100%;max-width:520px;display:block;margin:.4rem auto}.b5-scale input[type=range]{flex:1;min-height:44px}.b5-scaleout{min-width:5rem;font-size:1.1rem}.b5-hint{font-size:1rem}' +
      /* v1.7: Batch V Specimen Shelf on a narrow portrait screen (768 px): 3 columns, so each 200-unit card drawing stays wide enough for its 18-unit text to render at 16 px or more */
      '@media (min-width: 701px) and (max-width: 820px) and (orientation: portrait) { .mk-shelf:has([data-spec5]) { grid-template-columns: repeat(3, minmax(0, 1fr)); } }';
    document.head.appendChild(st);
  }
  function closeTop() {
    var veils = document.querySelectorAll('.mk-veil'), v = veils[veils.length - 1];
    var c = v && v.querySelector('[data-close]'); if (c) c.click();
  }
  function go(b, which) {
    closeTop();
    if (b === 5) return which === 'app' ? apparatus5() : shelf5();
    if (b === 4 && prev.batch4) { which === 'app' ? prev.batch4.apparatus() : prev.batch4.shelf(); return addTab(which); }
    if (b === 3 && prev.batch3) { which === 'app' ? prev.batch3.apparatus() : prev.batch3.shelf(); return addTab(which); }
    if (b === 2 && prev.batch2) { which === 'app' ? prev.batch2.apparatus() : prev.batch2.shelf(); return addTab(which); }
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
    if (!tb.querySelector('[data-b="5"]')) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'mk-pick'; b.setAttribute('role', 'tab'); b.setAttribute('data-b', '5'); b.setAttribute('aria-selected', 'false'); b.setAttribute('aria-pressed', 'false'); b.textContent = 'BATCH V';
      tb.appendChild(b);
    }
    wire(body, which);
  }
  function apparatus5() {
    styleTabs();
    var html = tabs(5) + '<p>Live tools of the Batch V bench. Tap a tool to use it.</p><div class="mk-app-grid">' + APPARATUS.map(function (a, i) {
      return '<figure class="mk-app"><button type="button" class="mk-app-art" data-app5="' + i + '" aria-label="Open: ' + esc(a.name) + '">' + a.draw() + '</button><figcaption><b>' + esc(a.name) + '</b><ul>' + a.parts.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul><p>' + esc(a.text) + '</p></figcaption></figure>';
    }).join('') + '</div>';
    var m = MKUI.modal({ title: 'Apparatus · Batch V', html: html });
    wire(m.body, 'app');
    m.body.querySelectorAll('[data-app5]').forEach(function (b) {
      b.onclick = function () { var big = MKUI.modal({ title: 'Iron-carbon scale', html: scaleHTML() }); mountScale(big.body); };
    });
  }
  function shelf5() {
    styleTabs();
    var html = tabs(5) + '<p>Batch V: ' + CARDS.length + ' cards. Structures and specimens are shaded drawings made by code; colours are a convention.</p><div class="mk-shelf">' + CARDS.map(function (c, i) {
      return '<button type="button" class="mk-spec" data-spec5="' + i + '"><span class="mk-spec-art">' + c[1]() + '</span><span class="mk-spec-kind">' + KIND[c[0]] + '</span><b>' + esc(c[2]) + '</b></button>';
    }).join('') + '</div>';
    var m = MKUI.modal({ title: 'Specimen Shelf · Batch V', html: html });
    wire(m.body, 'shelf');
    m.body.querySelectorAll('[data-spec5]').forEach(function (b) {
      b.onclick = function () {
        var c = CARDS[+b.getAttribute('data-spec5')];
        MKUI.modal({ title: c[2], narrow: true, html: '<div class="mk-spec-big">' + c[1]() + '</div><p><span class="mk-spec-kind">' + KIND[c[0]] + '</span>' + (c[3] ? ' · ' + esc(c[3]) : '') + '</p><p>' + esc(c[4]) + '</p>' });
      };
    });
  }
  // Earlier Batch views open their own modals from their tabs; add the Batch V tab there too.
  ['batch2', 'batch3', 'batch4'].forEach(function (bk) { if (prev[bk]) ['apparatus', 'shelf'].forEach(function (k) { var f = prev[bk][k]; if (!f) return; prev[bk][k] = function () { f(); addTab(k === 'apparatus' ? 'app' : 'shelf'); }; }); });
  function wrap(which) {
    var fn = which === 'app' ? prev.apparatus : prev.shelf;
    return function () { (fn || function () {})(); addTab(which); };
  }
  window.MKDrawers = { apparatus: wrap('app'), shelf: wrap('shelf'), cards: prev.cards, batch2: prev.batch2, batch3: prev.batch3, batch4: prev.batch4,
    batch5: { apparatus: apparatus5, shelf: shelf5, cards: CARDS, apparatusList: APPARATUS } };
})();
