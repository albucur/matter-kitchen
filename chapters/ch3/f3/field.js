/* III.3 BATCH TEST · Pick the Stock. Choose materials for a ladle handle, a fuse wire and a blade from measured
   strength and conductivity, and justify each choice. Choices are typed as stock numbers, not picked from options. */
(function () {
  var U = MKCH, root = document.getElementById('field-root');
  // stock: strength (slip resistance, arbitrary units), conductivity (copper = 100), melts at °C
  var STOCK = [
    { n: 1, name: 'Copper', strength: 70, cond: 100, melt: 1085 },
    { n: 2, name: 'Bronze', strength: 150, cond: 80, melt: 950 },
    { n: 3, name: 'Steel', strength: 300, cond: 18, melt: 1450 },
    { n: 4, name: 'Glass', strength: 40, cond: 0, melt: 1000 },
    { n: 5, name: 'Wood (dry)', strength: 60, cond: 0, melt: 300 }
  ];
  var JOBS = [
    { job: 'Ladle handle', need: 'must not carry heat to the hand: conductivity below 5', ok: [4, 5], why: 'Glass and dry wood barely conduct heat.' },
    { job: 'Fuse wire', need: 'must carry current well but melt before the wiring overheats: conductivity above 70 and melting point below 1000 °C', ok: [2], why: 'Bronze conducts well (80) and melts at 950 °C, before copper at 1085 °C.' },
    { job: 'Blade', need: 'must hold an edge: strength above 250', ok: [3], why: 'Steel has strength 300; carbon atoms jam the sliding layers.' }
  ];
  var tries = 0, rows = [];
  root.innerHTML = '<div class="mk-field"><p class="mk-brief">Five stocks are on the shelf. Choose one for each job by typing its <b>stock number</b>.</p>' +
    '<div class="b3-stock" role="table" aria-label="Strength and conductivity of five stocks"></div>' +
    '<div class="mk-field-inputs"></div><div class="mk-row mk-field-go"></div><div class="mk-say-box" aria-live="polite"></div><div id="field-result"></div></div>';
  var tbl = root.querySelector('.b3-stock'), inp = root.querySelector('.mk-field-inputs'), sayBox = root.querySelector('.mk-say-box'), out = root.querySelector('#field-result');
  
  JOBS.forEach(function (J, i) {
    var e = U.entry({ label: J.job + ': ' + J.need + '. Stock number', step: 1, digits: 0 });
    inp.appendChild(e); rows.push(e);
  });
  tbl.innerHTML = '<div class="b3-srow b3-shead" role="row"><span role="columnheader">Stock</span><span role="columnheader">Strength</span><span role="columnheader">Conductivity</span><span role="columnheader">Melts at</span></div>' +
    STOCK.map(function (m) {
      return '<div class="b3-srow" role="row"><span role="cell"><b>' + m.n + '</b> · ' + m.name + '</span>' +
        '<span role="cell">' + m.strength + '<i class="b3-bar s" style="width:' + (m.strength / 3 * 0.7).toFixed(1) + '%"></i></span>' +
        '<span role="cell">' + m.cond + '<i class="b3-bar c" style="width:' + (m.cond * 0.6).toFixed(1) + '%"></i></span>' +
        '<span role="cell">' + m.melt + ' °C</span></div>';
    }).join('');
  root.querySelector('.mk-field-go').appendChild(U.button('CHECK THE STOCK', 'mk-btn-hot', check));
  function check() {
    tries++;
    var good = 0, bad = [];
    JOBS.forEach(function (J, i) { if (J.ok.indexOf(rows[i].get()) >= 0) good++; else bad.push(J.job); });
    if (good < 3) { U.say(sayBox, 'v', 'Not yet right for: ' + bad.join(', ') + '. Read the bars: strength in brass, conductivity in green, and the melting points.'); return; }
    var stars = U.field(tries === 1 ? 3 : 2);
    U.say(sayBox, 'v', JOBS.map(function (J) { return J.job + ': ' + J.why; }).join(' '));
    out.innerHTML = '<div class="mk-win"><h3>BATCH TEST ' + U.starRow(stars) + '</h3></div>';
  }
  window.MK_FIELD_STOCK = { solve: function () { rows[0].set('5'); rows[1].set('2'); rows[2].set('3'); check(); }, check: check };
  MK_QZ.push({ id: 'pick-stock', tab: 'field', title: 'PICK THE STOCK', missions: [{ id: 'b1', label: 'Batch Test', steps: ['Ladle handle: wood (5) or glass (4)', 'Fuse wire: bronze (2)', 'Blade: steel (3)'], hook: 'MK_FIELD_STOCK', call: 'solve' }] });
})();
