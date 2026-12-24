/* V.4 BATCH TEST · Will It Go. Drag the temperature for four reactions until each flips (dG = 0) or show that one never
   does, and say whether each is favoured at 25 °C. dG = dH - T dS. */
(function () {
  var U = MKCH, G = MK_CH5_GIBBS, root = document.getElementById('field-root');
  var RX = ['burn', 'melt', 'freeze', 'smelt'];
  var tries = 0, rows = [];
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">Will it go? For each reaction, drag the <b>temperature</b> to where ΔG = 0 (the flip), or show it never flips. Then say whether it is <b>favoured at 25 °C</b>. ΔG = ΔH − T ΔS.</p>' +
    '<div class="mk-field-inputs b3-jars"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var inp = root.querySelector('.mk-field-inputs'), sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result');
  function dG(k, Tc) { return G[k].dH - (Tc + 273.15) * G[k].dS / 1000; }
  function cross(k) { var g = G[k]; return (g.dH > 0) === (g.dS > 0) ? g.dH * 1000 / g.dS - 273.15 : null; }
  RX.forEach(function (k, i) {
    var g = G[k], box = U.el('div', 'mk-ctl b3-jar'); box.innerHTML = '<span class="mk-ctl-lab">Reaction ' + (i + 1) + ' · ' + g.name + ': ' + g.eq + '</span><span class="mk-small">ΔH = ' + g.dH + ' kJ/mol · ΔS = ' + g.dS + ' J/(mol·K)</span>';
    var t = U.slider({ label: 'Temperature', min: -100, max: 1500, step: 1, value: 25, digits: 0, unit: '°C', onInput: paint });
    var never = U.toggle({ label: 'Never flips', on: false, onChange: paint });
    var sel = U.el('div', 'mk-ctl'); sel.innerHTML = '<label for="fav' + i + '">Favoured at 25 °C?</label><div class="mk-ctl-row"><select id="fav' + i + '" aria-label="Favoured at 25 degrees for ' + g.name + '"><option value="">choose…</option><option value="yes">Yes, ΔG below zero</option><option value="no">No, ΔG above zero</option></select></div>';
    var rd = U.el('div', 'mk-ro2');
    box.appendChild(t); box.appendChild(never); box.appendChild(sel); box.appendChild(rd); inp.appendChild(box);
    rows.push({ k: k, t: t, never: never, fav: sel.querySelector('select'), rd: rd });
  });
  function paint() { rows.forEach(function (r) { var v = dG(r.k, r.t.get()); r.rd.innerHTML = '<div><span>ΔG at ' + r.t.get() + ' °C</span><b>' + U.fmt(v, 2) + ' kJ/mol</b></div>'; }); }
  root.querySelector('.mk-field-go').appendChild(U.button('CHECK THE FLIPS', 'mk-btn-hot', check));
  function check() {
    tries++;
    var fOk = 0, vOk = 0, miss = [];
    rows.forEach(function (r, i) {
      var c = cross(r.k);
      var okF = c === null ? r.never.get() : (!r.never.get() && Math.abs(r.t.get() - c) <= 6);
      if (okF) fOk++; else miss.push(i + 1);
      if (r.fav.value === (dG(r.k, 25) < 0 ? 'yes' : 'no')) vOk++;
    });
    if (fOk < 4) { U.say(sayBox, 'v', 'Flip not found yet for reaction' + (miss.length > 1 ? 's ' : ' ') + miss.join(', ') + '. A flip needs ΔH and ΔS of the same sign: T = ΔH ÷ ΔS. If the signs differ, it never flips.'); return; }
    var stars = U.field(vOk === 4 ? (tries === 1 ? 3 : 2) : 1);
    U.say(sayBox, 'v', 'Flips: melting ice near 0 °C, freezing water near 0 °C, smelting near 635 °C; burning char never flips, it is favoured at every temperature. ' + (vOk === 4 ? 'At 25 °C: burning yes, melting yes, freezing no, smelting no.' : 'Now say which are favoured at 25 °C.'));
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
  }
  paint();
  window.MK_FIELD_WILLGO = { solve: function () { rows.forEach(function (r) { var c = cross(r.k); if (c === null) r.never.set(true); else { r.never.set(false); r.t.set(Math.round(c)); } r.fav.value = dG(r.k, 25) < 0 ? 'yes' : 'no'; }); paint(); check(); }, check: check,
    fail: function () { rows.forEach(function (r) { r.never.set(false); r.t.set(1200); }); check(); }, cross: cross };
  MK_QZ.push({ id: 'will-it-go', tab: 'field', title: 'WILL IT GO', missions: [{ id: 'b1', label: 'Batch Test', steps: ['Burning: never flips, favoured', 'Melting: flips near 0 °C, favoured at 25 °C', 'Freezing: flips near 0 °C, not favoured at 25 °C', 'Smelting: flips near 635 °C, not favoured at 25 °C'], hook: 'MK_FIELD_WILLGO', call: 'solve' }] });
})();
