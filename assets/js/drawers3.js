/* Matter Kitchen · APPARATUS and SPECIMEN SHELF drawers, Batch III · Sticking Together.
   Adds a BATCH III tab to both drawers (Batch I and Batch II keep their own views from drawers.js and drawers2.js).
   Batch III apparatus: the Lewis builder (live: choose a molecule, place shared pairs and lone pairs, check the valence count)
   and a bond pull scale. Batch III Specimen Shelf: 32 cards, drawn by code as shaded SVG specimens and structures.
   Electron dots and colours are drawing conventions and are said to be one. All SVG text is at least 16 units on a 200–420 wide viewBox. */
(function () {
  var prev = window.MKDrawers || {};
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var uid = 0, F = 'font-family="Barlow Semi Condensed, sans-serif"';
  function defs(id) {
    return '<defs><linearGradient id="b3br' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#7a5a1c"/><stop offset=".4" stop-color="#e5c06a"/><stop offset=".6" stop-color="#f3dc9a"/><stop offset="1" stop-color="#7a5a1c"/></linearGradient>' +
      '<linearGradient id="b3gl' + id + '" x1="0" x2="1"><stop offset="0" stop-color="#9fc4cc" stop-opacity=".55"/><stop offset=".45" stop-color="#e8f6f8" stop-opacity=".18"/><stop offset="1" stop-color="#7fa9b3" stop-opacity=".5"/></linearGradient>' +
      '<radialGradient id="b3cu' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f2b58a"/><stop offset=".5" stop-color="#b5673a"/><stop offset="1" stop-color="#5e2f17"/></radialGradient>' +
      '<radialGradient id="b3mt' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#c9ced3"/><stop offset="1" stop-color="#6c7479"/></radialGradient>' +
      '<radialGradient id="b3ion' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#bff3e6"/><stop offset=".55" stop-color="#4FD1B5"/><stop offset="1" stop-color="#1d5d52"/></radialGradient>' +
      '<radialGradient id="b3an' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f6e3aa"/><stop offset=".55" stop-color="#E5A93B"/><stop offset="1" stop-color="#6e4c10"/></radialGradient></defs>';
  }
  function open(w, h, label) { var id = ++uid; return { id: id, s: '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label) + '" xmlns="http://www.w3.org/2000/svg">' + defs(id) + '<rect width="' + w + '" height="' + h + '" fill="#0B181E"/>' }; }
  function txt(x, y, t, size, fill, anchor, weight) {
    return '<text x="' + x + '" y="' + y + '" ' + F + ' font-size="' + (size || 18) + '" fill="' + (fill || '#ECF2F0') + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + (weight ? ' font-weight="' + weight + '"' : '') + '>' + t + '</text>';
  }

  /* ---------- Lewis structures (drawing data) ---------- */
  // atoms: [symbol, x, y]; bonds: [i, j, order]; lone: {atom index: count of lone pairs}; sides listed in drawing order
  var LEWIS = {
    H2:  { name: 'Hydrogen, H₂', val: 2, atoms: [['H', 70, 100], ['H', 130, 100]], bonds: [[0, 1, 1]], lone: {} },
    HCl: { name: 'Hydrogen chloride, HCl', val: 8, atoms: [['H', 55, 100], ['Cl', 135, 100]], bonds: [[0, 1, 1]], lone: { 1: 3 } },
    H2O: { name: 'Water, H₂O', val: 8, atoms: [['O', 100, 100], ['H', 50, 140], ['H', 150, 140]], bonds: [[0, 1, 1], [0, 2, 1]], lone: { 0: 2 } },
    CO2: { name: 'Carbon dioxide, CO₂', val: 16, atoms: [['C', 100, 100], ['O', 40, 100], ['O', 160, 100]], bonds: [[0, 1, 2], [0, 2, 2]], lone: { 1: 2, 2: 2 } },
    CH4: { name: 'Methane, CH₄', val: 8, atoms: [['C', 100, 100], ['H', 100, 42], ['H', 158, 100], ['H', 100, 158], ['H', 42, 100]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], lone: {} },
    NH3: { name: 'Ammonia, NH₃', val: 8, atoms: [['N', 100, 95], ['H', 45, 140], ['H', 100, 155], ['H', 155, 140]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]], lone: { 0: 1 } }
  };
  function lewisDraw(key, label) {
    var L = LEWIS[key], o = open(200, 200, label || ('Lewis structure of ' + L.name)), s = o.s;
    L.bonds.forEach(function (b) {
      var a = L.atoms[b[0]], c = L.atoms[b[1]], dx = c[1] - a[1], dy = c[2] - a[2], len = Math.sqrt(dx * dx + dy * dy), nx = -dy / len, ny = dx / len;
      var offs = b[2] === 1 ? [0] : b[2] === 2 ? [-3.5, 3.5] : [-6, 0, 6];
      offs.forEach(function (k) {
        s += '<line x1="' + (a[1] + dx * 0.25 + nx * k).toFixed(1) + '" y1="' + (a[2] + dy * 0.25 + ny * k).toFixed(1) + '" x2="' + (c[1] - dx * 0.25 + nx * k).toFixed(1) + '" y2="' + (c[2] - dy * 0.25 + ny * k).toFixed(1) + '" stroke="#E2C275" stroke-width="3" stroke-linecap="round"/>';
      });
    });
    L.atoms.forEach(function (a, i) {
      s += '<circle cx="' + a[1] + '" cy="' + a[2] + '" r="17" fill="#12242C" stroke="#2B4956" stroke-width="1.5"/>' + txt(a[1], a[2] + 7, a[0], 25, '#ECF2F0', 'middle', 600);
      var lp = L.lone[i] || 0;
      // lone pairs: two dots each, placed on free sides (top first, then bottom, left, right)
      var sides = [[0, -1], [0, 1], [-1, 0], [1, 0]].filter(function (d) {
        return !L.bonds.some(function (b) { if (b[0] !== i && b[1] !== i) return false; var j = b[0] === i ? b[1] : b[0], o2 = L.atoms[j]; var vx = o2[1] - a[1], vy = o2[2] - a[2], n = Math.sqrt(vx * vx + vy * vy); return (vx / n) * d[0] + (vy / n) * d[1] > 0.5; });
      });
      for (var p = 0; p < lp; p++) {
        var d = sides[p % sides.length] || [0, -1], px = -d[1], py = d[0];
        [-1, 1].forEach(function (k) { s += '<circle cx="' + (a[1] + d[0] * 26 + px * 5 * k).toFixed(1) + '" cy="' + (a[2] + d[1] * 26 + py * 5 * k).toFixed(1) + '" r="3" fill="#4FD1B5"/>'; });
      }
    });
    return s + '</svg>';
  }

  /* ---------- live Lewis builder ---------- */
  var MOL = {
    H2:  { f: 'H₂', c: 'H', hs: ['left', 'right'], val: 2, want: { left: 1, right: 1 }, lone: {} },
    HCl: { f: 'HCl', c: 'Cl', hs: ['left'], val: 8, want: { left: 1 }, lone: { top: 1, right: 1, bottom: 1 } },
    H2O: { f: 'H₂O', c: 'O', hs: ['left', 'right'], val: 8, want: { left: 1, right: 1 }, lone: { top: 1, bottom: 1 } },
    NH3: { f: 'NH₃', c: 'N', hs: ['left', 'right', 'bottom'], val: 8, want: { left: 1, right: 1, bottom: 1 }, lone: { top: 1 } },
    CH4: { f: 'CH₄', c: 'C', hs: ['top', 'right', 'bottom', 'left'], val: 8, want: { top: 1, right: 1, bottom: 1, left: 1 }, lone: {} },
    CO2: { f: 'CO₂', c: 'C', hs: ['left', 'right'], oxy: true, val: 16, want: { left: 2, right: 2 }, lone: {} }
  };
  var DIRS = { top: [0, -1], right: [1, 0], bottom: [0, 1], left: [-1, 0] };
  function builderSVG(key, st) {
    var M = MOL[key], o = open(420, 280, 'Lewis builder: ' + M.f), s = o.s, cx = 210, cy = 150;
    Object.keys(DIRS).forEach(function (side) {
      var d = DIRS[side], hasH = M.hs.indexOf(side) >= 0, n = st.sides[side] || 0, lp = st.lone[side] || 0;
      if (hasH) {
        var hx = cx + d[0] * 110, hy = cy + d[1] * 92;
        var px = -d[1], py = d[0];
        var offs = n === 0 ? [] : n === 1 ? [0] : n === 2 ? [-4, 4] : [-7, 0, 7];
        offs.forEach(function (k) { s += '<line x1="' + (cx + d[0] * 30 + px * k) + '" y1="' + (cy + d[1] * 30 + py * k) + '" x2="' + (hx - d[0] * 26 + px * k) + '" y2="' + (hy - d[1] * 26 + py * k) + '" stroke="#E2C275" stroke-width="3.5" stroke-linecap="round"/>'; });
        s += '<circle cx="' + hx + '" cy="' + hy + '" r="22" fill="#12242C" stroke="#2B4956" stroke-width="1.5"/>' + txt(hx, hy + 8, M.oxy ? 'O' : 'H', 26, '#ECF2F0', 'middle', 600);
        if (M.oxy) { // outer lone pairs on each oxygen: drawn automatically once the double bond is in place
          [[-1], [1]].forEach(function () {});
          if (n >= 0) {
            var od = side === 'left' ? [-1, 0] : [1, 0];
            [[0, -1], [0, 1]].forEach(function (q) {
              [-1, 1].forEach(function (k) { s += '<circle cx="' + (hx + q[0] * 0 + (q[1] ? 0 : od[0] * 32) + (q[1] ? k * 5 : 0)) + '" cy="' + (hy + q[1] * 32 + (q[1] ? 0 : k * 5)) + '" r="3.2" fill="#4FD1B5"/>'; });
            });
          }
        }
      } else if (lp) {
        var lx = cx + d[0] * 40, ly = cy + d[1] * 40, qx = -d[1], qy = d[0];
        [-1, 1].forEach(function (k) { s += '<circle cx="' + (lx + qx * 6 * k) + '" cy="' + (ly + qy * 6 * k) + '" r="3.6" fill="#4FD1B5"/>'; });
      }
      // tap target on each side
      var tx = cx + d[0] * 62, ty = cy + d[1] * 56;
      s += '<g class="b3-side" data-side="' + side + '" data-kind="' + (hasH ? 'bond' : 'lone') + '" tabindex="0" role="button" aria-label="' + (hasH ? 'Change the shared pairs on the ' + side : 'Add or remove a lone pair on the ' + side) + '" style="cursor:pointer"><circle cx="' + tx + '" cy="' + ty + '" r="17" fill="none" stroke="#2B4956" stroke-width="1.5" stroke-dasharray="3 4"/></g>';
    });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="26" fill="#1A323D" stroke="#E5A93B" stroke-width="2"/>' + txt(cx, cy + 9, M.c, 30, '#ECF2F0', 'middle', 600);
    return s + '</svg>';
  }
  function builderCount(key, st) {
    var M = MOL[key], n = 0;
    Object.keys(st.sides).forEach(function (k) { n += 2 * st.sides[k]; });
    Object.keys(st.lone).forEach(function (k) { n += 2 * st.lone[k]; });
    if (M.oxy) n += 8; // two lone pairs on each oxygen
    return n;
  }
  function builderHTML() {
    return '<div class="b3-builder"><p class="b3-bhint">Tap a dashed ring: it adds a shared pair toward a neighbouring atom, or a lone pair on a free side of the central atom.</p><div class="mk-picks" role="group" aria-label="Molecule">' + Object.keys(MOL).map(function (k) { return '<button type="button" class="mk-pick" data-mol="' + k + '" aria-pressed="' + (k === 'H2O') + '">' + MOL[k].f + '</button>'; }).join('') + '</div>' +
      '<div class="b3-bstage"></div><p class="b3-bcount" aria-live="polite"></p><div class="mk-picks"><button type="button" class="mk-pick" data-bclear>CLEAR</button></div></div>';
  }
  function mountBuilder(host) {
    var key = 'H2O', st = { sides: {}, lone: {} };
    function paint() {
      host.querySelector('.b3-bstage').innerHTML = builderSVG(key, st);
      var M = MOL[key], n = builderCount(key, st), ok = n === M.val;
      var bondsOk = Object.keys(M.want).every(function (s) { return (st.sides[s] || 0) === M.want[s]; });
      var loneOk = ['top', 'right', 'bottom', 'left'].every(function (s) { return (st.lone[s] || 0) === (M.lone[s] || 0); });
      host.querySelector('.b3-bcount').innerHTML = '<b>' + M.f + '</b>: valence electrons placed ' + n + ' of ' + M.val + '. ' +
        (ok && bondsOk && loneOk ? '<span class="b3-ok">Structure complete: every atom has a settled outer shell.</span>' : ok ? 'The count is right, but check where the pairs sit.' : n > M.val ? 'Too many electrons: remove some pairs.' : 'Keep placing pairs until the count matches.');
      host.querySelectorAll('[data-mol]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mol') === key)); });
      host.querySelectorAll('.b3-side').forEach(function (g) {
        var side = g.getAttribute('data-side'), kind = g.getAttribute('data-kind');
        g.onclick = function () {
          if (kind === 'bond') st.sides[side] = ((st.sides[side] || 0) + 1) % 4; else st.lone[side] = (st.lone[side] || 0) ? 0 : 1;
          paint();
        };
      });
    }
    host.querySelectorAll('[data-mol]').forEach(function (b) { b.onclick = function () { key = b.getAttribute('data-mol'); st = { sides: {}, lone: {} }; paint(); }; });
    host.querySelector('[data-bclear]').onclick = function () { st = { sides: {}, lone: {} }; paint(); };
    paint();
  }

  function pullScale() {
    var o = open(420, 240, 'Bond pull scale: pull difference from shared to transferred'), s = o.s;
    s += '<defs><linearGradient id="b3sc" x1="0" x2="1"><stop offset="0" stop-color="#4FD1B5"/><stop offset=".5" stop-color="#E5A93B"/><stop offset="1" stop-color="#d9822b"/></linearGradient></defs>';
    s += '<rect x="30" y="110" width="360" height="22" rx="6" fill="url(#b3sc)"/>';
    [[0, '0'], [0.4, '0.4'], [1.7, '1.7'], [3.3, '3.3']].forEach(function (t) { var x = 30 + t[0] / 3.3 * 360; s += '<line x1="' + x + '" y1="104" x2="' + x + '" y2="138" stroke="#ECF2F0" stroke-width="1.5"/>' + txt(x, 158, t[1], 18, '#99B3B8', 'middle'); });
    [['H–H', 0], ['H–Cl', 0.96], ['Na–Cl', 2.23]].forEach(function (p, i) { var x = 30 + p[1] / 3.3 * 360; s += '<circle cx="' + x + '" cy="121" r="6" fill="#0B181E" stroke="#ECF2F0" stroke-width="2"/>' + txt(x, 92 - (i === 1 ? 0 : 0), p[0], 18, '#ECF2F0', 'middle', 600); });
    s += txt(60, 196, 'shared', 18, '#4FD1B5', 'middle') + txt(360, 196, 'transferred', 18, '#d9822b', 'middle') + txt(210, 226, 'pull difference Δχ (cut-offs are guides)', 17, '#99B3B8', 'middle');
    return s + '</svg>';
  }
  function builderPreview() { return builderSVG('H2O', { sides: { left: 1, right: 1 }, lone: { top: 1, bottom: 1 } }); }

  var APPARATUS = [
    { name: 'Lewis builder', draw: builderPreview, live: true, parts: ['Central atom with its valence electrons', 'Outer atoms: hydrogen takes one bond, oxygen in CO₂ takes a double bond', 'Dashed rings: tap to add shared pairs or lone pairs', 'Valence count: placed electrons against the total the atoms bring'],
      text: 'Build a structure by placing electron pairs. Shared pairs become bonds; lone pairs sit on free sides. The count must match the valence electrons of all the atoms, and each atom must end with a settled outer shell.' },
    { name: 'Bond pull scale', draw: pullScale, parts: ['Left end: electrons shared evenly', 'Middle: shared unevenly, a polar bond', 'Right end: an electron transferred, ions', 'Markers: H–H at 0, H–Cl at 0.96, Na–Cl at 2.23'],
      text: 'Bonds sit on a scale from shared to transferred. The cut-offs near 0.4 and 1.7 are guides, not walls.' }
  ];

  /* ---------- specimen drawings ---------- */
  function lattice(shift) {
    return function () {
      var o = open(200, 200, 'Salt lattice'), s = o.s;
      for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) {
        var dx = shift && r === 3 ? 22 : 0, x = 34 + c * 42 + dx, y = 36 + r * 42, cat = (r + c) % 2 === 0;
        s += '<circle cx="' + x + '" cy="' + y + '" r="' + (cat ? 13 : 17) + '" fill="url(#b3' + (cat ? 'ion' : 'an') + o.id + ')"/>';
      }
      if (shift) s += '<path d="M150 162 H184 M176 156 L184 162 L176 168" stroke="#ECF2F0" stroke-width="3" fill="none"/>';
      return s + '</svg>';
    };
  }
  function metal(alloy) {
    return function () {
      var o = open(200, 200, alloy ? 'Alloy' : 'Metal'), s = o.s;
      s += '<rect x="18" y="24" width="164" height="152" rx="8" fill="#E5A93B" opacity=".18"/>';
      for (var r = 0; r < 4; r++) for (var c = 0; c < 5; c++) {
        var x = 36 + c * 32 + (r % 2) * 8, y = 44 + r * 36, big = alloy && ((r === 1 && c === 2) || (r === 2 && c === 3));
        s += '<circle cx="' + x + '" cy="' + y + '" r="' + (big ? 15 : 11) + '" fill="url(#' + (big ? 'b3mt' : 'b3cu') + o.id + ')"/>';
      }
      return s + '</svg>';
    };
  }
  function pair(kind) {
    return function () {
      var o = open(200, 200, 'Bonded pair'), s = o.s;
      if (kind === 'ionic') {
        s += '<circle cx="62" cy="100" r="30" fill="url(#b3ion' + o.id + ')"/><circle cx="140" cy="100" r="40" fill="url(#b3an' + o.id + ')"/>' + txt(62, 107, '+', 26, '#0B181E', 'middle', 600) + txt(140, 108, '−', 26, '#0B181E', 'middle', 600);
      } else {
        var lean = kind === 'polar' ? 12 : 0;
        s += '<ellipse cx="' + (100 + lean) + '" cy="100" rx="78" ry="46" fill="#4FD1B5" opacity=".22"/>';
        s += '<circle cx="70" cy="100" r="' + (kind === 'polar' ? 16 : 22) + '" fill="url(#b3mt' + o.id + ')"/><circle cx="130" cy="100" r="24" fill="url(#b3an' + o.id + ')"/>';
        s += '<circle cx="100" cy="92" r="3.5" fill="#ECF2F0"/><circle cx="100" cy="108" r="3.5" fill="#ECF2F0"/>';
      }
      return s + '</svg>';
    };
  }
  function jar(fill, kind) {
    return function () {
      var o = open(200, 200, 'Specimen jar'), s = o.s;
      s += '<rect x="46" y="40" width="108" height="140" rx="10" fill="url(#b3gl' + o.id + ')" stroke="#9fc4cc" stroke-width="2"/><rect x="56" y="26" width="88" height="16" rx="4" fill="url(#b3br' + o.id + ')"/>';
      if (kind === 'powder') { for (var i = 0; i < 26; i++) s += '<circle cx="' + (58 + (i * 37) % 84) + '" cy="' + (120 + (i * 23) % 52) + '" r="5" fill="' + fill + '"/>'; }
      else if (kind === 'liquid') s += '<rect x="50" y="96" width="100" height="80" rx="6" fill="' + fill + '" opacity=".7"/>';
      else s += '<path d="M62 170 L74 112 L112 100 L140 130 L132 170 Z" fill="' + fill + '"/>';
      return s + '</svg>';
    };
  }
  function glassware(kind) {
    return function () {
      var o = open(200, 200, 'Glassware'), s = o.s, g = 'url(#b3gl' + o.id + ')';
      if (kind === 'crucible') s += '<path d="M50 70 H150 L134 160 Q100 176 66 160 Z" fill="#3a2a22" stroke="#b5673a" stroke-width="3"/><ellipse cx="100" cy="70" rx="50" ry="12" fill="#ff9a3c" opacity=".85"/>';
      else if (kind === 'rod') s += '<rect x="30" y="92" width="140" height="16" rx="8" fill="' + g + '" stroke="#9fc4cc" stroke-width="2"/><circle cx="150" cy="100" r="14" fill="#ff9a3c" opacity=".8"/>';
      else if (kind === 'bottle') s += '<path d="M84 30 H116 V60 L146 100 V170 H54 V100 L84 60 Z" fill="' + g + '" stroke="#9fc4cc" stroke-width="2"/>';
      else if (kind === 'dish') s += '<path d="M34 80 H166 L150 160 H50 Z" fill="' + g + '" stroke="#9fc4cc" stroke-width="2"/><ellipse cx="100" cy="80" rx="66" ry="12" fill="none" stroke="#cfe8ec" stroke-width="2"/>';
      else if (kind === 'pane') s += '<rect x="40" y="30" width="120" height="140" rx="4" fill="' + g + '" stroke="#9fc4cc" stroke-width="2"/><path d="M56 150 L120 44" stroke="#e8f6f8" stroke-width="4" opacity=".5"/>';
      else s += '<path d="M60 40 H140 L130 170 H70 Z" fill="' + g + '" stroke="#9fc4cc" stroke-width="2"/><rect x="64" y="100" width="72" height="66" fill="#9fd3e0" opacity=".35"/>';
      return s + '</svg>';
    };
  }
  function flame(col) {
    return function () {
      var o = open(200, 200, 'Flame'), s = o.s;
      s += '<path d="M100 30 C130 80 140 110 124 146 Q100 172 76 146 C60 110 72 80 100 30 Z" fill="' + col + '" opacity=".85"/><path d="M100 80 C112 106 114 124 106 142 Q100 152 94 142 C86 124 90 106 100 80 Z" fill="#e8f6f8" opacity=".6"/>';
      s += '<rect x="92" y="164" width="16" height="26" fill="url(#b3br' + o.id + ')"/>';
      return s + '</svg>';
    };
  }
  function ledger() {
    var o = open(200, 200, 'Bond ledger'), s = o.s;
    s += '<rect x="34" y="22" width="132" height="156" rx="6" fill="#F3ECE0"/><line x1="100" y1="30" x2="100" y2="170" stroke="#b9a98c" stroke-width="2"/>';
    for (var i = 0; i < 5; i++) { var y = 56 + i * 24; s += '<line x1="42" y1="' + y + '" x2="158" y2="' + y + '" stroke="#d8ccb4" stroke-width="1.5"/>'; }
    s += txt(67, 46, 'in', 24, '#1B2A30', 'middle', 600) + txt(133, 46, 'out', 24, '#1B2A30', 'middle', 600);
    return s + '</svg>';
  }

  var CARDS = [
    ['model', pair('nonpolar'), 'Hydrogen molecule', 'H₂ · nonpolar', 'Two hydrogen atoms share one pair of electrons evenly. Pull difference 0.'],
    ['model', pair('polar'), 'Hydrogen chloride', 'HCl · polar covalent', 'Chlorine pulls the shared pair closer to itself. Pull difference 0.96.'],
    ['model', pair('ionic'), 'Sodium and chloride ions', 'Na⁺ Cl⁻ · ionic', 'Sodium gives its outer electron to chlorine. The ions attract each other.'],
    ['model', lewisDraw.bind(null, 'H2'), 'Lewis: hydrogen', '2 valence electrons', 'One shared pair joins the two atoms.'],
    ['model', lewisDraw.bind(null, 'HCl'), 'Lewis: hydrogen chloride', '8 valence electrons', 'One shared pair and three lone pairs on chlorine.'],
    ['model', lewisDraw.bind(null, 'H2O'), 'Lewis: water', '8 valence electrons', 'Two O–H bonds and two lone pairs on oxygen.'],
    ['model', lewisDraw.bind(null, 'CO2'), 'Lewis: carbon dioxide', '16 valence electrons', 'Two double bonds; two lone pairs on each oxygen.'],
    ['model', lewisDraw.bind(null, 'CH4'), 'Lewis: methane', '8 valence electrons', 'Four C–H bonds and no lone pairs.'],
    ['model', lewisDraw.bind(null, 'NH3'), 'Lewis: ammonia', '8 valence electrons', 'Three N–H bonds and one lone pair on nitrogen.'],
    ['model', lattice(false), 'Rock salt lattice', 'NaCl', 'Sodium and chloride ions alternate in a chequered lattice. There is no separate NaCl pair.'],
    ['model', lattice(true), 'Lattice after a strike', 'layers shift', 'A blow shifts a layer so like charges meet. They repel and the crystal splits: salt is brittle.'],
    ['model', metal(false), 'Copper, electron sea', 'metal ions + free electrons', 'Copper ions sit in a shared sea of electrons that carries current and lets layers slide.'],
    ['model', metal(true), 'Bronze', 'copper + tin', 'Larger tin atoms jam the layers, so bronze is harder than copper.'],
    ['model', pair('nonpolar'), 'Chlorine molecule', 'Cl₂', 'Two chlorine atoms share a pair evenly.'],
    ['sub', jar('#f4f1ea', 'crystal'), 'Sodium chloride', 'table salt', 'White cubic crystals. Melts at 801 °C; conducts only when melted or dissolved.'],
    ['sub', jar('#e8e4da', 'powder'), 'Magnesium chloride', 'MgCl₂', 'Magnesium ions each balance two chloride ions.'],
    ['sub', jar('#8e3b2a', 'powder'), 'Iron(III) oxide', 'Fe₂O₃ · rust', 'Red-brown powder. Two Fe³⁺ balance three O²⁻.'],
    ['sub', jar('#f1efe8', 'powder'), 'Calcium carbonate', 'CaCO₃ · chalk, limestone', 'Ca²⁺ balances the carbonate group CO₃²⁻.'],
    ['sub', jar('#eceae4', 'powder'), 'Aluminium oxide', 'Al₂O₃', 'Two Al³⁺ balance three O²⁻. A very hard lattice.'],
    ['sub', jar('#f6f4ee', 'crystal'), 'Magnesium oxide', 'MgO', 'Charges 2+ and 2− make a strong lattice: melts near 2852 °C.'],
    ['sub', jar('#b5673a', 'solid'), 'Copper', 'metal', 'Bends without cracking and conducts electricity and heat.'],
    ['sub', jar('#c08a3e', 'solid'), 'Brass', 'copper + zinc', 'An alloy, harder than pure copper.'],
    ['sub', jar('#9aa0a6', 'solid'), 'Steel', 'iron + carbon', 'Carbon atoms jam the layers; steel holds an edge.'],
    ['sub', jar('#e6d3a3', 'powder'), 'Sand', 'silica, SiO₂', 'A network of silicon and oxygen. Melts only near 1700 °C.'],
    ['sub', jar('#f3f1ea', 'powder'), 'Soda ash', 'sodium carbonate, Na₂CO₃', 'The flux that lowers the melting point of sand.'],
    ['sub', jar('#f7f6f2', 'powder'), 'Lime', 'calcium oxide, CaO', 'Added to glass so it resists water.'],
    ['sub', jar('#d9a441', 'liquid'), 'Iron(III) chloride solution', 'FeCl₃', 'Iron(III) means each iron ion carries charge 3+.'],
    ['glass', glassware('crucible'), 'Crucible', '', 'A heat-proof pot for melting glass and firing solids.'],
    ['glass', glassware('rod'), 'Glass rod, hot end', '', 'Molten glass can be drawn and shaped on a rod.'],
    ['glass', glassware('bottle'), 'Glass bottle', '', 'Colony-made glass for storing water.'],
    ['glass', glassware('dish'), 'Glass baking dish', '', 'Borosilicate glass stands up to oven heat because it expands little.'],
    ['glass', ledger, 'Bond ledger', '', 'Two columns: energy spent breaking bonds, energy paid back making them.']
  ];
  var KIND = { model: 'STRUCTURE', sub: 'SUBSTANCE', glass: 'GLASSWARE' };

  /* ---------- drawer switching ---------- */
  function tabs(cur) {
    return '<div class="mk-picks b2-batchtabs" role="tablist" aria-label="Batch" style="margin-bottom:10px">' +
      [1, 2, 3].map(function (b) { return '<button type="button" class="mk-pick" role="tab" data-b="' + b + '" aria-selected="' + (cur === b) + '" aria-pressed="' + (cur === b) + '">BATCH ' + ['', 'I', 'II', 'III'][b] + '</button>'; }).join('') + '</div>';
  }
  function styleTabs() {
    if (document.getElementById('b3-drawer-css')) return;
    var st = document.createElement('style'); st.id = 'b3-drawer-css';
    st.textContent = '.b3-builder .mk-pick{font-size:1rem}.b3-bstage svg{width:100%;max-width:520px;display:block;margin:.4rem auto}.b3-bcount{min-height:3rem}.b3-ok{color:#4FD1B5;font-weight:600}.b3-side:focus circle{stroke:#E5A93B;stroke-width:3}';
    document.head.appendChild(st);
  }
  function closeTop() {
    var veils = document.querySelectorAll('.mk-veil'), v = veils[veils.length - 1];
    var c = v && v.querySelector('[data-close]'); if (c) c.click();
  }
  function go(b, which) {
    closeTop();
    if (b === 3) return which === 'app' ? apparatus3() : shelf3();
    if (b === 2 && prev.batch2) return which === 'app' ? prev.batch2.apparatus() : prev.batch2.shelf();
    // Batch I: open through the previous chain, which adds its own Batch I / II tabs; then add the Batch III tab
    (which === 'app' ? prev.apparatus : prev.shelf)();
    addTab(which);
  }
  function wire(body, which) {
    body.querySelectorAll('.b2-batchtabs [data-b]').forEach(function (b) {
      var n = +b.getAttribute('data-b');
      if (n === 3) return;
      b.onclick = function () { go(n, which); };
    });
    var t3 = body.querySelector('.b2-batchtabs [data-b="3"]');
    if (t3) t3.onclick = function () { go(3, which); };
  }
  function addTab(which) {
    var veils = document.querySelectorAll('.mk-veil'), v = veils[veils.length - 1]; if (!v) return;
    var body = v.querySelector('.mk-pop-body'), tb = body.querySelector('.b2-batchtabs');
    if (!tb) { var t = document.createElement('div'); t.innerHTML = tabs(1); tb = t.firstChild; body.insertBefore(tb, body.firstChild); }
    if (!tb.querySelector('[data-b="3"]')) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'mk-pick'; b.setAttribute('role', 'tab'); b.setAttribute('data-b', '3'); b.setAttribute('aria-selected', 'false'); b.setAttribute('aria-pressed', 'false'); b.textContent = 'BATCH III';
      tb.appendChild(b);
    }
    wire(body, which);
  }
  function apparatus3() {
    styleTabs();
    var html = tabs(3) + '<p>Live tools of the Batch III bench. Tap a tool to use it.</p><div class="mk-app-grid">' + APPARATUS.map(function (a, i) {
      return '<figure class="mk-app"><button type="button" class="mk-app-art" data-app3="' + i + '" aria-label="Open: ' + esc(a.name) + '">' + a.draw() + '</button><figcaption><b>' + esc(a.name) + '</b><ul>' + a.parts.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul><p>' + esc(a.text) + '</p></figcaption></figure>';
    }).join('') + '</div>';
    var m = MKUI.modal({ title: 'Apparatus · Batch III', html: html });
    wire(m.body, 'app');
    m.body.querySelectorAll('[data-app3]').forEach(function (b) {
      b.onclick = function () {
        var a = APPARATUS[+b.getAttribute('data-app3')];
        if (a.live) { var big = MKUI.modal({ title: a.name, html: builderHTML() + '<p>' + esc(a.text) + '</p>' }); mountBuilder(big.body); }
        else MKUI.modal({ title: a.name, html: '<div class="mk-app-big">' + a.draw() + '</div><p>' + esc(a.text) + '</p>' });
      };
    });
  }
  function shelf3() {
    styleTabs();
    var html = tabs(3) + '<p>Batch III: ' + CARDS.length + ' cards. Structures and specimens are shaded drawings made by code; dots and colours are a convention.</p><div class="mk-shelf">' + CARDS.map(function (c, i) {
      return '<button type="button" class="mk-spec" data-spec3="' + i + '"><span class="mk-spec-art">' + c[1]() + '</span><span class="mk-spec-kind">' + KIND[c[0]] + '</span><b>' + esc(c[2]) + '</b></button>';
    }).join('') + '</div>';
    var m = MKUI.modal({ title: 'Specimen Shelf · Batch III', html: html });
    wire(m.body, 'shelf');
    m.body.querySelectorAll('[data-spec3]').forEach(function (b) {
      b.onclick = function () {
        var c = CARDS[+b.getAttribute('data-spec3')];
        MKUI.modal({ title: c[2], narrow: true, html: '<div class="mk-spec-big">' + c[1]() + '</div><p><span class="mk-spec-kind">' + KIND[c[0]] + '</span>' + (c[3] ? ' · ' + esc(c[3]) : '') + '</p><p>' + esc(c[4]) + '</p>' });
      };
    });
  }
  // Batch II opens its own modal from its tabs; add the Batch III tab there too.
  if (prev.batch2) {
    ['apparatus', 'shelf'].forEach(function (k) {
      var f2 = prev.batch2[k]; if (!f2) return;
      prev.batch2[k] = function () { f2(); addTab(k === 'apparatus' ? 'app' : 'shelf'); };
    });
  }
  function wrap(which) {
    var fn = which === 'app' ? prev.apparatus : prev.shelf;
    return function () { (fn || function () {})(); addTab(which); };
  }
  window.MKDrawers = { apparatus: wrap('app'), shelf: wrap('shelf'), cards: prev.cards, batch2: prev.batch2,
    batch3: { apparatus: apparatus3, shelf: shelf3, cards: CARDS, apparatusList: APPARATUS } };
})();
