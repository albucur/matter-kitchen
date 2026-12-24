/* III.4 BATCH TEST · Furnace Order. Set soda and lime to meet a melt limit and a water-resistance limit, then
   balance the flux equation Na2CO3 + SiO2 → Na2SiO3 + CO2 by entering its coefficients. Same stylised curves as the Flux Furnace. */
(function () {
  var U = MKCH, G = MK_CH3_GLASS, root = document.getElementById('field-root');
  function melt(s, l) { return G.silicaMelt - G.sodaDrop * s - G.limeDrop * l; }
  function durable(s, l) { return s - G.limeGuard * l <= G.solubleAbove; }
  var LIMIT = 1050, tries = 0;
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">A furnace order: the glass must melt <b>below ' + LIMIT + ' °C</b> and must <b>resist water</b>. Set the soda and lime, then balance the flux equation by entering its four coefficients: <span class="b3-eq" style="display:inline">Na₂CO₃ + SiO₂ → Na₂SiO₃ + CO₂</span>.</p>' +
    '<div class="mk-field-inputs"></div><div class="mk-ro2" aria-live="polite"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var inp = root.querySelector('.mk-field-inputs'), ro = root.querySelector('.mk-ro2'), sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result');
  var soda = U.slider({ label: 'Soda', min: 0, max: 30, step: 1, value: 0, unit: '%', digits: 0, onInput: paint });
  var lime = U.slider({ label: 'Lime', min: 0, max: 20, step: 1, value: 0, unit: '%', digits: 0, onInput: paint });
  var co = ['Na₂CO₃', 'SiO₂', 'Na₂SiO₃', 'CO₂'].map(function (n) { return U.entry({ label: 'Coefficient of ' + n, step: 1, digits: 0, value: 1 }); });
  [soda, lime].concat(co).forEach(function (x) { inp.appendChild(x); });
  root.querySelector('.mk-field-go').appendChild(U.button('CHECK THE ORDER', 'mk-btn-hot', check));
  function paint() {
    var s = soda.get(), l = lime.get(), mp = melt(s, l), ok = durable(s, l);
    ro.innerHTML = '<div><span>Melting point</span><b>' + mp.toFixed(0) + ' °C</b></div><div><span>Limit</span><b>below ' + LIMIT + ' °C</b></div><div><span>Water resistance</span><b class="' + (ok ? '' : 'bad') + '">' + (ok ? 'resists' : 'dissolves') + '</b></div>';
  }
  function check() {
    tries++;
    var s = soda.get(), l = lime.get(), mp = melt(s, l);
    if (mp >= LIMIT) { U.say(sayBox, 'v', 'Melting point ' + mp.toFixed(0) + ' °C. It must be below ' + LIMIT + ' °C: add soda, or a little lime.'); return; }
    if (!durable(s, l)) { U.say(sayBox, 'v', 'It melts at ' + mp.toFixed(0) + ' °C but dissolves in water. Add lime, or cut the soda.'); return; }
    var c = co.map(function (e) { return e.get(); });
    var eqOk = c.every(function (v) { return v === 1; });
    var stars = U.field(eqOk ? (tries === 1 ? 3 : 2) : 1);
    U.say(sayBox, 'v', 'Glass: melts at ' + mp.toFixed(0) + ' °C with soda ' + s + '% and lime ' + l + '%, and resists water. ' + (eqOk ? 'Flux equation: Na₂CO₃ + SiO₂ → Na₂SiO₃ + CO₂, already balanced with 1 of each.' : 'Now the equation: count Na, C, Si and O on each side. Each coefficient is 1.'));
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
  }
  paint();
  window.MK_FIELD_FURNACE = { solve: function () { soda.set(16); lime.set(10); co.forEach(function (e) { e.set('1'); }); check(); }, check: check };
  MK_QZ.push({ id: 'furnace-order', tab: 'field', title: 'FURNACE ORDER', missions: [{ id: 'b1', label: 'Batch Test', steps: ['Soda 16%, lime 10%: melts at 948 °C, resists water', 'Coefficients 1, 1, 1, 1'], hook: 'MK_FIELD_FURNACE', call: 'solve' }] });
})();
