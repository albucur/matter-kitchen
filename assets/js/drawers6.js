/* Matter Kitchen · APPARATUS and SPECIMEN SHELF drawers, Batch VI · Speed Limits.
   Adds a BATCH VI tab to both drawers (Batches I to V keep their own views from drawers.js to drawers5.js).
   Batch VI apparatus: the tagged-atom tracker (live: step through time; tagged atoms keep swapping while the counts hold steady).
   Batch VI Specimen Shelf: 32 cards, drawn by code as shaded SVG specimens and structures.
   Colours are drawing conventions and are said to be one. All SVG text is at least 18 units on a 200–420 wide viewBox. */
(function () {
  var prev = window.MKDrawers || {};
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var uid = 0, F = 'font-family="Barlow Semi Condensed, sans-serif"';
  function defs(id) {
    return '<defs><linearGradient id="b6br' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#7a5a1c"/><stop offset=".4" stop-color="#e5c06a"/><stop offset=".6" stop-color="#f3dc9a"/><stop offset="1" stop-color="#7a5a1c"/></linearGradient>' +
      '<linearGradient id="b6gl' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#9fc4cc" stop-opacity=".55"/><stop offset=".45" stop-color="#e8f6f8" stop-opacity=".18"/><stop offset="1" stop-color="#7fa9b3" stop-opacity=".5"/></linearGradient>' +
      '<linearGradient id="b6wa' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa0c4" stop-opacity=".75"/><stop offset="1" stop-color="#1f4d68" stop-opacity=".85"/></linearGradient>' +
      '<linearGradient id="b6fe' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d5dade"/><stop offset=".5" stop-color="#8c959c"/><stop offset="1" stop-color="#454c52"/></linearGradient>' +
      '<linearGradient id="b6st' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#e3e8eb"/><stop offset=".5" stop-color="#9aa4ab"/><stop offset="1" stop-color="#59626a"/></linearGradient>' +
      '<linearGradient id="b6gr' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6a665c"/><stop offset="1" stop-color="#2a2823"/></linearGradient>' +
      '<linearGradient id="b6wh' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8c878"/><stop offset="1" stop-color="#a8823a"/></linearGradient>' +
      '<radialGradient id="b6o' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffd0c6"/><stop offset=".3" stop-color="#e0604a"/><stop offset="1" stop-color="#7d2418"/></radialGradient>' +
      '<radialGradient id="b6h' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="#e6ecef"/><stop offset="1" stop-color="#9aa8ae"/></radialGradient>' +
      '<radialGradient id="b6n' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#b9c8f0"/><stop offset=".4" stop-color="#4f6fc0"/><stop offset="1" stop-color="#23356b"/></radialGradient>' +
      '<radialGradient id="b6i' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#d8c4f0"/><stop offset=".4" stop-color="#6d4a9c"/><stop offset="1" stop-color="#2e1c4a"/></radialGradient>' +
      '<radialGradient id="b6iron' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f0f3f5"/><stop offset=".4" stop-color="#a3acb3"/><stop offset="1" stop-color="#4b5359"/></radialGradient>' +
      '<radialGradient id="b6mn' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#b8b2bc"/><stop offset=".4" stop-color="#5e5862"/><stop offset="1" stop-color="#26222a"/></radialGradient>' +
      '<radialGradient id="b6glow' + id + '" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#F27430" stop-opacity="0"/></radialGradient></defs>';
  }
  function open(w, h, label) { var id = ++uid; return { id: id, s: '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label) + '" xmlns="http://www.w3.org/2000/svg">' + defs(id) + '<rect width="' + w + '" height="' + h + '" fill="#0B181E"/>' }; }
  function txt(x, y, t, size, fill, anchor, weight) {
    return '<text x="' + (+x).toFixed(1) + '" y="' + (+y).toFixed(1) + '" ' + F + ' font-size="' + Math.max(18, size || 18) + '" fill="' + (fill || '#ECF2F0') + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + (weight ? ' font-weight="' + weight + '"' : '') + '>' + t + '</text>';
  }
  var RAD = { O: 'b6o', H: 'b6h', N: 'b6n', I: 'b6i', Fe: 'b6iron', Mn: 'b6mn' };
  function atom(id, x, y, el, r) {
    var s = '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="url(#' + RAD[el] + id + ')"/>';
    if (r >= 11) s += txt(x, y + r * 0.38, el, Math.max(18, Math.round(r * (el.length > 1 ? 0.7 : 0.95))), (el === 'H' || el === 'Fe') ? '#0B181E' : '#ECF2F0', 'middle', 600);
    return s;
  }
  function bond(x1, y1, x2, y2, w) { return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#c9d3d6" stroke-width="' + (w || 4) + '" stroke-linecap="round"/>'; }
  function cap(t) { return txt(100, 190, t, 18, '#99B3B8', 'middle'); }
  function ironSurface(id, y) {
    var s = '';
    for (var r = 0; r < 2; r++) for (var c = 0; c < 6; c++) { var x = 20 + c * 32 + (r ? 16 : 0); if (x > 190) continue; s += '<circle cx="' + x + '" cy="' + (y + r * 28) + '" r="15" fill="url(#b6iron' + id + ')" stroke="#060E11" stroke-width="1.5"/>'; }
    return s;
  }

  /* ---------- structure models (drawn by code) ---------- */
  function n2Triple() { var o = open(200, 200, 'Nitrogen molecule with its triple bond'), s = o.s, id = o.id; [80, 92, 104].forEach(function (y) { s += bond(58, y, 142, y, 4); }); s += atom(id, 54, 92, 'N', 26) + atom(id, 146, 92, 'N', 26); s += cap('N₂ · triple bond'); return s + '</svg>'; }
  function nh3OnIron() {
    var o = open(200, 200, 'Ammonia forming on an iron surface'), s = o.s, id = o.id;
    s += ironSurface(id, 128);
    [[62, 78], [138, 78], [100, 96]].forEach(function (p) { s += bond(100, 50, p[0], p[1]) + atom(id, p[0], p[1], 'H', 12); });
    s += atom(id, 100, 50, 'N', 22); s += cap('NH₃ on iron surface'); return s + '</svg>';
  }
  function hiMol() { var o = open(200, 200, 'Hydrogen iodide molecule'), s = o.s, id = o.id; s += bond(70, 92, 120, 92, 5) + atom(id, 62, 92, 'H', 16) + atom(id, 132, 92, 'I', 28); s += cap('HI · hydrogen iodide'); return s + '</svg>'; }
  function i2Mol() { var o = open(200, 200, 'Iodine molecule'), s = o.s, id = o.id; s += bond(66, 92, 134, 92, 5) + atom(id, 62, 92, 'I', 28) + atom(id, 138, 92, 'I', 28); s += cap('I₂ · iodine, violet vapour'); return s + '</svg>'; }
  function n2o4() {
    var o = open(200, 200, 'Dinitrogen tetroxide molecule'), s = o.s, id = o.id;
    s += bond(84, 100, 116, 100, 5);
    [[40, 66], [40, 134]].forEach(function (p) { s += bond(80, 100, p[0], p[1], 3) + bond(84, 100, p[0] + 4, p[1], 1.5) + atom(id, p[0], p[1], 'O', 15); });
    [[160, 66], [160, 134]].forEach(function (p) { s += bond(120, 100, p[0], p[1], 3) + atom(id, p[0], p[1], 'O', 15); });
    s += atom(id, 80, 100, 'N', 20) + atom(id, 120, 100, 'N', 20); s += cap('N₂O₄ · colourless'); return s + '</svg>';
  }
  function no2() {
    var o = open(200, 200, 'Nitrogen dioxide molecule'), s = o.s, id = o.id;
    s += bond(100, 80, 50, 124, 4) + bond(100, 80, 150, 124, 4) + atom(id, 48, 126, 'O', 18) + atom(id, 152, 126, 'O', 18) + atom(id, 100, 78, 'N', 22);
    s += '<circle cx="100" cy="44" r="4" fill="#E2C275"/>'; s += cap('NO₂ · brown, bent'); return s + '</svg>';
  }
  function n2Mol() { var o = open(200, 200, 'Nitrogen gas molecule'), s = o.s, id = o.id; [86, 98].forEach(function (y) { s += bond(60, y, 140, y, 4); }); s += bond(60, 92, 140, 92, 4) + atom(id, 56, 92, 'N', 25) + atom(id, 144, 92, 'N', 25); s += cap('N₂ · four fifths of air'); return s + '</svg>'; }
  function h2Mol() { var o = open(200, 200, 'Hydrogen molecule'), s = o.s, id = o.id; s += bond(72, 92, 128, 92, 5) + atom(id, 66, 92, 'H', 20) + atom(id, 134, 92, 'H', 20); s += cap('H₂ · hydrogen'); return s + '</svg>'; }
  function nh3Mol() { var o = open(200, 200, 'Ammonia molecule'), s = o.s, id = o.id; [[50, 126], [150, 126], [100, 146]].forEach(function (p) { s += bond(100, 78, p[0], p[1]) + atom(id, p[0], p[1], 'H', 13); }); s += atom(id, 100, 78, 'N', 22); s += cap('NH₃ · ammonia'); return s + '</svg>'; }
  function mbCurve() {
    var o = open(200, 200, 'Maxwell-Boltzmann energy distribution'), s = o.s, pts = [], norm = 0, raw = [];
    for (var i = 0; i <= 60; i++) { var v = 4 * i / 60, y = v * v * Math.exp(-v * v); raw.push([v, y]); norm = Math.max(norm, y); }
    raw.forEach(function (p) { pts.push((24 + p[0] / 4 * 160).toFixed(1) + ',' + (160 - p[1] / norm * 110).toFixed(1)); });
    var tail = raw.filter(function (p) { return p[0] >= 2.6; }).map(function (p) { return (24 + p[0] / 4 * 160).toFixed(1) + ',' + (160 - p[1] / norm * 110).toFixed(1); });
    s += '<polygon points="' + (24 + 2.6 / 4 * 160).toFixed(1) + ',160 ' + tail.join(' ') + ' 184,160" fill="#F27430" opacity=".6"/>';
    s += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#5AA2E8" stroke-width="3"/>';
    s += '<line x1="20" y1="160" x2="190" y2="160" stroke="#99B3B8" stroke-width="2"/><line x1="' + (24 + 2.6 / 4 * 160).toFixed(1) + '" y1="160" x2="' + (24 + 2.6 / 4 * 160).toFixed(1) + '" y2="40" stroke="#E2C275" stroke-width="2" stroke-dasharray="5 4"/>';
    s += txt(24 + 2.6 / 4 * 160, 32, 'Eₐ', 18, '#E2C275', 'middle'); s += cap('energy spread'); return s + '</svg>';
  }
  function hillCard() {
    var o = open(200, 200, 'Activation energy hill on a reaction energy curve'), s = o.s;
    s += '<path d="M20 100 L55 100 C80 100 80 36 104 36 C128 36 128 150 150 150 L184 150" fill="none" stroke="#F27430" stroke-width="4"/>';
    s += '<line x1="104" y1="100" x2="104" y2="38" stroke="#E2C275" stroke-width="2" stroke-dasharray="5 4"/>' + txt(118, 80, 'Eₐ', 18, '#E2C275');
    s += cap('activation hill'); return s + '</svg>';
  }
  function catalystCard() {
    var o = open(200, 200, 'Catalysed and uncatalysed paths over the hill'), s = o.s;
    s += '<path d="M18 96 L50 96 C76 96 76 30 102 30 C128 30 128 150 150 150 L184 150" fill="none" stroke="#F27430" stroke-width="4"/>';
    s += '<path d="M18 96 L50 96 C76 96 76 66 102 66 C128 66 128 150 150 150 L184 150" fill="none" stroke="#4FD1B5" stroke-width="4"/>';
    s += txt(146, 22, 'no catalyst', 18, '#F27430', 'middle'); s += cap('catalyst: lower hill'); return s + '</svg>';
  }

  /* ---------- substances ---------- */
  function jar(fill, kind, label) {
    return function () {
      var o = open(200, 200, 'Specimen jar: ' + label), s = o.s;
      s += '<rect x="46" y="40" width="108" height="132" rx="10" fill="url(#b6gl' + o.id + ')" stroke="#9fc4cc" stroke-width="2"/><rect x="56" y="26" width="88" height="16" rx="4" fill="url(#b6br' + o.id + ')"/>';
      if (kind === 'powder') { for (var i = 0; i < 48; i++) { var px = 57 + (i % 8) * 12 + ((i * 7) % 5) - 2, py = 166 - Math.floor(i / 8) * 8 - ((i * 3) % 4); s += '<circle cx="' + px + '" cy="' + py + '" r="5.5" fill="' + fill + '"/>'; } }
      else if (kind === 'granules') { for (var g = 0; g < 16; g++) s += '<circle cx="' + (62 + (g * 31) % 76) + '" cy="' + (110 + (g * 17) % 52) + '" r="9" fill="url(#b6gr' + o.id + ')" stroke="#8c8474" stroke-width="1"/>'; }
      else if (kind === 'pellets') { for (var p = 0; p < 20; p++) s += '<ellipse cx="' + (62 + (p % 5) * 18 + ((p * 7) % 5)) + '" cy="' + (162 - Math.floor(p / 5) * 12) + '" rx="10" ry="6" fill="' + fill + '" stroke="#060E11" stroke-width="1"/>'; }
      else if (kind === 'crystals') { for (var j = 0; j < 9; j++) { var x = 60 + (j * 29) % 76, y = 112 + (j * 19) % 46; s += '<path d="M' + x + ' ' + (y + 16) + ' L' + (x + 8) + ' ' + y + ' L' + (x + 22) + ' ' + (y + 3) + ' L' + (x + 24) + ' ' + (y + 18) + ' Z" fill="' + fill + '" stroke="#060E11" stroke-width="1"/>'; } }
      else s += '<path d="M62 164 L74 108 L112 96 L140 126 L132 164 Z" fill="' + fill + '" stroke="#060E11" stroke-width="1.5"/>';
      s += cap(label); return s + '</svg>';
    };
  }
  function wheatCard() {
    var o = open(200, 200, 'Wheat ears'), s = o.s;
    [60, 100, 140].forEach(function (x, k) {
      s += '<line x1="' + x + '" y1="170" x2="' + x + '" y2="60" stroke="#c9a85a" stroke-width="4"/>';
      for (var i = 0; i < 5; i++) { var y = 50 + i * 14; s += '<ellipse cx="' + (x - 9) + '" cy="' + y + '" rx="6" ry="10" fill="url(#b6wh' + o.id + ')" transform="rotate(-30 ' + (x - 9) + ' ' + y + ')"/><ellipse cx="' + (x + 9) + '" cy="' + y + '" rx="6" ry="10" fill="url(#b6wh' + o.id + ')" transform="rotate(30 ' + (x + 9) + ' ' + y + ')"/>'; }
      s += '<line x1="' + x + '" y1="44" x2="' + x + '" y2="18" stroke="#e8c878" stroke-width="2"/>';
    });
    s += cap('wheat · needs nitrogen'); return s + '</svg>';
  }
  function algaeCard() {
    var o = open(200, 200, 'Algae bloom water'), s = o.s, id = o.id;
    s += '<path d="M44 40 H156 V150 Q156 164 142 164 H58 Q44 164 44 150 Z" fill="url(#b6gl' + id + ')" stroke="#9fc4cc" stroke-width="2"/>';
    s += '<rect x="48" y="70" width="104" height="90" fill="url(#b6wa' + id + ')" opacity=".8"/>';
    for (var i = 0; i < 16; i++) s += '<ellipse cx="' + (54 + (i * 31) % 92) + '" cy="' + (74 + (i * 13) % 30) + '" rx="' + (8 + i % 3 * 3) + '" ry="5" fill="#5f8a3a" opacity=".9"/>';
    s += cap('algae bloom water'); return s + '</svg>';
  }
  function stalactite() {
    var o = open(200, 200, 'Stalactite of calcite'), s = o.s;
    s += '<rect x="20" y="20" width="160" height="18" fill="#6b6256"/>';
    s += '<path d="M60 38 L140 38 L112 120 L104 170 L96 120 Z" fill="#d9cfb8" stroke="#8a8270" stroke-width="2"/><path d="M80 38 L92 110" stroke="#f3ece0" stroke-width="3"/>';
    s += '<path d="M150 38 L170 38 L162 80 L158 96 L154 80 Z" fill="#cfc3a8" stroke="#8a8270" stroke-width="2"/>';
    s += cap('stalactite · calcite'); return s + '</svg>';
  }
  function logCard() {
    var o = open(200, 200, 'Log on a shelf beside a match'), s = o.s;
    s += '<rect x="16" y="140" width="168" height="10" fill="#5a3a22"/>';
    s += '<rect x="24" y="100" width="110" height="40" rx="20" fill="#7a5230" stroke="#060E11" stroke-width="1.5"/><ellipse cx="134" cy="120" rx="12" ry="20" fill="#c89a66" stroke="#5e3d22" stroke-width="2"/>';
    s += '<rect x="164" y="80" width="6" height="60" fill="#d9c08a"/><ellipse cx="167" cy="78" rx="6" ry="8" fill="#8a2a22"/>';
    s += cap('log · patient fuel'); return s + '</svg>';
  }

  /* ---------- glassware and apparatus ---------- */
  function ware(kind, label) {
    return function () {
      var o = open(200, 200, 'Apparatus: ' + label), s = o.s, id = o.id, g = 'url(#b6gl' + id + ')';
      if (kind === 'vessel') { s += '<rect x="56" y="26" width="88" height="146" rx="40" fill="url(#b6st' + id + ')" stroke="#060E11" stroke-width="2"/><rect x="72" y="44" width="56" height="112" rx="26" fill="#0f1a20" stroke="#9aa4ab" stroke-width="2"/><rect x="76" y="104" width="48" height="44" rx="4" fill="url(#b6gr' + id + ')"/>'; for (var b = 0; b < 4; b++) s += '<circle cx="' + (66 + b * 22) + '" cy="22" r="4" fill="url(#b6br' + id + ')"/>'; }
      else if (kind === 'bed') { s += '<rect x="40" y="30" width="120" height="140" rx="8" fill="none" stroke="#9aa4ab" stroke-width="3"/><rect x="44" y="90" width="112" height="6" fill="#9aa4ab"/>'; for (var k = 0; k < 18; k++) s += '<circle cx="' + (54 + (k * 23) % 96) + '" cy="' + (104 + (k * 13) % 56) + '" r="8" fill="url(#b6gr' + id + ')" stroke="#8c8474" stroke-width="1"/>'; s += '<path d="M100 40 V80" stroke="#5AA2E8" stroke-width="4"/><path d="M92 72 L100 84 L108 72 Z" fill="#5AA2E8"/>'; }
      else if (kind === 'syringe') { s += '<rect x="50" y="80" width="100" height="40" rx="4" fill="' + g + '" stroke="#9fc4cc" stroke-width="2"/><rect x="54" y="86" width="60" height="28" fill="#5AA2E8" opacity=".25"/><rect x="112" y="84" width="12" height="32" fill="#2a2a28"/><rect x="124" y="96" width="50" height="8" fill="#c9d3d6"/><rect x="170" y="84" width="6" height="32" fill="#c9d3d6"/><rect x="30" y="96" width="20" height="8" fill="#9fc4cc"/>'; for (var t = 0; t < 6; t++) s += '<line x1="' + (58 + t * 14) + '" y1="80" x2="' + (58 + t * 14) + '" y2="90" stroke="#9fc4cc" stroke-width="1.5"/>'; }
      else if (kind === 'bath') { s += '<rect x="26" y="70" width="148" height="96" rx="10" fill="' + g + '" stroke="#9fc4cc" stroke-width="2"/><rect x="30" y="90" width="140" height="72" fill="url(#b6wa' + id + ')"/>'; [66, 100, 134].forEach(function (x) { s += '<rect x="' + (x - 10) + '" y="40" width="20" height="100" rx="8" fill="' + g + '" stroke="#9fc4cc" stroke-width="2"/><rect x="' + (x - 8) + '" y="100" width="16" height="36" fill="#b5651d" opacity=".6"/>'; }); }
      else if (kind === 'comparator') { s += '<rect x="24" y="40" width="152" height="124" rx="8" fill="#1A323D" stroke="#2B4956" stroke-width="2"/>'; ['#f1d9b0', '#e2a86a', '#c97a3a', '#8a3e1a'].forEach(function (c, i) { s += '<rect x="' + (36 + i * 34) + '" y="56" width="26" height="92" rx="4" fill="' + c + '"/>'; }); }
      else if (kind === 'compressor') { s += '<rect x="30" y="110" width="140" height="56" rx="8" fill="url(#b6fe' + id + ')" stroke="#060E11" stroke-width="2"/><circle cx="80" cy="80" r="36" fill="url(#b6st' + id + ')" stroke="#060E11" stroke-width="2"/><circle cx="80" cy="80" r="8" fill="#3a4045"/><rect x="124" y="50" width="44" height="60" rx="6" fill="url(#b6br' + id + ')"/>'; }
      else if (kind === 'stopwatch') { s += '<circle cx="100" cy="110" r="62" fill="' + g + '" stroke="url(#b6br' + id + ')" stroke-width="6"/><rect x="90" y="20" width="20" height="24" rx="4" fill="url(#b6br' + id + ')"/><line x1="100" y1="110" x2="100" y2="66" stroke="#ECF2F0" stroke-width="4"/><line x1="100" y1="110" x2="132" y2="124" stroke="#F27430" stroke-width="4"/>'; }
      else if (kind === 'thermometer') { s += '<rect x="90" y="20" width="20" height="130" rx="10" fill="' + g + '" stroke="#9fc4cc" stroke-width="2"/><rect x="96" y="60" width="8" height="90" fill="#c94a36"/><circle cx="100" cy="160" r="18" fill="#c94a36"/>'; }
      s += cap(label); return s + '</svg>';
    };
  }

  var CARDS = [
    ['model', n2Triple, 'Nitrogen triple-bond close-up', 'N₂', 'Two nitrogen atoms held by a triple bond, about 945 kJ/mol to break: the reason nitrogen is so slow to react.'],
    ['model', nh3OnIron, 'Ammonia on iron surface', 'NH₃ on Fe', 'On an iron catalyst, nitrogen and hydrogen meet on the surface and leave as ammonia by a lower path.'],
    ['model', hiMol, 'Hydrogen iodide', 'HI', 'Made from hydrogen and iodine in a reversible reaction used for the ICE table.'],
    ['model', i2Mol, 'Iodine molecule', 'I₂', 'Iodine vapour is violet; its colour shows how far H₂ + I₂ ⇌ 2 HI has gone.'],
    ['model', n2o4, 'Dinitrogen tetroxide', 'N₂O₄', 'Colourless; splits into two brown NO₂ molecules in a reversible equilibrium.'],
    ['model', no2, 'Nitrogen dioxide', 'NO₂', 'Brown gas; the colour that shows whether 2 NO₂ ⇌ N₂O₄ is shifting.'],
    ['model', n2Mol, 'Nitrogen', 'N₂', 'Four fifths of the air above the field, but hard to turn into ammonia.'],
    ['model', h2Mol, 'Hydrogen', 'H₂', 'Joins nitrogen to make ammonia; under pressure it can weaken steel from inside.'],
    ['model', nh3Mol, 'Ammonia', 'NH₃', 'Downhill from nitrogen and hydrogen at room temperature, yet slow without help.'],
    ['model', mbCurve, 'Maxwell-Boltzmann spread', 'energy distribution', 'Molecules share out energy unevenly; only the shaded tail above Eₐ can react.'],
    ['model', hillCard, 'Activation hill', 'Eₐ', 'Downhill reactions can still wait behind an activation energy hill.'],
    ['model', catalystCard, 'Catalysed path', 'lower Eₐ', 'A catalyst offers a lower hill with the same start and finish, so ΔG and K stay the same.'],
    ['sub', jar('#5d5a52', 'granules', 'iron catalyst granules'), 'Iron catalyst granules', 'promoted iron', 'Promoted iron chosen after thousands of trials; the surface where nitrogen comes apart.'],
    ['sub', jar('#2a262c', 'powder', 'manganese dioxide'), 'Manganese dioxide', 'MnO₂', 'A pinch makes hydrogen peroxide fizz: a catalyst that is still there afterwards.'],
    ['sub', jar('#e8e4da', 'crystals', 'sodium nitrate'), 'Sodium nitrate', 'NaNO₃', 'Chilean nitrate, the fixed nitrogen Crookes warned would run short.'],
    ['sub', jar('#efe9d6', 'pellets', 'ammonium nitrate'), 'Ammonium nitrate fertiliser', 'NH₄NO₃', 'Fertiliser made from ammonia; feeds crops, and runoff can feed algae.'],
    ['sub', jar('#d8cfc0', 'crystals', 'potash'), 'Potash', 'potassium salts', 'A plant nutrient sold alongside nitrogen fertilisers.'],
    ['sub', wheatCard, 'Wheat', 'cereal crop', 'Wheat-eating nations depend on fixed nitrogen in the soil.'],
    ['sub', algaeCard, 'Algae bloom water', 'runoff', 'Too much fertiliser washed into water feeds algae that take oxygen from the water.'],
    ['sub', stalactite, 'Stalactite', 'CaCO₃ · calcite', 'Calcite dissolving and redepositing is an equilibrium: the Ksp bridge.'],
    ['sub', logCard, 'Log and match', 'fuel', 'The log is downhill to ash, yet it waits on the shelf until a match pushes it over the hill.'],
    ['sub', jar('#6d4a9c', 'crystals', 'iodine crystals'), 'Iodine crystals', 'I₂', 'Dark crystals that give violet vapour; used with hydrogen in equilibrium tests.'],
    ['sub', jar('#4b5359', 'granules', 'catalyst poison'), 'Catalyst poison sample', 'sulfur compounds', 'Impurities such as sulfur compounds block sites on a catalyst surface.'],
    ['sub', jar('#f4f1e8', 'powder', 'urea'), 'Urea', 'CO(NH₂)₂', 'A common nitrogen fertiliser made from ammonia.'],
    ['glass', ware('vessel', 'pressure vessel section'), 'Pressure vessel section', '', 'Thick steel walls hold 150 to 300 atm; the catalyst bed sits inside.'],
    ['glass', ware('bed', 'catalyst bed'), 'Catalyst bed', '', 'Gas passes down through packed catalyst granules.'],
    ['glass', ware('syringe', 'gas-tight syringe'), 'Gas-tight syringe', '', 'Holds a sealed sample of gas so colour changes can be watched under pressure.'],
    ['glass', ware('bath', 'water bath'), 'Water bath', '', 'Keeps sealed tubes at a steady temperature while rates are compared.'],
    ['glass', ware('comparator', 'colour comparator'), 'Colour comparator', '', 'A row of known colour depths used to judge concentration by eye.'],
    ['glass', ware('compressor', 'compressor'), 'Compressor', '', 'Squeezes the nitrogen and hydrogen feed to high pressure.'],
    ['glass', ware('stopwatch', 'stopwatch'), 'Stopwatch', '', 'Times how fast a reaction makes or uses up a substance.'],
    ['glass', ware('thermometer', 'thermometer'), 'Thermometer', '', 'Reads the temperature of a rate trial or a water bath.']
  ];
  var KIND = { model: 'STRUCTURE', sub: 'SUBSTANCE', glass: 'GLASSWARE' };

  /* ---------- tagged-atom tracker apparatus ---------- */
  function trackerSVG(step) {
    var o = open(420, 280, 'Tagged-atom tracker at step ' + step), s = o.s;
    s += '<rect x="30" y="50" width="170" height="180" rx="10" fill="none" stroke="#F27430" stroke-width="3"/><rect x="220" y="50" width="170" height="180" rx="10" fill="none" stroke="#5AA2E8" stroke-width="3"/>';
    var left = [], right = [], i;
    for (i = 0; i < 12; i++) { left.push(i < 3); right.push(i < 3); }
    // tagged atoms swap sides as steps advance, while each side keeps 3 tagged of 12
    for (i = 0; i < step % 4; i++) { left[(i * 5) % 12] = !left[(i * 5) % 12]; right[(i * 5) % 12] = !right[(i * 5) % 12]; if (i % 2) { left[(i * 5) % 12] = true; right[(i * 5) % 12] = false; } }
    function dots(arr, x0, taggedCol, plainCol) {
      var d = '';
      arr.forEach(function (tg, k) { var x = x0 + (k % 4) * 40, y = 80 + Math.floor(k / 4) * 56; d += '<circle cx="' + x + '" cy="' + y + '" r="13" fill="' + (tg ? taggedCol : plainCol) + '"' + (tg ? ' stroke="#ECF2F0" stroke-width="2"' : '') + '/>'; });
      return d;
    }
    s += dots(left, 50, '#5AA2E8', '#F27430') + dots(right, 240, '#F27430', '#5AA2E8');
    s += txt(115, 36, 'form A', 20, '#F27430', 'middle') + txt(305, 36, 'form B', 20, '#5AA2E8', 'middle');
    s += txt(210, 266, 'step ' + step + ' · amounts hold steady, tagged atoms swap', 18, '#99B3B8', 'middle');
    return s + '</svg>';
  }
  function trackerHTML() {
    return '<div class="b6-track"><p class="b6-hint">Step through time. Outlined dots are tagged atoms: they keep swapping sides while each side keeps its count.</p><div class="b6-trackstage">' + trackerSVG(0) + '</div>' +
      '<div class="mk-ctl-row"><button type="button" class="mk-btn b6-step">Next step</button><button type="button" class="mk-btn b6-reset">Reset</button></div></div>';
  }
  function mountTracker(host) {
    var step = 0;
    host.querySelector('.b6-step').onclick = function () { step++; host.querySelector('.b6-trackstage').innerHTML = trackerSVG(step); };
    host.querySelector('.b6-reset').onclick = function () { step = 0; host.querySelector('.b6-trackstage').innerHTML = trackerSVG(step); };
  }
  var APPARATUS = [
    { name: 'Tagged-atom tracker', live: true, draw: function () { return trackerSVG(2); }, parts: ['Two forms, A and B, in a sealed box', 'Outlined dots are tagged atoms', 'Step through time', 'Counts hold steady while tags swap'],
      text: 'At equilibrium nothing seems to change, yet tagged atoms keep moving both ways: forward and reverse rates are equal.' }
  ];

  /* ---------- drawer switching ---------- */
  var ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI'];
  function tabs(cur) {
    return '<div class="mk-picks b2-batchtabs" role="tablist" aria-label="Batch" style="margin-bottom:10px">' +
      [1, 2, 3, 4, 5, 6].map(function (b) { return '<button type="button" class="mk-pick" role="tab" data-b="' + b + '" aria-selected="' + (cur === b) + '" aria-pressed="' + (cur === b) + '">' + 'BATCH ' + ROMAN[b] + '</button>'; }).join('') + '</div>';
  }
  function styleTabs() {
    if (document.getElementById('b6-drawer-css')) return;
    var st = document.createElement('style'); st.id = 'b6-drawer-css';
    st.textContent = '.b6-trackstage svg{width:100%;max-width:520px;display:block;margin:.4rem auto}.b6-hint{font-size:1rem}' +
      /* Batch VI Specimen Shelf on a narrow portrait screen (768 px): 3 columns, so each 200-unit card drawing stays wide enough for its 18-unit text to render at 16 px or more */
      '@media (min-width: 701px) and (max-width: 820px) and (orientation: portrait) { .mk-shelf:has([data-spec6]) { grid-template-columns: repeat(3, minmax(0, 1fr)); } }';
    document.head.appendChild(st);
  }
  function closeTop() {
    var veils = document.querySelectorAll('.mk-veil'), v = veils[veils.length - 1];
    var c = v && v.querySelector('[data-close]'); if (c) c.click();
  }
  function go(b, which) {
    closeTop();
    if (b === 6) return which === 'app' ? apparatus6() : shelf6();
    if (b === 5 && prev.batch5) { which === 'app' ? prev.batch5.apparatus() : prev.batch5.shelf(); return addTab(which); }
    if (b === 4 && prev.batch4) { which === 'app' ? prev.batch4.apparatus() : prev.batch4.shelf(); return addTab(which); }
    if (b === 3 && prev.batch3) { which === 'app' ? prev.batch3.apparatus() : prev.batch3.shelf(); return addTab(which); }
    if (b === 2 && prev.batch2) { which === 'app' ? prev.batch2.apparatus() : prev.batch2.shelf(); return addTab(which); }
    // Batch I: the earlier drawers' own Batch I view (drawers5 wraps it and adds its tab); then add the Batch VI tab.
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
    if (!tb.querySelector('[data-b="6"]')) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'mk-pick'; b.setAttribute('role', 'tab'); b.setAttribute('data-b', '6'); b.setAttribute('aria-selected', 'false'); b.setAttribute('aria-pressed', 'false'); b.textContent = 'BATCH VI';
      tb.appendChild(b);
    }
    wire(body, which);
  }
  function apparatus6() {
    styleTabs();
    var html = tabs(6) + '<p>Live tools of the Batch VI bench. Tap a tool to use it.</p><div class="mk-app-grid">' + APPARATUS.map(function (a, i) {
      return '<figure class="mk-app"><button type="button" class="mk-app-art" data-app6="' + i + '" aria-label="Open: ' + esc(a.name) + '">' + a.draw() + '</button><figcaption><b>' + esc(a.name) + '</b><ul>' + a.parts.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul><p>' + esc(a.text) + '</p></figcaption></figure>';
    }).join('') + '</div>';
    var m = MKUI.modal({ title: 'Apparatus · Batch VI', html: html });
    wire(m.body, 'app');
    m.body.querySelectorAll('[data-app6]').forEach(function (b) {
      b.onclick = function () { var big = MKUI.modal({ title: 'Tagged-atom tracker', html: trackerHTML() }); mountTracker(big.body); };
    });
  }
  function shelf6() {
    styleTabs();
    var html = tabs(6) + '<p>Batch VI: ' + CARDS.length + ' cards. Structures and specimens are shaded drawings made by code; colours are a convention.</p><div class="mk-shelf">' + CARDS.map(function (c, i) {
      return '<button type="button" class="mk-spec" data-spec6="' + i + '"><span class="mk-spec-art">' + c[1]() + '</span><span class="mk-spec-kind">' + KIND[c[0]] + '</span><b>' + esc(c[2]) + '</b></button>';
    }).join('') + '</div>';
    var m = MKUI.modal({ title: 'Specimen Shelf · Batch VI', html: html });
    wire(m.body, 'shelf');
    m.body.querySelectorAll('[data-spec6]').forEach(function (b) {
      b.onclick = function () {
        var c = CARDS[+b.getAttribute('data-spec6')];
        MKUI.modal({ title: c[2], narrow: true, html: '<div class="mk-spec-big">' + c[1]() + '</div><p><span class="mk-spec-kind">' + KIND[c[0]] + '</span>' + (c[3] ? ' · ' + esc(c[3]) : '') + '</p><p>' + esc(c[4]) + '</p>' });
      };
    });
  }
  // Earlier Batch views open their own modals from their tabs; add the Batch VI tab there too.
  ['batch2', 'batch3', 'batch4', 'batch5'].forEach(function (bk) { if (prev[bk]) ['apparatus', 'shelf'].forEach(function (k) { var f = prev[bk][k]; if (!f) return; prev[bk][k] = function () { f(); addTab(k === 'apparatus' ? 'app' : 'shelf'); }; }); });
  function wrap(which) {
    var fn = which === 'app' ? prev.apparatus : prev.shelf;
    return function () { (fn || function () {})(); addTab(which); };
  }
  window.MKDrawers = { apparatus: wrap('app'), shelf: wrap('shelf'), cards: prev.cards, batch2: prev.batch2, batch3: prev.batch3, batch4: prev.batch4, batch5: prev.batch5,
    batch6: { apparatus: apparatus6, shelf: shelf6, cards: CARDS, apparatusList: APPARATUS } };
})();
