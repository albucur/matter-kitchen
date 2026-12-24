/* Matter Kitchen · APPARATUS and SPECIMEN SHELF drawers, Batch II · The Outer Shell.
   Adds a Batch I / Batch II switch to both drawers. Batch I keeps its own drawings (drawers.js).
   Batch II apparatus: mass spectrometer, spectroscope, electron shell diagram, the Element Map (live, tap to reveal).
   Batch II Specimen Shelf: 30 cards. Atom and ion models are drawn by code as shaded shell diagrams (probability bands,
   no planet orbits); substances and apparatus are shaded SVG specimens. Colours are a convention and are said to be one. */
(function () {
  var base = window.MKDrawers || {};
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var uid = 0;
  function defs(id) {
    return '<defs>' +
      '<linearGradient id="b2br' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#7a5a1c"/><stop offset=".4" stop-color="#e5c06a"/><stop offset=".6" stop-color="#f3dc9a"/><stop offset="1" stop-color="#7a5a1c"/></linearGradient>' +
      '<linearGradient id="b2gl' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#9fc4cc" stop-opacity=".55"/><stop offset=".45" stop-color="#e8f6f8" stop-opacity=".18"/><stop offset="1" stop-color="#7fa9b3" stop-opacity=".5"/></linearGradient>' +
      '<radialGradient id="b2nuc' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffd9a0"/><stop offset=".5" stop-color="#d9822b"/><stop offset="1" stop-color="#6b3410"/></radialGradient>' +
      '<radialGradient id="b2met' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#c9ced3"/><stop offset="1" stop-color="#6c7479"/></radialGradient>' +
      '<linearGradient id="b2oil' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8d28a" stop-opacity=".35"/><stop offset="1" stop-color="#b8963e" stop-opacity=".55"/></linearGradient>' +
      '</defs>';
  }
  function open(w, h, id, label) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label) + '" xmlns="http://www.w3.org/2000/svg">' + defs(id) + '<rect width="' + w + '" height="' + h + '" fill="#0B181E"/>'; }
  function specColour(nm) {
    var w = +nm, r = 0, g = 0, b = 0;
    if (w < 380 || w > 780) return '#6b6b6b';
    if (w < 440) { r = -(w - 440) / 60; b = 1; } else if (w < 490) { g = (w - 440) / 50; b = 1; }
    else if (w < 510) { g = 1; b = -(w - 510) / 20; } else if (w < 580) { r = (w - 510) / 70; g = 1; }
    else if (w < 645) { r = 1; g = -(w - 645) / 65; } else { r = 1; }
    var f = w < 420 ? 0.3 + 0.7 * (w - 380) / 40 : w > 700 ? 0.3 + 0.7 * (780 - w) / 80 : 1;
    return '#' + [r, g, b].map(function (c) { return ('0' + Math.round(255 * Math.pow(c * f, 0.8)).toString(16)).slice(-2); }).join('');
  }
  function strip(x, y, w, h, lines, x0nm, span) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="#020608" stroke="#2B4956" stroke-width="1.5"/>';
    lines.forEach(function (nm) { var lx = x + (nm - (x0nm || 380)) / (span || 400) * w; if (lx < x || lx > x + w) return; var c = specColour(nm);
      s += '<rect x="' + (lx - 3).toFixed(1) + '" y="' + (y + 2) + '" width="6" height="' + (h - 4) + '" fill="' + c + '" opacity=".3"/><rect x="' + (lx - 1).toFixed(1) + '" y="' + (y + 2) + '" width="2" height="' + (h - 4) + '" fill="' + c + '"/>'; });
    return s;
  }
  function shells(cx, cy, radii, counts, dot, nucleusR, label) {
    var s = '';
    radii.forEach(function (R, i) {
      var n = counts[i] || 0;
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#4FD1B5" stroke-width="' + (dot * 2 + n * 0.8) + '" opacity="' + (0.07 + 0.018 * n).toFixed(3) + '"/>';
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="#99B3B8" stroke-width="1" stroke-dasharray="3 5" opacity=".65"/>';
      for (var k = 0; k < n; k++) { var a = -Math.PI / 2 + 2 * Math.PI * k / n + i * 0.3; s += '<circle cx="' + (cx + R * Math.cos(a)).toFixed(1) + '" cy="' + (cy + R * Math.sin(a)).toFixed(1) + '" r="' + dot + '" fill="#E5A93B" stroke="#6b4a10" stroke-width=".8"/>'; }
    });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + nucleusR + '" fill="url(#b2nuc' + label + ')" stroke="#6b3410" stroke-width="1.5"/>';
    return s;
  }

  /* ---------- apparatus ---------- */
  function massSpec() {
    var id = ++uid, o = open(420, 300, id, 'Mass spectrometer: ion source, accelerator, magnetic field and detector, with a chlorine mass spectrum');
    o += '<rect x="20" y="120" width="50" height="60" rx="6" fill="#1A323D" stroke="#5AA2E8" stroke-width="2"/>';
    o += '<circle cx="45" cy="150" r="9" fill="#5AA2E8" opacity=".8"/>';
    o += '<rect x="80" y="110" width="8" height="80" fill="url(#b2br' + id + ')"/><rect x="100" y="110" width="8" height="80" fill="url(#b2br' + id + ')"/>';
    o += '<rect x="84" y="138" width="20" height="5" fill="#0B181E"/><rect x="84" y="158" width="20" height="5" fill="#0B181E"/>';
    // curved flight tube through the magnet
    o += '<path d="M110 150 L150 150 A110 110 0 0 1 330 90" fill="none" stroke="#9fc4cc" stroke-width="22" opacity=".35"/>';
    o += '<path d="M150 150 A110 110 0 0 1 318 80" fill="none" stroke="#E5A93B" stroke-width="2.5"/>';
    o += '<path d="M150 150 A130 130 0 0 1 345 105" fill="none" stroke="#4FD1B5" stroke-width="2.5"/>';
    o += '<path d="M180 60 L300 40 L312 120 L192 140 Z" fill="#3a4250" stroke="#8a95a6" stroke-width="2" opacity=".85"/>';
    o += '<rect x="322" y="60" width="16" height="80" rx="3" fill="#1A323D" stroke="#E2C275" stroke-width="2"/>';
    o += strip(250, 200, 150, 70, []) ;
    // spectrum bars (chlorine 35 and 37)
    o += '<rect x="290" y="216" width="16" height="52" fill="#4FD1B5"/><rect x="345" y="251" width="16" height="17" fill="#4FD1B5"/>';
    o += '<line x1="262" y1="268" x2="390" y2="268" stroke="#99B3B8" stroke-width="1.5"/>';
    o += '<text x="30" y="215" font-family="Barlow Semi Condensed, sans-serif" font-size="20" fill="#99B3B8">ion source</text>';
    o += '<text x="205" y="100" font-family="Barlow Semi Condensed, sans-serif" font-size="20" fill="#ECF2F0">magnet</text>';
    o += '<text x="250" y="196" font-family="Barlow Semi Condensed, sans-serif" font-size="20" fill="#99B3B8">detector trace</text>';
    return o + '</svg>';
  }
  function spectroscope() {
    var id = ++uid, o = open(420, 300, id, 'Spectroscope: a flame, a slit, a prism and an eyepiece showing a line spectrum');
    // burner and flame
    o += '<rect x="44" y="200" width="12" height="60" fill="url(#b2br' + id + ')"/><ellipse cx="50" cy="262" rx="34" ry="8" fill="url(#b2br' + id + ')"/>';
    o += '<path d="M50 202 C32 184 38 156 50 130 C62 156 68 184 50 202 Z" fill="#ffb02e"/><path d="M50 200 C43 188 45 174 50 160 C55 174 57 188 50 200 Z" fill="#fff4c8" opacity=".85"/>';
    o += '<ellipse cx="50" cy="170" rx="44" ry="56" fill="#ffb02e" opacity=".14"/>';
    // collimator
    o += '<g transform="rotate(-6 150 180)"><rect x="100" y="170" width="100" height="18" rx="5" fill="url(#b2br' + id + ')" stroke="#5a4214"/></g>';
    o += '<rect x="98" y="168" width="6" height="24" fill="#1a1a1a"/>';
    // prism on table
    o += '<polygon points="215,130 255,205 175,205" fill="#bfe3ea" opacity=".5" stroke="#e8f6f8" stroke-width="2"/>';
    o += '<ellipse cx="215" cy="215" rx="60" ry="10" fill="#2a2d2e" stroke="url(#b2br' + id + ')" stroke-width="4"/>';
    o += '<rect x="209" y="222" width="12" height="50" fill="url(#b2br' + id + ')"/><ellipse cx="215" cy="274" rx="50" ry="8" fill="url(#b2br' + id + ')"/>';
    // dispersed beams
    o += '<line x1="240" y1="170" x2="300" y2="150" stroke="#ffe200" stroke-width="3" opacity=".85"/><line x1="240" y1="176" x2="300" y2="176" stroke="#ffb02e" stroke-width="3" opacity=".7"/>';
    // telescope and spectrum
    o += '<g transform="rotate(8 330 160)"><rect x="290" y="150" width="90" height="22" rx="6" fill="url(#b2br' + id + ')" stroke="#5a4214"/></g>';
    o += strip(296, 40, 110, 80, [589.0, 589.6]);
    return o + '</svg>';
  }
  function shellDiagram() {
    var id = ++uid, o = open(420, 300, id, 'Electron shell diagram of sodium: shells holding 2, 8 and 1 electrons around a nucleus of 11 protons');
    o += shells(190, 155, [48, 88, 124], [2, 8, 1], 7, 22, id);
    o += '<text x="190" y="162" text-anchor="middle" font-family="Barlow Semi Condensed, sans-serif" font-size="20" font-weight="600" fill="#1B1203">11p</text>';
    o += '<text x="330" y="80" font-family="Barlow Semi Condensed, sans-serif" font-size="22" fill="#99B3B8">SHELLS</text>';
    ['1:  2', '2:  8', '3:  1'].forEach(function (t, i) { o += '<text x="330" y="' + (116 + i * 36) + '" font-family="Barlow Semi Condensed, sans-serif" font-size="24" fill="#ECF2F0">' + t + '</text>'; });
    o += '<text x="330" y="240" font-family="Barlow Semi Condensed, sans-serif" font-size="22" fill="#E2C275">sodium</text>';
    return o + '</svg>';
  }
  var MAP = [
    [[1, 'H'], [18, 'He']],
    [[1, 'Li'], [2, 'Be'], [13, 'B'], [14, 'C'], [15, 'N'], [16, 'O'], [17, 'F'], [18, 'Ne']],
    [[1, 'Na'], [2, 'Mg'], [13, 'Al'], [14, 'Si'], [15, 'P'], [16, 'S'], [17, 'Cl'], [18, 'Ar']],
    ['K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr'.split(' ').map(function (s, i) { return [i + 1, s]; })][0]
  ];
  var WHY = { 1: 'Group 1: one outer electron, lost easily to form 1+ ions.', 2: 'Group 2: two outer electrons, lost to form 2+ ions.', 17: 'Group 17: seven outer electrons, gains one to form 1− ions.', 18: 'Group 18: full outer shell, settled and unreactive.' };
  function elementMap() {
    var id = ++uid, o = open(420, 300, id, 'The Element Map: the first four rows ordered by proton number, columns are families');
    var cw = 22.4, ch = 62, x0 = 8, y0 = 14;
    MAP.forEach(function (row, r) {
      row.forEach(function (c) {
        var x = x0 + (c[0] - 1) * cw, y = y0 + r * ch, noble = c[0] === 18;
        o += '<g class="b2-cell" data-col="' + c[0] + '" data-sym="' + c[1] + '" style="cursor:pointer"><rect x="' + (x + 1).toFixed(1) + '" y="' + (y + 1) + '" width="' + (cw - 2).toFixed(1) + '" height="' + (ch - 3) + '" rx="2" fill="' + (noble ? '#1d3b3a' : '#1A323D') + '" stroke="#2B4956"/>' +
          '<text x="' + (x + cw / 2).toFixed(1) + '" y="' + (y + ch / 2 + 6) + '" text-anchor="middle" font-family="Barlow Semi Condensed, sans-serif" font-weight="600" font-size="17" fill="' + (noble ? '#4FD1B5' : '#ECF2F0') + '">' + c[1] + '</text></g>';
      });
    });
    o += '<text x="210" y="288" text-anchor="middle" font-family="Barlow Semi Condensed, sans-serif" font-size="20" fill="#99B3B8">tap a column to see why it behaves alike</text>';
    return o + '</svg>';
  }
  var APPARATUS = [
    { name: 'Mass spectrometer', draw: massSpec, parts: ['Ion source: atoms lose electrons and become positive ions', 'Accelerator plates speed the ions up', 'Magnet bends light ions more than heavy ones', 'Detector records where each kind of ion lands'],
      text: 'Ions of different mass follow different curves in the magnetic field. The detector trace shows chlorine as two bars, near masses 35 and 37, with heights that give the abundances.' },
    { name: 'Spectroscope', draw: spectroscope, parts: ['Flame or discharge tube holding the sample', 'Narrow slit and collimator', 'Prism or diffraction grating that spreads the light', 'Eyepiece or detector showing the line spectrum'],
      text: 'The prism spreads the light into separate lines. Each element gives its own set of lines at fixed wavelengths, so the pattern names the element.' },
    { name: 'Electron shell diagram', draw: shellDiagram, parts: ['Nucleus with 11 protons', 'First shell: 2 electrons', 'Second shell: 8 electrons', 'Outer shell: 1 electron', 'Shaded bands show where the electrons are likely to be, not paths'],
      text: 'Sodium holds its 11 electrons in shells of 2, 8 and 1. The single outer electron is easily lost, which is why sodium forms Na⁺ and sits in group 1.' },
    { name: 'The Element Map', draw: elementMap, parts: ['Rows fill in order of proton number', 'Columns hold elements with the same outer-shell count', 'Right-hand column: full outer shells, the noble gases', 'Left-hand columns: metals that lose electrons easily'],
      text: 'Ordered by proton number, the elements fall into families. Tap any element to see what its column tells you.', live: true }
  ];

  /* ---------- specimen shelf ---------- */
  function atomModel(p, shellsArr, charge, iso) {
    return function () {
      var id = ++uid, o = open(200, 200, id, 'Atom model');
      var R = [[34], [34, 62], [30, 56, 82], [26, 48, 70, 90]][shellsArr.length - 1];
      o += shells(100, 104, R, shellsArr, 5, 15, id);
      o += '<text x="100" y="110" text-anchor="middle" font-family="Barlow Semi Condensed, sans-serif" font-size="24" font-weight="600" fill="#1B1203">' + p + 'p</text>';
      if (charge) o += '<text x="176" y="34" text-anchor="middle" font-family="Barlow Semi Condensed, sans-serif" font-size="24" font-weight="600" fill="#E2C275">' + charge + '</text>';
      if (iso) o += '<text x="14" y="30" font-family="Barlow Semi Condensed, sans-serif" font-size="26" fill="#ECF2F0">' + iso[0] + '</text><text x="14" y="190" font-family="Barlow Semi Condensed, sans-serif" font-size="26" fill="#99B3B8">' + iso[1] + '</text>';
      return o + '</svg>';
    };
  }
  function neonIsotopes() {
    var id = ++uid, o = open(200, 200, id, 'Neon isotopes: mass spectrum with bars at masses 20 and 22');
    o += '<line x1="20" y1="160" x2="185" y2="160" stroke="#99B3B8" stroke-width="2"/>';
    o += '<rect x="62" y="30" width="22" height="130" fill="#5AA2E8"/><rect x="122" y="146" width="22" height="14" fill="#5AA2E8"/>';
    o += '<text x="73" y="184" text-anchor="middle" font-family="Barlow Semi Condensed, sans-serif" font-size="26" fill="#ECF2F0">20</text><text x="133" y="184" text-anchor="middle" font-family="Barlow Semi Condensed, sans-serif" font-size="26" fill="#ECF2F0">22</text>';
    return o + '</svg>';
  }
  function metalUnderOil(tint, lumps) {
    return function () {
      var id = ++uid, o = open(200, 200, id, 'Soft metal stored under oil in a jar');
      o += '<rect x="50" y="40" width="100" height="135" rx="8" fill="url(#b2gl' + id + ')" stroke="#9fc4cc" stroke-width="2"/><rect x="45" y="26" width="110" height="18" rx="4" fill="url(#b2br' + id + ')"/>';
      o += '<path d="M53 62 L53 166 Q53 172 60 172 L140 172 Q147 172 147 166 L147 62 Z" fill="url(#b2oil' + id + ')"/>';
      o += '<line x1="53" y1="62" x2="147" y2="62" stroke="#f3e2a8" stroke-width="2" opacity=".7"/>';
      lumps.forEach(function (l) {
        o += '<path d="M' + l[0] + ' ' + (l[1] + l[2] * 0.6) + ' Q' + (l[0] - l[2]) + ' ' + (l[1] + l[2] * 0.5) + ' ' + (l[0] - l[2] * 0.8) + ' ' + l[1] + ' Q' + (l[0] - l[2] * 0.5) + ' ' + (l[1] - l[2] * 0.8) + ' ' + l[0] + ' ' + (l[1] - l[2] * 0.7) + ' Q' + (l[0] + l[2]) + ' ' + (l[1] - l[2] * 0.6) + ' ' + (l[0] + l[2] * 0.9) + ' ' + (l[1] + l[2] * 0.2) + ' Q' + (l[0] + l[2] * 0.6) + ' ' + (l[1] + l[2] * 0.8) + ' ' + l[0] + ' ' + (l[1] + l[2] * 0.6) + ' Z" fill="' + tint + '" stroke="#5e6469" stroke-width="1.5"/>';
        o += '<ellipse cx="' + (l[0] - l[2] * 0.3) + '" cy="' + (l[1] - l[2] * 0.25) + '" rx="' + (l[2] * 0.3) + '" ry="' + (l[2] * 0.14) + '" fill="#ffffff" opacity=".55"/>';
      });
      return o + '</svg>';
    };
  }
  function solidPiece(cols, shape) {
    return function () {
      var id = ++uid, o = open(200, 200, id, 'A piece of solid element');
      o += '<ellipse cx="100" cy="160" rx="66" ry="12" fill="#000" opacity=".35"/>';
      if (shape === 'crystal') {
        o += '<polygon points="50,140 70,80 120,62 156,96 142,146 84,156" fill="' + cols[1] + '" stroke="' + cols[2] + '" stroke-width="2"/><polygon points="70,80 120,62 112,104 66,116" fill="' + cols[0] + '"/><polygon points="112,104 120,62 156,96 140,118" fill="' + cols[1] + '" opacity=".8"/>';
      } else if (shape === 'powder') {
        o += '<path d="M36 152 Q60 90 100 86 Q142 90 164 152 Z" fill="' + cols[1] + '"/><path d="M60 140 Q80 104 104 102 Q94 124 84 142 Z" fill="' + cols[0] + '" opacity=".7"/>';
      } else {
        o += '<polygon points="44,136 62,88 118,72 158,100 150,146 80,156" fill="url(#b2met' + id + ')" stroke="#5e6469" stroke-width="2"/>';
        o += '<polygon points="62,88 118,72 110,110 66,118" fill="#eef1f3" opacity=".55"/>';
        if (cols && cols[3]) o += '<polygon points="44,136 62,88 118,72 158,100 150,146 80,156" fill="' + cols[3] + '" opacity=".35"/>';
      }
      return o + '</svg>';
    };
  }
  function sealedTube(col, kind) {
    return function () {
      var id = ++uid, o = open(200, 200, id, kind === 'ampoule' ? 'Sealed glass ampoule' : 'Sealed glass tube');
      o += '<g transform="rotate(-20 100 100)">';
      o += '<rect x="30" y="78" width="140" height="44" rx="22" fill="url(#b2gl' + id + ')" stroke="#9fc4cc" stroke-width="2"/>';
      o += '<rect x="38" y="84" width="124" height="32" rx="16" fill="' + col + '" opacity=".8"/>';
      if (kind === 'ampoule') o += '<path d="M160 100 L182 92 L182 108 Z" fill="url(#b2gl' + id + ')" stroke="#9fc4cc" stroke-width="1.5"/>';
      o += '<rect x="46" y="88" width="70" height="5" rx="2" fill="#ffffff" opacity=".35"/>';
      o += '</g>';
      return o + '</svg>';
    };
  }
  function discharge(col) {
    return function () {
      var id = ++uid, o = open(200, 200, id, 'Discharge tube glowing');
      o += '<ellipse cx="100" cy="100" rx="86" ry="40" fill="' + col + '" opacity=".18"/>';
      o += '<rect x="26" y="84" width="148" height="32" rx="16" fill="url(#b2gl' + id + ')" stroke="#9fc4cc" stroke-width="2"/>';
      o += '<rect x="36" y="92" width="128" height="16" rx="8" fill="' + col + '"/>';
      o += '<rect x="14" y="86" width="16" height="28" rx="3" fill="url(#b2br' + id + ')"/><rect x="170" y="86" width="16" height="28" rx="3" fill="url(#b2br' + id + ')"/>';
      return o + '</svg>';
    };
  }
  function flameCard(col) {
    return function () {
      var id = ++uid, o = open(200, 200, id, 'Flame test colour on a wire loop in a burner flame');
      o += '<rect x="94" y="140" width="12" height="40" fill="url(#b2br' + id + ')"/><ellipse cx="100" cy="182" rx="36" ry="7" fill="url(#b2br' + id + ')"/>';
      o += '<path d="M100 142 C74 120 80 84 100 44 C120 84 126 120 100 142 Z" fill="' + col + '" opacity=".92"/>';
      o += '<path d="M100 140 C90 124 92 104 100 82 C108 104 110 124 100 140 Z" fill="#fff6d8" opacity=".55"/>';
      o += '<ellipse cx="100" cy="100" rx="56" ry="70" fill="' + col + '" opacity=".14"/>';
      o += '<path d="M100 150 q 30 -6 44 -30" fill="none" stroke="#9aa2a7" stroke-width="2.5"/><circle cx="145" cy="118" r="5" fill="none" stroke="#9aa2a7" stroke-width="2.5"/>';
      return o + '</svg>';
    };
  }
  function apparatusCard(kind) {
    return function () {
      var id = ++uid, o = open(200, 200, id, 'Apparatus');
      if (kind === 'spectroscope') {
        o += '<polygon points="100,60 132,116 68,116" fill="#bfe3ea" opacity=".55" stroke="#e8f6f8" stroke-width="2"/><ellipse cx="100" cy="126" rx="46" ry="9" fill="#2a2d2e" stroke="url(#b2br' + id + ')" stroke-width="4"/><rect x="95" y="134" width="10" height="40" fill="url(#b2br' + id + ')"/>';
        o += '<rect x="20" y="84" width="56" height="12" rx="4" fill="url(#b2br' + id + ')" transform="rotate(-8 48 90)"/><rect x="126" y="84" width="58" height="13" rx="4" fill="url(#b2br' + id + ')" transform="rotate(9 150 90)"/>';
      } else if (kind === 'grating') {
        o += '<rect x="50" y="40" width="100" height="120" rx="4" fill="url(#b2gl' + id + ')" stroke="#9fc4cc" stroke-width="2"/>';
        for (var k = 0; k < 22; k++) o += '<line x1="' + (56 + k * 4.2) + '" y1="44" x2="' + (56 + k * 4.2) + '" y2="156" stroke="' + ['#d070e0', '#5AA2E8', '#4FD1B5', '#E5A93B'][k % 4] + '" stroke-width="1" opacity=".55"/>';
      } else if (kind === 'loop') {
        o += '<path d="M40 170 L120 90" stroke="#9aa2a7" stroke-width="3"/><circle cx="132" cy="78" r="14" fill="none" stroke="#b9c0c4" stroke-width="3"/><rect x="26" y="160" width="30" height="14" rx="4" fill="url(#b2br' + id + ')" transform="rotate(-45 40 167)"/>';
      } else if (kind === 'holder') {
        o += '<rect x="30" y="150" width="140" height="14" rx="3" fill="#2a2d2e" stroke="#555"/><rect x="50" y="70" width="12" height="82" fill="url(#b2br' + id + ')"/><rect x="138" y="70" width="12" height="82" fill="url(#b2br' + id + ')"/>';
        o += '<rect x="40" y="84" width="120" height="22" rx="11" fill="url(#b2gl' + id + ')" stroke="#9fc4cc" stroke-width="2"/><rect x="50" y="90" width="100" height="10" rx="5" fill="#ff5a3c" opacity=".9"/>';
      } else if (kind === 'ms') {
        o += '<rect x="16" y="84" width="34" height="36" rx="4" fill="#1A323D" stroke="#5AA2E8" stroke-width="2"/><path d="M50 102 L80 102 A60 60 0 0 1 160 60" fill="none" stroke="#9fc4cc" stroke-width="14" opacity=".35"/>';
        o += '<path d="M70 40 L140 30 L148 90 L78 100 Z" fill="#3a4250" stroke="#8a95a6" stroke-width="2"/><rect x="156" y="44" width="12" height="60" rx="2" fill="#1A323D" stroke="#E2C275" stroke-width="2"/>';
        o += '<rect x="70" y="130" width="110" height="50" fill="#020608" stroke="#2B4956"/><rect x="100" y="140" width="10" height="40" fill="#4FD1B5"/><rect x="140" y="166" width="10" height="14" fill="#4FD1B5"/>';
      } else {
        var syms = [['Li', 0, 0], ['Na', 1, 0], ['K', 2, 0], ['Be', 0, 1], ['Mg', 1, 1], ['Ca', 2, 1]];
        syms.forEach(function (c) { var x = 26 + c[1] * 52, y = 40 + c[2] * 64; o += '<rect x="' + x + '" y="' + y + '" width="44" height="56" rx="4" fill="#F3ECE0" stroke="#b9a98c" stroke-width="2"/><text x="' + (x + 22) + '" y="' + (y + 36) + '" text-anchor="middle" font-family="Barlow Semi Condensed, sans-serif" font-weight="600" font-size="24" fill="#1B2A30">' + c[0] + '</text>'; });
      }
      return o + '</svg>';
    };
  }
  var KIND = { model: 'ATOM MODEL', sub: 'SUBSTANCE', glass: 'GLASSWARE & APPARATUS' };
  var CARDS = [
    ['model', atomModel(2, [2]), 'Helium atom', 'shells 2', 'Two protons and two electrons. The one shell is full, so helium is settled and unreactive.'],
    ['model', neonIsotopes, 'Neon isotopes', 'neon-20 and neon-22', 'Aston separated neon into masses 20 and 22. The map value, 20.180, is their weighted average.'],
    ['model', atomModel(11, [2, 8, 1]), 'Sodium atom', 'shells 2, 8, 1', 'One outer electron, easily lost. Colours are a convention: the nucleus is drawn warm, electrons brass.'],
    ['model', atomModel(11, [2, 8], '+'), 'Sodium ion', 'Na⁺', 'Sodium loses its outer electron and is left with the settled shells 2, 8, like neon.'],
    ['model', atomModel(17, [2, 8, 7]), 'Chlorine atom', 'shells 2, 8, 7', 'Seven outer electrons: one short of a full shell.'],
    ['model', atomModel(17, [2, 8, 8], '−'), 'Chloride ion', 'Cl⁻', 'Chlorine gains one electron and fills its outer shell.'],
    ['sub', metalUnderOil('#c9ced3', [[100, 140, 24]]), 'Sodium under oil', 'soft, silvery', 'Sodium is soft and reacts quickly with air and water, so it is stored under oil. Never try this outside the Synthesizer.'],
    ['sub', metalUnderOil('#d3d6d8', [[86, 146, 20], [120, 132, 17]]), 'Potassium under oil', 'soft, silvery', 'Potassium is even more reactive than sodium. Stored under oil.'],
    ['sub', solidPiece(null, 'metal'), 'Lithium', 'lightest metal', 'A soft, silvery metal that floats on oil. Its flame is crimson.'],
    ['sub', solidPiece(null, 'metal'), 'Magnesium', 'silvery ribbon', 'A light metal that burns with a brilliant white flame.'],
    ['sub', solidPiece(null, 'metal'), 'Calcium', 'silvery-grey', 'A group 2 metal, harder than sodium, that forms Ca²⁺ ions.'],
    ['sub', solidPiece(null, 'metal'), 'Aluminium', 'silvery', 'A light metal with three outer electrons, forming Al³⁺.'],
    ['sub', solidPiece(['#6d7480', '#3e444c', '#22272c'], 'crystal'), 'Silicon', 'dark, shiny crystals', 'A hard, brittle element with a metallic shine; the gap below it was Mendeleev’s eka-silicon.'],
    ['sub', solidPiece(['#b5483a', '#8e2f26', '#4e1712'], 'powder'), 'Red phosphorus', 'dark red powder', 'One form of phosphorus, more stable than the white form.'],
    ['sub', sealedTube('#b9cc5a', 'tube'), 'Chlorine in a sealed tube', 'pale yellow-green gas', 'A poisonous gas, shown sealed. Never open or try this.'],
    ['sub', sealedTube('#8e2a14', 'ampoule'), 'Bromine ampoule', 'red-brown liquid', 'Bromine is sealed in glass; its vapour is harmful.'],
    ['sub', solidPiece(['#6a5a86', '#3b3154', '#1e1930'], 'crystal'), 'Iodine crystals', 'dark violet-black', 'Shiny dark crystals that give off a violet vapour.'],
    ['sub', solidPiece(null, 'metal'), 'Gallium', 'silvery', 'Mendeleev’s eka-aluminium, found in 1875. It melts in a warm hand.'],
    ['sub', solidPiece(['#a8adb3', '#7c8289', '#4a4f55'], 'crystal'), 'Germanium', 'grey-white, brittle', 'Mendeleev’s eka-silicon, found in 1886, close to his predictions.'],
    ['sub', discharge('#b58cff'), 'Argon discharge tube', 'violet glow', 'Argon glows violet in a discharge tube. It is a noble gas.'],
    ['sub', discharge('#ff5a3c'), 'Neon discharge tube', 'red-orange glow', 'Neon glows red-orange: the light of neon signs.'],
    ['sub', discharge('#f4d9e8'), 'Helium discharge tube', 'pale pink glow', 'Helium was found in the Sun by its lines before it was found on Earth.'],
    ['sub', flameCard('#ffb02e'), 'Sodium flame', 'yellow', 'Sodium colours a flame strong yellow.'],
    ['sub', flameCard('#b58cff'), 'Potassium flame', 'lilac', 'Potassium colours a flame lilac.'],
    ['sub', flameCard('#3fd0a8'), 'Copper flame', 'blue-green', 'Copper colours a flame blue-green.'],
    ['sub', flameCard('#e8302a'), 'Strontium flame', 'red', 'Strontium colours a flame deep red.'],
    ['glass', apparatusCard('spectroscope'), 'Spectroscope', '', 'Spreads light into its lines with a prism or grating.'],
    ['glass', apparatusCard('grating'), 'Diffraction grating', '', 'A plate with thousands of fine lines that splits light into its colours.'],
    ['glass', apparatusCard('loop'), 'Flame loop', '', 'A wire loop that holds a grain of sample in a flame.'],
    ['glass', apparatusCard('holder'), 'Discharge tube holder', '', 'Holds a gas tube while a high voltage makes it glow.'],
    ['glass', apparatusCard('ms'), 'Mass spectrograph', '', 'Separates ions by mass and records them as a trace.'],
    ['glass', apparatusCard('cards'), 'Element card set', '', 'Cards for sorting elements into rows and columns.']
  ];

  /* ---------- drawers with a Batch switch ---------- */
  function tabs(cur) {
    return '<div class="mk-picks b2-batchtabs" role="tablist" aria-label="Batch" style="margin-bottom:10px">' +
      '<button type="button" class="mk-pick" role="tab" data-b="1" aria-selected="' + (cur === 1) + '" aria-pressed="' + (cur === 1) + '">BATCH I</button>' +
      '<button type="button" class="mk-pick" role="tab" data-b="2" aria-selected="' + (cur === 2) + '" aria-pressed="' + (cur === 2) + '">BATCH II</button></div>';
  }
  function styleTabs() {
    if (document.getElementById('b2-drawer-css')) return;
    var st = document.createElement('style'); st.id = 'b2-drawer-css';
    st.textContent = '.mk-pick{min-height:44px;padding:.3rem .9rem;border-radius:10px;border:2px solid #2B4956;background:#12242C;color:#ECF2F0;font:inherit;font-weight:600;cursor:pointer;margin-right:.4rem}' +
      '.mk-pick[aria-pressed="true"]{border-color:#E5A93B;background:#1A323D;box-shadow:0 0 0 2px rgba(229,169,59,.35)}.b2-cell.on rect{stroke:#E5A93B;stroke-width:2}.b2-why{min-height:3rem;margin:.4rem 0 0}';
    document.head.appendChild(st);
  }
  function apparatus2() {
    styleTabs();
    var html = tabs(2) + '<p>Live diagrams of the Batch II bench. Tap a diagram to look closer; on the Element Map, tap an element.</p><div class="mk-app-grid">' + APPARATUS.map(function (a, i) {
      return '<figure class="mk-app"><button type="button" class="mk-app-art" data-app2="' + i + '" aria-label="Look closer: ' + esc(a.name) + '">' + a.draw() + '</button><figcaption><b>' + esc(a.name) + '</b><ul>' + a.parts.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul><p>' + esc(a.text) + '</p></figcaption></figure>';
    }).join('') + '</div>';
    var m = MKUI.modal({ title: 'Apparatus · Batch II', html: html });
    m.body.querySelector('[data-b="1"]').onclick = function () { closeTop(); base.apparatus(); };
    m.body.querySelectorAll('[data-app2]').forEach(function (b) {
      b.onclick = function () {
        var a = APPARATUS[+b.getAttribute('data-app2')];
        var big = MKUI.modal({ title: a.name, html: '<div class="mk-app-big">' + a.draw() + '</div>' + (a.live ? '<p class="b2-why" aria-live="polite">Tap an element.</p>' : '') + '<p>' + esc(a.text) + '</p>' });
        if (a.live) big.body.querySelectorAll('.b2-cell').forEach(function (g) {
          g.onclick = function () {
            big.body.querySelectorAll('.b2-cell').forEach(function (x) { x.classList.remove('on'); }); g.classList.add('on');
            var col = +g.getAttribute('data-col'), sym = g.getAttribute('data-sym');
            big.body.querySelector('.b2-why').textContent = sym + ': ' + (WHY[col] || 'Middle columns: the outer shells fill gradually; behaviour changes across the row.');
          };
        });
      };
    });
  }
  function shelf2() {
    styleTabs();
    var html = tabs(2) + '<p>Batch II: ' + CARDS.length + ' cards. Atom models are shaded shell diagrams drawn by code; colours are a convention.</p><div class="mk-shelf">' + CARDS.map(function (c, i) {
      return '<button type="button" class="mk-spec" data-spec2="' + i + '"><span class="mk-spec-art">' + c[1]() + '</span><span class="mk-spec-kind">' + KIND[c[0]] + '</span><b>' + esc(c[2]) + '</b></button>';
    }).join('') + '</div>';
    var m = MKUI.modal({ title: 'Specimen Shelf · Batch II', html: html });
    m.body.querySelector('[data-b="1"]').onclick = function () { closeTop(); base.shelf(); };
    m.body.querySelectorAll('[data-spec2]').forEach(function (b) {
      b.onclick = function () {
        var c = CARDS[+b.getAttribute('data-spec2')];
        MKUI.modal({ title: c[2], narrow: true, html: '<div class="mk-spec-big">' + c[1]() + '</div><p><span class="mk-spec-kind">' + KIND[c[0]] + '</span>' + (c[3] ? ' · ' + esc(c[3]) : '') + '</p><p>' + esc(c[4]) + '</p>' });
      };
    });
  }
  // switching Batch replaces the open drawer instead of stacking a second one on top
  function closeTop() {
    var veils = document.querySelectorAll('.mk-veil'), v = veils[veils.length - 1];
    var c = v && v.querySelector('[data-close]'); if (c) c.click();
  }
  function wrapBase(fn, title) {
    return function () {
      styleTabs();
      fn();
      // add the switch to the Batch I modal that was just opened (the topmost one)
      var veils = document.querySelectorAll('.mk-veil'), v = veils[veils.length - 1]; if (!v) return;
      var body = v.querySelector('.mk-pop-body');
      var t = document.createElement('div'); t.innerHTML = tabs(1); var tb = t.firstChild;
      body.insertBefore(tb, body.firstChild);
      tb.querySelector('[data-b="2"]').onclick = function () { closeTop(); title === 'app' ? apparatus2() : shelf2(); };
    };
  }
  window.MKDrawers = { apparatus: wrapBase(base.apparatus || function () {}, 'app'), shelf: wrapBase(base.shelf || function () {}, 'shelf'), cards: base.cards, batch2: { apparatus: apparatus2, shelf: shelf2, cards: CARDS, apparatusList: APPARATUS } };
})();
