/* Matter Kitchen · APPARATUS and SPECIMEN SHELF drawers, Batch IV · Shape Is Everything.
   Adds a BATCH IV tab to both drawers (Batches I to III keep their own views from drawers.js, drawers2.js and drawers3.js).
   Batch IV apparatus: the hydrogen-bond net (live: cool and warm; the open ice frame against liquid water).
   Batch IV Specimen Shelf: 32 cards, drawn by code as shaded SVG specimens and structures.
   Colours are drawing conventions and are said to be one. All SVG text is at least 18 units on a 200–420 wide viewBox. */
(function () {
  var prev = window.MKDrawers || {};
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var uid = 0, F = 'font-family="Barlow Semi Condensed, sans-serif"';
  function defs(id) {
    return '<defs><linearGradient id="b4br' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#7a5a1c"/><stop offset=".4" stop-color="#e5c06a"/><stop offset=".6" stop-color="#f3dc9a"/><stop offset="1" stop-color="#7a5a1c"/></linearGradient>' +
      '<linearGradient id="b4gl' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#9fc4cc" stop-opacity=".55"/><stop offset=".45" stop-color="#e8f6f8" stop-opacity=".18"/><stop offset="1" stop-color="#7fa9b3" stop-opacity=".5"/></linearGradient>' +
      '<linearGradient id="b4wa' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa0c4" stop-opacity=".75"/><stop offset="1" stop-color="#1f4d68" stop-opacity=".85"/></linearGradient>' +
      '<radialGradient id="b4o' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffd0c6"/><stop offset=".3" stop-color="#e0604a"/><stop offset="1" stop-color="#7d2418"/></radialGradient>' +
      '<radialGradient id="b4h' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".4" stop-color="#e6ecef"/><stop offset="1" stop-color="#9aa8ae"/></radialGradient>' +
      '<radialGradient id="b4c' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#9aa0a6"/><stop offset=".4" stop-color="#4a4f55"/><stop offset="1" stop-color="#1d2023"/></radialGradient>' +
      '<radialGradient id="b4n' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#b9c8f0"/><stop offset=".4" stop-color="#4f6fc0"/><stop offset="1" stop-color="#23356b"/></radialGradient>' +
      '<radialGradient id="b4s' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f8efb0"/><stop offset=".4" stop-color="#d8c24a"/><stop offset="1" stop-color="#7a6a16"/></radialGradient>' +
      '<radialGradient id="b4na' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#d9c8f0"/><stop offset=".45" stop-color="#8c6ab5"/><stop offset="1" stop-color="#3f2a60"/></radialGradient>' +
      '<radialGradient id="b4ice' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".5" stop-color="#d6eef7" stop-opacity=".8"/><stop offset="1" stop-color="#8fc3d8" stop-opacity=".85"/></radialGradient>' +
      '<linearGradient id="b4oil' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8c65a"/><stop offset="1" stop-color="#a8821f"/></linearGradient>' +
      '<linearGradient id="b4soap' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7f0dc"/><stop offset="1" stop-color="#d9c9a3"/></linearGradient></defs>';
  }
  function open(w, h, label) { var id = ++uid; return { id: id, s: '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label) + '" xmlns="http://www.w3.org/2000/svg">' + defs(id) + '<rect width="' + w + '" height="' + h + '" fill="#0B181E"/>' }; }
  function txt(x, y, t, size, fill, anchor, weight) {
    return '<text x="' + (+x).toFixed(1) + '" y="' + (+y).toFixed(1) + '" ' + F + ' font-size="' + Math.max(18, size || 18) + '" fill="' + (fill || '#ECF2F0') + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + (weight ? ' font-weight="' + weight + '"' : '') + '>' + t + '</text>';
  }
  var RAD = { O: 'b4o', H: 'b4h', C: 'b4c', N: 'b4n', S: 'b4s', Na: 'b4na', B: 'b4s', F: 'b4h' };
  function atom(id, x, y, el, r) {
    var s = '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r + '" fill="url(#' + RAD[el] + id + ')"/>';
    if (r >= 11) s += txt(x, y + r * 0.38, el, Math.max(18, Math.round(r * 0.95)), (el === 'H' || el === 'S' || el === 'F') ? '#0B181E' : '#ECF2F0', 'middle', 600);
    return s;
  }
  function bond(x1, y1, x2, y2, w) { return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#c9d3d6" stroke-width="' + (w || 4) + '" stroke-linecap="round"/>'; }
  function mol(kind) {
    return function () {
      var o = open(200, 200, 'Molecule model: ' + kind), s = o.s, id = o.id, cx = 100, cy = 96;
      function place(a, d) { return [cx + d * Math.cos(a * Math.PI / 180), cy + d * Math.sin(a * Math.PI / 180)]; }
      if (kind === 'NH3') {
        [200, 340, 270].forEach(function (a) { var p = place(a, 58); s += bond(cx, cy, p[0], p[1]); });
        s += '<ellipse cx="' + cx + '" cy="' + (cy - 40) + '" rx="24" ry="17" fill="#4FD1B5" opacity=".35"/>';
        [200, 340, 270].forEach(function (a) { var p = place(a, 58); s += atom(id, p[0], p[1], 'H', 15); });
        s += atom(id, cx, cy, 'N', 24);
        s += txt(100, 188, 'NH₃ · pyramidal', 18, '#99B3B8', 'middle');
      } else if (kind === 'BF3') {
        [-90, 30, 150].forEach(function (a) { var p = place(a, 60); s += bond(cx, cy, p[0], p[1]); });
        [-90, 30, 150].forEach(function (a) { var p = place(a, 60); s += atom(id, p[0], p[1], 'F', 17); });
        s += atom(id, cx, cy, 'B', 22);
        s += txt(100, 188, 'BF₃ · trigonal planar', 18, '#99B3B8', 'middle');
      } else if (kind === 'H2S') {
        [142, 38].forEach(function (a) { var p = place(a, 58); s += bond(cx, cy, p[0], p[1]); });
        [142, 38].forEach(function (a) { var p = place(a, 58); s += atom(id, p[0], p[1], 'H', 15); });
        s += atom(id, cx, cy, 'S', 28);
        s += txt(100, 188, 'H₂S · boils near −60 °C', 18, '#99B3B8', 'middle');
      } else if (kind === 'CO2') {
        s += bond(cx, cy, cx - 60, cy) + bond(cx, cy, cx + 60, cy);
        s += atom(id, cx - 60, cy, 'O', 20) + atom(id, cx + 60, cy, 'O', 20) + atom(id, cx, cy, 'C', 22);
        s += txt(100, 188, 'CO₂ · linear, 180°', 18, '#99B3B8', 'middle');
      } else if (kind === 'CH4') {
        [[0, -60], [56, 20], [-56, 20], [0, 40]].forEach(function (d) { s += bond(cx, cy, cx + d[0], cy + d[1]); });
        [[0, -60], [56, 20], [-56, 20], [0, 40]].forEach(function (d) { s += atom(id, cx + d[0], cy + d[1], 'H', 14); });
        s += atom(id, cx, cy, 'C', 24);
        s += txt(100, 188, 'CH₄ · tetrahedral', 18, '#99B3B8', 'middle');
      }
      return s + '</svg>';
    };
  }
  function waterUnit(id, x, y, rot, sc) {
    var g = '<g transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + rot + ') scale(' + sc + ')">';
    g += bond(0, 0, -22, 18, 5) + bond(0, 0, 22, 18, 5);
    g += atom(id, -22, 18, 'H', 10) + atom(id, 22, 18, 'H', 10) + atom(id, 0, 0, 'O', 15);
    return g + '</g>';
  }
  function cluster(liquid) {
    return function () {
      var o = open(200, 200, liquid ? 'Liquid water cluster' : 'Water cluster with hydrogen bonds'), s = o.s, id = o.id;
      var pos = liquid ? [[100, 90, 0], [50, 60, 70], [150, 64, -60], [62, 135, 150], [140, 132, -140], [100, 150, 20]] : [[100, 90, 0], [42, 62, 120], [158, 62, -120], [60, 142, 40], [142, 142, -40]];
      for (var i = 1; i < pos.length; i++) s += '<line x1="' + (100 + (pos[i][0] - 100) * 0.4) + '" y1="' + (90 + (pos[i][1] - 90) * 0.4) + '" x2="' + (100 + (pos[i][0] - 100) * 0.68) + '" y2="' + (90 + (pos[i][1] - 90) * 0.68) + '" stroke="#E2C275" stroke-width="2.5" stroke-dasharray="5 4"/>';
      pos.forEach(function (p) { s += waterUnit(id, p[0], p[1], p[2], 1); });
      s += txt(100, 190, liquid ? 'liquid: closer packed' : 'hydrogen bonds (dashed)', 18, '#99B3B8', 'middle');
      return s + '</svg>';
    };
  }
  function iceFrame(cx, cy, R, id, small) {
    var pts = [], s = '', i;
    for (var ring = 0; ring < 2; ring++) for (i = 0; i < 6; i++) { var a = (60 * i - 90 + (ring ? 30 : 0)) * Math.PI / 180, rr = ring ? R * 0.46 : R; pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]); }
    for (i = 0; i < 6; i++) {
      s += bond(pts[i][0], pts[i][1], pts[(i + 1) % 6][0], pts[(i + 1) % 6][1], small ? 2.5 : 4);
      s += bond(pts[6 + i][0], pts[6 + i][1], pts[6 + (i + 1) % 6][0], pts[6 + (i + 1) % 6][1], small ? 2.5 : 4);
      s += '<line x1="' + pts[i][0].toFixed(1) + '" y1="' + pts[i][1].toFixed(1) + '" x2="' + pts[6 + i][0].toFixed(1) + '" y2="' + pts[6 + i][1].toFixed(1) + '" stroke="#E2C275" stroke-width="2" stroke-dasharray="4 4"/>';
    }
    pts.forEach(function (p) { s += atom(id, p[0], p[1], 'O', small ? 8 : 13); });
    return s;
  }
  function iceCard() { var o = open(200, 200, 'Open hexagonal frame of ice'), s = o.s + iceFrame(100, 92, 70, o.id) + txt(100, 190, 'ice · open frame', 18, '#99B3B8', 'middle'); return s + '</svg>'; }
  function hydrated() {
    var o = open(200, 200, 'Hydrated sodium ion'), s = o.s, id = o.id;
    for (var a = 0; a < 360; a += 60) s += waterUnit(id, 100 + 62 * Math.cos(a * Math.PI / 180), 92 + 62 * Math.sin(a * Math.PI / 180), a + 90, 0.9);
    s += atom(id, 100, 92, 'Na', 22) + txt(100, 100, '+', 18, '#0B181E', 'middle', 700);
    s += txt(100, 190, 'Na⁺ wrapped by water', 18, '#99B3B8', 'middle');
    return s + '</svg>';
  }
  function soapIon() {
    var o = open(200, 200, 'Fatty-acid soap ion'), s = o.s, pts = [];
    s += '<circle cx="34" cy="96" r="22" fill="url(#b4br' + o.id + ')"/>' + txt(34, 103, '−', 22, '#0B181E', 'middle', 700);
    var d = 'M56 96'; for (var i = 0; i < 9; i++) d += ' L' + (66 + i * 14) + ' ' + (i % 2 ? 110 : 82);
    s += '<path d="' + d + '" fill="none" stroke="#c9d3d6" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>';
    s += txt(100, 170, 'charged head · long tail', 18, '#99B3B8', 'middle');
    return s + '</svg>';
  }
  function micelle() {
    var o = open(200, 200, 'Micelle cross-section around a grease drop'), s = o.s;
    s += '<circle cx="100" cy="96" r="34" fill="url(#b4oil' + o.id + ')"/>';
    for (var i = 0; i < 14; i++) {
      var a = i * 2 * Math.PI / 14, x1 = 100 + 36 * Math.cos(a), y1 = 96 + 36 * Math.sin(a), x2 = 100 + 64 * Math.cos(a), y2 = 96 + 64 * Math.sin(a);
      s += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#c9d3d6" stroke-width="3"/>';
      s += '<circle cx="' + x2.toFixed(1) + '" cy="' + y2.toFixed(1) + '" r="7" fill="url(#b4br' + o.id + ')"/>';
    }
    s += txt(100, 190, 'tails in, heads out', 18, '#99B3B8', 'middle');
    return s + '</svg>';
  }
  function glycerol() {
    var o = open(200, 200, 'Glycerol'), s = o.s, id = o.id;
    s += bond(50, 110, 100, 80) + bond(100, 80, 150, 110);
    s += atom(id, 50, 110, 'C', 15) + atom(id, 100, 80, 'C', 15) + atom(id, 150, 110, 'C', 15);
    [[50, 150], [100, 40], [150, 150]].forEach(function (p, i) { var c = [[50, 110], [100, 80], [150, 110]][i]; s += bond(c[0], c[1], p[0], p[1]) + atom(id, p[0], p[1], 'O', 14); });
    s += txt(100, 190, 'glycerol · three O–H groups', 18, '#99B3B8', 'middle');
    return s + '</svg>';
  }
  function fat() {
    var o = open(200, 200, 'Fat molecule'), s = o.s;
    s += '<line x1="40" y1="50" x2="40" y2="150" stroke="#E5A93B" stroke-width="6"/>' + txt(24, 106, '', 18);
    for (var k = 0; k < 3; k++) { var y = 55 + k * 45, d = 'M40 ' + y; for (var i = 0; i < 7; i++) d += ' L' + (56 + i * 17) + ' ' + (y + (i % 2 ? 9 : -9)); s += '<path d="' + d + '" fill="none" stroke="#c9d3d6" stroke-width="4" stroke-linejoin="round"/>'; }
    s += txt(100, 190, 'fat · glycerol + three tails', 18, '#99B3B8', 'middle');
    return s + '</svg>';
  }
  function jar(fill, kind, extra) {
    return function () {
      var o = open(200, 200, 'Specimen jar'), s = o.s;
      s += '<rect x="46" y="40" width="108" height="140" rx="10" fill="url(#b4gl' + o.id + ')" stroke="#9fc4cc" stroke-width="2"/><rect x="56" y="26" width="88" height="16" rx="4" fill="url(#b4br' + o.id + ')"/>';
      if (kind === 'powder') { for (var i = 0; i < 26; i++) s += '<circle cx="' + (58 + (i * 37) % 84) + '" cy="' + (120 + (i * 23) % 52) + '" r="5" fill="' + fill + '"/>'; }
      else if (kind === 'liquid') s += '<rect x="50" y="96" width="100" height="80" rx="6" fill="' + fill + '" opacity=".8"/>';
      else if (kind === 'crystals') { for (var j = 0; j < 7; j++) { var x = 62 + (j * 29) % 76, y = 120 + (j * 17) % 46; s += '<rect x="' + x + '" y="' + y + '" width="20" height="20" fill="' + fill + '" stroke="#b9c4c8" stroke-width="1.5" transform="rotate(' + (j * 17) + ' ' + x + ' ' + y + ')"/>'; } }
      else s += '<path d="M62 170 L74 112 L112 100 L140 130 L132 170 Z" fill="' + fill + '"/>';
      if (extra === 'scum') for (var q = 0; q < 6; q++) s += '<ellipse cx="' + (64 + q * 14) + '" cy="' + (100 + (q % 2) * 8) + '" rx="9" ry="5" fill="#b9b3a6"/>';
      return s + '</svg>';
    };
  }
  function glass(kind) {
    return function () {
      var o = open(200, 200, kind === 'iceglass' ? 'Ice cube floating in a glass' : 'Glass of water with ice'), s = o.s, id = o.id;
      s += '<path d="M62 30 H138 L130 180 H70 Z" fill="url(#b4gl' + id + ')" stroke="#9fc4cc" stroke-width="2"/>';
      s += '<path d="M66 70 H134 L130 176 H70 Z" fill="url(#b4wa' + id + ')"/>';
      s += '<rect x="80" y="52" width="42" height="36" rx="5" fill="url(#b4ice' + id + ')" stroke="#e8f6f8" stroke-width="1.5" transform="rotate(-8 100 70)"/>';
      return s + '</svg>';
    };
  }
  function snow() {
    var o = open(200, 200, 'Snow crystal'), s = o.s;
    for (var i = 0; i < 6; i++) {
      var a = i * Math.PI / 3, x = 100 + 75 * Math.cos(a), y = 100 + 75 * Math.sin(a);
      s += '<line x1="100" y1="100" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="#d6eef7" stroke-width="5" stroke-linecap="round"/>';
      [0.5, 0.75].forEach(function (f) { var bx = 100 + 75 * f * Math.cos(a), by = 100 + 75 * f * Math.sin(a); [-0.8, 0.8].forEach(function (d) { s += '<line x1="' + bx.toFixed(1) + '" y1="' + by.toFixed(1) + '" x2="' + (bx + 20 * Math.cos(a + d)).toFixed(1) + '" y2="' + (by + 20 * Math.sin(a + d)).toFixed(1) + '" stroke="#d6eef7" stroke-width="3.5" stroke-linecap="round"/>'; }); });
    }
    return s + '</svg>';
  }
  function soapbar() { var o = open(200, 200, 'Soap bar'), s = o.s; s += '<rect x="40" y="70" width="120" height="70" rx="18" fill="url(#b4soap' + o.id + ')" stroke="#a89872" stroke-width="2"/><ellipse cx="80" cy="88" rx="26" ry="7" fill="#ffffff" opacity=".45"/>'; return s + '</svg>'; }
  function ware(kind) {
    return function () {
      var o = open(200, 200, 'Glassware: ' + kind), s = o.s, id = o.id, g = 'url(#b4gl' + id + ')';
      if (kind === 'volumetric') s += '<path d="M90 24 H110 V90 L150 170 H50 L90 90 Z" fill="' + g + '" stroke="#9fc4cc" stroke-width="2"/><path d="M70 136 H130 L146 166 H54 Z" fill="url(#b4wa' + id + ')"/><line x1="86" y1="62" x2="114" y2="62" stroke="#E2C275" stroke-width="2.5"/>';
      else if (kind === 'beaker') s += '<path d="M56 40 H144 V160 Q144 172 132 172 H68 Q56 172 56 160 Z" fill="' + g + '" stroke="#9fc4cc" stroke-width="2"/><rect x="59" y="96" width="82" height="72" fill="url(#b4wa' + id + ')"/>';
      else if (kind === 'dropper') s += '<rect x="88" y="20" width="24" height="40" rx="10" fill="#8a3326"/><path d="M92 60 H108 L104 150 Q100 164 96 150 Z" fill="' + g + '" stroke="#9fc4cc" stroke-width="2"/><circle cx="100" cy="176" r="6" fill="#5aa0c4"/>';
      else if (kind === 'thermometer') s += '<rect x="90" y="20" width="20" height="130" rx="10" fill="' + g + '" stroke="#9fc4cc" stroke-width="2"/><rect x="96" y="60" width="8" height="90" fill="#c94a36"/><circle cx="100" cy="160" r="18" fill="#c94a36"/>';
      else if (kind === 'hotplate') s += '<rect x="36" y="80" width="128" height="70" rx="8" fill="#3a3a38" stroke="#6c7479" stroke-width="2"/><ellipse cx="100" cy="80" rx="50" ry="12" fill="#4a4f55" stroke="#F27430" stroke-width="3"/><circle cx="60" cy="124" r="8" fill="url(#b4br' + id + ')"/>';
      else if (kind === 'trough') s += '<rect x="26" y="76" width="148" height="60" rx="4" fill="' + g + '" stroke="#9fc4cc" stroke-width="2"/><rect x="29" y="92" width="142" height="41" fill="url(#b4wa' + id + ')"/><rect x="92" y="70" width="8" height="40" fill="url(#b4br' + id + ')"/>';
      else if (kind === 'funnel') s += '<path d="M40 40 H160 L110 110 V176 H90 V110 Z" fill="' + g + '" stroke="#9fc4cc" stroke-width="2"/><path d="M56 52 H144 L104 104 H96 Z" fill="#F3ECE0" opacity=".8"/>';
      else if (kind === 'lamp') { s += '<path d="M60 60 H140 V160 H60 Z" fill="' + g + '" stroke="#9fc4cc" stroke-width="2"/><rect x="63" y="100" width="74" height="57" fill="url(#b4wa' + id + ')"/><rect x="80" y="40" width="7" height="90" fill="#99B3B8"/><rect x="114" y="40" width="7" height="90" fill="#99B3B8"/><circle cx="100" cy="30" r="14" fill="#ffe2a0" stroke="#E5A93B" stroke-width="2"/>'; }
      return s + '</svg>';
    };
  }

  var CARDS = [
    ['model', mol('NH3'), 'Ammonia', 'NH₃ · trigonal pyramidal', 'Three bonds and one lone pair. The lone pair pushes harder, so the angle is about 107°.'],
    ['model', mol('BF3'), 'Boron trifluoride', 'BF₃ · trigonal planar', 'Three bonding pairs and no lone pairs spread at 120° in one plane.'],
    ['model', mol('H2S'), 'Hydrogen sulfide', 'H₂S · bent', 'Bent like water, but sulfur pulls less than oxygen, so it boils near −60 °C.'],
    ['model', mol('CO2'), 'Carbon dioxide', 'CO₂ · linear', 'Two double bonds count as two domains: linear, 180°. The bond pulls cancel.'],
    ['model', mol('CH4'), 'Methane', 'CH₄ · tetrahedral', 'Four bonding pairs spread in three dimensions at 109.5°.'],
    ['model', cluster(false), 'Water cluster', 'hydrogen bonds', 'Dashed lines: hydrogen bonds between the hydrogen of one water and the oxygen of the next.'],
    ['model', iceCard, 'Ice frame', 'open hexagonal frame', 'Hydrogen bonds lock water into an open frame with gaps, so ice is less dense than liquid water.'],
    ['model', cluster(true), 'Liquid water', 'closer packed', 'On melting, the open frame partly collapses and molecules pack closer.'],
    ['model', hydrated, 'Hydrated sodium ion', 'Na⁺(aq)', 'Water turns its oxygen ends toward the positive ion and wraps it.'],
    ['model', soapIon, 'Fatty-acid soap ion', 'C₁₇H₃₅COO⁻', 'A charged head that loves water and a long nonpolar tail that avoids it.'],
    ['model', micelle, 'Micelle', 'cross-section', 'Tails point into the grease drop; charged heads face out to the water.'],
    ['model', glycerol, 'Glycerol', 'C₃H₈O₃', 'Three carbon atoms, each carrying an O–H group. Released when fat makes soap.'],
    ['model', fat, 'Fat molecule', 'glycerol + three fatty acids', 'Fat reacts with a strong base to give glycerol and soap.'],
    ['sub', glass('iceglass'), 'Ice cube floating', 'ice, 0.917 g/cm³', 'Ice floats because its open frame holds less mass in the same space.'],
    ['sub', snow, 'Snow crystal', 'ice', 'Six-sided crystals that show the hexagonal pattern of the ice frame.'],
    ['sub', jar('#d8c24a', 'liquid'), 'Olive oil', 'nonpolar', 'Does not mix with water; mixes with hexane.'],
    ['sub', jar('#e6d3a3', 'solid'), 'Tallow', 'animal fat', 'A fat used to make soap.'],
    ['sub', jar('#f4f1ea', 'powder'), 'Washing soda', 'sodium carbonate, Na₂CO₃', 'Softens hard water by dropping out calcium as calcium carbonate.'],
    ['sub', jar('#b9b3a6', 'liquid', 'scum'), 'Hard-water scum', 'calcium soap', 'Grey curds formed when calcium locks soap ions together.'],
    ['sub', jar('#eceae4', 'solid'), 'Limescale', 'calcium carbonate, CaCO₃', 'The crust left by hard water in kettles and pipes.'],
    ['sub', soapbar, 'Soap bar', 'colony soap', 'Pale bars curing on racks: the material unlocked by Batch IV.'],
    ['sub', jar('#f7f6f2', 'crystals'), 'Sugar crystals', 'sucrose', 'Polar, with many O–H groups, so it dissolves in water as whole molecules.'],
    ['sub', jar('#eef1f2', 'crystals'), 'Road salt', 'sodium chloride', 'Spread on icy steps; dissolved particles lower the freezing point.'],
    ['sub', jar('#e8e4da', 'crystals'), 'Calcium chloride', 'CaCl₂', 'Splits into three ions, so it lowers the freezing point more per mole than salt.'],
    ['glass', ware('volumetric'), 'Volumetric flask', '', 'A flask with one mark for an exact volume, used to make solutions of known molarity.'],
    ['glass', ware('beaker'), 'Beaker', '', 'For mixing and dissolving.'],
    ['glass', ware('dropper'), 'Dropper', '', 'Adds liquid a drop at a time.'],
    ['glass', ware('thermometer'), 'Thermometer', '', 'Reads the temperature along a heating curve.'],
    ['glass', ware('hotplate'), 'Hot plate', '', 'Heats a sample steadily for a heating curve.'],
    ['glass', ware('trough'), 'Surface trough', '', 'A shallow tray for studying films on water, like the one Agnes Pockels used.'],
    ['glass', ware('funnel'), 'Filter funnel', '', 'Holds filter paper to separate a solid precipitate from a liquid.'],
    ['glass', ware('lamp'), 'Conductivity lamp', '', 'Lights in salt water, where ions carry charge, and stays dark in sugar water.']
  ];
  var KIND = { model: 'STRUCTURE', sub: 'SUBSTANCE', glass: 'GLASSWARE' };

  /* ---------- hydrogen-bond net apparatus ---------- */
  function netSVG(temp) {
    var o = open(420, 280, 'Hydrogen-bond net at ' + temp + ' °C'), s = o.s, id = o.id;
    var cold = temp <= 0;
    if (cold) s += iceFrame(210, 135, 100, id);
    else {
      var pos = [[210, 130, 0], [120, 90, 60], [300, 90, -50], [130, 190, 140], [290, 190, -130], [210, 210, 30], [210, 60, 180], [90, 140, 90], [330, 140, -90]];
      for (var i = 1; i < pos.length; i++) s += '<line x1="' + pos[i][0] + '" y1="' + pos[i][1] + '" x2="' + ((pos[i][0] + 210) / 2) + '" y2="' + ((pos[i][1] + 130) / 2) + '" stroke="#E2C275" stroke-width="2" stroke-dasharray="5 5" opacity=".8"/>';
      pos.forEach(function (p) { s += waterUnit(id, p[0], p[1], p[2], 1.2); });
    }
    s += txt(210, 30, temp + ' °C · ' + (cold ? 'ice: open frame' : temp < 100 ? 'liquid water' : 'steam'), 22, '#E2C275', 'middle', 600);
    s += txt(210, 266, cold ? 'density 0.917 g/cm³' : 'density near 1.00 g/cm³', 18, '#99B3B8', 'middle');
    return s + '</svg>';
  }
  function netHTML() {
    return '<div class="b4-net"><p class="b4-hint">Cool below 0 °C and the hydrogen bonds lock water into an open frame. Warm it and the frame partly collapses.</p><div class="b4-netstage">' + netSVG(-5) + '</div>' +
      '<label for="b4temp">Temperature</label><div class="mk-ctl-row"><input id="b4temp" type="range" min="-20" max="120" step="1" value="-5" aria-label="Temperature in degrees Celsius"><output class="b4-netout">−5 °C</output></div></div>';
  }
  function mountNet(host) {
    var inp = host.querySelector('#b4temp');
    function paint() { var t = +inp.value; host.querySelector('.b4-netstage').innerHTML = netSVG(t); host.querySelector('.b4-netout').textContent = (t < 0 ? '−' + (-t) : t) + ' °C'; }
    inp.addEventListener('input', paint); paint();
  }
  var APPARATUS = [
    { name: 'Hydrogen-bond net', live: true, draw: function () { return netSVG(-5); }, parts: ['Oxygen atoms of water, joined by hydrogen bonds', 'Open hexagonal frame below 0 °C', 'Closer, disordered packing in liquid water', 'Density readout: ice 0.917, water near 1.00 g/cm³'],
      text: 'Cool and warm the sample. In ice, hydrogen bonds hold water in an open frame with gaps, so ice is less dense than liquid water and floats.' }
  ];

  /* ---------- drawer switching ---------- */
  function tabs(cur) {
    return '<div class="mk-picks b2-batchtabs" role="tablist" aria-label="Batch" style="margin-bottom:10px">' +
      [1, 2, 3, 4].map(function (b) { return '<button type="button" class="mk-pick" role="tab" data-b="' + b + '" aria-selected="' + (cur === b) + '" aria-pressed="' + (cur === b) + '">BATCH ' + ['', 'I', 'II', 'III', 'IV'][b] + '</button>'; }).join('') + '</div>';
  }
  function styleTabs() {
    if (document.getElementById('b4-drawer-css')) return;
    var st = document.createElement('style'); st.id = 'b4-drawer-css';
    st.textContent = '.b4-netstage svg{width:100%;max-width:520px;display:block;margin:.4rem auto}.b4-net input[type=range]{flex:1;min-height:44px}.b4-netout{min-width:5rem;font-size:1.1rem}.b4-hint{font-size:1rem}';
    document.head.appendChild(st);
  }
  function closeTop() {
    var veils = document.querySelectorAll('.mk-veil'), v = veils[veils.length - 1];
    var c = v && v.querySelector('[data-close]'); if (c) c.click();
  }
  function go(b, which) {
    closeTop();
    if (b === 4) return which === 'app' ? apparatus4() : shelf4();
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
    if (!tb.querySelector('[data-b="4"]')) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'mk-pick'; b.setAttribute('role', 'tab'); b.setAttribute('data-b', '4'); b.setAttribute('aria-selected', 'false'); b.setAttribute('aria-pressed', 'false'); b.textContent = 'BATCH IV';
      tb.appendChild(b);
    }
    wire(body, which);
  }
  function apparatus4() {
    styleTabs();
    var html = tabs(4) + '<p>Live tools of the Batch IV bench. Tap a tool to use it.</p><div class="mk-app-grid">' + APPARATUS.map(function (a, i) {
      return '<figure class="mk-app"><button type="button" class="mk-app-art" data-app4="' + i + '" aria-label="Open: ' + esc(a.name) + '">' + a.draw() + '</button><figcaption><b>' + esc(a.name) + '</b><ul>' + a.parts.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul><p>' + esc(a.text) + '</p></figcaption></figure>';
    }).join('') + '</div>';
    var m = MKUI.modal({ title: 'Apparatus · Batch IV', html: html });
    wire(m.body, 'app');
    m.body.querySelectorAll('[data-app4]').forEach(function (b) {
      b.onclick = function () { var big = MKUI.modal({ title: 'Hydrogen-bond net', html: netHTML() }); mountNet(big.body); };
    });
  }
  function shelf4() {
    styleTabs();
    var html = tabs(4) + '<p>Batch IV: ' + CARDS.length + ' cards. Structures and specimens are shaded drawings made by code; colours are a convention.</p><div class="mk-shelf">' + CARDS.map(function (c, i) {
      return '<button type="button" class="mk-spec" data-spec4="' + i + '"><span class="mk-spec-art">' + c[1]() + '</span><span class="mk-spec-kind">' + KIND[c[0]] + '</span><b>' + esc(c[2]) + '</b></button>';
    }).join('') + '</div>';
    var m = MKUI.modal({ title: 'Specimen Shelf · Batch IV', html: html });
    wire(m.body, 'shelf');
    m.body.querySelectorAll('[data-spec4]').forEach(function (b) {
      b.onclick = function () {
        var c = CARDS[+b.getAttribute('data-spec4')];
        MKUI.modal({ title: c[2], narrow: true, html: '<div class="mk-spec-big">' + c[1]() + '</div><p><span class="mk-spec-kind">' + KIND[c[0]] + '</span>' + (c[3] ? ' · ' + esc(c[3]) : '') + '</p><p>' + esc(c[4]) + '</p>' });
      };
    });
  }
  // Earlier Batch views open their own modals from their tabs; add the Batch IV tab there too.
  if (prev.batch3) ['apparatus', 'shelf'].forEach(function (k) { var f = prev.batch3[k]; if (!f) return; prev.batch3[k] = function () { f(); addTab(k === 'apparatus' ? 'app' : 'shelf'); }; });
  if (prev.batch2) ['apparatus', 'shelf'].forEach(function (k) { var f = prev.batch2[k]; if (!f) return; prev.batch2[k] = function () { f(); addTab(k === 'apparatus' ? 'app' : 'shelf'); }; });
  function wrap(which) {
    var fn = which === 'app' ? prev.apparatus : prev.shelf;
    return function () { (fn || function () {})(); addTab(which); };
  }
  window.MKDrawers = { apparatus: wrap('app'), shelf: wrap('shelf'), cards: prev.cards, batch2: prev.batch2, batch3: prev.batch3,
    batch4: { apparatus: apparatus4, shelf: shelf4, cards: CARDS, apparatusList: APPARATUS } };
})();
