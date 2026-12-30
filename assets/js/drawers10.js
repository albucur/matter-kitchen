/* Matter Kitchen · APPARATUS and SPECIMEN SHELF drawers, Finale · The Grand Batch.
   Adds a FINALE tab (data-b="10") to both drawers while keeping Batches I–IX intact.
   Finale Apparatus: Master Dependency Map (live: toggle a nature rule OFF to see which colony zones go dark).
   Finale Specimen Shelf: 4 cards (3 substances + 1 glassware/apparatus), all SVG text >= 18 units. */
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
    ['sub',   badge('#4FD1B5', 'Saline bottle', '0.9% NaCl', '9.0 g / L'), 'Saline IV bottle', '0.9% NaCl (aq)', 'Sterile isotonic saline (9.0 g NaCl per litre) — prerequisite for the blood-safe pH 7.40 buffer.'],
    ['sub',   badge('#E5C06A', 'Sterile dressing', 'Polymer', 'Clean gauze'), 'Sterile dressing', 'Aligned fibre', 'Clean woven polymer dressing paired with surgical soap for the Saltmarsh Field Hospital.'],
    ['sub',   badge('#5AA2E8', 'Ozone profile', 'O₃ layer', 'Montreal 1987'), 'Ozone-layer profile', 'O₃ (stratosphere)', 'Stratospheric ozone layer recovering after the 1987 Montreal Protocol phased out CFCs.'],
    ['glass', badge('#F27430', 'Hospital cot & lamp', '4.40 V', 'Field Hospital'), 'Field-hospital cot & lamp', '4× Zn–Cu (4.40 V)', 'Saltmarsh Field Hospital bed lit by a 4-cell Zn–Cu voltaic bank with all five colony gauges green.']
  ];
  var KIND = { model: 'STRUCTURE', sub: 'SUBSTANCE', glass: 'GLASSWARE' };

  var MAP_RULES = {
    all:     { label: 'ALL RULES ON', hit: [], note: 'All 5 colony gauges glow green — Field Hospital online.' },
    mass:    { label: 'MASS OFF (I)', hit: ['water', 'food', 'shelter', 'power', 'health'], note: 'Scale balance and stoichiometry break across every station.' },
    eneg:    { label: 'E-NEG OFF (III)', hit: ['water', 'food', 'health'], note: 'Water loses polarity; ice sinks and salt will not dissolve.' },
    barrier: { label: 'BARRIERS OFF (VI)', hit: ['food', 'shelter', 'power', 'health'], note: 'Exothermic reactions fire at once without Ea hills.' },
    redox:   { label: 'REDOX OFF (VIII)', hit: ['shelter', 'power', 'health'], note: 'Voltaic cells drop to 0.00 V; radio, lamp, and smelting halt.' }
  };
  var ZLIST = [['water', 'WATER', 70], ['food', 'FOOD', 140], ['shelter', 'SHELTER', 210], ['power', 'POWER', 280], ['health', 'HEALTH', 350]];

  function depSVG(key) {
    var r = MAP_RULES[key] || MAP_RULES.all;
    var o = open(420, 260, 'Master dependency map: ' + r.label), s = o.s;
    s += txt(210, 38, 'MASTER DEPENDENCY MAP · ' + r.label, 18, key === 'all' ? '#4FD1B5' : '#F27430');
    ZLIST.forEach(function (z) {
      var off = r.hit.indexOf(z[0]) >= 0;
      var col = off ? '#F27430' : '#4FD1B5';
      s += '<rect x="' + (z[2] - 32) + '" y="70" width="64" height="74" rx="10" fill="#10242C" stroke="' + col + '" stroke-width="3"/>';
      s += txt(z[2], 102, z[1].slice(0, 5), 18, col);
      s += txt(z[2], 130, off ? 'OFF' : 'ON', 18, off ? '#F27430' : '#E5C06A');
    });
    s += txt(210, 194, r.note.slice(0, 44), 18, '#ECF2F0');
    s += txt(210, 228, 'Batches I–IX → Saltmarsh Field Hospital', 18, '#9FC4CC');
    return s + '</svg>';
  }
  function depHTML() {
    return '<div class="b10-dep"><p class="b10-hint">Toggle one rule of nature OFF to see which of Saltmarsh’s five colony gauges fail.</p>' +
      '<div class="b10-stage">' + depSVG('all') + '</div>' +
      '<div class="mk-picks" style="margin-top:8px">' +
      Object.keys(MAP_RULES).map(function (k) { return '<button type="button" class="mk-pick" data-dep="' + k + '">' + esc(MAP_RULES[k].label) + '</button>'; }).join('') +
      '</div></div>';
  }
  function mountDep(host) {
    host.querySelectorAll('[data-dep]').forEach(function (btn) {
      btn.onclick = function () { host.querySelector('.b10-stage').innerHTML = depSVG(btn.getAttribute('data-dep')); };
    });
  }
  var APPARATUS = [
    { name: 'Master dependency map', live: true, draw: function () { return depSVG('all'); },
      parts: ['Links all nine Batches to Saltmarsh’s 5 gauges (Water, Food, Shelter, Power, Health)', 'Switch off Mass, E-neg, Barriers, or Redox to inspect collapse', 'Supports The Blank Run (F.1) and the Hospital Planner (F.2)'],
      text: 'Toggle a rule of nature OFF to see how the colony’s five gauges depend on every Batch.' }
  ];

  var ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'F'];
  function tabLabel(b) { return b === 10 ? 'FINALE' : 'BATCH ' + ROMAN[b]; }
  function tabs(cur) {
    return '<div class="mk-picks b2-batchtabs" role="tablist" aria-label="Batch" style="margin-bottom:10px">' +
      [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (b) { return '<button type="button" class="mk-pick" role="tab" data-b="' + b + '" aria-selected="' + (cur === b) + '" aria-pressed="' + (cur === b) + '">' + tabLabel(b) + '</button>'; }).join('') + '</div>';
  }
  function styleTabs() {
    if (document.getElementById('b10-css')) return;
    var st = document.createElement('style'); st.id = 'b10-css';
    st.textContent = '.b10-stage svg{width:100%;max-width:520px;display:block;margin:.4rem auto}.b10-hint{font-size:1rem}';
    document.head.appendChild(st);
  }
  function closeTop() {
    var veils = document.querySelectorAll('.mk-veil'), v = veils[veils.length - 1];
    var c = v && v.querySelector('[data-close]'); if (c) c.click();
  }
  function go(b, which) {
    closeTop();
    if (b === 10) return which === 'app' ? apparatus10() : shelf10();
    if (b === 9 && prev.batch9) { which === 'app' ? prev.batch9.apparatus() : prev.batch9.shelf(); return addTab(which); }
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
    for (var i = 1; i <= 10; i++) {
      if (!bar.querySelector('[data-b="' + i + '"]')) {
        var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'mk-pick';
        btn.setAttribute('role', 'tab'); btn.setAttribute('data-b', String(i));
        btn.setAttribute('aria-selected', 'false'); btn.setAttribute('aria-pressed', 'false');
        btn.textContent = tabLabel(i);
        bar.appendChild(btn);
      }
    }
    wire(v, which);
  }

  function apparatus10() {
    styleTabs();
    var html = tabs(10) + '<p>Master dependency tool for Finale · The Grand Batch. Tap to open.</p><div class="mk-app-grid">' + APPARATUS.map(function (a, i) {
      return '<figure class="mk-app"><button type="button" class="mk-app-art" data-app10="' + i + '" aria-label="Open: ' + esc(a.name) + '">' + a.draw() + '</button><figcaption><b>' + esc(a.name) + '</b><ul>' + a.parts.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul><p>' + esc(a.text) + '</p></figcaption></figure>';
    }).join('') + '</div>';
    var m = MKUI.modal({ title: 'Apparatus · Finale', html: html });
    wire(m.body, 'app');
    m.body.querySelectorAll('[data-app10]').forEach(function (b) {
      b.onclick = function () { var big = MKUI.modal({ title: 'Master dependency map', html: depHTML() }); mountDep(big.body); };
    });
  }
  function shelf10() {
    styleTabs();
    var html = tabs(10) + '<p>Finale · The Grand Batch: ' + CARDS.length + ' cards (saline, sterile dressing, ozone profile, and field-hospital cot &amp; lamp).</p><div class="mk-shelf">' + CARDS.map(function (c, i) {
      return '<button type="button" class="mk-spec" data-spec10="' + i + '">' + c[1]() + '<span class="mk-spec-kind">' + KIND[c[0]] + '</span><b>' + esc(c[2]) + '</b>' + (c[3] ? '<span class="mk-spec-f">' + esc(c[3]) + '</span>' : '') + '</button>';
    }).join('') + '</div>';
    var m = MKUI.modal({ title: 'Specimen Shelf · Finale', html: html });
    wire(m.body, 'shelf');
    m.body.querySelectorAll('[data-spec10]').forEach(function (b) {
      b.onclick = function () {
        var c = CARDS[+b.getAttribute('data-spec10')];
        MKUI.modal({ title: c[2], html: '<div class="mk-spec-big">' + c[1]() + (c[3] ? '<p class="mk-spec-f">' + esc(c[3]) + '</p>' : '') + '<p>' + esc(c[4]) + '</p></div>' });
      };
    });
  }

  window.MKDrawers = Object.assign({}, prev, {
    apparatus: function () { if (prev.apparatus) prev.apparatus(); addTab('app'); },
    shelf: function () { if (prev.shelf) prev.shelf(); addTab('shelf'); },
    batch10: { apparatus: apparatus10, shelf: shelf10, cards: CARDS, apparatusList: APPARATUS }
  });
})();
