/* Matter Kitchen · APPARATUS and SPECIMEN SHELF drawers, Batch I content.
   Apparatus: three live scientific diagrams (copper distillation still, sealed scale, sodium chloride lattice) drawn as SVG, with HTML labels (16 px floor).
   Specimen Shelf: the 32 Batch I cards from the master plan. Molecule models are drawn by code from 3D coordinates (correct shapes);
   substances and glassware are drawn as shaded SVG specimens. Every card opens a larger view. */
(function () {
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var uid = 0;
  function defs(id) {
    return '<defs>' +
      '<linearGradient id="cu' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#6e3a1e"/><stop offset=".35" stop-color="#d98a52"/><stop offset=".55" stop-color="#f0b27a"/><stop offset="1" stop-color="#7a3f20"/></linearGradient>' +
      '<linearGradient id="br' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#7a5a1c"/><stop offset=".4" stop-color="#e5c06a"/><stop offset=".6" stop-color="#f3dc9a"/><stop offset="1" stop-color="#7a5a1c"/></linearGradient>' +
      '<linearGradient id="gl' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#9fc4cc" stop-opacity=".55"/><stop offset=".45" stop-color="#e8f6f8" stop-opacity=".18"/><stop offset="1" stop-color="#7fa9b3" stop-opacity=".5"/></linearGradient>' +
      '<linearGradient id="wt' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fd3e6" stop-opacity=".75"/><stop offset="1" stop-color="#1f6f86" stop-opacity=".9"/></linearGradient>' +
      '<radialGradient id="na' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f2e6ff"/><stop offset=".45" stop-color="#a780d6"/><stop offset="1" stop-color="#4d3278"/></radialGradient>' +
      '<radialGradient id="cl' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#e9ffd8"/><stop offset=".45" stop-color="#86c95a"/><stop offset="1" stop-color="#2f6420"/></radialGradient>' +
      '<radialGradient id="ox' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffd9d2"/><stop offset=".45" stop-color="#e2564a"/><stop offset="1" stop-color="#7a1d17"/></radialGradient>' +
      '<radialGradient id="hy' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#dfe6e8"/><stop offset="1" stop-color="#8b9a9f"/></radialGradient>' +
      '<radialGradient id="ca' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#9aa3a8"/><stop offset=".6" stop-color="#4a5358"/><stop offset="1" stop-color="#1c2225"/></radialGradient>' +
      '<radialGradient id="ni' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#cfe0ff"/><stop offset=".5" stop-color="#4d74d9"/><stop offset="1" stop-color="#1d3275"/></radialGradient>' +
      '</defs>';
  }
  function svgOpen(w, h, id, label) { return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label) + '" xmlns="http://www.w3.org/2000/svg">' + defs(id); }

  /* ---------- molecule models: 3D coordinates projected with shading ---------- */
  var EL = { O: { r: 0.66, g: 'ox' }, H: { r: 0.31, g: 'hy' }, C: { r: 0.76, g: 'ca' }, N: { r: 0.71, g: 'ni' } };
  var MOL = {
    water: { atoms: [['O', 0, 0, 0], ['H', 0.757, 0.586, 0], ['H', -0.757, 0.586, 0]], bonds: [[0, 1], [0, 2]], shape: 'Bent: H–O–H angle 104.5°' },
    co2: { atoms: [['C', 0, 0, 0], ['O', 1.16, 0, 0], ['O', -1.16, 0, 0]], bonds: [[0, 1, 2], [0, 2, 2]], shape: 'Linear: O=C=O angle 180°' },
    o2: { atoms: [['O', -0.6, 0, 0], ['O', 0.6, 0, 0]], bonds: [[0, 1, 2]], shape: 'Two oxygen atoms joined by a double bond' },
    h2: { atoms: [['H', -0.37, 0, 0], ['H', 0.37, 0, 0]], bonds: [[0, 1]], shape: 'Two hydrogen atoms joined by a single bond' },
    n2: { atoms: [['N', -0.55, 0, 0], ['N', 0.55, 0, 0]], bonds: [[0, 1, 3]], shape: 'Two nitrogen atoms joined by a triple bond' }
  };
  function molecule(key, px) {
    var m = MOL[key], id = ++uid, S = 46, cx = 100, cy = 100;
    var pts = m.atoms.map(function (a) { return { e: a[0], x: cx + a[1] * S, y: cy + a[2] * S, z: a[3] }; }).sort(function (a, b) { return a.z - b.z; });
    var out = svgOpen(200, 200, id, 'Molecule model');
    out += '<rect width="200" height="200" fill="#0B181E"/>';
    m.bonds.forEach(function (b) {
      var p = m.atoms[b[0]], q = m.atoms[b[1]], n = b[2] || 1;
      var x1 = cx + p[1] * S, y1 = cy + p[2] * S, x2 = cx + q[1] * S, y2 = cy + q[2] * S;
      var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
      for (var k = 0; k < n; k++) {
        var off = (k - (n - 1) / 2) * 7;
        out += '<line x1="' + (x1 + nx * off) + '" y1="' + (y1 + ny * off) + '" x2="' + (x2 + nx * off) + '" y2="' + (y2 + ny * off) + '" stroke="#b9c6c9" stroke-width="5" stroke-linecap="round"/>';
      }
    });
    pts.forEach(function (p) { var e = EL[p.e]; out += '<circle cx="' + p.x + '" cy="' + p.y + '" r="' + e.r * S + '" fill="url(#' + e.g + id + ')" stroke="#060E11" stroke-width="1.2"/>'; });
    return out + '</svg>';
  }

  /* ---------- apparatus diagrams ---------- */
  function still() {
    var id = ++uid, o = svgOpen(420, 300, id, 'Copper distillation still: pot, swan neck, condenser and receiver');
    o += '<rect width="420" height="300" fill="#0B181E"/>';
    // hearth and flame
    o += '<rect x="40" y="262" width="150" height="10" rx="3" fill="#2B4956"/>';
    o += '<path d="M95 262 C85 240 105 232 100 214 C118 226 122 244 112 262 Z" fill="#F27430" opacity=".9"/><path d="M104 262 C100 250 110 244 107 234 C116 242 116 254 111 262 Z" fill="#E5A93B"/>';
    // copper pot
    o += '<path d="M50 150 L50 235 Q50 258 75 258 L155 258 Q180 258 180 235 L180 150 Z" fill="url(#cu' + id + ')" stroke="#4a2612" stroke-width="2"/>';
    o += '<ellipse cx="115" cy="150" rx="65" ry="13" fill="#c97a45" stroke="#4a2612" stroke-width="2"/>';
    o += '<path d="M58 165 L58 232" stroke="#f6c79b" stroke-width="3" opacity=".6"/>';
    o += '<rect x="58" y="196" width="114" height="52" fill="url(#wt' + id + ')" opacity=".55"/>';
    // lid and swan neck
    o += '<path d="M62 146 Q115 96 168 146 Z" fill="url(#cu' + id + ')" stroke="#4a2612" stroke-width="2"/>';
    o += '<path d="M115 104 C115 60 150 40 190 46 C250 56 262 96 300 104" fill="none" stroke="url(#cu' + id + ')" stroke-width="16" stroke-linecap="round"/>';
    o += '<path d="M115 104 C115 60 150 40 190 46 C250 56 262 96 300 104" fill="none" stroke="#f6c79b" stroke-width="3" opacity=".45"/>';
    // condenser jacket, sloping down to the right, with cold water in and warm water out
    o += '<g transform="rotate(18 300 120)"><rect x="292" y="98" width="110" height="40" rx="8" fill="url(#gl' + id + ')" stroke="#8fb6bf" stroke-width="2"/>' +
      '<rect x="296" y="104" width="102" height="28" rx="6" fill="#2a7f99" opacity=".35"/>' +
      '<rect x="290" y="114" width="116" height="8" fill="#d98a52"/></g>';
    o += '<path d="M318 104 L318 84" stroke="#8fb6bf" stroke-width="6"/><path d="M372 140 L372 160" stroke="#8fb6bf" stroke-width="6"/>';
    // receiver flask
    o += '<path d="M384 196 L384 214 L360 262 Q356 272 368 272 L414 272 Q426 272 422 262 L398 214 L398 196 Z" fill="url(#gl' + id + ')" stroke="#9fc4cc" stroke-width="2"/>';
    o += '<path d="M368 250 L414 250 L420 262 Q424 270 414 270 L368 270 Q358 270 362 262 Z" fill="url(#wt' + id + ')"/>';
    o += '<circle cx="390" cy="222" r="2.5" fill="#bfeaf2"/><circle cx="391" cy="234" r="2" fill="#bfeaf2"/>';
    return o + '</svg>';
  }
  function sealedScale() {
    var id = ++uid, o = svgOpen(420, 300, id, 'Sealed scale: a beam balance carrying a stoppered flask');
    o += '<rect width="420" height="300" fill="#0B181E"/>';
    o += '<rect x="120" y="262" width="180" height="12" rx="4" fill="url(#br' + id + ')"/>';
    o += '<rect x="202" y="80" width="16" height="184" fill="url(#br' + id + ')"/>';
    o += '<circle cx="210" cy="76" r="9" fill="#e5c06a" stroke="#7a5a1c" stroke-width="2"/>';
    o += '<rect x="60" y="70" width="300" height="10" rx="5" fill="url(#br' + id + ')"/>';
    // left pan: sealed flask
    o += '<path d="M78 78 L58 176 M78 78 L118 176" stroke="#c9a85a" stroke-width="1.5"/>';
    o += '<path d="M48 176 Q88 196 128 176 Z" fill="url(#br' + id + ')" stroke="#7a5a1c" stroke-width="1.5"/>';
    o += '<path d="M80 104 L80 124 L62 164 Q60 172 68 172 L108 172 Q116 172 114 164 L96 124 L96 104 Z" fill="url(#gl' + id + ')" stroke="#9fc4cc" stroke-width="2"/>';
    o += '<rect x="78" y="92" width="20" height="14" rx="3" fill="#8a5a32" stroke="#4a2e18" stroke-width="1.5"/>';
    o += '<path d="M66 156 L110 156 L113 164 Q115 170 108 170 L68 170 Q61 170 63 164 Z" fill="#c9ccd1" opacity=".85"/>';
    // right pan: weights
    o += '<path d="M342 78 L322 176 M342 78 L382 176" stroke="#c9a85a" stroke-width="1.5"/>';
    o += '<path d="M312 176 Q352 196 392 176 Z" fill="url(#br' + id + ')" stroke="#7a5a1c" stroke-width="1.5"/>';
    o += '<path d="M330 176 L334 150 L356 150 L360 176 Z" fill="url(#br' + id + ')" stroke="#7a5a1c"/><path d="M362 176 L365 158 L380 158 L383 176 Z" fill="url(#br' + id + ')" stroke="#7a5a1c"/>';
    // pointer
    o += '<path d="M210 80 L210 150" stroke="#E2C275" stroke-width="3"/><path d="M204 150 L216 150 L210 162 Z" fill="#E2C275"/>';
    o += '<path d="M186 166 A26 26 0 0 1 234 166" fill="none" stroke="#2B4956" stroke-width="2"/>';
    return o + '</svg>';
  }
  function lattice() {
    var id = ++uid, o = svgOpen(420, 300, id, 'Sodium chloride lattice: alternating sodium and chloride ions in a cube');
    o += '<rect width="420" height="300" fill="#0B181E"/>';
    var n = 4, sp = 58, ox = 120, oy = 215, dx = 30, dy = -24;
    function P(i, j, k) { return [ox + i * sp + k * dx, oy - j * sp + k * dy]; }
    var ions = [];
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) for (var k = 0; k < n; k++) ions.push({ i: i, j: j, k: k, na: (i + j + k) % 2 === 0 });
    // bonds (sticks) between neighbours
    ions.forEach(function (a) {
      [[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach(function (d) {
        var b = ions.filter(function (x) { return x.i === a.i + d[0] && x.j === a.j + d[1] && x.k === a.k + d[2]; })[0];
        if (!b) return;
        var p = P(a.i, a.j, a.k), q = P(b.i, b.j, b.k);
        o += '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="#8fa4aa" stroke-width="3" opacity=".7"/>';
      });
    });
    ions.sort(function (a, b) { return (b.k - a.k) || (a.j - b.j); });
    ions.forEach(function (a) {
      var p = P(a.i, a.j, a.k), r = a.na ? 13 : 22;
      o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" fill="url(#' + (a.na ? 'na' : 'cl') + id + ')" stroke="#060E11" stroke-width="1"/>';
    });
    return o + '</svg>';
  }

  /* ---------- specimen drawings ---------- */
  function jar(id, fill, extra) {
    return '<rect x="55" y="50" width="90" height="120" rx="8" fill="url(#gl' + id + ')" stroke="#9fc4cc" stroke-width="2"/><rect x="50" y="36" width="100" height="18" rx="4" fill="url(#br' + id + ')"/>' +
      '<path d="M58 110 L58 160 Q58 168 66 168 L134 168 Q142 168 142 160 L142 110 Z" fill="' + fill + '"/>' + (extra || '');
  }
  function crystals(fill, stroke, n, seed) {
    var s = '', r = seed || 3;
    for (var k = 0; k < n; k++) { r = (r * 9301 + 49297) % 233280; var x = 64 + (r % 70), y = 118 + ((r >> 4) % 44), w = 9 + ((r >> 8) % 8); s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '" fill="' + fill + '" stroke="' + stroke + '" transform="rotate(' + ((r >> 3) % 40 - 20) + ' ' + x + ' ' + y + ')"/>'; }
    return s;
  }
  var SPEC = {
    seasalt: function (id) { return jar(id, '#dfe6e4', crystals('#f4f7f6', '#a9b8b8', 16, 5)); },
    halite: function (id) { return '<g transform="translate(100 110)"><polygon points="-50,10 -10,-30 50,-30 10,10" fill="#eef3f2" stroke="#9fb0b0"/><polygon points="-50,10 10,10 10,60 -50,60" fill="#d3dddc" stroke="#9fb0b0"/><polygon points="10,10 50,-30 50,20 10,60" fill="#bccaca" stroke="#9fb0b0"/></g>'; },
    seawater: function (id) { return jar(id, '#2f8fa8'); },
    magnesium: function (id) { return '<polygon points="40,130 150,80 164,96 54,146" fill="#c9ced3" stroke="#7d868c"/><polygon points="54,146 164,96 164,104 54,154" fill="#8d969c"/>'; },
    ironwool: function (id) { var s = ''; for (var k = 0; k < 26; k++) { var a = k * 0.9; s += '<path d="M' + (60 + (k * 13) % 80) + ' ' + (70 + (k * 7) % 70) + ' q ' + (20 * Math.cos(a)) + ' ' + (18 * Math.sin(a)) + ' ' + (34 * Math.sin(a * 1.7)) + ' ' + (26 * Math.cos(a * 1.3)) + '" fill="none" stroke="#9aa1a6" stroke-width="1.6" opacity=".85"/>'; } return s; },
    rust: function (id) { return '<ellipse cx="100" cy="150" rx="62" ry="20" fill="#8c4322"/><ellipse cx="100" cy="140" rx="54" ry="26" fill="#b35a2c"/><ellipse cx="90" cy="132" rx="30" ry="14" fill="#c9703a"/>'; },
    filings: function (id) { var s = '<ellipse cx="100" cy="150" rx="64" ry="20" fill="#3b4146"/>'; for (var k = 0; k < 40; k++) { var x = 45 + (k * 37) % 110, y = 128 + (k * 17) % 34; s += '<rect x="' + x + '" y="' + y + '" width="7" height="2" fill="#8b9298" transform="rotate(' + (k * 23 % 90) + ' ' + x + ' ' + y + ')"/>'; } return s; },
    sulfur: function (id) { return '<ellipse cx="100" cy="150" rx="64" ry="20" fill="#b89a1c"/><ellipse cx="100" cy="138" rx="52" ry="26" fill="#e6cc3a"/><ellipse cx="92" cy="130" rx="28" ry="12" fill="#f2de62"/>'; },
    fes: function (id) { return '<ellipse cx="100" cy="150" rx="62" ry="20" fill="#1b1d1f"/><ellipse cx="100" cy="140" rx="52" ry="24" fill="#2c2f31"/><ellipse cx="90" cy="134" rx="24" ry="10" fill="#3d4144"/>'; },
    cuo: function (id) { return '<ellipse cx="100" cy="150" rx="62" ry="20" fill="#0d0d0e"/><ellipse cx="100" cy="140" rx="52" ry="24" fill="#1a1a1c"/><ellipse cx="90" cy="134" rx="24" ry="10" fill="#2a2a2d"/>'; },
    cu2o: function (id) { return '<ellipse cx="100" cy="150" rx="62" ry="20" fill="#6e1f17"/><ellipse cx="100" cy="140" rx="52" ry="24" fill="#a8332a"/><ellipse cx="90" cy="134" rx="24" ry="10" fill="#c4473a"/>'; },
    copper: function (id) { return '<rect x="40" y="80" width="120" height="70" rx="4" fill="url(#cu' + id + ')" stroke="#5a2f18" stroke-width="2"/><path d="M50 90 L100 90" stroke="#f6c79b" stroke-width="3" opacity=".6"/>'; },
    charcoal: function (id) { return '<polygon points="50,140 70,90 120,80 150,110 140,150 80,158" fill="#1c1d1f" stroke="#3a3c3e"/><polygon points="70,90 120,80 110,110 75,112" fill="#2c2e30"/><path d="M90 120 L130 130" stroke="#3f4245" stroke-width="2"/>'; },
    soda: function (id) { return '<ellipse cx="100" cy="150" rx="64" ry="20" fill="#cfd6d6"/><ellipse cx="100" cy="138" rx="52" ry="26" fill="#eef2f1"/><ellipse cx="92" cy="130" rx="28" ry="12" fill="#fbfdfc"/>'; },
    ash: function (id) { return '<ellipse cx="100" cy="150" rx="64" ry="20" fill="#5d6163"/><ellipse cx="100" cy="138" rx="52" ry="26" fill="#8b8f90"/><ellipse cx="92" cy="130" rx="28" ry="12" fill="#a6aaab"/><rect x="120" y="118" width="18" height="6" fill="#2b2c2d" transform="rotate(-20 120 118)"/>'; },
    balance: function (id) { return '<rect x="60" y="160" width="80" height="8" fill="url(#br' + id + ')"/><rect x="96" y="60" width="8" height="100" fill="url(#br' + id + ')"/><rect x="36" y="56" width="128" height="6" fill="url(#br' + id + ')"/><path d="M40 62 L28 110 M40 62 L54 110" stroke="#c9a85a"/><path d="M22 110 Q40 122 58 110 Z" fill="url(#br' + id + ')"/><path d="M160 62 L148 110 M160 62 L174 110" stroke="#c9a85a"/><path d="M142 110 Q160 122 178 110 Z" fill="url(#br' + id + ')"/>'; },
    flasksealed: function (id) { return '<path d="M90 60 L90 90 L55 160 Q52 170 62 170 L138 170 Q148 170 145 160 L110 90 L110 60 Z" fill="url(#gl' + id + ')" stroke="#9fc4cc" stroke-width="2"/><rect x="87" y="44" width="26" height="18" rx="3" fill="#8a5a32"/><path d="M62 150 L138 150 L143 160 Q146 168 138 168 L62 168 Q54 168 57 160 Z" fill="#6fb7c9" opacity=".8"/>'; },
    pelican: function (id) { return '<circle cx="100" cy="120" r="46" fill="url(#gl' + id + ')" stroke="#9fc4cc" stroke-width="2"/><path d="M80 78 Q60 40 100 34 Q140 40 120 78" fill="none" stroke="#9fc4cc" stroke-width="6"/><path d="M64 140 Q100 160 136 140 L130 156 Q100 170 70 156 Z" fill="#6fb7c9" opacity=".7"/>'; },
    pot: function (id) { return '<path d="M50 80 L50 150 Q50 166 66 166 L134 166 Q150 166 150 150 L150 80 Z" fill="url(#cu' + id + ')" stroke="#4a2612" stroke-width="2"/><ellipse cx="100" cy="80" rx="50" ry="10" fill="#c97a45" stroke="#4a2612"/><path d="M150 96 Q176 100 168 126" fill="none" stroke="#c97a45" stroke-width="6"/>'; },
    condenser: function (id) { return '<g transform="rotate(20 100 110)"><rect x="30" y="92" width="140" height="36" rx="8" fill="url(#gl' + id + ')" stroke="#8fb6bf" stroke-width="2"/><rect x="24" y="106" width="152" height="8" fill="#d98a52"/></g><path d="M70 80 L70 66" stroke="#8fb6bf" stroke-width="6"/><path d="M132 140 L132 154" stroke="#8fb6bf" stroke-width="6"/>'; },
    pan: function (id) { return '<ellipse cx="100" cy="110" rx="70" ry="14" fill="#b9c0c4" stroke="#6c7479" stroke-width="2"/><path d="M30 110 L44 150 Q46 156 54 156 L146 156 Q154 156 156 150 L170 110 Z" fill="#9aa2a7" stroke="#6c7479" stroke-width="2"/><ellipse cx="100" cy="114" rx="60" ry="9" fill="#e9eeee" opacity=".8"/>'; },
    conical: function (id) { return '<path d="M90 40 L90 80 L50 160 Q47 170 58 170 L142 170 Q153 170 150 160 L110 80 L110 40 Z" fill="url(#gl' + id + ')" stroke="#9fc4cc" stroke-width="2"/><path d="M64 140 L136 140 L146 160 Q149 168 142 168 L58 168 Q51 168 54 160 Z" fill="url(#wt' + id + ')"/>'; },
    stopper: function (id) { return '<polygon points="72,50 128,50 118,160 82,160" fill="#8a5a32" stroke="#4a2e18" stroke-width="2"/><polygon points="78,56 92,56 88,154 84,154" fill="#a9744a" opacity=".7"/>'; },
    cylinder: function (id) { return '<rect x="76" y="36" width="48" height="130" rx="4" fill="url(#gl' + id + ')" stroke="#9fc4cc" stroke-width="2"/><rect x="62" y="164" width="76" height="8" rx="2" fill="#9fc4cc"/><rect x="79" y="96" width="42" height="67" fill="url(#wt' + id + ')"/>' + [0, 1, 2, 3, 4].map(function (k) { return '<line x1="104" y1="' + (56 + k * 20) + '" x2="120" y2="' + (56 + k * 20) + '" stroke="#d7e7ea" stroke-width="1.5"/>'; }).join(''); },
    syringe: function (id) { return '<rect x="40" y="86" width="110" height="36" rx="3" fill="url(#gl' + id + ')" stroke="#9fc4cc" stroke-width="2"/><rect x="20" y="100" width="20" height="8" fill="#9fc4cc"/><rect x="96" y="89" width="10" height="30" fill="#2b2f31"/><rect x="106" y="100" width="60" height="8" fill="#c9ced1"/><rect x="164" y="88" width="6" height="32" fill="#c9ced1"/>'; },
    balloon: function (id) { return '<ellipse cx="100" cy="90" rx="48" ry="58" fill="#5AA2E8" opacity=".85" stroke="#2c6aa8" stroke-width="2"/><ellipse cx="84" cy="66" rx="10" ry="16" fill="#cfe6fb" opacity=".6"/><polygon points="92,146 108,146 104,160 96,160" fill="#3d7fbf"/>'; },
    gauge: function (id) { return '<circle cx="100" cy="100" r="58" fill="url(#br' + id + ')" stroke="#5a4214" stroke-width="3"/><circle cx="100" cy="100" r="48" fill="#f3ece0"/><path d="M100 100 L128 72" stroke="#1c2a2e" stroke-width="3"/><circle cx="100" cy="100" r="5" fill="#1c2a2e"/><rect x="92" y="156" width="16" height="18" fill="url(#br' + id + ')"/>' + [0, 1, 2, 3, 4, 5, 6].map(function (k) { var a = Math.PI * (0.75 + k * 0.25); return '<line x1="' + (100 + 38 * Math.cos(a)) + '" y1="' + (100 + 38 * Math.sin(a)) + '" x2="' + (100 + 44 * Math.cos(a)) + '" y2="' + (100 + 44 * Math.sin(a)) + '" stroke="#1c2a2e" stroke-width="2"/>'; }).join(''); }
  };
  function specimen(key) {
    if (MOL[key]) return molecule(key);
    var id = ++uid;
    return svgOpen(200, 200, id, 'Specimen') + '<rect width="200" height="200" fill="#0B181E"/>' + SPEC[key](id) + '</svg>';
  }

  var CARDS = [
    ['mol', 'water', 'Water', 'H₂O', 'Bent molecule, 104.5°. The fresh water the still condenses.'],
    ['mol', 'co2', 'Carbon dioxide', 'CO₂', 'Linear molecule. Leaves with the smoke when wood burns.'],
    ['mol', 'o2', 'Oxygen', 'O₂', 'Two oxygen atoms. Joins copper and magnesium when they are heated in air.'],
    ['mol', 'h2', 'Hydrogen', 'H₂', 'Two hydrogen atoms. The lightest gas.'],
    ['mol', 'n2', 'Nitrogen', 'N₂', 'Two nitrogen atoms held by a triple bond. Most of the air.'],
    ['sub', 'seasalt', 'Sea salt crystals', 'NaCl', 'White crystals left when seawater evaporates in the pan.'],
    ['sub', 'halite', 'Halite cube', 'NaCl', 'Rock salt grows as cubes because of its lattice.'],
    ['sub', 'seawater', 'Seawater', 'mixture', 'Water crowded with dissolved salts, about 3.5 % by mass.'],
    ['sub', 'magnesium', 'Magnesium ribbon', 'Mg', 'Silvery ribbon that burns bright and gains mass as it becomes ash.'],
    ['sub', 'ironwool', 'Iron wool', 'Fe', 'Fine iron strands. Like magnesium, it gains mass when it rusts or burns.'],
    ['sub', 'rust', 'Rust', 'iron + oxygen', 'Red-brown. Iron plus oxygen from the air.'],
    ['sub', 'filings', 'Iron filings', 'Fe', 'Grey-black grains of iron.'],
    ['sub', 'sulfur', 'Sulfur', 'S', 'Yellow powder.'],
    ['sub', 'fes', 'Iron sulfide', 'FeS', 'Dark grey-black solid. Iron and sulfur join in a fixed ratio.'],
    ['sub', 'cuo', 'Black copper oxide', 'CuO', 'Black coating on copper heated in air.'],
    ['sub', 'cu2o', 'Red copper oxide', 'Cu₂O', 'Red oxide of copper.'],
    ['sub', 'copper', 'Copper', 'Cu', 'Red-brown metal. The still and the pot are made of it.'],
    ['sub', 'charcoal', 'Charcoal', 'C', 'Black, made from wood. Burns away and seems to vanish: where does its mass go?'],
    ['sub', 'soda', 'Baking soda', 'NaHCO₃', 'White powder.'],
    ['sub', 'ash', 'Driftwood ash', 'mixture', 'Grey powder left after driftwood burns.'],
    ['glass', 'balance', 'Beam balance', '', 'Compares masses. Lavoisier trusted it to the last grain.'],
    ['glass', 'flasksealed', 'Sealed flask', '', 'A flask with a stopper: nothing enters or leaves, so the mass stays put.'],
    ['glass', 'pelican', 'Glass pelican', '', 'A vessel whose arms return vapour to the belly, so nothing escapes during long boiling.'],
    ['glass', 'pot', 'Copper pot', '', 'Boils seawater over the fire.'],
    ['glass', 'condenser', 'Condenser', '', 'A cooled tube where steam turns back into liquid water.'],
    ['glass', 'pan', 'Evaporating pan', '', 'Wide and shallow, so water leaves quickly and salt stays.'],
    ['glass', 'conical', 'Conical flask', '', 'Narrow neck, wide base.'],
    ['glass', 'stopper', 'Stopper', '', 'Seals a flask.'],
    ['glass', 'cylinder', 'Measuring cylinder', '', 'Reads a volume of liquid.'],
    ['glass', 'syringe', 'Gas syringe', '', 'Holds and measures a volume of gas.'],
    ['glass', 'balloon', 'Balloon', '', 'Swells as gas fills it; its lift can be weighed.'],
    ['glass', 'gauge', 'Pressure gauge', '', 'Reads the pressure of a gas.']
  ];
  var KIND = { mol: 'MOLECULE MODEL', sub: 'SUBSTANCE', glass: 'GLASSWARE & APPARATUS' };

  var APPARATUS = [
    { key: 'still', name: 'Copper distillation still', draw: still, parts: ['Fire under the copper pot', 'Seawater boiling in the pot', 'Swan neck carrying the steam', 'Condenser cooled by cold water', 'Fresh water dripping into the receiver'],
      text: 'Heat turns the water in seawater into steam and leaves the salt behind. The steam cools in the condenser and drips out as fresh water.' },
    { key: 'scale', name: 'Sealed scale', draw: sealedScale, parts: ['Stoppered flask on the left pan', 'Brass weights on the right pan', 'Pointer at the centre: the beam is level'],
      text: 'Seal the flask and the mass before heating equals the mass after. Atoms rearrange; none are made and none escape.' },
    { key: 'lattice', name: 'Sodium chloride lattice', draw: lattice, parts: ['Small violet spheres: sodium ions', 'Large green spheres: chloride ions', 'Each ion touches six ions of the other kind'],
      text: 'Salt is built from alternating sodium and chloride ions stacked in three directions. The colours are a convention for the model, and the straight rows explain why salt crystals grow as cubes.' }
  ];

  function apparatus() {
    var html = '<p>Live diagrams of the Batch I bench hardware. Tap a diagram to look closer.</p><div class="mk-app-grid">' + APPARATUS.map(function (a, i) {
      return '<figure class="mk-app"><button type="button" class="mk-app-art" data-app="' + i + '" aria-label="Look closer: ' + esc(a.name) + '">' + a.draw() + '</button><figcaption><b>' + esc(a.name) + '</b><ul>' + a.parts.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul><p>' + esc(a.text) + '</p></figcaption></figure>';
    }).join('') + '</div>';
    var m = MKUI.modal({ title: 'Apparatus · Batch I', html: html });
    m.body.querySelectorAll('[data-app]').forEach(function (b) {
      b.onclick = function () { var a = APPARATUS[+b.getAttribute('data-app')]; MKUI.modal({ title: a.name, html: '<div class="mk-app-big">' + a.draw() + '</div><p>' + esc(a.text) + '</p>' }); };
    });
  }
  function shelf() {
    var html = '<p>Batch I: ' + CARDS.length + ' cards. Molecule models are drawn to shape; colours are a convention.</p><div class="mk-shelf">' + CARDS.map(function (c, i) {
      return '<button type="button" class="mk-spec" data-spec="' + i + '"><span class="mk-spec-art">' + specimen(c[1]) + '</span><span class="mk-spec-kind">' + KIND[c[0]] + '</span><b>' + esc(c[2]) + '</b></button>';
    }).join('') + '</div>';
    var m = MKUI.modal({ title: 'Specimen Shelf · Batch I', html: html });
    m.body.querySelectorAll('[data-spec]').forEach(function (b) {
      b.onclick = function () {
        var c = CARDS[+b.getAttribute('data-spec')];
        MKUI.modal({ title: c[2], narrow: true, html: '<div class="mk-spec-big">' + specimen(c[1]) + '</div><p><span class="mk-spec-kind">' + KIND[c[0]] + '</span>' + (c[3] ? ' · ' + esc(c[3]) : '') + '</p><p>' + esc(c[4]) + '</p>' });
      };
    });
  }
  window.MKDrawers = { apparatus: apparatus, shelf: shelf, cards: CARDS };
})();
