/* V.5 BATCH TEST · Smelt Plan. Set temperature and carbon for a blade and for a beam; justify from the lines and the
   carbon scale. Smelting is favoured above about 635 °C; real furnaces run hotter (above 1200 °C) for speed and melting. */
(function () {
  var U = MKCH, BANDS = MK_CH5_STEEL, SM = MK_CH5_SMELT, root = document.getElementById('field-root');
  var tries = 0, parts = [];
  function band(c) { for (var i = 0; i < BANDS.length; i++) if (c <= BANDS[i].max) return BANDS[i].name; return 'cast iron'; }
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">Smelt plan for two orders. For the <b>beam</b> (tough, bends before it breaks) and the <b>blade</b> (harder, holds an edge), set a furnace <b>temperature</b> and the <b>carbon</b> in the iron. Then justify: why must the furnace run above the crossover, and why hotter still?</p>' +
    '<div class="mk-field-inputs b3-jars"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var inp = root.querySelector('.mk-field-inputs'), sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result');
  [['beam', 'Beam · tough mild steel'], ['blade', 'Blade · medium steel']].forEach(function (p, i) {
    var box = U.el('div', 'mk-ctl b3-jar'); box.innerHTML = '<span class="mk-ctl-lab">' + p[1] + '</span>';
    var t = U.slider({ label: 'Furnace temperature', min: 0, max: 1800, step: 5, value: 25, digits: 0, unit: '°C' });
    var c = U.slider({ label: 'Carbon in the iron', min: 0, max: 4.5, step: 0.01, value: 0, digits: 2, unit: '%' });
    var rd = U.el('div', 'mk-ro2');
    function pr() { rd.innerHTML = '<div><span>Carbon band</span><b>' + band(c.get()) + '</b></div>'; }
    t.input.addEventListener('input', pr); c.input.addEventListener('input', pr);
    box.appendChild(t); box.appendChild(c); box.appendChild(rd); inp.appendChild(box); parts.push({ id: p[0], t: t, c: c, paint: pr }); pr();
  });
  var sel = U.el('div', 'mk-ctl'); sel.innerHTML = '<label for="why-hot">Why above the crossover, and why hotter still?</label><div class="mk-ctl-row"><select id="why-hot" aria-label="Why the furnace runs hot"><option value="">choose…</option>' +
    '<option value="a">Above the crossover carbon takes the oxygen from iron; hotter still makes the reaction fast and melts the iron</option><option value="b">Heat adds carbon to the iron by itself</option><option value="c">Below the crossover iron gives up oxygen faster</option></select></div>';
  inp.appendChild(sel); var why = sel.querySelector('select');
  root.querySelector('.mk-field-go').appendChild(U.button('CHECK THE PLAN', 'mk-btn-hot', check));
  function check() {
    tries++;
    var crossC = SM.dH * 1000 / SM.dS - 273.15, bad = [];
    parts.forEach(function (p) {
      if (p.t.get() < 1200) bad.push(p.id + ' temperature');
      var want = p.id === 'beam' ? 'mild steel' : 'medium steel';
      if (band(p.c.get()) !== want) bad.push(p.id + ' carbon');
    });
    if (bad.length) { U.say(sayBox, 'v', 'Not yet: ' + bad.join(', ') + '. Run both furnaces above 1200 °C (well above the crossover near ' + Math.round(crossC) + ' °C). Beam: mild steel, about 0.05% to 0.3% carbon. Blade: medium steel, about 0.3% to 0.6%.'); return; }
    var wOk = why.value === 'a';
    var stars = U.field(wOk ? (tries === 1 ? 3 : 2) : 1);
    U.say(sayBox, 'v', 'Plan set: both furnaces hot, beam in mild steel, blade in medium steel. ' + (wOk ? 'Right: above the crossover carbon takes the oxygen; hotter still for speed and melting.' : 'Now justify the heat.'));
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
  }
  window.MK_FIELD_SMELT = { solve: function () { parts.forEach(function (p) { p.t.set(1400); p.c.set(p.id === 'beam' ? 0.15 : 0.45); p.paint(); }); why.value = 'a'; check(); }, check: check,
    fail: function () { parts.forEach(function (p) { p.t.set(200); p.c.set(4); p.paint(); }); check(); } };
  MK_QZ.push({ id: 'smelt-plan', tab: 'field', title: 'SMELT PLAN', missions: [{ id: 'b1', label: 'Batch Test', steps: ['Both furnaces above 1200 °C', 'Beam: mild steel, 0.05% to 0.3% carbon', 'Blade: medium steel, 0.3% to 0.6% carbon', 'Justify from the lines'], hook: 'MK_FIELD_SMELT', call: 'solve' }] });
})();
